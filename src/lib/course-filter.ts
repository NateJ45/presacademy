// Foundation, edit with care
// =============================================================================
// Course catalog filtering and cohort status (edtech rethink, Phase 1, 2026-12-03)
// =============================================================================
// Pure helpers shared by the catalog's chip bar (CourseFilters.tsx), the course
// card's data attributes (CourseCard.astro), the course cover's status tag
// (CourseCover.astro) and the course page's decision card and phone action bar
// (src/pages/courses/[slug].astro). Kept free of Astro and React so
// course-filter.test.ts can pin them with node --test.
//
// The filter rule: within one facet the match is OR (Intro OR Foundational),
// across facets it is AND (an Intro course AND taught in person). An empty
// facet matches everything. That was the rail's rule before the chips; the
// chips add the level and format facets.
// =============================================================================

/** The fixed order the level chips appear in (the schema's own option order). */
export const LEVEL_ORDER = ['Intro', 'Foundational', 'Advanced'] as const;

/** A facet value as it sits in a data attribute: "In person" -> "in-person". */
export function facetSlug(value: string | null | undefined): string {
  return (value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** What one card offers, read from its data attributes. */
export interface CardFacets {
  topics: string[];
  teachers: string[];
  term: string;
  level: string;
  format: string;
}

/** What the visitor has switched on. Empty sets and '' match everything. */
export interface ActiveFilters {
  topics: ReadonlySet<string>;
  teachers: ReadonlySet<string>;
  levels: ReadonlySet<string>;
  formats: ReadonlySet<string>;
  term: string;
}

export function matches(card: CardFacets, active: ActiveFilters): boolean {
  const anyOf = (set: ReadonlySet<string>, values: string[]) =>
    set.size === 0 || values.some((v) => set.has(v));
  return (
    anyOf(active.topics, card.topics) &&
    anyOf(active.teachers, card.teachers) &&
    anyOf(active.levels, card.level ? [card.level] : []) &&
    anyOf(active.formats, card.format ? [card.format] : []) &&
    (!active.term || card.term === active.term)
  );
}

export function anyActive(active: ActiveFilters): boolean {
  return (
    active.topics.size > 0 ||
    active.teachers.size > 0 ||
    active.levels.size > 0 ||
    active.formats.size > 0 ||
    active.term !== ''
  );
}

/** A course's next cohort, as getCourses / getCourseBySlug return it. */
export interface NextOffering {
  status?: string | null;
  term?: { title?: string | null } | null;
}

/**
 * The cohort status words: "Open · Spring 2027", "Waitlist", "Closed", or null
 * when there is no upcoming cohort (callers say "New dates coming" instead).
 */
export function cohortStatus(next: NextOffering | null | undefined): string | null {
  const status = next?.status;
  if (status === 'open') return ['Open', next?.term?.title].filter(Boolean).join(' · ');
  if (status === 'waitlist') return 'Waitlist';
  if (status === 'closed') return 'Closed';
  return null;
}
