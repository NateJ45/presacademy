// Foundation, edit with care
// One-off tool: writes scripts/og-assets/glyphs.json, the letter shapes the
// share images are drawn with. Run it again only when the site's fonts change:
//   node scripts/og-assets/make-glyphs.mjs
//
// WHY. Share images used to be set by Pango with whatever fonts the build
// machine had. Cloudflare's builders have none of ours, so the live cards came
// out in Times and DejaVu. The site's Fraunces ships only as a variable WOFF2,
// which Pango cannot load and fontkitten cannot vary, so this rebuilds it as a
// plain TrueType in memory, picks the weights we need, and stores the outlines.
// Fraunces and IBM Plex Mono are both under the SIL Open Font Licence.

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkitten';

const require = createRequire(import.meta.url);
const file = (p) => readFileSync(require.resolve(p));

// Printable ASCII, Latin-1 and the punctuation editors actually type.
const CHARS = [
  ...Array.from({ length: 95 }, (_, i) => String.fromCodePoint(32 + i)),
  ...Array.from({ length: 96 }, (_, i) => String.fromCodePoint(160 + i)),
  ...'‘’‚“”„–—…•‹›€™−',
];

/** A WOFF2 variable font rebuilt as an in-memory TrueType, so it can be varied. */
function toTrueType(buffer) {
  const font = fontkit.create(buffer);
  font._getBaseGlyph(0);
  if (!font._transformedGlyphs) font._transformGlyfTable();
  const glyphs = font._transformedGlyphs.map(encodeGlyph);
  const loca = Buffer.alloc((glyphs.length + 1) * 4);
  let offset = 0;
  glyphs.forEach((g, i) => {
    loca.writeUInt32BE(offset, i * 4);
    offset += g.length;
  });
  loca.writeUInt32BE(offset, glyphs.length * 4);

  const tables = {};
  for (const [tag, entry] of Object.entries(font.directory.tables)) {
    if (tag === 'glyf' || tag === 'loca') continue;
    if (tag === 'hmtx' && entry.transformed) throw new Error('transformed hmtx is not handled');
    tables[tag] = Buffer.from(
      font.stream.buffer.subarray(entry.offset, entry.offset + entry.length),
    );
  }
  tables.head = Buffer.from(tables.head);
  tables.head.writeInt16BE(1, 50); // long loca offsets
  tables.glyf = Buffer.concat(glyphs);
  tables.loca = loca;

  const tags = Object.keys(tables).sort();
  const header = Buffer.alloc(12 + tags.length * 16);
  header.writeUInt32BE(0x00010000, 0);
  header.writeUInt16BE(tags.length, 4);
  let at = header.length;
  const body = tags.map((tag, i) => {
    const data = tables[tag];
    const record = 12 + i * 16;
    header.write(tag.padEnd(4, ' '), record, 'latin1');
    header.writeUInt32BE(at, record + 8);
    header.writeUInt32BE(data.length, record + 12);
    const padded = Buffer.concat([data, Buffer.alloc((4 - (data.length % 4)) % 4)]);
    at += padded.length;
    return padded;
  });
  // A copy that owns its ArrayBuffer: the reader ignores a pooled Buffer's offset.
  return new Uint8Array(Buffer.concat([header, ...body]));
}

/** One glyph in the TrueType `glyf` encoding (no hinting, uncompressed deltas). */
function encodeGlyph(g) {
  const words = (...values) => {
    const b = Buffer.alloc(values.length * 2);
    values.forEach((v, i) => b.writeInt16BE(v, i * 2));
    return b;
  };
  if (!g.numberOfContours) return Buffer.alloc(0);
  const parts = [];
  if (g.numberOfContours > 0) {
    const xs = g.points.map((p) => p.x);
    const ys = g.points.map((p) => p.y);
    const ends = g.points.flatMap((p, i) => (p.endContour ? [i] : []));
    let px = 0;
    let py = 0;
    parts.push(
      words(g.numberOfContours, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)),
      words(...ends),
      words(0),
      Buffer.from(g.points.map((p) => (p.onCurve ? 1 : 0))),
      words(...xs.map((x) => [x - px, (px = x)][0])),
      words(...ys.map((y) => [y - py, (py = y)][0])),
    );
  } else {
    parts.push(words(-1, 0, 0, 0, 0));
    g.components.forEach((c, i) => {
      const more = i < g.components.length - 1 ? 0x20 : 0;
      const scaled = c.scaleX !== 1 || c.scaleY !== 1 || c.scale01 || c.scale10;
      // 0x0001 16-bit offsets, 0x0002 they are x/y, 0x0080 a 2x2 matrix follows.
      const flags = 0x0001 | 0x0002 | more | (scaled ? 0x0080 : 0);
      parts.push(words(flags, c.glyphID, c.dx, c.dy));
      if (scaled) {
        parts.push(words(...[c.scaleX, c.scale01, c.scale10, c.scaleY].map((v) => v * 16384)));
      }
    });
  }
  const out = Buffer.concat(parts);
  return out.length % 2 ? Buffer.concat([out, Buffer.alloc(1)]) : out;
}

function outlines(font, { advance } = {}) {
  const glyphs = {};
  for (const ch of CHARS) {
    const cp = ch.codePointAt(0);
    if (!font.hasGlyphForCodePoint(cp)) continue;
    const g = font.glyphForCodePoint(cp);
    const d = g.path.toSVG().replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n))));
    glyphs[ch] = [advance ?? Math.round(g.advanceWidth), d];
  }
  return { unitsPerEm: font.unitsPerEm, ascent: font.ascent, descent: font.descent, glyphs };
}

const fraunces = (style) =>
  fontkit.create(
    toTrueType(file(`@fontsource-variable/fraunces/files/fraunces-latin-wght-${style}.woff2`)),
  );
// IBM Plex Mono: every character is 600 units wide (the reader cannot measure a WOFF).
const MONO_ADVANCE = 600;
const roman = fraunces('normal');
const italic = fraunces('italic');
const mono = fontkit.create(
  file('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff'),
);

const out = {
  'serif-300': outlines(roman.getVariation({ wght: 300 })),
  'serif-400': outlines(roman.getVariation({ wght: 400 })),
  'serif-500': outlines(roman.getVariation({ wght: 500 })),
  'serif-italic': outlines(italic.getVariation({ wght: 400 })),
  mono: outlines(mono, { advance: MONO_ADVANCE }),
};
writeFileSync(fileURLToPath(new URL('./glyphs.json', import.meta.url)), `${JSON.stringify(out)}\n`);
for (const [k, v] of Object.entries(out)) console.log(k, Object.keys(v.glyphs).length, 'glyphs');
