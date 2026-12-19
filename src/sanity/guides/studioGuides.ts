// Safe to edit by hand
// =============================================================================
// Site Guide: Publishing, putting things right, and the Studio itself
// =============================================================================
// Plain data, one entry per page. How to write one, and every kind of block:
// docs/agent/studio-guides.md. content.ts puts the sections together.
// =============================================================================

import type { Guide } from './content.ts';
import { CHECKED, SITE } from './site.ts';

export const publishGuides: Guide[] = [
  {
    slug: 'website-status',
    category: 'Publish and fix',
    title: 'Is my change on the website yet?',
    icon: 'publishing',
    lead: 'The small line at the top right answers this, wherever you are.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['It says', 'What it means'],
        rows: [
          ['`Website up to date`', 'Everything you have published is on the website.'],
          [
            '`Updating the website, about 3 minutes`',
            'You published something and the website is being rebuilt. You do not need to wait.',
          ],
          [
            '`The website update is taking longer than usual`',
            'Your change is safe. Give it an hour.',
          ],
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Why it is not instant',
        text: 'The website is built ahead of time so it opens fast. Each time you publish it is built again, which takes a few minutes.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I published, but the website has not changed',
        body: [
          {
            kind: 'steps',
            items: [
              'Look at the line at the top right. If it says the website is updating, wait a few minutes.',
              'When it says `Website up to date`, reload the page on the website.',
              'Still the old words? Open it here. If it says `Changes` beside the title, it was not published. Press `Publish`.',
            ],
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The website update is taking longer than usual',
        body: [
          {
            kind: 'p',
            text: `Give it an hour. If there is a \`Try again\` button, press it once. Still stuck? Ask ${SITE.contactName}. Nothing you published is lost.`,
          },
        ],
      },
      { kind: 'seealso', items: ['start-here', 'somethings-wrong'] },
    ],
  },
  {
    slug: 'before-you-publish',
    category: 'Publish and fix',
    title: 'Check it before you publish',
    icon: 'checkup',
    lead: 'A last look that catches what is easy to miss.',
    diy: 'self',
    checked: CHECKED,
    was: ['help-panel', 'check-a-page'],
    body: [
      {
        kind: 'p',
        text: 'Three small buttons sit in the row of icons at the top right of whatever you are editing. On a narrow screen they fold into the three dots there.',
      },
      {
        kind: 'table',
        head: ['Button', 'What it opens'],
        rows: [
          ['`Ready to publish`', 'A list of what is left to fill in. `Show me` jumps to the box.'],
          [
            '`Before you publish`',
            'A closer look: links to things that are not published, and example words left over.',
          ],
          ['`Help for this page`', 'The guides for what you are editing, beside its boxes.'],
        ],
      },
      {
        kind: 'p',
        text: 'On a page, the three dots beside `Publish` at the bottom right also hold `Check this page...`. It looks for photos with no description, empty sections and links that go nowhere.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'None of this stops you.',
        text: 'Each line is a suggestion. A photo that is only decoration needs no description, and a link it doubts may be fine.',
      },
      { kind: 'h', text: 'Read it through yourself' },
      {
        kind: 'checklist',
        items: [
          'The dates, times and names are right.',
          'Every link goes where it says.',
          'No words still start with Example:',
          'It reads well on a phone. In `Live preview`, click `Phone`.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I cannot press Publish',
        body: [
          {
            kind: 'p',
            text: 'If it says `Nothing new to publish`, there are no changes waiting. If it says `Not ready to publish yet`, a box still needs something. Look down the page for a red note and fix that box.',
          },
        ],
      },
      { kind: 'seealso', items: ['share-a-preview', 'schedule-a-publish', 'checkup'] },
    ],
  },
  {
    slug: 'schedule-a-publish',
    category: 'Publish and fix',
    title: 'Publish something later',
    icon: 'times',
    lead: 'Write it now. It goes out at the time you choose.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'p', text: 'This works on pages, courses, events and notices.' },
      {
        kind: 'steps',
        items: [
          'Open it and write it as usual. Do not press `Publish`.',
          'Click the `Publishing` tab.',
          'Set `Publish automatically at` to the day and time you want.',
          {
            text: 'Leave it there.',
            see: 'the word `Scheduled` beside the title, and a line under `Coming up` on Home.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'The time is your own local time. It publishes within half an hour of it, and the website shows it a few minutes later, so leave a little room.',
      },
      {
        kind: 'p',
        text: 'Changed your mind? Empty the box before the time comes. Want it out now? Press `Publish`.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'If it is already on the website',
        text: 'It stays as it is until the time comes. Then your new version takes over.',
      },
      {
        kind: 'fold',
        title: 'A notice that should start on a certain day',
        body: [
          {
            kind: 'p',
            text: 'You can also publish it now and set `Show from (optional)`. Visitors see nothing until that day.',
          },
        ],
      },
      { kind: 'seealso', items: ['announcements', 'before-you-publish'] },
    ],
  },
  {
    slug: 'share-a-preview',
    category: 'Publish and fix',
    title: 'Show someone a page before it goes live',
    icon: 'link',
    lead: 'A private link to your draft. They need no login.',
    diy: 'self',
    checked: CHECKED,
    was: ['share-a-draft'],
    body: [
      { kind: 'h', text: 'A link that lasts for days' },
      {
        kind: 'steps',
        items: [
          'Open the page you are working on.',
          'Click the three dots beside `Publish` at the bottom right and choose `Share a preview`.',
          'Pick how long it should work: 1, 3, 7 or 14 days.',
          'Click `Make the link`, then `Copy`, and paste it into an email.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'The link is shown once.',
        text: 'Copy it right away. If you lose it, make another.',
      },
      { kind: 'h', text: 'A link for right now' },
      {
        kind: 'p',
        text: '`Copy share link`, in the same menu, copies a link that works for about an hour.',
      },
      { kind: 'h', text: 'Stop a link early' },
      {
        kind: 'p',
        text: 'Open `Share a preview` on the same page. Under `Links for this page that still work`, click `Stop this link`.',
      },
      {
        kind: 'p',
        text: 'The person sees the page as it stands, your unpublished changes included. They cannot change anything or open the rest of the Studio.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The link I sent has stopped working',
        body: [{ kind: 'p', text: 'It ran out. Make a new one, and pick more days this time.' }],
      },
      { kind: 'seealso', items: ['before-you-publish', 'live-preview'] },
    ],
  },
  {
    slug: 'undo-a-change',
    category: 'Publish and fix',
    title: 'Undo a change',
    icon: 'publishing',
    lead: 'Step back once, throw away your changes, or go back to last week.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['What happened', 'What to do'],
        rows: [
          ['I just did something wrong', '`Undo last change`'],
          ['I want none of today’s changes', '`Discard changes`'],
          ['It was right last week', '`History`'],
        ],
      },
      { kind: 'h', text: 'Step back once' },
      {
        kind: 'p',
        text: 'On a page, click the three dots beside `Publish` at the bottom right and choose `Undo last change`. `Redo` puts it back. **Ctrl Z** does the same when you are not typing in a box. It covers sections and photos as well as words.',
      },
      {
        kind: 'p',
        text: 'It only knows what you did since you opened the page, and it cannot take back a publish.',
      },
      { kind: 'h', text: 'Throw away what you have not published' },
      {
        kind: 'p',
        text: 'In the same menu, choose `Discard changes`. The page goes back to what is on the website now. It shows only when there are changes waiting.',
      },
      { kind: 'h', text: 'Go back to an earlier day' },
      {
        kind: 'steps',
        items: [
          'Open the page and click `History`, under `Publish`.',
          'Click a change in the list to see the page as it was then.',
          'Press `Revert to revision` at the bottom right, and say yes.',
          'Read it over and press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: `History goes back a few days. For anything older, ask ${SITE.contactName} and say which day you want.`,
      },
      {
        kind: 'fold',
        title: 'It says there is nothing to undo, or someone else edited it',
        body: [
          {
            kind: 'p',
            text: 'Nothing to undo means this page has no unpublished change to step back from. If someone else edited since, undo leaves their work alone. Reload the page and look before you change anything.',
          },
        ],
      },
      { kind: 'seealso', items: ['trash', 'arrange-sections'] },
    ],
  },
  {
    slug: 'trash',
    category: 'Publish and fix',
    title: 'Delete something, or bring it back',
    icon: 'trash',
    lead: 'Things go to the Trash first, and one click brings them back.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Put something in the Trash' },
      {
        kind: 'steps',
        items: [
          'Open it and click the three dots beside `Publish` at the bottom right.',
          {
            text: 'Choose `Move to Trash` and say yes.',
            see: 'it leaves its list at once, and the website a few minutes later.',
          },
        ],
      },
      { kind: 'p', text: 'In a list you can tick several rows and press `Move to Trash` once.' },
      { kind: 'h', text: 'Bring something back' },
      { kind: 'path', items: ['Content', 'Trash'], link: { pane: 'trash' } },
      {
        kind: 'p',
        text: 'Open the item and press `Bring it back`. It goes back where it was, with the same address, and back on the website if it was there before.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'May want it again soon?',
        text: '`Take off the website`, in the same menu, hides a course, an event or a notice and leaves it in its list as a draft. For a page you built, [archive it](guide:archive-a-page).',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I deleted something by mistake',
        body: [
          {
            kind: 'p',
            text: 'Open `Content`, then `Trash`, open it and press `Bring it back`. If it is not there, look under `Archived and older deleted items`.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'It will not let me move something to the Trash',
        body: [
          {
            kind: 'p',
            text: 'Something on the website still uses it, such as a course that points at a term. Open its `Used on` tab to see what. Take it out there, publish that, and try again.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Delete it for good',
        body: [
          {
            kind: 'p',
            text: 'Inside the Trash, `Delete forever` removes the copy. Only administrators see it, and it cannot be undone.',
          },
        ],
      },
      { kind: 'seealso', items: ['undo-a-change', 'archive-a-page'] },
    ],
  },
  {
    slug: 'rename-a-page',
    category: 'Publish and fix',
    title: 'Change a page’s name or address',
    icon: 'redirect',
    lead: 'The old address keeps working, so saved links still arrive.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'The name only' },
      { kind: 'p', text: 'Change the `Page title` and publish. The address stays the same.' },
      { kind: 'h', text: 'The address' },
      {
        kind: 'steps',
        items: [
          'Open the page you built and find `Web address`.',
          'Type the new one: small letters and dashes, no spaces.',
          {
            text: 'Press `Publish`.',
            see: 'a note that the old link keeps working. Anyone who uses it is sent to the new one.',
          },
        ],
      },
      { kind: 'p', text: 'The built-in pages, such as About and Courses, keep their addresses.' },
      { kind: 'seealso', items: ['redirects', 'new-page'] },
    ],
  },
  {
    slug: 'redirects',
    category: 'Publish and fix',
    title: 'Forward an old address',
    icon: 'redirect',
    lead: 'For a link from the old website, or one printed on a card.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Pages', 'Redirects'], link: { pane: 'pages;redirect' } },
      {
        kind: 'steps',
        items: [
          'Open `Pages` and click `Redirects` over the list. Start a new one.',
          'Under `Old address (that should forward)`, type what people use, starting with a slash: **/open-house**.',
          'Under `Send them to`, type where they should land, like **/events**.',
          'Leave `Permanent move?` on, unless it is only for a while.',
          'Press `Publish`. It works after the next website update.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Leave old ones alone.',
        text: 'They cost nothing, and each one is a visitor who still arrives.',
      },
      { kind: 'seealso', items: ['rename-a-page', 'checkup'] },
    ],
  },
  {
    slug: 'somethings-wrong',
    category: 'Publish and fix',
    title: 'Something’s wrong?',
    icon: 'help',
    lead: 'Start here when the Studio or the website is not doing what you expect.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['What you see', 'Where to look'],
        rows: [
          [
            'My change is not on the website',
            '[Is my change on the website yet?](guide:website-status)',
          ],
          ['I cannot press Publish', '[Check it before you publish](guide:before-you-publish)'],
          [
            'I deleted or spoiled something',
            '[Undo a change](guide:undo-a-change), or [the Trash](guide:trash)',
          ],
          [
            'A notice or an event is not showing',
            '[Notices](guide:announcements), or [events](guide:post-event)',
          ],
          [
            'A course says the wrong seats or dates',
            '[Seats](guide:seats), or [when it runs](guide:course-schedule)',
          ],
          [
            'A part of the home page is gone',
            '[The home page, part by part](guide:home-page-sections)',
          ],
        ],
      },
      { kind: 'h', text: 'Still stuck' },
      {
        kind: 'steps',
        items: [
          'Reload the Studio. What you typed is saved.',
          'If the same thing happens, take a picture of the screen.',
          `Email ${SITE.contactName} from the foot of \`Home\`, with the picture and what you were doing.`,
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'An error is not your fault.',
        text: 'Do not click buttons to make it go away, above all one called `Remove field`. Close the page and ask.',
      },
      { kind: 'seealso', items: ['diy-vs-nathan', 'website-status'] },
    ],
  },
];

export const studioGuides: Guide[] = [
  {
    slug: 'lists',
    category: 'The Studio itself',
    title: 'Find something in a list',
    icon: 'overview',
    lead: 'Courses, events, pages and the rest open as lists you can search and sort.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'bullets',
        items: [
          'The tabs over a list narrow it. Events open on `Coming up`. Courses have `This term` and `Not on a term`.',
          'The search box over the list looks through the names in it.',
          'Click a column’s name to sort by it. Click again to turn it round.',
          'Click a row to open it. The three dots at its end hold more.',
        ],
      },
      { kind: 'h', text: 'Change several at once' },
      {
        kind: 'steps',
        items: [
          'Tick the boxes at the left of the rows.',
          'Press `Publish` or `Move to Trash` in the bar that appears.',
        ],
      },
      { kind: 'h', text: 'Change the order' },
      {
        kind: 'p',
        text: 'Pricing tiers, testimonials and teachers show on the website in the order you set. Drag them by the handle. For teachers, click `Change the order` first.',
      },
      { kind: 'seealso', items: ['search-and-shortcuts', 'trash'] },
    ],
  },
  {
    slug: 'search-and-shortcuts',
    category: 'The Studio itself',
    title: 'Search and keyboard shortcuts',
    icon: 'search',
    lead: 'Get to anything without the menu.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Click `Search or jump to…` at the top, or press **Ctrl K**. Type part of a course, a person, a page, a screen or a guide. The arrow keys move down the list and Enter opens.',
      },
      {
        kind: 'table',
        head: ['Press', 'To'],
        rows: [
          ['**Ctrl K**', 'Search'],
          ['**Ctrl Alt P**', 'Publish what is open'],
          ['**Ctrl Z**', 'Undo'],
          ['**Ctrl \\**', 'Make the menu smaller, or bring it back'],
          ['**?**', 'See every shortcut'],
        ],
      },
      {
        kind: 'p',
        text: 'On a Mac, press Command where it says Ctrl. Publish is the exception: it is Control, Option, P.',
      },
      { kind: 'seealso', items: ['find-your-way', 'lists'] },
    ],
  },
  {
    slug: 'checkup',
    category: 'The Studio itself',
    title: 'What the Checkup finds',
    icon: 'checkup',
    lead: 'A look over the whole website for things worth fixing. It changes nothing.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Checkup'], link: { tool: 'checkup' } },
      {
        kind: 'steps',
        items: [
          'Open `Checkup`. The most pressing things are first.',
          'Read a line and click its link. It opens the right place.',
          'Fix it and publish.',
          'Press `Check again`.',
        ],
      },
      {
        kind: 'table',
        head: ['It often says', 'What to do'],
        rows: [
          ['A page has no Google description', '[Write one](guide:search-sharing), in a sentence.'],
          ['A term has ended but is not closed', 'Set its `Status` to `Closed`.'],
          ['A notice is past its end date', 'Turn off `Enabled` on it.'],
          ['A course has seats set by hand', 'Check it is still true. See [seats](guide:seats).'],
          ['A question has no group', 'Give it a `Category`.'],
          ['A teacher has no portrait or bio', 'Add it on their profile.'],
        ],
      },
      { kind: 'p', text: 'You do not have to clear every line. `Good to know` is only that.' },
      { kind: 'seealso', items: ['before-you-publish', 'home-page'] },
    ],
  },
  {
    slug: 'site-stats',
    category: 'The Studio itself',
    title: 'Visitors and the Report',
    icon: 'people',
    lead: 'How many people came, what they read, and how they found you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'This week, on Home' },
      {
        kind: 'p',
        text: 'Home shows the visits in the last 7 days against the 7 before, the pages people read most, and how they found the website. Nobody is followed around the web to count them.',
      },
      { kind: 'h', text: 'The whole month' },
      { kind: 'path', items: ['Report'], link: { tool: 'report' } },
      { kind: 'p', text: '`Report` shows a month, a quarter or a year. Choose which at the top.' },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Good for comparing, not for quoting.',
        text: 'Small numbers jump from week to week. Look at a few weeks before you read much into one.',
      },
      {
        kind: 'fold',
        title: 'It says it is not set up or not connected',
        body: [
          { kind: 'p', text: `That is done once, outside the Studio. Ask ${SITE.contactName}.` },
        ],
      },
      { kind: 'seealso', items: ['home-page', 'search-sharing'] },
    ],
  },
  {
    slug: 'studio-on-your-phone',
    category: 'The Studio itself',
    title: 'Put the Studio on your phone',
    icon: 'quickUpdate',
    lead: 'An icon on your home screen that opens the Studio like an app.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'p', text: 'You do this once on each phone.' },
      { kind: 'h', text: 'On an iPhone' },
      {
        kind: 'steps',
        items: [
          'Open **Safari** and go to the website’s address with **/studio** on the end.',
          'Sign in.',
          'Tap `Share`, the square with an arrow pointing up.',
          'Scroll down, tap `Add to Home Screen`, then `Add`.',
        ],
      },
      { kind: 'h', text: 'On an Android phone' },
      {
        kind: 'steps',
        items: [
          'Open **Chrome** and go to the website’s address with **/studio** on the end.',
          'Sign in.',
          'Tap the three dots at the top right.',
          'Tap `Install app`, or `Add to Home screen` on some phones.',
        ],
      },
      {
        kind: 'p',
        text: '`Quick update` is made for a phone. Longer jobs, like a new course or a page, are easier at a desk.',
      },
      { kind: 'seealso', items: ['quick-update', 'seats'] },
    ],
  },
];
