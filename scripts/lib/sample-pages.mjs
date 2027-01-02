// The build-time half of "pages made only of samples stay out of search engines"
// (2027-01-02). The robots tag is each page's own job; this asks which routes
// astro.config.mjs should leave out of the sitemap. The rule itself is
// src/lib/sample-content.ts, so the two cannot disagree.
//
// Like hidden-pages.mjs it always resolves: no project, token or network means
// "leave nothing out", and the pages still carry their own noindex.

import { samplePagePaths } from '../../src/lib/sample-content.ts';
import { queryPublished } from './hidden-pages.mjs';

const live = `archived != true && !(_id in path("drafts.**"))`;

const QUERY = `{
  "teachers": *[_type == "facultyMember" && ${live}]{
    _id, name, "bio": pt::text(bio), humanLine, yearsTeaching,
    degrees, publications, affiliations, "slug": slug.current
  },
  "tiers": *[_type == "pricingTier" && ${live}]{ amount, summary, includes },
  "events": *[_type == "event" && ${live}]{ title, scheduleLabel, start, "slug": slug.current }
}`;

/** @returns {Promise<string[]>} e.g. ['/faculty', '/faculty/jane-doe', '/pricing'] */
export async function fetchSamplePagePaths() {
  const result = await queryPublished(QUERY, 'sample pages');
  return result ? samplePagePaths(result) : [];
}
