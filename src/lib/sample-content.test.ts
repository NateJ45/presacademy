// The sample rule, both ways (sample-content.ts): the seed's words are marked,
// real words are not, and every string in the table is really in the seed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  SEED_COURSE_TIMES,
  SEED_EVENTS,
  SEED_FAQ_PRICES,
  SEED_PORTRAITS,
  SEED_PRAISE,
  SEED_PRICE_NOTE,
  SEED_TEACHERS,
  SEED_TERMS,
  SEED_TIERS,
  isSampleAnswer,
  isSampleEvent,
  isSamplePraise,
  isSampleTeacher,
  isSampleTerm,
  isSampleTier,
  markCourse,
  markTeacher,
  realTeacherCount,
  samplePagePaths,
  sampleRows,
  teacherLeftovers,
  type TeacherWords,
} from './sample-content.ts';

const read = (file: string) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf-8');
// The seed's source with its escapes undone, so an apostrophe compares as typed.
const seed = [read('scripts/seed-school-content.mjs'), read('scripts/seed-editability.mjs')]
  .join('\n')
  .replace(/\\(['"])/g, '$1');

test('every sample string is really in the seed scripts', () => {
  const strings = [
    ...SEED_TEACHERS.flatMap((t) => [
      t.name,
      ...t.bio,
      t.humanLine,
      t.yearsTeaching,
      ...t.degrees.flat(),
      ...t.publications,
      ...t.affiliations.flat(),
    ]),
    ...SEED_PRAISE.flatMap((p) => [p.quote, p.name, p.role, p.city]),
    ...SEED_TIERS.flatMap((t) => [String(t.amount), t.summary, ...t.includes]),
    SEED_PRICE_NOTE,
    SEED_FAQ_PRICES,
    ...SEED_TERMS.flat(),
    ...Object.values(SEED_COURSE_TIMES),
    ...SEED_EVENTS.flatMap((e) => [e.title, e.when]),
  ];
  for (const s of strings) assert.ok(seed.includes(s), `not in the seed: ${s}`);
  assert.equal(SEED_PORTRAITS.length, SEED_TEACHERS.length);
});

const seeded = (i: number): TeacherWords => {
  const t = SEED_TEACHERS[i];
  return {
    _id: t.id,
    name: t.name,
    bio: t.bio.join('\n\n'),
    humanLine: t.humanLine,
    yearsTeaching: t.yearsTeaching,
    degrees: t.degrees.map(([degree, institution, year]) => ({ degree, institution, year })),
    publications: t.publications.map((title) => ({ title })),
    affiliations: t.affiliations.map(([role, organization]) => ({ role, organization })),
  };
};
// Stand-in words for "somebody typed the real ones".
const typed: TeacherWords = {
  _id: SEED_TEACHERS[0].id,
  name: 'Typed Name',
  bio: 'A biography typed in the Studio.',
  humanLine: 'A line typed in the Studio.',
  yearsTeaching: 'Typed years',
  degrees: [{ degree: 'Typed degree', institution: 'Typed school', year: '1999' }],
  publications: [],
  affiliations: [],
};

test('a seeded teacher is a sample; real words are not', () => {
  assert.ok(isSampleTeacher(seeded(0)));
  assert.ok(isSampleTeacher({ ...seeded(0), _id: `drafts.${SEED_TEACHERS[0].id}` }));
  assert.equal(isSampleTeacher(typed), false);
  assert.equal(isSampleTeacher({ _id: 'someone-new', name: 'Typed Name' }), false);
});

test('the bar counts only teachers the school has typed in', () => {
  const sample = { seed: { _id: SEED_TEACHERS[0].id, name: SEED_TEACHERS[0].name } };
  const real = {
    seed: { _id: SEED_TEACHERS[0].id, name: 'Ann Example', bio: 'Typed by the school.' },
  };
  assert.equal(realTeacherCount([sample, sample]), 0);
  assert.equal(realTeacherCount([sample, real, null]), 1);
  assert.equal(realTeacherCount(null), 0);
});

test('a half-edited teacher stays a sample and says what is left', () => {
  const half = { ...typed, degrees: seeded(0).degrees };
  assert.deepEqual(teacherLeftovers(half), ['degrees']);
});

test('invisible preview characters do not clear the mark', () => {
  assert.ok(isSampleTeacher({ ...typed, humanLine: `\u200B${SEED_TEACHERS[0].humanLine}\u200C` }));
});

test('a seeded portrait never shows', () => {
  const photo = { asset: { _id: SEED_PORTRAITS[0] } };
  assert.equal(markTeacher({ seed: typed, photo }).photo, null);
  const own = { asset: { _id: 'image-typed-600x600-jpg' } };
  assert.equal(markTeacher({ seed: typed, photo: own }).photo, own);
});

test('seeded praise is praise nobody gave', () => {
  const [p] = SEED_PRAISE;
  assert.ok(isSamplePraise(p));
  assert.ok(isSamplePraise({ ...p, quote: 'A different line, same made-up person.' }));
  assert.equal(
    isSamplePraise({ quote: 'Words somebody said.', name: 'Typed Name', role: 'Typed' }),
    false,
  );
});

test('a price, term or event changes back as soon as it is edited', () => {
  const tier = { ...SEED_TIERS[0] };
  assert.ok(isSampleTier(tier));
  assert.equal(isSampleTier({ ...tier, amount: tier.amount + 1 }), false);
  assert.equal(isSampleTier({ ...tier, summary: 'Typed summary.' }), false);

  const [startDate, endDate, registrationDeadline] = SEED_TERMS[1];
  const term = { startDate, endDate, registrationDeadline };
  assert.ok(isSampleTerm(term));
  assert.equal(isSampleTerm({ ...term, startDate: '2027-02-02' }), false);

  const event = { title: SEED_EVENTS[0].title, scheduleLabel: SEED_EVENTS[0].when };
  assert.ok(isSampleEvent(event));
  assert.equal(isSampleEvent({ ...event, scheduleLabel: 'Typed day' }), false);
  assert.equal(isSampleEvent({ ...event, start: '2027-03-01T19:00:00Z' }), false);
});

test('a course says which of its teacher, price and cohort are samples', () => {
  const [startDate, endDate, registrationDeadline] = SEED_TERMS[1];
  const course = markCourse({
    _id: 'course.bible-one-story',
    instructors: [{ seed: seeded(0) }, { seed: typed }],
    priceTier: { ...SEED_TIERS[0] },
    nextOffering: {
      schedule: 'Typed time',
      term: { startDate, endDate, registrationDeadline },
    },
  }) as any;
  assert.deepEqual(
    course.instructors.map((i: any) => i.sample),
    [true, false],
  );
  assert.equal(course.samplePrice, true);
  assert.equal(course.nextOffering.sample, true);
});

test('only pages made of samples leave the sitemap, and they come back', () => {
  const teachers = SEED_TEACHERS.map((t, i) => ({ ...seeded(i), slug: t.id.split('.')[1] }));
  const all = samplePagePaths({ teachers, tiers: SEED_TIERS });
  assert.equal(all.length, SEED_TEACHERS.length + 2);
  assert.ok(all.includes('/faculty') && all.includes('/pricing'));

  const one = samplePagePaths({
    teachers: [{ ...typed, slug: 'typed' }, ...teachers.slice(1)],
    tiers: [{ ...SEED_TIERS[0], amount: 1 }, SEED_TIERS[1]],
  });
  assert.equal(one.includes('/faculty'), false);
  assert.equal(one.includes('/faculty/typed'), false);
  assert.equal(one.includes('/pricing'), false);
  assert.deepEqual(samplePagePaths({}), []);
});

test('the Studio list empties as the real words arrive', () => {
  assert.equal(sampleRows({ teachers: [seeded(0)], praise: [SEED_PRAISE[0]] }).length, 2);
  assert.deepEqual(sampleRows({ teachers: [typed] }), []);
});

test('an answer quoting the seeded prices is a sample until it is rewritten', () => {
  const block = (text: string) => [{ children: [{ text }] }];
  assert.ok(isSampleAnswer(block(`${SEED_FAQ_PRICES} See the Pricing page.`)));
  assert.equal(isSampleAnswer(block('Typed answer about cost.')), false);
});
