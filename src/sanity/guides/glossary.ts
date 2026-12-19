// Safe to edit by hand. How to write an entry: docs/agent/studio-guides.md, "The glossary".
// =============================================================================
// The Academy's own words, underlined in the Site Guide with their meaning on a card
// =============================================================================
// The words every Studio shares (draft, publish, slug and so on) are in the shared list.
// An entry here with the same word changes what it gives: the guide it links to, mostly.
// `means` fits a small card: one or two plain sentences, under 220 characters.
// =============================================================================

import type { GlossaryEntry } from '../../lib/guide-glossary.ts';

/** This site's own words. */
export const GLOSSARY: GlossaryEntry[] = [
  // ── Teaching ───────────────────────────────────────────────────────────────
  {
    word: 'Term',
    means: 'A season of teaching, like Fall or Spring. It holds the dates every course in it uses.',
    guide: 'terms',
  },
  {
    word: 'Offering',
    means:
      'One course running in one term, with its own schedule and seats. The same course can have an offering in every term.',
    also: ['cohort'],
    guide: 'course-schedule',
  },
  {
    word: 'Session',
    means: 'One meeting of a class, usually one a week. A course lists what each session covers.',
    guide: 'courses',
  },
  {
    word: 'Info session',
    means:
      'A free evening for people thinking about a course. It goes on the website as an event, with a sign-up link.',
    also: ['info night'],
    guide: 'post-event',
  },
  {
    word: 'Track',
    means: 'A few courses meant to be taken in order, with a page of their own on the website.',
    guide: 'tracks',
  },
  {
    word: 'Teaching area',
    means:
      'A subject, such as Scripture. It sorts both the courses and the teachers, and visitors use it to narrow a list.',
    guide: 'teaching-areas',
  },
  {
    word: 'Catalog',
    means: 'The Courses page: every published course, with buttons to narrow the list.',
    guide: 'courses',
  },
  {
    word: 'Instructor',
    means: 'The teacher of a course. You choose them on the course, never on their own profile.',
    guide: 'faculty',
  },
  {
    word: 'Course code',
    means:
      'A short label on a course cover: a few capital letters and three digits, like SCR 101. It is optional.',
    guide: 'course-cover',
  },
  {
    word: 'Cover',
    means:
      'The small book cover that stands for a course. The website draws it from the color, the shape and the question you choose.',
    more: 'It is not a photo. The Cover image box on a course is not shown on the website at the moment.',
    guide: 'course-cover',
    mark: false,
  },
  {
    word: 'Featured',
    means:
      'A switch that moves something to the front. Featured courses and testimonials can show on the home page.',
    guide: 'feature-a-course',
    mark: false,
  },

  // ── Enrollment and price ───────────────────────────────────────────────────
  {
    word: 'Enrollment status',
    means:
      'Where a term is: upcoming, registration open, in session or closed. You set it on the term.',
    guide: 'terms#What each status means',
  },
  {
    word: 'Registration open',
    means: 'The status that says people can enroll in a term now.',
    guide: 'terms#What each status means',
  },
  {
    word: 'Apply by',
    means:
      'The last day to apply for a term. The enrollment reminder reads it, so a wrong date here is a wrong date on the website.',
    guide: 'terms',
  },
  {
    word: 'Seats right now',
    means:
      'A setting on a course that says Open, Waitlist or Full. It wins over the status on the offering until you change or clear it.',
    guide: 'seats',
  },
  {
    word: 'Waitlist',
    means: 'The course is full, but people can still ask for a place in case one opens.',
    guide: 'seats',
  },
  {
    word: 'Price tier',
    means: 'A named price that many courses share. Change it once and every course on it follows.',
    also: ['pricing tier', 'price level'],
    guide: 'pricing',
  },
  {
    word: 'Audit',
    means: 'To sit in on a course and only listen.',
    also: ['listen-only'],
    guide: 'pricing',
  },

  // ── The website ────────────────────────────────────────────────────────────
  {
    word: 'Notice',
    means: 'A line across the top of every page, until the day you pick. Only one shows at a time.',
    guide: 'announcements',
  },
  {
    word: 'Reply card',
    means:
      'The three questions on the home page that end by suggesting a course. You write the questions and choose the course for each answer.',
    also: ['course finder'],
    guide: 'home-page-sections',
  },
  {
    word: 'Bulletin insert',
    means:
      'A sheet a church can print and put in its Sunday bulletin. The For pastors part of the home page offers it once you upload it.',
    guide: 'home-page-sections',
  },
  {
    word: 'Accent word',
    means:
      'One word in a heading that shows in color. Type the word exactly as it is in the heading.',
    guide: 'emphasize-words',
  },
  {
    word: 'Built-in page',
    means:
      'A page that always exists, such as Home, About or Courses. You can change what it says, but not copy or delete it.',
    guide: 'edit-page',
  },

  // ── Shared words, pointed at this guide's own pages ────────────────────────
  {
    word: 'Alt text',
    means:
      'One sentence saying what a photo shows, for people who cannot see it. Google reads it too.',
    guide: 'photos',
  },
  {
    word: 'Archive',
    means: 'To take a page off the website and keep every word of it, so you can bring it back.',
    guide: 'archive-a-page',
  },
  {
    word: 'Redirect',
    means: 'A forward: anyone who uses an old address is sent to the right page.',
    guide: 'redirects',
  },
  {
    word: 'Saved section',
    means: 'A section you have saved by name, ready to put on any page.',
    guide: 'saved-sections',
  },
  {
    word: 'Synced section',
    means:
      'A saved section that stays the same on every page that uses it. Change the saved one and they all follow.',
    guide: 'saved-sections',
  },
  {
    word: 'Slug',
    means:
      'The end of a web address. A page with the slug about is at /about. Press Generate and the Studio makes one from the title.',
    more: 'A few boxes are still called Slug, on a term or a teaching area for example. Those have no page of their own; the name is used behind the scenes.',
    guide: 'rename-a-page',
  },
];

/** Shared words this Studio has no use for, by `word`. */
export const GLOSSARY_LEAVE_OUT: string[] = ['Banner message', 'Popup', 'Short link'];
