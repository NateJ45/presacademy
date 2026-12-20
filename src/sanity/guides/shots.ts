// Safe to edit by hand
// =============================================================================
// This site's pictures of the Studio for the Site Guide (PORTS.md card 130)
// =============================================================================
// A guide asks for a picture by KEY, so the guide text stays the same on every
// site while each site draws its own screenshots:
//
//     { kind: 'shot', key: 'publish-button' }          // in guides/content.ts
//
// and this file says what that key shows on THIS site: the image in
// public/guide-shots/ and the marks laid over it. A key with no entry here
// falls back to the wireframe drawing (public/guide-shots/example-editor.svg),
// so a guide never shows a hole. Adding a capture is: save a WebP under
// public/guide-shots/ (crop to the useful part, cover any avatar or personal
// name, under about 150 KB), add its entry below, and the guide picks it up.
//
// Positions are PERCENT of the picture, so a recapture at another size keeps
// its marks. To place one from a capture, divide the pixel position inside the
// cropped image by its width or height and multiply by 100. See
// docs/agent/studio-kit.md ("Real captures in the guides") for the recipe, and
// src/lib/guide-shots.test.ts for what is checked (the file exists, the alt text
// is there, the marks sit inside the picture).
//
// Shape of an entry: GuideShotData in src/lib/studio-look.ts.
// =============================================================================

import type { GuideShotData } from '../../lib/studio-look.ts';

// Captured 2026-12-19 (Home 2026-12-20) from the kit harness (/kit-harness/studio/) against the local dev
// server, with every Sanity request answered by sample data, so no real document or person
// is in any picture; the navbar (and its account avatar) is cropped off. The captures are
// in tools/guide-shots/shots.json (docs/agent/studio-pictures.md).
export const GUIDE_SHOTS: Record<string, GuideShotData> = {
  'home-top': {
    src: '/guide-shots/home-top.webp',
    alt: 'Home in the Studio: the menu down the left, a search box and a green New button along the top, and the next term with its courses in the middle.',
    width: 1280,
    height: 535,
    marks: [
      {
        kind: 'stone',
        x: 17,
        y: 17,
        label: 'The menu. Every list and tool is here.',
      },
      {
        kind: 'stone',
        x: 66.3,
        y: 4.5,
        label: 'Type part of a name to jump straight to it.',
      },
      {
        kind: 'stone',
        x: 94.8,
        y: 8.5,
        label: 'New adds a course, an event, a notice and more.',
      },
      {
        kind: 'stone',
        x: 83,
        y: 11.4,
        label: 'Whether the website has caught up with what you published.',
      },
    ],
  },
  'offering-status': {
    src: '/guide-shots/offering-status.webp',
    alt: 'A course offering open in the editor: Term, Schedule, Number of sessions and Seats note, with the Status choice at the bottom: Open, Waitlist or Closed.',
    width: 666,
    height: 846,
    marks: [
      {
        kind: 'ring',
        x: 4.6,
        y: 78.8,
        w: 88.7,
        h: 17.6,
      },
      {
        kind: 'stone',
        x: 94.2,
        y: 78.4,
        label: 'Set the Status for this term here.',
      },
    ],
  },
  'quick-update-tiles': {
    src: '/guide-shots/quick-update-tiles.webp',
    alt: 'Quick update on a phone: big buttons for Put up a notice, Remind people enrollment closes, Mark a course full or waitlisted, Cancel or move a class, Change the office hours for a day, Add an info session or event, Change an event time or place, and Open or close enrollment for a term.',
    width: 544,
    height: 1052,
    marks: [
      {
        kind: 'ring',
        x: 2.2,
        y: 25.2,
        w: 95.6,
        h: 11.5,
      },
      {
        kind: 'stone',
        x: 96,
        y: 25,
        label: 'Mark a course full or waitlisted: pick it, then Open, Waitlist or Full.',
      },
    ],
  },
  'seats-form': {
    src: '/guide-shots/seats-form.webp',
    alt: 'The Mark a course full or waitlisted form on a phone: a Seats right now choice, a box for a short note, and the Save the seats button.',
    width: 560,
    height: 600,
    marks: [
      {
        kind: 'ring',
        x: 3.6,
        y: 49.4,
        w: 92.8,
        h: 8.2,
      },
      {
        kind: 'stone',
        x: 96,
        y: 49.4,
        label: 'Open, Waitlist or Full.',
      },
      {
        kind: 'stone',
        x: 96,
        y: 84.5,
        label: 'Changes the course on the website straight away.',
      },
    ],
  },
  'quick-update-reminder': {
    src: '/guide-shots/quick-update-reminder.webp',
    alt: 'The Remind people enrollment closes form on a phone: an optional box for your own words, an optional last day, and the Put the reminder up button.',
    width: 560,
    height: 690,
    marks: [
      {
        kind: 'stone',
        x: 96,
        y: 46,
        label: 'Leave it empty and the words come from the next term.',
      },
      {
        kind: 'stone',
        x: 96,
        y: 76.4,
        label: 'Leave it empty and it shows until the Apply by date.',
      },
      {
        kind: 'ring',
        x: 3.6,
        y: 89,
        w: 92.8,
        h: 7.4,
      },
      {
        kind: 'stone',
        x: 96,
        y: 89,
        label: 'Puts it across every page, linking to Get started.',
      },
    ],
  },
  'term-editor': {
    src: '/guide-shots/term-editor.webp',
    alt: 'A term open in the editor: its name on the left, and on the right its Status, its Slug, and the dates it begins, ends, opens and closes for applications.',
    width: 1023,
    height: 1101,
    marks: [
      {
        kind: 'stone',
        x: 96.5,
        y: 16,
        label: 'Where the term is now: Upcoming, Registration open, In session or Closed.',
      },
      {
        kind: 'ring',
        x: 60.9,
        y: 59.2,
        w: 37.2,
        h: 38,
      },
      {
        kind: 'stone',
        x: 96.5,
        y: 59.2,
        label: 'The dates the whole website reads.',
      },
    ],
  },
  'new-term-tool': {
    src: '/guide-shots/new-term-tool.webp',
    alt: 'The New term tool: a checklist in groups, The term itself, The catalog and Tell people, each card marked To do, Check or Set, with a link to the place to change it.',
    width: 710,
    height: 925,
    marks: [
      {
        kind: 'ring',
        x: 2.7,
        y: 38.2,
        w: 47,
        h: 12.3,
      },
      {
        kind: 'stone',
        x: 49.7,
        y: 37.8,
        label: 'Start here: the term itself, its dates and its Apply by.',
      },
      {
        kind: 'stone',
        x: 17.6,
        y: 28.7,
        label: 'Check again reads the website afresh after you publish.',
      },
      {
        kind: 'stone',
        x: 22,
        y: 76.1,
        label: 'Each card opens the right place to make the change.',
      },
    ],
  },
};
