import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { defaultNameOf, runCheckup, type Doc } from './studio-checkup.ts';
import { headingIdRule, repeatedHeadingIds } from './studio-checkup-heading-ids.ts';

const page = (id: string, ...ids: (string | undefined)[]): Doc => ({
  _id: id,
  _type: 'page',
  flexibleSections: ids.map((headingId, i) => ({ _key: `k${i}`, headingId })),
});

const run = (docs: Doc[]) =>
  runCheckup(docs, [headingIdRule], {
    nameOf: defaultNameOf((t) => t),
    typeTitle: (t) => t,
    site: { timeZone: 'America/New_York' },
  } as Parameters<typeof runCheckup>[2]);

describe('page-heading-ids', () => {
  it('ignores empty ids and ids used once', () => {
    assert.deepEqual(repeatedHeadingIds(page('a', 'one', '', undefined, ' ', 'two')), []);
    assert.equal(run([page('a', 'one', 'two')]).length, 0);
  });

  it('names a page that repeats an id, with a Fix-it item', () => {
    const [finding] = run([page('a', 'dates', 'dates'), page('b', 'dates')]);
    assert.equal(finding?.id, 'page-heading-ids');
    assert.match(finding!.detail, /"dates"/);
    assert.equal(finding!.items?.length, 1);
  });
});
