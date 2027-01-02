// Safe to edit by hand
// Checkup: two sections on one page must not claim the same link name (`headingId`). An explicit
// id passes through the renderer untouched (src/lib/heading-id.ts), so a repeat gives the page two
// identical anchors and two sections with one label. Empty ids are fine: those are derived from the
// heading and numbered when they collide.

import {
  itemsOf,
  listNames,
  openFirst,
  walk,
  type CheckupRule,
  type Doc,
} from './studio-checkup.ts';

/** The ids a document's page sections claim more than once. */
export function repeatedHeadingIds(doc: Doc): string[] {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  walk(doc.flexibleSections, (obj) => {
    const id = typeof obj.headingId === 'string' ? obj.headingId.trim() : '';
    if (!id) return;
    if (seen.has(id)) repeated.add(id);
    seen.add(id);
  });
  return [...repeated];
}

export const headingIdRule: CheckupRule = {
  id: 'page-heading-ids',
  run: ({ published, nameOf }) => {
    const docs = published.filter((d) => repeatedHeadingIds(d).length);
    if (!docs.length) return null;
    const words = [...new Set(docs.flatMap(repeatedHeadingIds))].map((w) => `"${w}"`);
    return {
      severity: 'Worth a look',
      label: `${docs.length === 1 ? 'A page has' : `${docs.length} pages have`} two sections with the same link name`,
      detail: `${listNames(docs.map(nameOf))}. In Page sections, change or empty the link name ${words.join(', ')} on one of the two, so a link to it lands in the right place.`,
      ...openFirst(docs, 'flexibleSections'),
      items: itemsOf(docs, nameOf, () => 'flexibleSections'),
      itemLabel: 'Pages to check',
    };
  },
};
