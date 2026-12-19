// Safe to edit by hand
// =============================================================================
// Site Guide: Start here, and the jobs that come round every week
// =============================================================================
// Plain data, one entry per page. How to write one, and every kind of block:
// docs/agent/studio-guides.md. content.ts puts the sections together.
// =============================================================================

import type { Guide } from './content.ts';
import { CHECKED, SITE } from './site.ts';

export const startGuides: Guide[] = [
  {
    slug: 'start-here',
    category: 'Start here',
    title: 'How it all works',
    icon: 'guide',
    lead: 'Two minutes that make everything else make sense.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'This is the **Studio**: the private place where the Academy’s website is edited. The **website** is what visitors see. You change something here, press `Publish`, and it shows on the website a few minutes later.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'You cannot break the website by looking around.',
        text: 'Visitors see nothing new until you press `Publish`. What you type is saved by itself as a private draft, so you can stop halfway and come back tomorrow.',
      },
      { kind: 'h', text: 'How a change reaches the website' },
      {
        kind: 'steps',
        items: [
          'Open what you want to change from the menu on the left: a course, an event, a page.',
          {
            text: 'Change the words or the picture.',
            see: 'the word `Changes` at the top: saved, but only you can see it.',
          },
          'Press `Publish`, at the top right.',
          'Wait a few minutes. The line at the top right of the Studio says `Website up to date` when the website has it.',
        ],
      },
      { kind: 'h', text: 'What the word beside the title means' },
      {
        kind: 'table',
        head: ['It says', 'What it means'],
        rows: [
          ['`Live`', 'On the website, with nothing waiting.'],
          ['`Changes`', 'On the website, but your newest changes are not published yet.'],
          ['`Draft`', 'Never published. Visitors cannot see it.'],
          ['`Scheduled`', 'A draft that publishes itself at the time you set.'],
          ['`Ended`', 'A notice or a term whose last day has passed.'],
          ['`Archived`', 'A page that has been put away. Nothing in it is lost.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'The quick jobs skip Publish',
        text: 'Jobs done in [Quick update](guide:quick-update) go on the website as soon as you press the button at the end of the form.',
      },
      { kind: 'seealso', items: ['find-your-way', 'quick-update', 'diy-vs-nathan'] },
    ],
  },
  {
    slug: 'find-your-way',
    category: 'Start here',
    title: 'Find your way around',
    icon: 'home',
    lead: 'What is in the menu on the left and the bar along the top.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'The quickest way to anything is the search box at the top, `Search or jump to…`. Type part of a name and press Enter. **Ctrl K** opens it from anywhere (Command K on a Mac).',
      },
      { kind: 'shot', key: 'home-top' },
      { kind: 'h', text: 'The menu on the left' },
      {
        kind: 'p',
        text: 'On a phone it is behind the `Menu` button at the top. Click a heading to fold that group away.',
      },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`Home`', 'See the term, what needs you and what is coming up.'],
          ['`Quick update`', 'Do a small job in a minute, on a phone too.'],
          ['`Messages`', 'Read what people sent through the website.'],
          [
            '`Terms`, `Courses`, `Events`',
            'Open the lists for the term. `New term` is the checklist for the next one.',
          ],
          [
            '`Faculty`, `Tracks`, `Teaching areas`, `Pricing tiers`, `Testimonials`',
            'Open the lists for the school.',
          ],
          ['`Pages`', 'Edit the website’s pages and build new ones.'],
          ['`Live preview`', 'Edit while you look at the real page.'],
          [
            '`Notices`, `Questions`, `Forms`',
            'Change the banners, the answers on the FAQ page and the website’s forms.',
          ],
          ['`Media`', 'Look through every photo you have uploaded.'],
          [
            '`Content`',
            'Find everything in one place, with the two things that have no line of their own: `Site Settings` and the `Trash`.',
          ],
          ['`Checkup`, `Report`', 'See what needs fixing, and how many people visited.'],
        ],
      },
      { kind: 'h', text: 'The bar along the top' },
      {
        kind: 'bullets',
        items: [
          '`New` starts a course, an event, a notice and more.',
          'The button with your initials holds light or dark, and signing out.',
          'The small line under it says whether the website has your latest changes. See [Is my change on the website yet?](guide:website-status)',
        ],
      },
      {
        kind: 'fold',
        title: 'More room on the screen',
        body: [
          {
            kind: 'p',
            text: 'Click `Collapse menu` at the foot of the menu, or press **Ctrl \\**. The menu shrinks to its icons. Click it again to bring the words back.',
          },
        ],
      },
      { kind: 'seealso', items: ['start-here', 'home-page', 'search-and-shortcuts'] },
    ],
  },
  {
    slug: 'home-page',
    category: 'Start here',
    title: 'What Home shows you',
    icon: 'overview',
    lead: 'Home opens first every time. Here is what each part is for.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Home'], link: { tool: 'home' } },
      {
        kind: 'p',
        text: 'Home changes nothing by itself. Every row and button takes you to the thing it names. The buttons across the top are the jobs people do most.',
      },
      {
        kind: 'table',
        head: ['Part', 'What it tells you'],
        rows: [
          [
            '**The term**',
            'The term taking enrollment, or the next one to begin, with its dates. Each course on it says Open, Waitlist or Full. Click one to open it.',
          ],
          [
            '`Needs you`',
            'Drafts you have not published, and things the Checkup found. The button on a row opens the right place.',
          ],
          [
            '`This week`',
            'The small jobs that come round every week. Most tick themselves when the website shows they are done. You tick the others. The list starts again every Monday.',
          ],
          [
            '`Your website`',
            'A picture of the website, when it was last updated, and a button to open it.',
          ],
          [
            '`Coming up`',
            'The next events, notices about to come down, term dates, and anything set to publish by itself.',
          ],
          ['`Recent edits`', 'The last things anyone changed. Click one to open it again.'],
          [
            '**Visitors**',
            'How many people came this week, and how they found you. See [Visitors and the Report](guide:site-stats).',
          ],
        ],
      },
      { kind: 'h', text: 'At the foot of Home' },
      {
        kind: 'p',
        text: `There is a link to this guide, a link to email ${SITE.contactName}, \`Show me around\` for the welcome tour, and a list of what has changed in the Studio lately. \`How this screen works\` explains Home itself, one part at a time.`,
      },
      { kind: 'seealso', items: ['find-your-way', 'website-status', 'checkup'] },
    ],
  },
  {
    slug: 'diy-vs-nathan',
    category: 'Start here',
    title: 'Who to ask',
    icon: 'help',
    lead: `What is safe to do on your own, what to bring to ${SITE.contactName}, and the one button never to click.`,
    diy: 'mixed',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Do these yourself, any time' },
      {
        kind: 'bullets',
        items: [
          'Change the words and photos on any page, and add, move or remove sections.',
          'Add and edit courses, terms, teachers, events, questions, testimonials and notices.',
          'Build a new page, and change the menu and the footer.',
          'Rename a page. The old address keeps working by itself.',
          'Put something in the Trash, and bring it back.',
        ],
      },
      { kind: 'h', text: `Bring these to ${SITE.contactName}` },
      {
        kind: 'bullets',
        items: [
          'A new kind of section, or a box that does not exist yet.',
          'The website’s own address, and anything about how email is delivered.',
          'Connecting an outside service, such as payments or registration.',
          'The fonts and the exact brand colors.',
          'Any screen with an error on it, or one that looks like code.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Never click `Remove field`.',
        text: 'If you ever see a button with that name, leave it alone. It does not empty one box. It erases that box on every course, page or person that has it, and it is very hard to undo. Emptying a box is fine.',
      },
      { kind: 'h', text: `How to reach ${SITE.contactName}` },
      {
        kind: 'p',
        text: `Click the email link at the foot of \`Home\`, or write to ${SITE.contactEmail}. Say which page you were on and add a picture of the screen. There is no silly question.`,
      },
      { kind: 'seealso', items: ['start-here', 'somethings-wrong'] },
    ],
  },
];

export const weeklyGuides: Guide[] = [
  {
    slug: 'quick-update',
    category: 'Every week',
    title: 'Quick update: the short jobs',
    icon: 'quickUpdate',
    lead: 'Short forms for the jobs that cannot wait until you are at a desk.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Quick update'], link: { tool: 'quick-update' } },
      {
        kind: 'p',
        text: 'Click a job, fill in a few boxes and press the button at the end. It works the same on a phone.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'These go on the website straight away.',
        text: 'There is no `Publish` to press. The website shows the change a few minutes later.',
      },
      {
        kind: 'table',
        head: ['The job', 'What it does'],
        rows: [
          [
            '`Put up a notice`',
            'A line across the top of every page, until the day you pick. [How notices work](guide:announcements)',
          ],
          [
            '`Remind people enrollment closes`',
            'A notice the Studio words for you from the next term.',
          ],
          [
            '`Mark a course full or waitlisted`',
            'Changes what the course says about seats. [Step by step](guide:seats)',
          ],
          [
            '`Cancel or move a class`',
            'A red notice that takes itself down. [Step by step](guide:cancel-a-class)',
          ],
          [
            '`Change the office hours for a day`',
            'Closed for a holiday, or different hours. [Step by step](guide:office-hours)',
          ],
          ['`Add an info session or event`', 'An info night, an open lecture or a workshop.'],
          [
            '`Change an event’s time or place`',
            'Moves an event that is already up. [Change an event](guide:change-an-event)',
          ],
          [
            '`Open or close enrollment for a term`',
            'Says where a term is: upcoming, open, in session or closed.',
          ],
          ['`Answer this week’s messages`', 'Opens `Messages`.'],
        ],
      },
      {
        kind: 'p',
        text: 'Two more appear in their season: `Announce the holiday break` and `Announce the summer break`.',
      },
      { kind: 'shot', key: 'quick-update-tiles' },
      { kind: 'seealso', items: ['seats', 'cancel-a-class', 'studio-on-your-phone'] },
    ],
  },
  {
    slug: 'messages',
    category: 'Every week',
    title: 'Answer messages from the website',
    icon: 'message',
    lead: 'Every inquiry and expression of interest, in one list.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Messages'], link: { tool: 'messages' } },
      {
        kind: 'steps',
        items: [
          'Open `Messages` in the menu. The newest is at the top.',
          'Click a name to read what the person sent.',
          'Answer from the email that came with it. Pressing Reply there writes straight to the person.',
          'Come back and mark it `Replied`, so nobody answers twice.',
        ],
      },
      {
        kind: 'table',
        head: ['Mark', 'What it means'],
        rows: [
          ['`New`', 'Nobody has dealt with it yet.'],
          [
            '`Needs a person`',
            'Someone has to answer it. A message whose email did not go out starts here, because nobody has seen it anywhere else.',
          ],
          ['`Replied`', 'Answered.'],
          ['`Spam`', 'Junk. Leave it there.'],
        ],
      },
      { kind: 'h', text: 'Where a message goes' },
      {
        kind: 'p',
        text: 'Every message is saved first, then emailed to the Academy with each question and answer in it. If an email never arrives, the message is still in this list.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A message never arrived by email',
        body: [
          {
            kind: 'p',
            text: `Look in \`Messages\`. If it is there, answer it from there and tell ${SITE.contactName} the email did not come. If it is not there either, ask the person to send it again.`,
          },
        ],
      },
      { kind: 'seealso', items: ['forms', 'enrollment'] },
    ],
  },
  {
    slug: 'announcements',
    category: 'Every week',
    title: 'Put up a notice',
    icon: 'notice',
    lead: 'One short line across the top of every page, until the day you pick.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'The quick way' },
      { kind: 'path', items: ['Quick update', 'Put up a notice'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Put up a notice`.',
          'Type `The notice`. One sentence is plenty.',
          'Pick the `Last day to show it`.',
          'Add a link if people should click through, and press the button.',
        ],
      },
      { kind: 'h', text: 'Write one ahead of time, or change one' },
      { kind: 'path', items: ['Notices'], link: { pane: 'content;announcement' } },
      {
        kind: 'steps',
        items: [
          'Open `Notices` and click `New notice`, or click the one to change.',
          'Give it an `Internal name`, so you can find it later. Visitors never see it.',
          'Type the `Message`, and add a `Link (optional)`.',
          'Pick a `Style`: `Info` is green, `Special` is gold for good news, `Urgent` is red for a canceled class.',
          'Set `Show from (optional)` if it should wait, and `Hide after (optional)` so it comes down by itself.',
          'Turn on `Enabled` and press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Take one down' },
      {
        kind: 'p',
        text: 'Open the notice, turn off `Enabled` and publish. You do not have to delete it. The `Up now` tab over the list shows what visitors see today, and `Ended` shows the ones that are over.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Always set a last day.',
        text: 'A notice about last month tells visitors nobody is looking after the website.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'My notice is not showing',
        body: [
          {
            kind: 'bullets',
            items: [
              'Is `Enabled` on, and did you publish it?',
              'Is today between `Show from (optional)` and `Hide after (optional)`?',
              'Is another notice up? Only one shows at a time.',
              'Has the website caught up? Look for `Website up to date` at the top right.',
            ],
          },
        ],
      },
      { kind: 'seealso', items: ['cancel-a-class', 'enrollment', 'schedule-a-publish'] },
    ],
  },
  {
    slug: 'seats',
    category: 'Every week',
    title: 'Mark a course full or waitlisted',
    icon: 'people',
    lead: 'When a course fills, say so in a few taps. When a seat opens up, set it back.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Quick update', 'Mark a course full or waitlisted'],
        link: { tool: 'quick-update' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Mark a course full or waitlisted`.',
          'Pick the course.',
          'Under `Seats right now`, choose `Open`, `Waitlist` or `Full`.',
          'Add a short note if you like, such as **Two seats left**. It shows on the course page.',
          {
            text: 'Press `Save the seats`.',
            see: 'the course card and the course page change in a few minutes.',
          },
        ],
      },
      {
        kind: 'table',
        head: ['Choose', 'What visitors understand'],
        rows: [
          ['`Open`', 'They can enroll.'],
          ['`Waitlist`', 'It is full, but they can still ask for a place.'],
          ['`Full`', 'There is no room this term.'],
        ],
      },
      { kind: 'h', text: 'When a new term opens' },
      {
        kind: 'p',
        text: 'What you set here stays until you change it, for whatever term the course runs in next. So when a new term opens, set the course back to `Open`. The `Checkup` lists every course you set by hand, so none is forgotten.',
      },
      {
        kind: 'fold',
        title: 'Set seats for one term only',
        body: [
          {
            kind: 'p',
            text: 'Open the course and click its `Schedule & cohorts` tab. Click the offering for that term and change its `Status`. This works when `Seats right now`, on the same tab, is empty. If it is filled in, it wins.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A course says the wrong thing about seats',
        body: [
          {
            kind: 'steps',
            items: [
              'Open the course and click its `Schedule & cohorts` tab.',
              'Look at `Seats right now`. If it is filled in, that is what the website shows. Change it or clear it.',
              'If it is empty, open the offering for the term and look at its `Status`.',
              'Press `Publish`.',
            ],
          },
        ],
      },
      { kind: 'shot', key: 'seats-form' },
      { kind: 'seealso', items: ['enrollment', 'course-schedule', 'quick-update'] },
    ],
  },
  {
    slug: 'cancel-a-class',
    category: 'Every week',
    title: 'Cancel or move a class',
    icon: 'times',
    lead: 'Snow, illness or a room change: tell people in under a minute.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Quick update', 'Cancel or move a class'],
        link: { tool: 'quick-update' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Cancel or move a class`.',
          'Under `What is changing`, say which class and what to do: **Tonight’s Romans class meets online instead. The link is in your email.**',
          'Under `Take it down after`, pick the day. For a class moved to next week, pick the new date.',
          {
            text: 'Press the button.',
            see: 'a red line across every page in a few minutes. It comes down by itself.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Email the class too.',
        text: 'Not everyone checks the website before a class.',
      },
      {
        kind: 'p',
        text: 'If it was on the Events page, [change or take down the event](guide:change-an-event) as well.',
      },
      { kind: 'seealso', items: ['announcements', 'change-an-event'] },
    ],
  },
  {
    slug: 'post-event',
    category: 'Every week',
    title: 'Add an event',
    icon: 'event',
    lead: 'An info session, an open lecture, a workshop or the first night of term.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add an event' },
      { kind: 'path', items: ['Events', 'New event'], link: { create: 'event' } },
      {
        kind: 'steps',
        items: [
          'Open `Events` and click `New event`.',
          'Type the `Event title`.',
          'Under `Web address`, click `Generate`. It cannot be published without one.',
          'Under `Type`, choose `One-time`. For something that repeats, see [Add an event that repeats](guide:repeating-events).',
          'Pick a `Category`, and who it is for if you like.',
          'Fill in `Schedule (display text)` the way you want it read, like **Saturday, June 27, 11am to 3pm**.',
          'Set `Start date & time`. The website uses it to put events in order and to drop this one once it has passed.',
          'Add the `Location` and a short `Summary`.',
          'If people sign up, add the `Registration / RSVP link`. It shows as a button.',
          'Press `Publish`.',
        ],
      },
      { kind: 'p', text: 'To show it on the home page too, turn on `Feature on the home page`.' },
      { kind: 'h', text: 'From your phone' },
      {
        kind: 'p',
        text: 'Open `Quick update` and press `Add an info session or event`. It asks only for a name, a time, a place and a sign-up link. Open the event at a desk later to add a photo or more detail.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'My event is not on the Events page',
        body: [
          {
            kind: 'bullets',
            items: [
              'Did you publish it? A `Draft` is only in the Studio.',
              'Has its `Start date & time` passed? A one-time event leaves the page by itself.',
              'Has the website caught up? Look for `Website up to date` at the top right.',
            ],
          },
        ],
      },
      { kind: 'seealso', items: ['repeating-events', 'change-an-event', 'quick-update'] },
    ],
  },
  {
    slug: 'repeating-events',
    category: 'Every week',
    title: 'Add an event that repeats',
    icon: 'event',
    lead: 'One entry for a monthly info night, with the next dates worked out for you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Events', 'New event'], link: { create: 'event' } },
      {
        kind: 'steps',
        items: [
          'Start a new event and choose `Recurring` under `Type`.',
          'In `Schedule (display text)`, write the pattern: which one, the day, the time. **First Tuesday, 7pm**, or **Last Thursday, 6:30pm**.',
          'Fill in the rest the way you would for [any event](guide:post-event), and press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'The Events page lists the next three dates and offers a calendar file. First, Second, Third, Fourth and Last all work.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'It stays up until you take it down.',
        text: 'A recurring event has no last day. When it stops, [take it off the website](guide:change-an-event).',
      },
      { kind: 'seealso', items: ['post-event', 'change-an-event'] },
    ],
  },
  {
    slug: 'change-an-event',
    category: 'Every week',
    title: 'Change or take down an event',
    icon: 'event',
    lead: 'Move it, reword it, or take it off the website.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Move it' },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Change an event’s time or place`.',
          'Pick the event.',
          'Change when it starts, where it is or the sign-up link, and press `Save the changes`.',
        ],
      },
      { kind: 'h', text: 'Change anything else' },
      { kind: 'path', items: ['Events'], link: { pane: 'event' } },
      {
        kind: 'p',
        text: 'Open `Events` and click the event. The list opens on `Coming up`. Past ones are under `Past`, and the links by the name open one school year at a time. Change what you need and press `Publish`. If you change `Start date & time`, change `Schedule (display text)` too: visitors read that one.',
      },
      { kind: 'h', text: 'Take it down' },
      { kind: 'p', text: 'Click the three dots beside `Publish` at the bottom right.' },
      {
        kind: 'table',
        head: ['Choose', 'When'],
        rows: [
          ['`Take off the website`', 'You may want it again. Your words stay here as a draft.'],
          ['`Move to Trash`', 'You are done with it. You can still [bring it back](guide:trash).'],
        ],
      },
      {
        kind: 'p',
        text: 'A one-time event that has passed needs nothing. It leaves the Events page by itself and stays in the Studio under its school year.',
      },
      { kind: 'seealso', items: ['post-event', 'cancel-a-class', 'trash'] },
    ],
  },
  {
    slug: 'office-hours',
    category: 'Every week',
    title: 'Change the office hours or the address',
    icon: 'times',
    lead: 'Typed once. The footer, the Contact page and Google all follow.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'A holiday or a term break' },
      {
        kind: 'path',
        items: ['Quick update', 'Change the office hours for a day'],
        link: { tool: 'quick-update' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Change the office hours for a day`.',
          'Pick the day, and the last day if it is more than one.',
          'Choose `Closed all day` or `Different hours`.',
          'Say why if you like, such as **Winter break**, and press the button.',
        ],
      },
      {
        kind: 'p',
        text: 'The website shows it on those days and goes back to the usual hours by itself.',
      },
      { kind: 'h', text: 'The usual hours' },
      {
        kind: 'path',
        items: ['Content', 'Site Settings', 'Identity & contact'],
        link: { doc: 'siteSettings', field: 'openingHours' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Content`, then `Site Settings`, and find `Office hours by day (optional)`.',
          'Add a row for each set of days with the same hours. A day with no row shows as closed.',
          'Press `Publish`. The footer and the Contact page then say when the office is open now, or when it opens next.',
        ],
      },
      { kind: 'h', text: 'The address, phone and email' },
      {
        kind: 'p',
        text: 'They are on the same tab: `Street address`, `City, state, ZIP`, `Phone (optional)` and `Public email`. Change one, publish, and every place that shows it changes.',
      },
      {
        kind: 'fold',
        title: 'I am not sure of it yet',
        body: [
          {
            kind: 'p',
            text: 'Untick the box that says it is confirmed, such as `The address is confirmed`. The website then shows a small "To confirm" beside it and keeps it out of search results.',
          },
        ],
      },
      { kind: 'seealso', items: ['quick-update', 'announcements'] },
    ],
  },
];
