// Foundation, edit with care
// Draws the words of the share images from the site's own letter shapes
// (scripts/og-assets/glyphs.json, made by make-glyphs.mjs from Fraunces and IBM
// Plex Mono). No system fonts are involved, on purpose: Pango took whatever the
// build machine had, and the live cards came out in Times and DejaVu. If the
// shapes cannot be read, the import throws and the build stops. There is nothing
// to fall back to.

import { readFileSync } from 'node:fs';
import sharp from 'sharp';

export const FACES = JSON.parse(
  readFileSync(new URL('../og-assets/glyphs.json', import.meta.url), 'utf-8'),
);

function face(name) {
  const f = FACES[name];
  if (!f) throw new Error(`share images: no letter shapes for the face "${name}"`);
  return f;
}

/** Width in px. Characters the face does not have (an emoji, say) take no room. */
export function measure(text, font, size) {
  const f = face(font);
  let units = 0;
  for (const ch of String(text)) units += f.glyphs[ch]?.[0] ?? 0;
  return (units * size) / f.unitsPerEm;
}

/** Greedy word wrap to a measured width. A single long word keeps its own line. */
export function wrap(text, font, size, width) {
  const lines = [];
  let line = '';
  for (const word of String(text).split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && width && measure(next, font, size) > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * One block of text as a transparent PNG.
 * `runs` is a list of [text, colour] so one line can mix colours; it wraps only
 * when there is a single run and `width` is given.
 */
export async function textImage(runs, { font, size, width, align = 'left' }) {
  const f = face(font);
  const scale = size / f.unitsPerEm;
  const lineHeight = Math.ceil((f.ascent - f.descent) * scale);
  // Italic and swash letters lean past their advance width.
  const pad = Math.ceil(size * 0.1);
  const lines =
    runs.length === 1
      ? wrap(runs[0][0], font, size, width).map((text) => [[text, runs[0][1]]])
      : [runs];
  const widths = lines.map((l) => l.reduce((n, [t]) => n + measure(t, font, size), 0));
  const block = Math.ceil(Math.max(width ?? 0, ...widths, 1));
  const w = block + pad * 2;
  const h = Math.max(1, lines.length) * lineHeight;

  let body = '';
  lines.forEach((line, i) => {
    let x = pad + (align === 'right' ? block - widths[i] : 0);
    const baseline = i * lineHeight + f.ascent * scale;
    for (const [text, colour] of line) {
      for (const ch of String(text)) {
        const glyph = f.glyphs[ch];
        if (!glyph) continue;
        if (glyph[1]) {
          body += `<path fill="${colour}" transform="translate(${x.toFixed(2)} ${baseline.toFixed(2)}) scale(${scale} ${-scale})" d="${glyph[1]}"/>`;
        }
        x += glyph[0] * scale;
      }
    }
  });
  const buffer = await sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`),
  )
    .png()
    .toBuffer();
  return { buffer, width: w, height: h };
}
