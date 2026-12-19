import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { sectionThumbnailPath } from './section-picker.ts';
import { setInterface } from './studio-interface.ts';

// =============================================================================
// "Add a section" offers what the Academy means it to
// =============================================================================
// The window comes from the shared interface (src/sanity/interface/sectionPicker/), which takes
// the place of this site's own list input and draws whatever the schema allows. So the Academy's
// choices must live in the schema and the config, and this holds them there: the blocks hidden on
// purpose, one list for every page, and a picture for every block. The pictures were lost when
// the interface arrived (2026-12-19), because it looks in another folder unless the config says so.
// Read as source: the schema imports React, which node --test cannot load.
// =============================================================================

const ROOT = resolve(import.meta.dirname, '..', '..');
const SCHEMAS = 'src/sanity/schemaTypes';
const read = (p: string) => readFileSync(resolve(ROOT, p), 'utf8').replace(/\r\n/g, '\n');

const blocks = read(`${SCHEMAS}/blocks.ts`);
const builder = read(`${SCHEMAS}/builderSections.ts`);
const config = read('src/sanity/studioInterface.config.ts');

/** The text from `start` to the next `end`. */
function part(source: string, start: string, end: string): string {
  const from = source.indexOf(start);
  assert.ok(from >= 0, `not found: ${start}`);
  return source.slice(from, source.indexOf(end, from));
}
const names = (text: string, re: RegExp) => [...text.matchAll(re)].map((m) => m[1]);

const hidden = names(part(blocks, 'export const HIDDEN_FROM_INSERT', ']'), /'(\w+)'/g);
const own = names(part(blocks, 'const ALL_FLEXIBLE_SECTION_MEMBERS', '\n];'), /type: '(\w+)'/g);
const kit = names(part(builder, 'export const BUILDER_INSERT_GROUPS', '\n];'), /'(\w+Section)'/g);
const offered = [...own.filter((t) => !hidden.includes(t)), ...kit];

describe('the blocks "Add a section" offers', () => {
  it('leaves out the blocks hidden on purpose, in the schema itself', () => {
    assert.equal(hidden.length, 6);
    for (const type of hidden) assert.ok(own.includes(type), `${type} is not a block any more`);
    assert.match(
      part(blocks, 'export const FLEXIBLE_SECTION_MEMBERS', ';'),
      /!\(HIDDEN_FROM_INSERT as readonly string\[\]\)\.includes\(m\.type\)/,
    );
  });

  it('gives every page the same list, with its groups and its page checks', () => {
    let pages = 0;
    for (const file of readdirSync(resolve(ROOT, SCHEMAS)).filter((f) => f.endsWith('.ts'))) {
      const text = read(`${SCHEMAS}/${file}`);
      for (const at of text.matchAll(/of: PAGE_SECTION_MEMBERS,/g)) {
        pages += 1;
        const field = text.slice(at.index, text.indexOf('}),', at.index));
        assert.match(field, /\.\.\.pageBuilderAuthoring,/, `${file}: the page checks`);
        assert.match(field, /options: PAGE_SECTIONS_OPTIONS,/, `${file}: the groups`);
      }
    }
    assert.ok(pages >= 9, `only ${pages} section lists found`);
  });

  it('has a picture for every block, where the config says to look', () => {
    const template = /picture: \(type\) => `([^`]*)\$\{type\}([^`]*)`/.exec(config);
    assert.ok(template, 'studioInterface.config.ts sets sections.picture');
    setInterface({ sections: { picture: (type) => `${template[1]}${type}${template[2]}` } });
    try {
      assert.ok(offered.length > 40, `only ${offered.length} blocks found`);
      const missing = offered.filter((type) => {
        const path = sectionThumbnailPath(type);
        return !path || !existsSync(resolve(ROOT, 'public', path.slice(1)));
      });
      assert.deepEqual(missing, []);
    } finally {
      setInterface({});
    }
  });
});
