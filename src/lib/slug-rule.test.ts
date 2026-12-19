import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { slugProblem } from './slug-rule.ts';

test('small letters, numbers and dashes pass, and so does an empty box', () => {
  for (const current of ['open-house', 'fall-2027', 'a', ''])
    assert.equal(slugProblem({ current }), true);
  for (const none of [undefined, null, {}]) assert.equal(slugProblem(none), true);
});

test('spaces, capitals, slashes and underscores are refused', () => {
  for (const current of [
    'Open House',
    'open house',
    'Open-House',
    'a/b',
    'a_b',
    ' open',
    'caf\u00e9',
  ])
    assert.equal(typeof slugProblem({ current }), 'string', current);
});

test('every slug field in the schema uses the rule', () => {
  const dir = new URL('../sanity/schemaTypes/', import.meta.url);
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.ts') && !f.includes('.test.'))) {
    const text = readFileSync(new URL(name, dir), 'utf8');
    const fields = text.match(/type: 'slug'/g)?.length ?? 0;
    const rules = text.match(/custom\(slugProblem\)/g)?.length ?? 0;
    assert.equal(rules, fields, `${name}: ${fields} slug field(s), ${rules} with the rule`);
  }
});
