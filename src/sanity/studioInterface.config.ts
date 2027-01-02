// Safe to edit by hand
// =============================================================================
// The Academy's Studio interface
// =============================================================================
// NOT PORTABLE. What the shared frame (src/sanity/interface/) shows here: the menu's
// groups, Home, the tables, the editor's cards and "Ready to publish". Every key is
// explained in src/lib/studio-interface.ts and docs/agent/studio-interface.md; why this
// site looks the way it does is docs/agent/studio-design.md (the contents page of a
// printed term issue). The details the keys cannot say are in studioInterface.css.
//
// Desk ids ('catalog;course') come from src/sanity/structure.ts.
// =============================================================================
import { AddDocumentIcon } from '@sanity/icons/AddDocument';
import { BellIcon } from '@sanity/icons/Bell';
import { BookIcon } from '@sanity/icons/Book';
import { CalendarIcon } from '@sanity/icons/Calendar';
import { ClockIcon } from '@sanity/icons/Clock';
import { CommentIcon } from '@sanity/icons/Comment';
import { DocumentsIcon } from '@sanity/icons/Documents';
import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { HelpCircleIcon } from '@sanity/icons/HelpCircle';
import { StackIcon } from '@sanity/icons/Stack';
import { TagIcon } from '@sanity/icons/Tag';
import { UsersIcon } from '@sanity/icons/Users';
import { WarningOutlineIcon } from '@sanity/icons/WarningOutline';
import { site } from '../data/site';
import type { StudioInterfaceConfig } from '../lib/studio-interface';
import { largeArtFrom } from '../lib/studio-large-art';
import { ComingUpCard, TermCard } from './components/AcademyHome';
import { AcademyMasthead } from './components/AcademyMasthead';
import { SampleCard } from './components/SampleCard';

const SEO = ['seoTitle', 'seoDescription', 'seoImage', 'hideFromSearch'];

/** Archived documents keep to Trash and "Archived and older deleted items", as in the desk's lists. */
const KEPT = 'archived != true';
/** Today as "YYYY-MM-DD", for comparing with a term's plain dates in GROQ. */
const TODAY = 'string::split(string(now()), "T")[0]';
/** The terms being worked on: open for enrollment or in session, else the next to begin. */
const RUNNING = '*[_type == "term" && status in ["open", "inSession"]]._id';
const NEXT = `*[_type == "term" && status != "closed" && startDate >= ${TODAY}] | order(startDate asc)[0]._id`;
const ON_THIS_TERM = `coalesce(count(offerings[term._ref in ${RUNNING} || (count(${RUNNING}) == 0 && term._ref == ${NEXT})]), 0) > 0`;

/** An event whose last hour has passed. One with no date, or a recurring one, is never over. */
const EVENT_OVER =
  'eventType != "recurring" && defined(start) && dateTime(coalesce(end, start)) < dateTime(now())';

const GOOGLE = (one: string, fallback?: string) =>
  ({
    field: 'seoDescription',
    kind: 'google',
    what: `the ${one}'s Google description`,
    ...(fallback ? { fallback } : {}),
  }) as const;

export const studioInterfaceConfig: StudioInterfaceConfig = {
  timeZone: site.timeZone,

  // The large drawings (starter card 249): one on Home's greeting, an empty list, a first step and a
  // finished job. Courses and terms have one of their own for when their list is empty. The files are
  // made outside this repo, so do not edit them here; the rules are docs/agent/studio-design.md.
  largeArt: largeArtFrom('/studio-art/large', undefined, { course: 'edit', term: 'term' }),

  // ---------------------------------------------------------------------------
  // The menu: a contents page on cream paper, the nameplate at its head
  // ---------------------------------------------------------------------------
  menu: {
    treatment: 'light',
    marker: 'bar',
    headings: 'plain',
    density: 'compact',
    width: 256,
    brand: AcademyMasthead,
    markShape: 'plain',
    groups: [
      // Messages sits here, not with the office: answering them is the first job of the day.
      { title: '', tools: ['home', 'quick-update', 'messages'] },
      {
        title: 'The term',
        tools: [
          { title: 'Terms', to: { pane: 'catalog;term' }, icon: ClockIcon },
          { title: 'Courses', to: { pane: 'catalog;course' }, icon: BookIcon },
          { title: 'Events', to: { pane: 'event' }, icon: CalendarIcon },
          'term-setup',
        ],
      },
      {
        title: 'The school',
        tools: [
          { title: 'Faculty', to: { pane: 'facultyMember' }, icon: UsersIcon },
          { title: 'Tracks', to: { pane: 'catalog;track' }, icon: StackIcon },
          { title: 'Teaching areas', to: { pane: 'catalog;teachingArea' }, icon: TagIcon },
          { title: 'Pricing tiers', to: { pane: 'catalog;pricingTier' }, icon: TagIcon },
          { title: 'Testimonials', to: { pane: 'content;testimonial' }, icon: CommentIcon },
        ],
      },
      {
        title: 'The website',
        tools: [
          { title: 'Pages', to: { pane: 'pages' }, icon: DocumentsIcon },
          'presentation',
          { title: 'Notices', to: { pane: 'content;announcement' }, icon: BellIcon },
          { title: 'Questions', to: { pane: 'content;faqItem' }, icon: HelpCircleIcon },
          { title: 'Forms', to: { pane: 'content;form' }, icon: EnvelopeIcon },
          'media',
          'structure',
        ],
      },
      { title: 'The office', tools: ['checkup', 'report'] },
    ],
    hints: {
      structure: 'Every list and page on the website, Site Settings and the Trash',
      'term-setup': 'The start-of-term checklist, in order',
    },
    // Every list has a row of its own above, so Content does not repeat them.
    lists: 'open',
    listItems: [],
    recent: 4,
  },

  // ---------------------------------------------------------------------------
  // Home: the term first
  // ---------------------------------------------------------------------------
  home: {
    arrangement: 'split',
    greeting: 'plain',
    // The first column is the term card; studioInterface.css lets it span the page and puts
    // the other two side by side under it.
    cards: [
      [TermCard],
      ['needs', 'week'],
      ['website', SampleCard, ComingUpCard, 'recent', 'visitors'],
    ],
    actions: [
      {
        title: 'Mark a course full',
        detail: 'Open, waitlist or full, on the website in a minute.',
        target: { tool: 'quick-update' },
        icon: WarningOutlineIcon,
        main: true,
      },
      {
        title: 'Put up a notice',
        detail: 'A line across the top of every page, down again on the day you pick.',
        target: { tool: 'quick-update' },
        icon: BellIcon,
      },
      { title: 'Add an event', target: { create: 'event' }, icon: CalendarIcon },
      { title: 'Add a course', target: { create: 'course' }, icon: BookIcon },
      { title: 'Open a new term', target: { tool: 'term-setup' }, icon: ClockIcon },
    ],
  },

  // ---------------------------------------------------------------------------
  // Color and type: ink on paper, deep green, oxblood for what needs you
  // ---------------------------------------------------------------------------
  colors: {
    light: {
      rail: '#F7F1E1',
      railInk: '#1F1B18',
      railMark: '#7A2A2C',
      railEdge: '#DDD2B8',
      accent: '#33503F',
      accentDark: '#2A4233',
      onAccent: '#FFFFFF',
      link: '#33503F',
      ring: '#33503F',
    },
    dark: {
      card: '#2A2420',
      rail: '#171411',
      railInk: '#F1EAD9',
      railMark: '#E0A49B',
      railEdge: '#3A332C',
      accent: '#74A98A',
      accentDark: '#9CC6AC',
      onAccent: '#16211B',
      link: '#9CC6AC',
      ring: '#9CC6AC',
    },
    tones: {
      light: {
        ok: { fg: '#2A4233', bg: '#DDE6DA', bd: '#BECDBB' },
        warn: { fg: '#5E4312', bg: '#F3E4C3', bd: '#DFC68F' },
        alert: { fg: '#FFFFFF', bg: '#7A2A2C', bd: '#7A2A2C' },
        info: { fg: '#33434F', bg: '#DEE4E8', bd: '#C0CBD2' },
        quiet: { fg: '#51564F', bg: '#ECE9E1', bd: '#D6D1C4' },
        draft: { fg: '#7A2A2C', bg: '#FFFFFF', bd: '#D3ABA6' },
      },
      dark: {
        ok: { fg: '#CFE3D5', bg: '#2B4034', bd: '#456352' },
        warn: { fg: '#F0D9A8', bg: '#4A3A1C', bd: '#6E592F' },
        alert: { fg: '#2A1413', bg: '#E0A49B', bd: '#E0A49B' },
        info: { fg: '#D3DEE6', bg: '#33434F', bd: '#4D606E' },
        quiet: { fg: '#CFC6B6', bg: '#3A332C', bd: '#544B41' },
        draft: { fg: '#E0A49B', bg: '#2A1D1A', bd: '#6E423D' },
      },
    },
  },
  type: { corners: 4, buttonCorners: 999 },

  // ---------------------------------------------------------------------------
  // The lists
  // ---------------------------------------------------------------------------
  content: {
    homes: { catalog: 'course', content: 'announcement', pages: 'page' },
    overview: [
      'course',
      'term',
      'event',
      'facultyMember',
      'track',
      'announcement',
      'faqItem',
      'form',
      'page',
    ],
    newItems: [
      { type: 'course', title: 'Course' },
      { type: 'event', title: 'Event' },
      { type: 'announcement', title: 'Notice' },
      { type: 'facultyMember', title: 'Faculty member' },
      { type: 'testimonial', title: 'Testimonial' },
      // Through the list, because a page starts from one of the page templates.
      { title: 'Page', to: { pane: 'pages;page' }, icon: AddDocumentIcon },
      { type: 'term', title: 'Term' },
    ],
    collections: {
      // The add buttons are spelled out (newLabel), so the Site Guide's word check
      // (src/lib/guide-wording.test.ts) can find the names the guides use.
      track: { newLabel: 'New track' },
      faqItem: { newLabel: 'New question' },
      course: {
        title: 'Courses',
        one: 'course',
        newLabel: 'New course',
        explain: 'Every course the Academy teaches, and the terms it runs in.',
        tabs: [
          'all',
          { key: 'this-term', label: 'This term', filter: `${KEPT} && ${ON_THIS_TERM}` },
          { key: 'no-term', label: 'Not on a term', filter: `${KEPT} && !defined(offerings[0])` },
          'drafts',
        ],
        extraLabel: 'Runs in',
        hasThumb: true,
        groq: {
          title: 'select(defined(courseCode) => courseCode + "  " + title, title)',
          extra: 'array::join(offerings[].term->title, ", ")',
          // Its own picture, else the cover color someone chose. A color the site works out
          // by itself is not repeated here, so an empty square means "not chosen".
          thumb:
            'coalesce(coverImage.asset->url, select(defined(coverColor) => "/studio-art/cover-" + coverColor + ".svg"))',
        },
      },
      term: {
        title: 'Terms',
        one: 'term',
        newLabel: 'New term',
        explain: 'Each term, with its dates and the day applications close.',
        dateLabel: 'Dates',
        tabs: [
          'all',
          {
            key: 'ahead',
            label: 'Now and ahead',
            filter: `${KEPT} && status != "closed" && coalesce(endDate, startDate) >= ${TODAY}`,
          },
          {
            key: 'past',
            label: 'Past',
            filter: `${KEPT} && (status == "closed" || coalesce(endDate, startDate) < ${TODAY})`,
          },
        ],
        defaultSort: { key: 'date', dir: 'desc' },
        extraLabel: 'Stands at',
        endsAtField: null,
        groq: {
          extra:
            'select(status == "open" => "Registration open", status == "inSession" => "In session", status == "closed" => "Closed", "Upcoming")',
        },
      },
      event: {
        title: 'Events',
        one: 'event',
        newLabel: 'New event',
        explain: 'Information sessions, lectures, workshops and term starts.',
        // The tabs are the Academy's own, because an event with no date ("Monthly information
        // session") is an ongoing one: it belongs with what is coming, never with the past.
        tabs: [
          { key: 'ahead', label: 'Coming up', filter: `${KEPT} && !(${EVENT_OVER})` },
          { key: 'gone', label: 'Past', filter: `${KEPT} && ${EVENT_OVER}` },
          'drafts',
          'all',
        ],
        defaultTab: 'ahead',
        tabSort: {
          ahead: { key: 'date', dir: 'asc' },
          gone: { key: 'date', dir: 'desc' },
        },
        // No second column: the event's name needs the room.
        extraLabel: null,
      },
      facultyMember: {
        title: 'Faculty',
        one: 'faculty member',
        newLabel: 'New faculty member',
        noun: 'faculty',
        explain: 'Everyone who teaches. “Change the order” sets the order the site shows them in.',
        tabs: ['all', 'live', 'drafts'],
        extraLabel: 'Role',
        groq: { title: 'name', extra: 'title' },
      },
      announcement: {
        title: 'Notices',
        one: 'notice',
        newLabel: 'New notice',
        explain: 'A short line across the top of every page.',
        tabs: [
          'all',
          {
            key: 'up-now',
            label: 'Up now',
            filter: `${KEPT} && enabled == true && (!defined(startDate) || dateTime(startDate) <= dateTime(now())) && (!defined(endDate) || dateTime(endDate) > dateTime(now()))`,
          },
          {
            key: 'ended',
            label: 'Ended',
            filter: `${KEPT} && defined(endDate) && dateTime(endDate) <= dateTime(now())`,
          },
          'drafts',
        ],
        // The message is what people look for, so it gets the room.
        extraLabel: null,
        groq: { title: 'coalesce(message, title)' },
      },
      page: {
        title: 'Pages',
        one: 'page',
        explain: 'Pages you build yourself. The built-in ones are under “Built-in pages”.',
      },
    },
  },

  // ---------------------------------------------------------------------------
  // The editor: which fields sit in the side cards. A field not named stays on the left.
  // ---------------------------------------------------------------------------
  editor: {
    layouts: {
      course: {
        cards: {
          status: ['seatsNow', 'seatsNowNote'],
          web: ['slug'],
          image: ['coverImage'],
          organize: [
            'courseCode',
            'coverColor',
            'coverOrnament',
            'level',
            'teachingAreas',
            'instructors',
            'format',
            'location',
            'priceTier',
            'priceNote',
            'featured',
            'startHere',
            'displayOrder',
          ],
          google: SEO,
        },
      },
      term: {
        cards: {
          status: ['status'],
          web: ['slug'],
          organize: ['startDate', 'endDate', 'registrationOpens', 'registrationDeadline'],
        },
      },
      track: {
        cards: { web: ['slug'], organize: ['lengthNote', 'displayOrder'], google: SEO },
      },
      facultyMember: {
        cards: {
          web: ['slug'],
          image: ['photo'],
          organize: ['teachingAreas', 'email', 'displayOrder'],
          google: SEO,
        },
      },
      event: {
        cards: {
          web: ['slug'],
          image: ['image'],
          organize: [
            'eventType',
            'category',
            'audience',
            'start',
            'end',
            'allDay',
            'location',
            'cost',
            'featured',
            'featuredOnHome',
          ],
          google: SEO,
        },
      },
      announcement: {
        cards: { status: ['enabled'], organize: ['style', 'startDate', 'endDate'] },
      },
      testimonial: {
        cards: { image: ['photo'], organize: ['courseCompleted', 'featured', 'displayOrder'] },
      },
      page: {
        cards: { web: ['slug'], image: ['heroImage'], google: SEO },
      },
    },
  },

  // ---------------------------------------------------------------------------
  // "Ready to publish". Advice only: none of it stops Publish.
  // ---------------------------------------------------------------------------
  ready: {
    rules: {
      course: [
        { field: 'title', kind: 'filled', what: 'the course title' },
        { field: 'slug', kind: 'slug', what: 'the course' },
        { field: 'summary', kind: 'filled', what: 'the summary' },
        { field: 'centralQuestion', kind: 'filled', what: 'the central question' },
        {
          field: 'instructors',
          kind: 'filled',
          what: 'the teacher',
          todo: 'Say who teaches it',
          ok: 'It has a teacher',
        },
        {
          field: 'offerings',
          kind: 'filled',
          what: 'the term',
          todo: 'Put it on a term',
          detail: 'Under Offerings. Until then the course page cannot say when it runs.',
          ok: 'It is on a term',
        },
        GOOGLE('course', 'summary'),
      ],
      term: [
        { field: 'startDate', kind: 'filled', what: 'the first day' },
        { field: 'endDate', kind: 'filled', what: 'the last day' },
        {
          field: 'registrationDeadline',
          kind: 'filled',
          what: 'the Apply by date',
          detail: 'The line at the top of the website and Home here both read it.',
        },
      ],
      facultyMember: [
        { field: 'title', kind: 'filled', what: 'the role' },
        { field: 'photo', kind: 'filled', what: 'a photo' },
        { field: 'bio', kind: 'filled', what: 'the bio' },
      ],
      event: [
        { field: 'start', kind: 'filled', what: 'the day and time' },
        { field: 'location', kind: 'filled', what: 'the place' },
        { field: 'registrationUrl', kind: 'filled', what: 'a sign-up link' },
      ],
      announcement: [
        { field: 'message', kind: 'filled', what: 'the message' },
        {
          field: 'endDate',
          kind: 'filled',
          todo: 'Pick its last day',
          ok: 'It takes itself down',
          detail: 'Without one it stays up until someone switches it off.',
        },
      ],
      page: [
        { field: 'title', kind: 'filled', what: 'the page title' },
        { field: 'slug', kind: 'slug', what: 'the page' },
        { ...GOOGLE('page'), unless: 'hideFromSearch' },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // "Add a section"
  // ---------------------------------------------------------------------------
  // Which blocks are offered comes from the schema (PAGE_SECTION_MEMBERS in blocks.ts, which
  // leaves out HIDDEN_FROM_INSERT). Here: their pictures, and the Academy's own names where the
  // shared list would rename a block. Held by src/lib/studio-sections.test.ts.
  sections: {
    // Screenshots of this site's own sections (scripts/studio-thumbs.mjs).
    picture: (type) => `/studio-thumbs/${type}.jpg`,
    words: {
      hoursSection: {
        title: 'Office hours',
        use: 'When the office is open, filled in from the hours in Site Settings.',
      },
      contactCardSection: {
        title: 'Contact card',
        use: 'Email and phone, on a small card.',
      },
      noticeSection: {
        use: 'A cancelled class or a change of plans. It comes down by itself.',
      },
      timelineSection: { use: 'A term or a plan, step by step.' },
      letterSection: { use: 'A note from the director or a teacher, signed.' },
      accordionSection: {
        title: 'Fold-out questions and answers',
        use: 'Questions that open to show the answer, to keep a page short.',
      },
    },
  },

  // Nothing here needs a bell: new messages are counted beside Messages in the menu.
  bell: { hide: true },
};
