// Run: node --test scripts/lib/og-text.test.mjs
// The share images must be set in the site's own fonts, never a fallback.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FACES, textImage, wrap } from './og-text.mjs';

const FACE_NAMES = ['serif-300', 'serif-400', 'serif-500', 'serif-italic', 'mono'];

test('every face has the letters the cards use', () => {
  const needed = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,:;?!()&'’“”·-";
  for (const name of FACE_NAMES) {
    for (const ch of needed) assert.ok(FACES[name]?.glyphs[ch], `${name} is missing "${ch}"`);
  }
});

test('the weights really differ (not one default instance drawn five times)', () => {
  const o = (name) => FACES[name].glyphs.H[1];
  assert.notEqual(o('serif-300'), o('serif-500'));
  assert.notEqual(o('serif-400'), o('serif-italic'));
});

test('an unknown face fails instead of falling back', async () => {
  await assert.rejects(textImage([['Hi', '#000']], { font: 'Georgia', size: 20 }), /no letter/);
});

test('the renderer never asks the machine for a font', () => {
  for (const file of ['render-og.mjs', 'og-text.mjs']) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf-8');
    assert.doesNotMatch(source, /font_desc|font-family|<text[ >]|\btext:\s*\{/, file);
  }
});

test('words wrap to a width, and an emoji is left out rather than drawn in another font', async () => {
  assert.ok(wrap('one two three four five six', 'serif-400', 40, 150).length > 1);
  const a = await textImage([['Hello', '#000']], { font: 'serif-400', size: 40 });
  const b = await textImage([['Hello\u{1F600}', '#000']], { font: 'serif-400', size: 40 });
  assert.equal(a.width, b.width);
});
