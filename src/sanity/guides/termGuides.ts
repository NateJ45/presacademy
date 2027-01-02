// Safe to edit by hand
// =============================================================================
// Site Guide: The term, and the courses and people in it
// =============================================================================
// Plain data, one entry per page. How to write one, and every kind of block:
// docs/agent/studio-guides.md. content.ts puts the sections together.
// =============================================================================

import type { Guide } from './content.ts';
import { CHECKED } from './site.ts';

export const termGuides: Guide[] = [
  {
    slug: 'terms',
    category: 'The term',
    title: 'What a term does',
    icon: 'times',
    lead: 'A term holds the dates for a season. Every course in it uses them.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Courses do not have dates of their own. Each one points at a term, and the term holds the dates. Change a date once, on the term, and every course in that season follows.',
      },
      { kind: 'h', text: 'Add a term' },
      { kind: 'path', items: ['Terms', 'New term'], link: { create: 'term' } },
      {
        kind: 'steps',
        items: [
          'Open `Terms` and click `New term`.',
          'Type the `Term name`, like **Fall 2027**, and click `Generate` under `Slug`.',
          'Set `Term begins`. The website uses it to work out which term is next.',
          'Set `Term ends`, `Registration opens` and `Apply by` as you know them. The enrollment reminder reads `Apply by`, so get that one right.',
          'Pick a `Status`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'shot', key: 'term-editor' },
      { kind: 'h', text: 'What each status means' },
      {
        kind: 'table',
        head: ['Status', 'When to use it'],
        rows: [
          ['`Upcoming`', 'You are getting it ready.'],
          ['`Registration open`', 'People can enroll.'],
          ['`In session`', 'Classes have begun.'],
          ['`Closed`', 'The term is over.'],
        ],
      },
      {
        kind: 'p',
        text: '`Open or close enrollment for a term`, in `Quick update`, changes this from a phone.',
      },
      { kind: 'h', text: 'Where the dates show' },
      {
        kind: 'p',
        text: 'The thin bar at the top of every page, the home page and every course page read the next term by themselves: when registration opens, and the first class. Nobody types those lines.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Never delete an old term.',
        text: 'Courses still point at it. Set it to `Closed` and the website stops showing it.',
      },
      { kind: 'seealso', items: ['new-term', 'course-schedule', 'end-of-term'] },
    ],
  },
  {
    slug: 'new-term',
    category: 'The term',
    title: 'Open a new term',
    icon: 'step',
    lead: 'The biggest job of the season, in order, with each step checked for you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['New term'], link: { tool: 'term-setup' } },
      {
        kind: 'p',
        text: 'Start six to eight weeks before the term begins. `New term` in the menu lists the steps. It changes nothing itself: each card opens the right place. Every step says `Set`, `Check` or `To do`.',
      },
      { kind: 'shot', key: 'new-term-tool' },
      {
        kind: 'steps',
        items: [
          '`Create the new term`: its name and the day it begins. See [What a term does](guide:terms).',
          '`Set the enrollment status`: `Upcoming` for now, then `Registration open` on the day people can sign up.',
          '`Set when enrollment opens and closes`: the two dates on the term.',
          '`Point courses at the new term`: add an offering to each course that runs. See [Set when a course runs](guide:course-schedule).',
          '`Check the pricing tiers`: if the cost has changed, change it once, on the tier.',
          '`Post the term-start event`, so the first night is on the Events page.',
          '`Announce registration` with a notice.',
          '`Clear out old notices`, then `Re-read the home page` with the new term in mind.',
        ],
      },
      {
        kind: 'p',
        text: 'Press `Check again` after you publish something, and the list catches up. You can stop halfway and carry on next week.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Add a new offering. Do not change last term’s.',
        text: 'The old one is the record that the course ran.',
      },
      { kind: 'seealso', items: ['terms', 'course-schedule', 'enrollment'] },
    ],
  },
  {
    slug: 'enrollment',
    category: 'The term',
    title: 'Enrollment, week by week',
    icon: 'form',
    lead: 'The small jobs between the day registration opens and the last day to apply.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: '`This week` on Home watches most of this for you. Here is the whole list.',
      },
      { kind: 'h', text: 'Every week' },
      {
        kind: 'steps',
        items: [
          'Open `Messages`, answer each one and mark it `Replied`.',
          'Check that a notice is up. If not, open `Quick update` and press `Remind people enrollment closes`. Leave the boxes empty and the Studio writes it from the term.',
          'Check the seats. When a course fills, [mark it](guide:seats) `Waitlist`, or `Full` when it can take nobody else.',
          'If an info night is coming, make sure it is on the Events page with a sign-up link.',
        ],
      },
      { kind: 'shot', key: 'quick-update-reminder' },
      { kind: 'h', text: 'When enrollment closes' },
      {
        kind: 'steps',
        items: [
          'The reminder notice comes down by itself after its last day. One you put up by hand needs a last day of its own.',
          'On the first day of term, set the term’s `Status` to `In session`.',
        ],
      },
      { kind: 'seealso', items: ['seats', 'messages', 'announcements'] },
    ],
  },
  {
    slug: 'end-of-term',
    category: 'The term',
    title: 'Close a term',
    icon: 'checkup',
    lead: 'Twenty minutes that keep the website from saying something that is no longer true.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Terms'], link: { pane: 'catalog;term' } },
      {
        kind: 'steps',
        items: [
          'Open the term that just ended, set its `Status` to `Closed` and press `Publish`.',
          'Leave the courses alone. Their offerings for that term stay as a record.',
          'Open `Notices`. Turn off anything from the term that is still on.',
          'Ask two or three people from the term for a sentence about it, and add the ones who say yes as [testimonials](guide:testimonials).',
          'Start the next one: [Open a new term](guide:new-term).',
        ],
      },
      { kind: 'p', text: 'Past events need nothing. They leave the Events page by themselves.' },
      { kind: 'seealso', items: ['new-term', 'testimonials', 'terms'] },
    ],
  },
];

export const peopleGuides: Guide[] = [
  {
    slug: 'courses',
    category: 'Courses and people',
    title: 'Add a course',
    icon: 'scripture',
    lead: 'Its title, summary, teacher and sessions. The cover, the dates and the price have pages of their own.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Courses', 'New course'], link: { create: 'course' } },
      {
        kind: 'p',
        text: 'A course points at a teacher, a teaching area and a term. If one of those does not exist yet, add it first.',
      },
      {
        kind: 'steps',
        items: [
          'Open `Courses` and click `New course`.',
          'Type the `Course title` in plain words. A code like SCR 101 goes on the cover, not here.',
          'Under `Web address`, click `Generate`. This is the end of the link to the course.',
          'Write a `Summary` of one or two sentences. It shows on the course card.',
          'Pick at least one under `Teaching areas`, and the `Instructors`. This is the only place a teacher is linked to a course.',
          'Fill in `Who this is for` with real people: **Small-group leaders who teach the text**.',
          'Add the `Sessions`, one row for each week.',
          'Do [the cover](guide:course-cover), [the dates](guide:course-schedule) and [the price](guide:course-price).',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'The smaller boxes' },
      {
        kind: 'table',
        head: ['Box', 'What it does'],
        rows: [
          ['`Level`, `Format`, `Venue / campus`', 'Facts shown on the course page.'],
          ['`Time each week`', 'Class plus reading, in plain words.'],
          ['`Before you take this`', 'What to have done first. Empty hides it.'],
          ['`What you need`', 'Books and things to bring, one on each line.'],
          ['`Syllabus (PDF)`', 'A file people can download.'],
          [
            '`Cover image`',
            'Not shown on the website at the moment. The course draws its own cover.',
          ],
        ],
      },
      {
        kind: 'p',
        text: 'On a wide screen some of these sit in cards at the right, beside the words.',
      },
      { kind: 'seealso', items: ['course-cover', 'course-schedule', 'course-price'] },
    ],
  },
  {
    slug: 'course-cover',
    category: 'Courses and people',
    title: 'Design a course’s cover',
    icon: 'brandKit',
    lead: 'Every course shows as a small book cover. You choose the color, the shape and the question on the back.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Design its cover' },
      { kind: 'path', items: ['Courses'], link: { pane: 'catalog;course' } },
      {
        kind: 'steps',
        items: [
          'Open the course and click its `Cover` tab.',
          'Add a `Course code` if you want one: a few capital letters, a space, three digits, like **SCR 101**.',
          'Pick a `Cover color` and a `Cover ornament`. Leave them empty and the website chooses, the same color for courses in the same subject.',
          'Write `The question`: the one question the course asks, under 90 characters. **Is the Bible one book or sixty-six?**',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'On a computer the cover turns over when you point at it and shows the question. On a phone the same words sit beside or under it. With no question, the summary stands in.',
      },
      {
        kind: 'fold',
        title: 'The picture when somebody shares the course',
        body: [
          {
            kind: 'p',
            text: 'It is drawn from the cover each time you publish. To use a photo instead, add a `Social share image` on the course’s `SEO` tab.',
          },
        ],
      },
      { kind: 'seealso', items: ['courses', 'photos'] },
    ],
  },
  {
    slug: 'course-schedule',
    category: 'Courses and people',
    title: 'Set when a course runs',
    icon: 'times',
    lead: 'Give the course an offering in a term. The term already knows the dates.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Set when it runs' },
      { kind: 'path', items: ['Courses'], link: { pane: 'catalog;course' } },
      {
        kind: 'steps',
        items: [
          'Open the course and click its `Schedule & cohorts` tab.',
          'Under `Offerings (cohorts)`, click `Add item`.',
          'Choose the `Term`.',
          'Write the `Schedule`, like **Tuesdays, 7 to 9pm, 8 weeks**, and the `Number of sessions`.',
          'Set the `Status`: `Open`, `Waitlist` or `Closed`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'shot', key: 'offering-status' },
      {
        kind: 'p',
        text: 'One course can have several offerings, one for each term. The website shows the soonest one that has not started. You never type "next cohort" anywhere.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Running it again? Add another offering.',
        text: 'Do not change the term on the old one. It is the record that the course ran.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A course is not shown as running this term',
        body: [
          {
            kind: 'bullets',
            items: [
              'Does it have an offering for this term? The `Not on a term` tab over the Courses list shows the ones that do not.',
              'Is the offering `Closed`?',
              'Is the right date in `Term begins` on the term?',
            ],
          },
        ],
      },
      { kind: 'seealso', items: ['terms', 'seats', 'new-term'] },
    ],
  },
  {
    slug: 'course-price',
    category: 'Courses and people',
    title: 'Set what a course costs',
    icon: 'give',
    lead: 'Pick a price level. Change the level once and every course on it follows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Set the cost' },
      { kind: 'path', items: ['Courses'], link: { pane: 'catalog;course' } },
      {
        kind: 'steps',
        items: [
          'Open the course and click its `Pricing` tab.',
          'Choose a `Price tier`.',
          'If this one course needs other words, type them in `Price note (optional override)`. They show instead of the tier’s amount.',
          'Press `Publish`.',
        ],
      },
      { kind: 'p', text: 'To change the amount itself, see [Price levels](guide:pricing).' },
      { kind: 'seealso', items: ['pricing', 'courses'] },
    ],
  },
  {
    slug: 'feature-a-course',
    category: 'Courses and people',
    title: 'Feature a course',
    icon: 'series',
    lead: 'Two switches that move a course to the front.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Courses'], link: { pane: 'catalog;course' } },
      {
        kind: 'p',
        text: 'Open the course. Both switches are on the `Details` tab, in the card at the right on a wide screen.',
      },
      {
        kind: 'table',
        head: ['Turn on', 'What happens'],
        rows: [
          [
            '`Featured`',
            'The course moves up the catalog, after the recommended starting courses, and can be one of the covers on the home page.',
          ],
          [
            '`Recommended starting course`',
            'It joins "Start here" on the Courses page, and comes first among the home page covers.',
          ],
        ],
      },
      {
        kind: 'p',
        text: 'Press `Publish` after. Use both sparingly: three covers show on the home page. The first course of every track joins "Start here" without a switch.',
      },
      { kind: 'seealso', items: ['courses', 'tracks'] },
    ],
  },
  {
    slug: 'tracks',
    category: 'Courses and people',
    title: 'Set up a track',
    icon: 'series',
    lead: 'A few courses meant to be taken in order, with a page of their own.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Tracks', 'New track'], link: { create: 'track' } },
      {
        kind: 'steps',
        items: [
          'Add the courses first. A track only points at them.',
          'Open `Tracks` and click `New track`.',
          'Type the `Track name`, like **Reading the Bible well**, and click `Generate` under `Web address`.',
          'Write `What you come away with` in one or two sentences.',
          'Fill in `How long it takes` if you like.',
          'Add the `Courses, in order`, and drag them into the order people take them.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'The track shows above the catalog on the Courses page, and each of its courses says it is part of it. With no track published, none of that shows.',
      },
      { kind: 'seealso', items: ['courses', 'feature-a-course'] },
    ],
  },
  {
    slug: 'teaching-areas',
    category: 'Courses and people',
    title: 'Teaching areas',
    icon: 'scripture',
    lead: 'The subjects that sort both the courses and the teachers.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Teaching areas'], link: { pane: 'catalog;teachingArea' } },
      {
        kind: 'p',
        text: 'Visitors use these to narrow the catalog and the faculty page, so keep the list short and the names plain.',
      },
      {
        kind: 'steps',
        items: [
          'Open `Teaching areas` in the menu and start a new one, or click one to change it.',
          'Type the `Name`, and click `Generate` under `Slug`.',
          'Press `Publish`.',
          'Open each course and teacher it fits and add it under their `Teaching areas`.',
        ],
      },
      { kind: 'seealso', items: ['courses', 'faculty'] },
    ],
  },
  {
    slug: 'faculty',
    category: 'Courses and people',
    title: 'Add a teacher',
    icon: 'person',
    lead: 'A short, warm profile that gives a course its weight.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Faculty', 'New faculty member'], link: { create: 'facultyMember' } },
      { kind: 'h', text: 'Who they are' },
      {
        kind: 'steps',
        items: [
          'Open `Faculty` and click `New faculty member`.',
          'Type the `Name`. A title such as **The Rev. Dr.** goes in `Honorific`.',
          'Under `Web address`, click `Generate`.',
          'Write the `Teaching role` in plain English, like **Teacher of Scripture**.',
          'Add a `Portrait` with alt text.',
          'Pick at least one under `Teaching areas`.',
        ],
      },
      { kind: 'h', text: 'Their credentials' },
      {
        kind: 'steps',
        items: [
          'Click the `Credentials` tab.',
          'Fill in `Ordination` and `Denomination` if they apply.',
          'Add each one under `Degrees`. The `Institution` is required. The year can be words, like **in progress**.',
          'Add `Current positions & affiliations` and `Years serving / teaching`.',
        ],
      },
      { kind: 'h', text: 'Their story' },
      {
        kind: 'steps',
        items: [
          'Click the `Bio & writing` tab.',
          'Write the `Bio` in a few short paragraphs.',
          'Add `One human line`: a single sentence that sounds like them. It shows in italics.',
          'List any `Selected publications`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'You never list their courses here.',
        text: 'The website reads them from the `Instructors` on each course. To link a teacher to a course, open the course.',
      },
      { kind: 'h', text: 'The order people see them in' },
      {
        kind: 'p',
        text: 'Open `Faculty` and click `Change the order` over the list. Drag a person by the handle.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Some people and prices say “Sample”.',
        text: 'The website marks anything still holding the words it was first filled with: teachers, prices, term dates and events. `Still a sample` on the Studio’s home lists them. Type the real words, press `Publish`, and the mark goes by itself.',
      },
      { kind: 'seealso', items: ['faculty-introduction', 'teaching-areas', 'photos'] },
    ],
  },
  {
    slug: 'faculty-introduction',
    category: 'Courses and people',
    title: 'Add a teacher’s spoken introduction',
    icon: 'message',
    lead: 'A minute of them opening a class, and what is on their desk.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Faculty'], link: { pane: 'facultyMember' } },
      {
        kind: 'p',
        text: 'Ask the teacher for these in their own words. Do not write them on their behalf.',
      },
      {
        kind: 'steps',
        items: [
          'Open the teacher and click the `This term` tab.',
          'Fill in `On my desk (optional)` with what they are reading now, up to 100 characters.',
          'Upload the recording to `Spoken introduction (optional)`, as an MP3 or M4A.',
          'Type every word of it in `Transcript of the introduction`, with a blank line between paragraphs.',
          'Type the `Length of the introduction`, like **1:32**.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A teacher’s page will not publish after I added a recording',
        body: [
          {
            kind: 'p',
            text: 'The transcript is missing. People who cannot hear the recording need to read it, so the Studio waits for it.',
          },
        ],
      },
      { kind: 'seealso', items: ['faculty'] },
    ],
  },
  {
    slug: 'testimonials',
    category: 'Courses and people',
    title: 'Add a testimonial',
    icon: 'testimonial',
    lead: 'A short quote from a student, so a visitor can see themselves here.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Testimonials'], link: { create: 'testimonial' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Testimonial`.',
          'Paste the `Quote`. Keep it short, and about what changed for them.',
          'Add the `Name`, the `Role / occupation` and the `City`.',
          'Link the `Course completed (optional)` and add a photo if you have one.',
          'Turn on `Featured` to show it on the home page.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Name a real role and a real town.',
        text: 'A ruling elder in a town nearby says more than "a happy student". Ask before you quote someone.',
      },
      {
        kind: 'p',
        text: 'The three quotes the site was first filled with are not shown to visitors, because nobody said them. The section appears once there is a real one.',
      },
      {
        kind: 'p',
        text: 'The order of the list under `Testimonials` is the order on the website. Drag to change it.',
      },
      { kind: 'seealso', items: ['end-of-term', 'photos'] },
    ],
  },
  {
    slug: 'faqs',
    category: 'Courses and people',
    title: 'Questions and their groups',
    icon: 'question',
    lead: 'The questions on the FAQ page, the groups they sit in, and their order.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add or change a question' },
      { kind: 'path', items: ['Questions'], link: { pane: 'content;faqItem' } },
      {
        kind: 'steps',
        items: [
          'Open `Questions` and click `New question`, or click one to change it.',
          'Write the `Question` the way a visitor would ask it.',
          'Write the `Answer`. It can have bold words, lists and links.',
          'Pick a `Category`. This is the group it sits in.',
          'Set a `Display order`. Lower numbers come first in the group.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Add or rename a group' },
      {
        kind: 'p',
        text: 'Open `Questions` and click `Question groups` over the list. A group shows on the page once a question uses it.',
      },
      { kind: 'h', text: 'Change the order of the groups' },
      {
        kind: 'steps',
        items: [
          'Open `Pages`, then `Built-in pages`, then the FAQ page, and click its `Page sections` tab.',
          'Click the section with the grouped questions.',
          'Drag the groups into order and press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A question is in an odd place on the FAQ page',
        body: [
          {
            kind: 'p',
            text: 'It probably has no `Category`. Open it, pick one and publish. The `Checkup` lists questions with no group.',
          },
        ],
      },
      { kind: 'seealso', items: ['checkup', 'sections'] },
    ],
  },
  {
    slug: 'pricing',
    category: 'Courses and people',
    title: 'Price levels',
    icon: 'give',
    lead: 'The named prices every course can use.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Pricing tiers'], link: { pane: 'catalog;pricingTier' } },
      {
        kind: 'steps',
        items: [
          'Open `Pricing tiers` and click the one to change, or start a new one.',
          'Type the `Tier name`.',
          'Set the `Amount (USD)`. Empty reads as free.',
          'Pick the `Unit`: per course, per track or per term.',
          'Write a one-line `Summary` of who it is for, and list `What it includes`.',
          'Turn on `Audit / listen-only tier` if people only listen in.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'Every course on that tier shows the new amount, and so does the Pricing page. Drag the tiers in the list to change their order.',
      },
      { kind: 'h', text: 'The words on the Pricing page' },
      { kind: 'path', items: ['Pages', 'Built-in pages'], link: { doc: 'pricingPage' } },
      {
        kind: 'p',
        text: 'The tiers appear by themselves. The line under the headline is on the page’s `Page copy` tab. Everything under that, the scholarship promise included, is in `Page sections`.',
      },
      { kind: 'seealso', items: ['course-price', 'edit-page'] },
    ],
  },
];
