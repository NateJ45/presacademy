// Safe to edit by hand
// =============================================================================
// The Site Guide: its sections, its pages, and which page helps with what
// =============================================================================
// The guides are DATA in the repo, so nobody can delete one by accident and every
// future editor has them. The shared code draws them as a wiki (port card 242).
// How to write one, and every kind of block: docs/agent/studio-guides.md.
//
// The pages themselves, by section:
//   startGuides.ts    Start here; Every week
//   termGuides.ts     The term; Courses and people
//   pageGuides.ts     Pages; Menus and settings
//   studioGuides.ts   Publish and fix; The Studio itself
// Also here: site.ts (who to ask, the date checked), shots.ts (the pictures),
// outside.ts (names that belong to a phone, not the Studio).
//
// Every name in `backticks` is looked up in the Studio's own code by
// src/lib/guide-wording.test.ts, so a renamed button names each page to fix.
// =============================================================================

import type { BrandIconKey } from '../../lib/studio-icons';
import type { FieldGuideMap } from '../../lib/studio-kit';
import type { KitGuideBlock } from '../kit/guide/GuidePage';
import { pageGuides, settingsGuides } from './pageGuides.ts';
import { startGuides, weeklyGuides } from './startGuides.ts';
import { publishGuides, studioGuides } from './studioGuides.ts';
import { peopleGuides, termGuides } from './termGuides.ts';

export { SITE } from './site.ts';

export type DiyLevel = 'self' | 'ask' | 'mixed';

/** Every block a guide can hold: the list in src/lib/guide-wiki.ts. */
export type GuideBlock = KitGuideBlock;

/** The sections, in the order the contents list them. */
export const GUIDE_CATEGORIES = [
  'Start here',
  'Every week',
  'The term',
  'Courses and people',
  'Pages',
  'Menus and settings',
  'Publish and fix',
  'The Studio itself',
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface Guide {
  /** Its address. Never change one people use: add the old one to `was`. */
  slug: string;
  category: GuideCategory;
  title: string;
  /** A name from src/lib/studio-icons.ts, so a typo or an emoji is a compile error. */
  icon: BrandIconKey;
  lead: string;
  diy?: DiyLevel;
  /** The day somebody last followed this page in the Studio, "2026-12-19". */
  checked?: string;
  /** A second level inside a long section. */
  group?: string;
  /** Old addresses, or guides joined into this one: their links open it. */
  was?: string[];
  /** How long the job takes: "About 5 minutes". */
  takes?: string;
  cost?: string;
  /** Things to have ready before starting. */
  ready?: string[];
  body: GuideBlock[];
}

export const guides: Guide[] = [
  ...startGuides,
  ...weeklyGuides,
  ...termGuides,
  ...peopleGuides,
  ...pageGuides,
  ...settingsGuides,
  ...publishGuides,
  ...studioGuides,
];

/** The short list under "Start here" on the guide's first page (kit.config.ts). */
export const GUIDE_START = ['start-here', 'find-your-way', 'quick-update', 'edit-page', 'new-term'];

/**
 * "How to" beside a field (kit.config.ts guide.forField, card 134): the guide, and the
 * heading it opens at. Only the fields staff most often get wrong.
 */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    // A course's terms: the offering is where dates, seats and waitlists live.
    offerings: { guide: 'course-schedule', section: 'Set when it runs' },
    // The hand-set seats that win over the offering (Quick update's seats job).
    seatsNow: { guide: 'seats', section: 'When a new term opens' },
    // The enrollment reminder reads this date; a wrong one shows a wrong deadline.
    registrationDeadline: { guide: 'terms', section: 'Add a term' },
    // The cover's code and question are easy to over-fill.
    courseCode: { guide: 'course-cover', section: 'Design its cover' },
    centralQuestion: { guide: 'course-cover', section: 'Design its cover' },
    priceTier: { guide: 'course-price', section: 'Set the cost' },
    // Recurring or one-time decides whether an event drops off after it passes.
    eventType: { guide: 'post-event', section: 'Add an event' },
    seoTitle: { guide: 'search-sharing', section: 'The four boxes' },
    seoDescription: { guide: 'search-sharing', section: 'The four boxes' },
  },
};

/**
 * Which guides "Help for this page" shows for each kind of document (kit.config.ts
 * guide.forType, card 110). '*' is for anything not listed.
 */
export const GUIDES_FOR_TYPE: Record<string, string[]> = {
  '*': ['edit-page', 'sections', 'before-you-publish'],
  page: ['new-page', 'sections', 'share-a-preview', 'archive-a-page', 'rename-a-page'],
  homePage: ['home-page-sections', 'sections', 'search-sharing'],
  faqPage: ['faqs', 'edit-page', 'sections'],
  course: [
    'courses',
    'course-schedule',
    'course-cover',
    'course-price',
    'seats',
    'feature-a-course',
  ],
  track: ['tracks', 'courses'],
  term: ['terms', 'new-term', 'enrollment', 'end-of-term'],
  facultyMember: ['faculty', 'faculty-introduction', 'photos'],
  teachingArea: ['teaching-areas'],
  pricingTier: ['pricing', 'course-price'],
  pricingPage: ['pricing', 'edit-page', 'sections'],
  event: ['post-event', 'repeating-events', 'change-an-event'],
  eventsPage: ['post-event', 'edit-page', 'sections'],
  announcement: ['announcements', 'cancel-a-class', 'schedule-a-publish'],
  testimonial: ['testimonials', 'photos'],
  faqItem: ['faqs'],
  faqCategory: ['faqs'],
  form: ['forms', 'messages'],
  siteSettings: ['top-menu', 'footer', 'header-button', 'office-hours', 'newsletter'],
  redirect: ['redirects', 'rename-a-page'],
  sectionPreset: ['saved-sections'],
};
