// Safe to edit by hand
// =============================================================================
// Sample content, told apart from the school's own (2027-01-02)
// =============================================================================
// The June seed (scripts/seed-school-content.mjs, and the events in
// scripts/seed-editability.mjs) filled the site with made-up teachers, prices,
// dates and praise so the pages could be seen full. This file is the only place
// that says what those words were.
//
// THE RULE: a document is a sample only while it still holds the seed's own
// words. Nobody ticks a box and no code changes: the moment the school types
// the real words in the Studio and publishes, the tag, the sentence at the top
// of the page and the "keep out of search engines" rule go by themselves.
//
//   teacher      any of name, bio, short line, years, a degree, a publication
//                or an affiliation still the seed's
//   price        amount, summary and list all still the seed's
//   term         start, end and deadline all still the seed's
//   schedule     the course's seeded meeting time, or the event's seeded "When"
//   praise       never shown while the quote (or the made-up person) is there
//   portrait     the seeded stock portraits never show at all
//
// The price, term and schedule rules need the WHOLE seeded line unchanged, so a
// real figure that happens to match clears the tag as soon as anything beside
// it is edited. Test: sample-content.test.ts (it also proves every string here
// is really in the seed).
//
// Pure: no imports, so astro.config.mjs and the build scripts can read it.
// =============================================================================

/** The sentence at the top of Faculty, Pricing and Events while samples show. */
export const SAMPLE_SENTENCE =
  'These are examples while the Academy finishes its first term’s details.';

// The Studio preview hides invisible characters in strings (stega); they and
// stray spacing must not make a seeded sentence look edited.
const norm = (v: unknown): string =>
  typeof v === 'string'
    ? v
        .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    : typeof v === 'number'
      ? String(v)
      : '';

const bare = (id: unknown): string => norm(id).replace(/^drafts\./, '');

// ---- Teachers -------------------------------------------------------------

interface SeedTeacher {
  id: string;
  name: string;
  bio: string[];
  humanLine: string;
  yearsTeaching: string;
  /** degree, institution, year */
  degrees: [string, string, string][];
  publications: string[];
  /** role, organization */
  affiliations: [string, string][];
}

export const SEED_TEACHERS: SeedTeacher[] = [
  {
    id: 'faculty.miriam-hale',
    name: 'Miriam Hale',
    bio: [
      'Miriam has spent twenty years helping ordinary congregations read the Bible with both rigor and joy. Before joining the Academy she pastored two churches in Ohio and taught biblical studies as adjunct faculty.',
      'She still preaches most months somewhere in the presbytery, and she believes the whole Bible is worth a lifetime of attention.',
    ],
    humanLine: 'She makes the hardest passages feel like an open door, not a locked one.',
    yearsTeaching: 'Twenty years in the pulpit and the classroom',
    degrees: [
      ['PhD', 'Princeton Theological Seminary', '2009'],
      ['MDiv', 'Pittsburgh Theological Seminary', '2003'],
      ['BA', 'The College of Wooster', '2000'],
    ],
    publications: ['The Whole Story', 'Reading Together'],
    affiliations: [
      ['Ruling elder', 'Heritage Presbyterian Church'],
      ['Member', 'Society of Biblical Literature'],
    ],
  },
  {
    id: 'faculty.samuel-okonkwo',
    name: 'Samuel Okonkwo',
    bio: [
      'Samuel teaches the Reformed confessions as living documents, not museum pieces. His research traces how the Westminster Standards still speak to the questions ordinary believers carry into church on Sunday.',
      'He came to the Reformed tradition as an adult, and he has never lost the convert’s gratitude for finding it.',
    ],
    humanLine: 'He treats old doctrine like good news you have not quite heard yet.',
    yearsTeaching: 'Fifteen years teaching the confessions',
    degrees: [
      ['PhD', 'University of Aberdeen', '2011'],
      ['ThM', 'Westminster Theological Seminary', '2006'],
      ['MDiv', 'Reformed Theological Seminary', '2004'],
    ],
    publications: ['Confessing the Faith'],
    affiliations: [['Theologian in residence', 'First Presbyterian Church']],
  },
  {
    id: 'faculty.carla-jimenez',
    name: 'Carla Jiménez',
    bio: [
      'Carla pairs the depth of the Reformed tradition with the everyday practices that keep faith alive: prayer, Scripture, confession, and the slow work of a small group that sticks together.',
      'She has led groups in living rooms, prisons, and church basements, and she will tell you the living rooms were the hardest.',
    ],
    humanLine: 'She has a gift for making a room of strangers pray like old friends.',
    yearsTeaching: 'Eighteen years walking with small groups',
    degrees: [
      ['DMin', 'Fuller Theological Seminary', '2015'],
      ['MDiv', 'Pittsburgh Theological Seminary', '2008'],
    ],
    publications: [],
    affiliations: [['Spiritual director', 'Three Rivers Retreat']],
  },
  {
    id: 'faculty.thomas-reese',
    name: 'Thomas Reese',
    bio: [
      'Thomas teaches history as a pastor, always asking what the saints who came before have to say to the church right now. His work on the Reformation has a stubborn habit of ending up in his sermons.',
      'He has served the same congregation for fifteen years and has no plans to leave.',
    ],
    humanLine: 'He tells the church’s history like it is your family’s story, because it is.',
    yearsTeaching: 'Twenty-two years in pastoral ministry',
    degrees: [
      ['PhD', 'University of Notre Dame', '2007'],
      ['MDiv', 'Princeton Theological Seminary', '2001'],
    ],
    publications: ['The Long Reformation'],
    affiliations: [['Pastor', 'Covenant Presbyterian Church']],
  },
  {
    id: 'faculty.naomi-whitfield',
    name: 'Naomi Whitfield',
    bio: [
      'Naomi trains lay preachers and seasoned pastors alike to say true things plainly. Her workshop has helped hundreds of ordinary believers find their voice in front of a congregation.',
      'She is convinced that good preaching is mostly good listening, done out loud.',
    ],
    humanLine: 'She can hear the sermon hiding inside your half-formed idea.',
    yearsTeaching: 'A decade coaching preachers',
    degrees: [
      ['PhD', 'Vanderbilt University', '2013'],
      ['MDiv', 'Candler School of Theology', '2007'],
    ],
    publications: ['Say It Plainly'],
    affiliations: [['Director', 'The Preaching Workshop']],
  },
];

/** The fields a teacher is judged on (queries.ts, TEACHER_SEED). */
export interface TeacherWords {
  _id?: string | null;
  name?: string | null;
  /** The biography as plain text (`pt::text(bio)`). */
  bio?: string | null;
  humanLine?: string | null;
  yearsTeaching?: string | null;
  degrees?: Array<{ degree?: string; institution?: string; year?: string } | null> | null;
  publications?: Array<{ title?: string } | null> | null;
  affiliations?: Array<{ role?: string; organization?: string } | null> | null;
}

/** What is still the seed's on this teacher, in words an editor reads. */
export function teacherLeftovers(doc: TeacherWords | null | undefined): string[] {
  if (!doc) return [];
  // By the document, or by the name for a copy made with Duplicate.
  const seed =
    SEED_TEACHERS.find((t) => t.id === bare(doc._id)) ??
    SEED_TEACHERS.find((t) => norm(t.name) === norm(doc.name));
  if (!seed) return [];
  const bio = norm(doc.bio);
  const left: [boolean, string][] = [
    [norm(doc.name) === norm(seed.name), 'name'],
    [seed.bio.some((p) => bio.includes(norm(p))), 'biography'],
    [norm(doc.humanLine) === norm(seed.humanLine), 'short line'],
    [norm(doc.yearsTeaching) === norm(seed.yearsTeaching), 'years teaching'],
    [
      (doc.degrees ?? []).some((d) =>
        seed.degrees.some(
          ([degree, institution, year]) =>
            norm(d?.degree) === degree &&
            norm(d?.institution) === institution &&
            norm(d?.year) === year,
        ),
      ),
      'degrees',
    ],
    [
      (doc.publications ?? []).some((p) => seed.publications.includes(norm(p?.title))),
      'publications',
    ],
    [
      (doc.affiliations ?? []).some((a) =>
        seed.affiliations.some(
          ([role, org]) => norm(a?.role) === role && norm(a?.organization) === org,
        ),
      ),
      'affiliations',
    ],
  ];
  return left.filter(([yes]) => yes).map(([, word]) => word);
}

export const isSampleTeacher = (doc: TeacherWords | null | undefined): boolean =>
  teacherLeftovers(doc).length > 0;

/** The stock portraits the seed uploaded (strangers, so never shown). */
export const SEED_PORTRAITS = [
  'image-3da84848710ab7ad657af3ae4e0f730a25693dce-600x600-jpg',
  'image-89bb1007956429e80d8e0f35f2ae808971ca6d89-600x600-jpg',
  'image-a76c68acb503fe81e0a568765760dae9d2581dc1-600x600-jpg',
  'image-cd877039a9c8a5f03a99fe08ad829fa2163f3486-600x600-jpg',
  'image-74dc6896d07b1b400ac0ca9b897cc34c4883fc2e-600x600-jpg',
];

export function isSeedPortrait(photo: any): boolean {
  const id = photo?.asset?._id ?? photo?.asset?._ref;
  return SEED_PORTRAITS.includes(norm(id));
}

// ---- Praise ---------------------------------------------------------------

export const SEED_PRAISE = [
  {
    quote:
      'I have led a study for ten years. This is the first time I understood the book I was teaching.',
    name: 'Karen Doyle',
    role: 'Ruling elder',
    city: 'Mason, Ohio',
  },
  {
    quote:
      'I came in nervous that it would be over my head. The teachers met me where I was and took me somewhere worth going.',
    name: 'James Carter',
    role: 'Sunday-school teacher',
    city: 'Hamilton, Ohio',
  },
  {
    quote: 'My small group prays differently now. That alone was worth the whole term.',
    name: 'Maria Alvarez',
    role: 'Small-group leader',
    city: 'West Chester, Ohio',
  },
];

/** Praise nobody gave: the seeded quote, or a new one still signed by the made-up person. */
export function isSamplePraise(
  t: { quote?: unknown; name?: unknown; role?: unknown; city?: unknown } | null | undefined,
): boolean {
  return SEED_PRAISE.some(
    (s) =>
      norm(t?.quote) === norm(s.quote) ||
      (norm(t?.name) === s.name && (norm(t?.role) === s.role || norm(t?.city) === s.city)),
  );
}

// ---- Prices ---------------------------------------------------------------

export const SEED_TIERS = [
  {
    amount: 195,
    summary: 'One course, eight to ten evenings together.',
    includes: ['All sessions', 'The course reader', 'A cohort that learns together'],
  },
  {
    amount: 95,
    summary: 'Sit in, listen, and learn without the coursework.',
    includes: ['All sessions', 'The course reader'],
  },
  {
    amount: 1400,
    summary: 'Eight courses toward a certificate in Reformed formation.',
    includes: ['Eight courses', 'A faculty mentor', 'A certificate on completion'],
  },
];

export function isSampleTier(
  t: { amount?: unknown; summary?: unknown; includes?: unknown } | null | undefined,
): boolean {
  const includes = (Array.isArray(t?.includes) ? t.includes : []).map(norm).join('|');
  return SEED_TIERS.some(
    (s) =>
      t?.amount === s.amount && norm(t?.summary) === s.summary && includes === s.includes.join('|'),
  );
}

/** The one course price line the seed typed by hand. */
export const SEED_PRICE_NOTE = '$195, audit $95';

/** The free-evening line on the rates box (a default in PricingTiersBlock.astro). */
export const SEED_FREE_EVENING = 'Sit in on any class this term, free.';

export function isSampleCoursePrice(course: {
  priceNote?: unknown;
  priceTier?: Parameters<typeof isSampleTier>[0];
}): boolean {
  const note = norm(course.priceNote);
  return note ? note === SEED_PRICE_NOTE : isSampleTier(course.priceTier);
}

// ---- Terms ----------------------------------------------------------------

export const SEED_TERMS: [start: string, end: string, deadline: string][] = [
  ['2026-09-08', '2026-11-17', '2026-08-25'],
  ['2027-01-26', '2027-04-06', '2027-01-12'],
  ['2027-06-08', '2027-07-20', '2027-05-25'],
];

export function isSampleTerm(
  t: { startDate?: unknown; endDate?: unknown; registrationDeadline?: unknown } | null | undefined,
): boolean {
  return SEED_TERMS.some(
    ([start, end, deadline]) =>
      norm(t?.startDate) === start &&
      norm(t?.endDate) === end &&
      norm(t?.registrationDeadline) === deadline,
  );
}

// ---- Meeting times ----------------------------------------------------------

/** The seeded meeting time of each seeded course. */
export const SEED_COURSE_TIMES: Record<string, string> = {
  'course.bible-one-story': 'Tuesdays, 7 to 9pm, 8 weeks',
  'course.reformed-confessions': 'Wednesdays, 7 to 9pm, 6 weeks',
  'course.prayer-psalms': 'Mondays, 7 to 9pm, 8 weeks',
  'course.early-church-creeds': 'Thursdays, 7 to 9pm, 6 weeks',
  'course.leading-small-group': 'Tuesdays, 7 to 9pm, 10 weeks',
  'course.calvin-everyday': 'Sundays, 4 to 6pm, 8 weeks',
  'course.preaching-gospels': 'Thursdays, 7 to 9pm, 8 weeks',
  'course.story-reformation': 'Wednesdays, 7 to 9pm, 6 weeks',
};

export function isSampleCourseTime(courseId: unknown, schedule: unknown): boolean {
  return Boolean(norm(schedule)) && SEED_COURSE_TIMES[bare(courseId)] === norm(schedule);
}

export const SEED_EVENTS = [
  { title: 'Monthly info session', when: 'First Tuesday, 7pm' },
  { title: 'Open lecture series', when: 'Third Thursday, 7pm' },
  { title: 'Visit a class', when: 'During each term' },
];

/** An event is a sample while its "When" line is the seeded one. */
export function isSampleEvent(
  e: { title?: unknown; scheduleLabel?: unknown; start?: unknown } | null | undefined,
): boolean {
  // A real calendar date typed on it means somebody has planned it.
  if (norm(e?.start)) return false;
  return SEED_EVENTS.some((s) => norm(e?.scheduleLabel) === s.when && norm(e?.title) === s.title);
}

// ---- Marking what the queries bring back ------------------------------------
// queries.ts runs every result through these, so a component only reads a flag.

/** A teacher card or profile: `sample`, and no seeded stock portrait. `seed` is consumed. */
export function markTeacher<T extends Record<string, any>>(person: T): T {
  if (!person) return person;
  const { seed, ...rest } = person;
  return {
    ...rest,
    sample: isSampleTeacher(seed),
    photo: isSeedPortrait(person.photo) ? null : person.photo,
  } as unknown as T;
}

/** How many teachers the bar and the menu may count: the school's own, never a sample. */
export const realTeacherCount = (list: Array<{ seed?: TeacherWords } | null> | null | undefined) =>
  (list ?? []).filter((t) => t && !isSampleTeacher(t.seed)).length;

export const markTerm = <T extends Record<string, any> | null>(term: T): T =>
  term ? ({ ...term, sample: isSampleTerm(term) } as T) : term;

export const markTier = <T extends Record<string, any>>(tier: T): T => ({
  ...tier,
  sample: isSampleTier(tier),
});

export const markEvent = <T extends Record<string, any> | null>(event: T): T =>
  event ? ({ ...event, sample: isSampleEvent(event) } as T) : event;

/**
 * A course card or page: each teacher marked, `samplePrice`, and on each cohort
 * `sample` when its dates or its meeting time are still the seeded ones.
 */
export function markCourse<T extends Record<string, any> | null>(course: T): T {
  if (!course) return course;
  const cohort = (o: any) =>
    o
      ? {
          ...o,
          term: markTerm(o.term),
          sample: isSampleTerm(o.term) || isSampleCourseTime(course._id, o.schedule),
        }
      : o;
  return {
    ...course,
    ...(course.instructors ? { instructors: course.instructors.map(markTeacher) } : {}),
    ...(course.offerings ? { offerings: course.offerings.map(cohort) } : {}),
    ...(course.nextOffering ? { nextOffering: cohort(course.nextOffering) } : {}),
    samplePrice: isSampleCoursePrice(course),
  } as T;
}

/** Does anything printed about this course still come from the seed? */
export const courseHasSample = (c: any): boolean =>
  Boolean(
    c?.samplePrice || c?.nextOffering?.sample || (c?.instructors ?? []).some((i: any) => i?.sample),
  );

/** "Miriam Hale" -> "MH", for the well where a portrait would sit. */
export const initialsOf = (name: unknown): string =>
  norm(name)
    .split(' ')
    .map((w) => w[0] ?? '')
    .filter((ch) => /\p{L}/u.test(ch))
    .slice(0, 2)
    .join('')
    .toUpperCase();

// ---- Pages made only of samples ---------------------------------------------

/** Every one of them is a sample, and there is at least one. */
export const allSample = (list: Array<{ sample?: boolean }> | null | undefined): boolean =>
  Boolean(list?.length) && list!.every((x) => x.sample === true);

/**
 * The paths search engines are asked to leave alone, for the sitemap: each
 * sample profile and event, and the Faculty and Pricing pages while everything
 * on them is a sample. Home, About and the courses are never listed.
 */
export function samplePagePaths(docs: {
  teachers?: Array<TeacherWords & { slug?: string | null }> | null;
  tiers?: Array<Parameters<typeof isSampleTier>[0]> | null;
  events?: Array<(Parameters<typeof isSampleEvent>[0] & { slug?: string | null }) | null> | null;
}): string[] {
  const teachers = docs.teachers ?? [];
  const tiers = docs.tiers ?? [];
  return [
    ...teachers.filter((t) => t.slug && isSampleTeacher(t)).map((t) => `/faculty/${t.slug}`),
    ...(teachers.length && teachers.every(isSampleTeacher) ? ['/faculty'] : []),
    ...(tiers.length && tiers.every(isSampleTier) ? ['/pricing'] : []),
    ...(docs.events ?? [])
      .filter((e) => e?.slug && isSampleEvent(e))
      .map((e) => `/events/${e!.slug}`),
  ];
}

// ---- The Studio's list --------------------------------------------------------

export interface SampleRow {
  id: string;
  type: string;
  title: string;
  /** What is still the seed's, in plain words. */
  what: string;
}

/** Everything still holding the seed's words, for the "Still a sample" card on the Studio's Home. */
export function sampleRows(docs: {
  teachers?: TeacherWords[] | null;
  tiers?: Array<Record<string, any>> | null;
  terms?: Array<Record<string, any>> | null;
  events?: Array<Record<string, any>> | null;
  courses?: Array<Record<string, any>> | null;
  praise?: Array<Record<string, any>> | null;
}): SampleRow[] {
  const row = (d: any, type: string, title: unknown, what: string): SampleRow => ({
    id: bare(d._id),
    type,
    title: norm(title) || 'Untitled',
    what,
  });
  return [
    ...(docs.teachers ?? [])
      .filter(isSampleTeacher)
      .map((d) => row(d, 'facultyMember', d.name, `Teacher: ${teacherLeftovers(d).join(', ')}`)),
    ...(docs.tiers ?? [])
      .filter(isSampleTier)
      .map((d) => row(d, 'pricingTier', d.name, 'Price, summary and list')),
    ...(docs.terms ?? []).filter(isSampleTerm).map((d) => row(d, 'term', d.title, 'Term dates')),
    ...(docs.courses ?? [])
      .filter((d) => (d.offerings ?? []).some((o: any) => isSampleCourseTime(d._id, o?.schedule)))
      .map((d) => row(d, 'course', d.title, 'Meeting time')),
    ...(docs.events ?? [])
      .filter(isSampleEvent)
      .map((d) => row(d, 'event', d.title, 'When it meets')),
    ...(docs.praise ?? [])
      .filter(isSamplePraise)
      .map((d) => row(d, 'testimonial', d.name, 'Quote (not shown on the website)')),
  ];
}

// ---- The FAQ's price sentence -------------------------------------------------

/** The seeded answer that quotes the made-up prices (scripts/seed-editability.mjs). */
export const SEED_FAQ_PRICES =
  'Most courses are $195, or $95 to audit. A full certificate track is $1,400.';

/** Takes the answer as Portable Text or a string. */
export function isSampleAnswer(answer: unknown): boolean {
  const text = Array.isArray(answer)
    ? answer.map((b: any) => (b?.children ?? []).map((c: any) => c?.text ?? '').join('')).join(' ')
    : answer;
  return norm(text).includes(SEED_FAQ_PRICES);
}
