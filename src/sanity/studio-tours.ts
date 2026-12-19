// Safe to edit by hand
// =============================================================================
// The Academy's Studio tours, welcome and "What's new" (PORTS.md card 137)
// =============================================================================
// Plain data, kept out of kit.config.ts so src/lib/studio-tour.test.ts can read
// it in bare Node and catch a typo (a welcome naming a tour that is not there,
// an em-dash, a date that is not a date). kit.config.ts passes these on as
// `tours`, `welcome` and `whatsNew`. Jobs and roles: docs/agent/studio-plan.md.
//
// How each tour is reached:
//   - 'first-run' by itself the first time, then "Show me around" on Home and
//     in the Site Guide;
//   - a tour with `tool` is that screen's "How this screen works" button
//     (Home, Quick update, the Site Guide, New term);
//   - a What's new entry may name a tour to start from the modal.
//
// Each stop's `anchor` is what gets the spotlight: a kit hook ('home-banner',
// 'quick-list'), a Quick update tile ('quick:seats', the form's id in
// kit.config.ts), a line of the side menu ('tool-quick-update') or a hook of the
// site's own ('home-term', 'term-setup-card'). No anchor, or one not on screen: the popover sits
// in the middle. Full list: docs/agent/studio-kit.md, "Spotlight tours".
//
// The words follow the Site Guide: US spelling, plain, warm, no em-dashes.
// =============================================================================

import type { TourDef, WelcomeConfig, WhatsNewEntry } from '../lib/studio-tour.ts';

export const TOURS: TourDef[] = [
  {
    id: 'first-run',
    title: 'A quick tour',
    firstRun: true,
    steps: [
      {
        anchor: 'home-banner',
        title: 'This is Home',
        short: 'Home',
        meaning: 'home',
        body: 'Home opens first every time. It shows the term you are working on, what needs you, and whether your last change is on the website yet.',
      },
      {
        anchor: 'home-term',
        title: 'The term, like a contents page',
        short: 'The term',
        meaning: 'times',
        body: 'The term taking enrollment, or the next one to begin, with its dates and its courses. Click a course to open it.',
      },
      {
        anchor: 'home-this-week',
        title: 'This week',
        short: 'This week',
        meaning: 'step',
        body: 'The jobs that come round every week. Most tick themselves when the website shows they are done. You tick the others.',
      },
      {
        anchor: 'tool-quick-update',
        title: 'Quick update, for your phone',
        short: 'Quick update',
        meaning: 'quickUpdate',
        body: 'Mark a course full, put up a notice, remind people enrollment closes or move a class, in a few taps. These go on the website straight away.',
      },
      {
        anchor: 'tool-structure',
        title: 'Content is where you edit',
        short: 'Content',
        meaning: 'content',
        body: 'Every list and page in one place. The ones you change most have their own line in this menu.',
      },
      {
        anchor: 'tool-term-setup',
        title: 'A new term has its own checklist',
        short: 'New term',
        meaning: 'times',
        body: 'New term walks the start of every term in order and says which steps are set and which are still to do.',
      },
      {
        title: 'Nothing is public until you press Publish',
        short: 'Publish',
        meaning: 'publishing',
        body: 'What you change stays private until you press Publish, at the top right of whatever you are editing. The website follows in a few minutes. Quick update is the exception: its button puts it up straight away.',
      },
      {
        anchor: 'home-help',
        title: 'Help is always one click away',
        short: 'Help',
        meaning: 'help',
        body: 'The Site Guide has a short page for every job. "Show me around" here brings this tour back.',
      },
    ],
  },
  {
    id: 'home',
    title: 'How this screen works',
    tool: 'home',
    steps: [
      {
        anchor: 'home-quick-actions',
        title: 'The jobs you do most',
        meaning: 'post',
        body: 'These buttons go straight to the everyday jobs: a full course, a notice, an event, a new course, a new term.',
      },
      {
        anchor: 'home-term',
        title: 'The term',
        meaning: 'times',
        body: 'The term taking enrollment, or the next one to begin. Each course on it says Open, Waitlist or Full, as the website does.',
      },
      {
        anchor: 'home-fix-it',
        title: 'Needs you',
        meaning: 'checkup',
        body: 'Drafts you have not published, and things the Checkup found. The button on a row opens the right place.',
      },
      {
        anchor: 'home-this-week',
        title: 'This week',
        meaning: 'step',
        body: 'The jobs that come round every week. Most tick themselves; you tick the others. The list starts again on Monday.',
      },
      {
        anchor: 'home-is-it-live',
        title: 'Your website',
        meaning: 'publishing',
        body: 'After you publish, this says when the website has caught up, usually within a few minutes.',
      },
      {
        anchor: 'home-coming-up',
        title: 'Coming up',
        meaning: 'times',
        body: 'The next events, term dates, notices about to come down, and anything set to publish by itself.',
      },
      {
        anchor: 'home-recent',
        title: 'Recent edits',
        meaning: 'document',
        body: 'The last things anyone changed, newest first. Click one to open it again.',
      },
      {
        anchor: 'home-visitors',
        title: 'Visitors',
        meaning: 'people',
        body: 'How many people came this week and what they read. The Report has the whole month.',
      },
    ],
  },
  {
    id: 'quick-update',
    title: 'How this screen works',
    tool: 'quick-update',
    steps: [
      {
        anchor: 'quick-list',
        title: 'One job per button',
        meaning: 'post',
        body: 'Pick a job, fill in a few boxes and press the button at the bottom. Each one says what it did when it is finished.',
      },
      {
        anchor: 'quick:seats',
        title: 'Mark a course full or waitlisted',
        meaning: 'people',
        body: 'Pick the course, then Open, Waitlist or Full. The course card on the website changes in a few minutes.',
      },
      {
        anchor: 'quick:enrollment-reminder',
        title: 'Remind people enrollment closes',
        meaning: 'form',
        body: 'Writes the notice for you from the next term and its Apply by date. It comes down by itself.',
      },
      {
        anchor: 'quick:class-change',
        title: 'Cancel or move a class',
        meaning: 'times',
        body: 'A red notice across every page for a day or two. Email the class as well.',
      },
      {
        anchor: 'quick:term-status',
        title: 'Open or close enrollment',
        meaning: 'times',
        body: 'Set where a term is: Upcoming, Registration open, In session or Closed. The notices and dates follow.',
      },
    ],
  },
  {
    id: 'guide',
    title: 'How this screen works',
    tool: 'guide',
    steps: [
      {
        anchor: 'guide-index',
        title: 'Find a page',
        meaning: 'guide',
        body: 'Type any word to search every page, or open a section to see what is in it.',
      },
      {
        title: 'One job to a page',
        meaning: 'document',
        body: 'Each page says what to do first. Take me there opens the right place in the Studio, a line that folds open holds the detail, and you can print any page.',
      },
    ],
  },
  {
    id: 'term-setup',
    title: 'How this screen works',
    tool: 'term-setup',
    steps: [
      {
        anchor: 'term-setup-card',
        title: 'The start of every term, in order',
        meaning: 'times',
        body: 'Each card is one step. Click it to go to the right place, make the change and publish.',
      },
      {
        title: 'It reads the website each time',
        meaning: 'step',
        body: 'Come back after publishing and press Check again. Each step says Set, Check or To do, so you can stop halfway and pick up later.',
      },
    ],
  },
];

export const WELCOME: WelcomeConfig = {
  title: 'Welcome to the Academy’s website',
  body: 'This is where the website is kept up to date: notices, events, terms and courses. You cannot break anything by looking around. Nothing is public until you press Publish, and almost everything can be undone.',
  points: [
    'Home shows what needs doing this week.',
    'Quick update has the short jobs, made for a phone.',
    'The Site Guide explains every job, step by step.',
  ],
};

export const WHATS_NEW: WhatsNewEntry[] = [
  {
    date: '2026-12-19',
    title: 'A new Site Guide',
    items: [
      'Every page is rewritten for the new Studio, one job to a page.',
      'Search it by any word, or from the search box at the top of the Studio.',
      'The common problems, and how to fix them, are together in one place.',
      'In Live preview you can add a page to the top menu, or take it out.',
    ],
    tour: 'guide',
  },
  {
    date: '2026-12-19',
    title: 'The Studio has a new look',
    items: [
      'Everything is in one menu down the side, in groups: the term, the school, the website, the office.',
      'Home opens on the term, with each course marked Open, Waitlist or Full.',
      'Courses, terms, events, faculty and notices open as tables you can search and sort.',
      'When you edit, dates, pictures and settings sit in cards beside the words, with a list of what is left to do before you publish.',
    ],
    tour: 'first-run',
  },
  {
    date: '2026-10-19',
    title: 'Quick update does more',
    items: [
      'Mark a course full or waitlisted from your phone.',
      'Change an event’s time or place, and open or close enrollment for a term.',
      'Answer messages is one tap away, and holiday and summer break notices appear in their season.',
      'Home’s This week also watches enrollment notices and seats.',
    ],
    tour: 'quick-update',
  },
  {
    date: '2026-10-19',
    title: 'Tours of the Studio',
    items: [
      'Show me around, on Home and in the Site Guide, walks you through the editor.',
      'How this screen works explains the screen you are on.',
    ],
    tour: 'first-run',
  },
];
