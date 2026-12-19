// Safe to edit by hand
// =============================================================================
// Site Guide: Pages and their sections, menus and settings
// =============================================================================
// Plain data, one entry per page. How to write one, and every kind of block:
// docs/agent/studio-guides.md. content.ts puts the sections together.
// =============================================================================

import type { Guide } from './content.ts';
import { CHECKED, SITE } from './site.ts';

export const pageGuides: Guide[] = [
  {
    slug: 'edit-page',
    category: 'Pages',
    title: 'Change the words on a page',
    icon: 'page',
    lead: 'Click the words on the real page, type, and publish.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'steps',
        items: [
          'Open `Live preview` in the menu.',
          {
            text: 'Click `All pages` and pick the page.',
            see: 'the real page, with your unpublished changes on it.',
          },
          'Turn on `Edit mode`, above the page.',
          'Click the words you want to change. The box that holds them opens beside the page.',
          'Type. The page changes as you go.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'From the list instead' },
      { kind: 'path', items: ['Pages', 'Built-in pages'], link: { pane: 'pages' } },
      {
        kind: 'p',
        text: 'Open `Pages`. The pages you built are in the list. Home, About, Courses and the rest are under `Built-in pages`. Every page has the same parts:',
      },
      {
        kind: 'table',
        head: ['Tab', 'What is in it'],
        rows: [
          ['`Hero`', 'The big opening headline and the line under it.'],
          [
            '`Page sections`',
            'Everything in the middle. On a page you built it is called `Sections`.',
          ],
          ['`Final CTA`', 'The band at the very bottom, with its button.'],
          ['`Search & sharing`', 'How the page looks in Google and in a message.'],
          ['`Publishing`', 'A time for it to publish by itself.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Empty boxes are fine.',
        text: 'On the built-in pages, an empty box means the website uses its own wording. Type in one only to change it.',
      },
      {
        kind: 'fold',
        title: 'Courses and Faculty fill themselves',
        body: [
          {
            kind: 'p',
            text: 'The list of courses and the list of teachers are not sections. They come from `Courses` and `Faculty`, and always sit under whatever you add. To change a card, edit that course or that person.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I click words in the preview and nothing opens',
        body: [
          {
            kind: 'p',
            text: 'Check that `Edit mode` is on. When it is off the page works like the website, so a click follows the link. If the page looks stuck, press the round arrow, `Reload the preview`.',
          },
        ],
      },
      { kind: 'seealso', items: ['sections', 'home-page-sections', 'before-you-publish'] },
    ],
  },
  {
    slug: 'home-page-sections',
    category: 'Pages',
    title: 'The website’s home page, part by part',
    icon: 'home',
    lead: 'What fills itself, what you write, and where each part comes from.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Pages', 'Built-in pages'], link: { doc: 'homePage' } },
      { kind: 'h', text: 'The top' },
      {
        kind: 'p',
        text: 'The big term name is the next term. The three covers are courses marked `Recommended starting course`, then `Featured`. On the `Hero` tab you write `Hero headline`, the line in italics under the term, and the two buttons.',
      },
      {
        kind: 'p',
        text: 'Two boxes there are no longer shown on the website: the small words above the headline, and the photos.',
      },
      { kind: 'h', text: 'The middle' },
      {
        kind: 'p',
        text: 'These are sections. Click one in `Page sections` to change its wording.',
      },
      {
        kind: 'table',
        head: ['Part', 'Where its facts come from'],
        rows: [
          ['Contents', 'Every course, one line each, and a note from the faculty that you write.'],
          ['The courses', 'Every course, as a cover.'],
          [
            'The reply card',
            'You write the first two questions and the course each answer leads to. The price levels fill in the third.',
          ],
          ['Contributors', 'The teachers, and what each teaches next term.'],
          ['Letters', 'Testimonials marked `Featured`.'],
          ['Rates', 'The price levels. The group rate stays hidden until you type one.'],
          [
            'Next issue',
            'The term after next, with the newsletter sign-up. Hidden when there is no later term.',
          ],
          ['For pastors', 'Hidden until you upload the bulletin insert or add the catalog link.'],
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A part of the home page has disappeared',
        body: [
          {
            kind: 'p',
            text: 'Some parts hide when they have nothing to show. Next issue needs a later term under `Terms`. For pastors needs its file or link. Letters needs a testimonial marked `Featured`.',
          },
        ],
      },
      { kind: 'seealso', items: ['edit-page', 'terms', 'feature-a-course'] },
    ],
  },
  {
    slug: 'sections',
    category: 'Pages',
    title: 'Add a section',
    icon: 'sections',
    lead: 'Sections are the bands a page is built from. You choose one from pictures.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page and click its `Page sections` tab. On a page you built it is called `Sections`.',
          'Click `Add a section`, at the end of the list. To put one between two others, point at the gap and click `Add a section here`.',
          {
            text: 'Pick a group on the left, or type in the search box: **photo**, **question**, **map**.',
            see: 'a picture of every kind, with the ones that suit this page first.',
          },
          'Click the one you want. It goes on the page and its boxes open.',
          'Fill it in and press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'Not sure which to pick? See [Which section to use](guide:which-section). The page sets the background colors for you.',
      },
      { kind: 'h', text: 'Beside the real page' },
      {
        kind: 'p',
        text: 'In `Live preview`, open the page and click `This page`. The same list sits beside the page, and you see each change as you make it.',
      },
      {
        kind: 'fold',
        title: 'A dashed box shows where my section should be',
        body: [
          {
            kind: 'p',
            text: 'It has nothing in it yet. Fill it in and the real thing takes its place. Visitors never see the box.',
          },
        ],
      },
      { kind: 'seealso', items: ['arrange-sections', 'which-section', 'saved-sections'] },
    ],
  },
  {
    slug: 'arrange-sections',
    category: 'Pages',
    title: 'Move, copy or remove a section',
    icon: 'sections',
    lead: 'The top of the list is the top of the page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Move one' },
      {
        kind: 'p',
        text: 'Open the page’s list of sections and drag one by the dots at its left edge.',
      },
      { kind: 'h', text: 'Copy or remove one' },
      {
        kind: 'p',
        text: 'Click the three dots on the section. `Duplicate` puts a copy below it. `Remove` takes it off the page. Nothing changes for visitors until you publish.',
      },
      { kind: 'h', text: 'Change one after another' },
      {
        kind: 'p',
        text: 'Click a section and its boxes open in a window. The arrows at the top, `Previous section` and `Next section`, take you through the page without closing it.',
      },
      { kind: 'h', text: 'Take one to another page' },
      {
        kind: 'steps',
        items: [
          'On the section, click the three dots, then `Copy`.',
          'Open the other page’s list of sections, click the three dots at the top of the list and choose `Paste field`.',
          'Check where it landed, and publish that page.',
        ],
      },
      { kind: 'p', text: 'To use the same one often, [save it](guide:saved-sections).' },
      {
        kind: 'fold',
        fix: true,
        title: 'I removed the wrong section',
        body: [
          {
            kind: 'p',
            text: 'Click the three dots beside `Publish` at the bottom right and choose `Undo last change`. It steps back one change at a time.',
          },
        ],
      },
      { kind: 'seealso', items: ['sections', 'undo-a-change', 'live-preview'] },
    ],
  },
  {
    slug: 'which-section',
    category: 'Pages',
    title: 'Which section to use',
    icon: 'sections',
    lead: 'What you want to say, and the section that says it.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['You want to', 'Use'],
        rows: [
          ['Write some paragraphs', '`Text section`, or `Text in columns` for a long one'],
          ['Put a photo beside words', '`Image + text`'],
          ['Show several photos', '`Photo gallery`, or `One wide photo with a caption`'],
          [
            'Print a letter or a verse',
            '`A letter (a note from the director or a teacher)`, or `Quote / scripture`',
          ],
          ['Send people somewhere', '`Call-to-action band`, or `Row of buttons or link cards`'],
          ['Answer questions', '`Fold-out questions and answers`'],
          [
            'Say when and where',
            '`Event details (date, time, place)`, or `Schedule (times and what happens)`',
          ],
          ['Explain steps', '`Steps on a path`'],
          ['Count down to a day', '`Countdown to a date`'],
          [
            'Show how to find you',
            '`Map and directions`, `Office hours` or `Contact card (email and phone)`',
          ],
          ['Let people write to you', '`Form`'],
        ],
      },
      { kind: 'h', text: 'Sections that fill themselves' },
      {
        kind: 'p',
        text: 'The groups with "from the catalog" or "from the roster" in their names read your lists. They stay right without you: courses, events, teachers, testimonials, questions and prices. You write only the heading.',
      },
      {
        kind: 'fold',
        title: 'The ones under Page sections (Rule & Ledger)',
        body: [
          {
            kind: 'p',
            text: 'These are the parts the website’s own pages are made of. You choose what they say and where they go. Their design does not change.',
          },
        ],
      },
      { kind: 'seealso', items: ['sections', 'section-looks'] },
    ],
  },
  {
    slug: 'section-looks',
    category: 'Pages',
    title: 'Change how a section looks',
    icon: 'brandKit',
    lead: 'A short list of designs, where a section has more than one.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'You never pick a background color. The page works out a rhythm of paper, warm and green bands and keeps the words easy to read. Move a section and it adjusts.',
      },
      {
        kind: 'steps',
        items: [
          'Open the page and click the section.',
          'Look for a `Look` box, or `Which side is the picture on?` or `How many across`.',
          'Pick one and press `Publish`.',
        ],
      },
      {
        kind: 'table',
        head: ['Choice', 'A good use'],
        rows: [
          [
            '`Which side is the picture on?`',
            'Take turns down a long page, so two picture sections in a row do not match.',
          ],
          ['`How many across`', 'Two, when the section holds exactly two things.'],
          ['`Look`', 'A framed card instead of a plain one, or a louder notice.'],
        ],
      },
      { kind: 'p', text: 'On a phone everything stacks, so no choice here can spoil it.' },
      {
        kind: 'fold',
        title: 'I see no choices at all',
        body: [
          {
            kind: 'p',
            text: 'That kind of section has one design. It is meant to stay the same everywhere.',
          },
        ],
      },
      { kind: 'seealso', items: ['emphasize-words', 'brand', 'sections'] },
    ],
  },
  {
    slug: 'emphasize-words',
    category: 'Pages',
    title: 'Bold a phrase, or color one word',
    icon: 'text',
    lead: 'Two small ways to make words stand out.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'One word of a heading in color' },
      {
        kind: 'steps',
        items: [
          'Write the heading first.',
          'In the same section, find `Accent word in the heading` and type a word that is already in it.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'In `Live preview` it is easier: click the heading, press `Color a word`, and click the word.',
      },
      { kind: 'h', text: 'Bold and italic' },
      {
        kind: 'p',
        text: 'In longer text, select the words and press the bold or italic button over the box. Some one-line boxes have a second box under them with the same two buttons. What you type there is used instead.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'One phrase, not a sentence.',
        text: 'If everything stands out, nothing does. Only one word or phrase in a heading is colored.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'My colored word is not showing',
        body: [
          {
            kind: 'p',
            text: 'It has to be spelled the way it is in the heading. Capitals do not matter.',
          },
        ],
      },
      { kind: 'seealso', items: ['section-looks', 'edit-page'] },
    ],
  },
  {
    slug: 'saved-sections',
    category: 'Pages',
    title: 'Save a section and use it again',
    icon: 'savedSection',
    lead: 'Get a band right once, then put it on any page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Save one' },
      {
        kind: 'steps',
        items: [
          'Open the page that has it.',
          'Click the three dots beside `Publish` at the bottom right, and choose `Save a section as preset...`.',
          'Pick the section, give it a name you will know later, and click `Save section`.',
        ],
      },
      { kind: 'h', text: 'Put it on a page' },
      {
        kind: 'steps',
        items: [
          'Open the page and click `Add a section`.',
          'Click `Saved sections` on the left of the window.',
          'Find yours. Click `Add a copy` or `Add synced`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'table',
        head: ['Choose', 'What happens later'],
        rows: [
          ['`Add a copy`', 'It belongs to that page. Change it there and nothing else changes.'],
          [
            '`Add synced`',
            'It stays the same everywhere. Change the saved section, publish it, and every page follows.',
          ],
        ],
      },
      { kind: 'h', text: 'The seasonal ones' },
      {
        kind: 'p',
        text: 'Some are ready for the moments every term brings: enrollment is open, apply by soon, an info session, the first week, a course is full, between terms, Advent or Lent. Their names begin with **Season**. Replace the words that start **Example:** before you use one.',
      },
      { kind: 'h', text: 'Change or tidy the saved ones' },
      { kind: 'path', items: ['Pages', 'Saved sections'], link: { pane: 'pages;sectionPreset' } },
      {
        kind: 'p',
        text: 'Nothing in this list shows on the website until a page uses it. One saved section can hold up to twelve that go together.',
      },
      {
        kind: 'fold',
        title: 'Add synced is grayed out',
        body: [
          {
            kind: 'p',
            text: 'The saved section has not been published. Open it, press `Publish`, and come back.',
          },
        ],
      },
      { kind: 'seealso', items: ['sections', 'arrange-sections'] },
    ],
  },
  {
    slug: 'live-preview',
    category: 'Pages',
    title: 'Work in Live preview',
    icon: 'preview',
    lead: 'The real page on one side, its boxes on the other.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'table',
        head: ['Click', 'To'],
        rows: [
          ['`All pages`', 'See every page and open one.'],
          [
            '`This page`',
            'See this page’s sections as a list. Drag them, or use the three dots to copy or remove one.',
          ],
          ['`Desktop` or `Phone`', 'See the page at that size.'],
          ['`Edit mode`', 'Click words to change them. Off, the page works like the website.'],
          ['`Open on the website`', 'Open the page as visitors see it now.'],
        ],
      },
      {
        kind: 'p',
        text: 'With `Edit mode` on, click a heading or a line and press `Edit here` to type right on the page. Point at a section and right-click it to add one above or below, copy it, move it or remove it.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Only you can see it.',
        text: 'The page here shows your drafts. Visitors see them after you publish.',
      },
      { kind: 'h', text: 'Copy, archive or add to the menu' },
      {
        kind: 'p',
        text: 'In `All pages`, the three dots beside a page you built hold `Duplicate`, `Archive` and `Add to menu`. See [Copy a page](guide:page-housekeeping) and [Archive a page](guide:archive-a-page).',
      },
      { kind: 'seealso', items: ['edit-page', 'arrange-sections', 'share-a-preview'] },
    ],
  },
  {
    slug: 'new-page',
    category: 'Pages',
    title: 'Build a new page',
    icon: 'pages',
    lead: 'Start from a layout that is already filled in, then make it yours.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes for a short page',
    ready: ['The words, even a rough draft', 'One or two photos'],
    body: [
      { kind: 'path', items: ['Pages', 'New page'], link: { create: 'page' } },
      {
        kind: 'steps',
        items: [
          'Open `Pages` and click `New page`.',
          'Pick a starting point from the table below.',
          'Type the `Page title`.',
          {
            text: 'Under `Web address`, click `Generate`.',
            see: 'the end of the address, made from the title.',
          },
          'Replace every word that starts **Example:**, and add or remove sections.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'table',
        head: ['For', 'Start from'],
        rows: [
          ['Most pages', '`Simple text page`, `Simple page` or `Blank page`'],
          ['Facts and answers', '`Information with questions` or `Questions page`'],
          [
            'Enrollment',
            '`Term announcement`, `Term notice`, `Info session invitation`, `Course info night` or `How to enroll`',
          ],
          ['Teaching', '`Lecture or study series`, `Reading list` or `Faculty spotlight`'],
          ['Churches and givers', '`For congregations` or `Scholarships and support`'],
          ['Mostly pictures', '`Photo story`'],
        ],
      },
      { kind: 'h', text: 'Put it in the menu' },
      {
        kind: 'p',
        text: 'Nothing links to a new page yet. In `Live preview`, open `All pages`, click the three dots beside it and choose `Add to menu`. Then publish `Site Settings`, because the menu is kept there. Pages already in it say `In menu`. To rename or move the link, see [The top menu](guide:top-menu).',
      },
      {
        kind: 'fold',
        title: 'Add to menu is grayed out',
        body: [
          {
            kind: 'p',
            text: 'Either the menu is full, at six links, or the website is using its built-in menu. [The top menu](guide:top-menu) covers both.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'It says the web address is already used',
        body: [
          {
            kind: 'p',
            text: 'Another page has it, or the website keeps it for a page of its own. Add a word to make it different.',
          },
        ],
      },
      { kind: 'seealso', items: ['sections', 'top-menu', 'search-sharing'] },
    ],
  },
  {
    slug: 'page-housekeeping',
    category: 'Pages',
    title: 'Copy a page',
    icon: 'document',
    lead: 'Start a page from one you already have.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'steps',
        items: [
          'In `Live preview`, open `All pages`.',
          {
            text: 'Click the three dots beside a page you built and choose `Duplicate`.',
            see: 'the copy open, with "copy" at the end of its name and its address.',
          },
          'Change the `Page title` and the `Web address`, and whatever else differs.',
          'Press `Publish` when it is ready.',
        ],
      },
      {
        kind: 'p',
        text: 'The copy is private until you publish it. With the page open, `Duplicate` is also behind the three dots beside `Publish`.',
      },
      {
        kind: 'p',
        text: 'Home, About, Courses and the other built-in pages cannot be copied: there is only ever one of each.',
      },
      { kind: 'seealso', items: ['new-page', 'archive-a-page', 'saved-sections'] },
    ],
  },
  {
    slug: 'archive-a-page',
    category: 'Pages',
    title: 'Archive a page, and bring it back',
    icon: 'document',
    lead: 'Take a page off the website and keep every word of it.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Put one away' },
      {
        kind: 'steps',
        items: [
          'In `Live preview`, open `All pages`.',
          'Click the three dots beside a page you built and choose `Archive`.',
          'Publish the page, or press `Publish now` in the note that comes up. Until you do, it is still on the website.',
        ],
      },
      {
        kind: 'p',
        text: 'A few minutes later visitors no longer find it, and any link to it in the top menu stops showing.',
      },
      { kind: 'h', text: 'Bring one back' },
      {
        kind: 'steps',
        items: [
          'Find it under the archived pages at the foot of the same list, or on the `Archived` tab under `Pages`.',
          'Click the three dots beside it and choose `Restore`, then publish it.',
        ],
      },
      {
        kind: 'p',
        text: 'If its link is still in the menu, the link comes back too. The row says `In menu` when it is. If not, choose `Add to menu`. To take a link out for good, choose `Remove from menu`. Either way, publish `Site Settings` after.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Finished with it for good?',
        text: 'Use `Move to Trash` instead. See [Delete something, or bring it back](guide:trash).',
      },
      { kind: 'seealso', items: ['page-housekeeping', 'top-menu', 'trash'] },
    ],
  },
  {
    slug: 'photos',
    category: 'Pages',
    title: 'Add or change a photo',
    icon: 'image',
    lead: 'Put the photo in, choose what must stay in view, and say what it shows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page, course or person and find the photo’s box.',
          'Drag a photo onto it, or click `Upload`. Click `Select` to use one you have uploaded before.',
          'Fill in `Alt text`: one plain sentence saying what the photo shows.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'What to write',
        text: '**Adult students discussing a text around a table**, not "photo of class" or "IMG_4471". It is read aloud to people who cannot see it, and Google reads it too.',
      },
      { kind: 'h', text: 'Good photos to use' },
      {
        kind: 'bullets',
        items: [
          'The largest, sharpest one you have. The website makes the smaller sizes.',
          'For a wide photo across the page, about 2000 pixels across.',
          'For the picture in a shared link, about 1200 by 630 pixels.',
        ],
      },
      { kind: 'h', text: 'Every photo you have' },
      {
        kind: 'p',
        text: '`Media` in the menu holds them all. Search there before you upload the same one twice.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The website cuts off part of my photo',
        body: [
          {
            kind: 'p',
            text: 'Point at the photo in its box and click the crop button, `Crop image`. Move the circle onto the part that must always show, like a face, and publish.',
          },
        ],
      },
      { kind: 'seealso', items: ['hero-photo', 'edit-page', 'faculty'] },
    ],
  },
  {
    slug: 'hero-photo',
    category: 'Pages',
    title: 'Put a photo behind a page’s headline',
    icon: 'image',
    lead: 'One wide photo across the top, with the headline over it.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page and click its `Hero` tab. It works on the pages you built and most of the built-in ones, but not on Home or About.',
          'Add the `Hero background image` and its alt text.',
          'Set `Hero style` to `Photo behind the words`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'The headline is set in white over a green shade, so it stays readable on any photo. `Short-facts card (optional)` adds a small card beside it, good for an open evening with its date.',
      },
      { kind: 'p', text: 'To go back, set `Hero style` to `Standard`.' },
      { kind: 'seealso', items: ['photos', 'edit-page'] },
    ],
  },
  {
    slug: 'forms',
    category: 'Pages',
    title: 'Change a form',
    icon: 'form',
    lead: 'The questions on the contact form and the request for information.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Change a question' },
      { kind: 'path', items: ['Forms'], link: { pane: 'content;form' } },
      {
        kind: 'steps',
        items: [
          'Open `Forms` and click the form.',
          'Click its `Fields` tab.',
          'Click a question to reword it, drag to move it, or click `Add item` for a new one.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Keep the email and the name.',
        text: 'The website needs one email question and a name question to send the message and let you reply.',
      },
      { kind: 'h', text: 'Split a long form into steps' },
      {
        kind: 'steps',
        items: [
          'Click the question that should begin a step and fill in `Start a new step here` with a short name, like **About you**.',
          'Do the same on the first question of each later step.',
          'Press `Publish`. People see one step at a time, with Next and Back.',
        ],
      },
      { kind: 'h', text: 'What people see after sending' },
      {
        kind: 'p',
        text: '`Success message` is the thank-you. `What happens next` is a short list under it, so they know what to expect.',
      },
      {
        kind: 'fold',
        title: 'The topic and the term fill themselves in',
        body: [
          {
            kind: 'p',
            text: 'When someone asks about a course from its page, the form names the course and picks its topic and term. That works while the choices on the form are spelled like your teaching areas and terms.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'To read what people sent, see [Answer messages from the website](guide:messages).',
      },
      { kind: 'seealso', items: ['messages', 'which-section'] },
    ],
  },
];

export const settingsGuides: Guide[] = [
  {
    slug: 'top-menu',
    category: 'Menus and settings',
    title: 'The top menu',
    icon: 'link',
    lead: 'The links across the top of every page, and the same ones on a phone.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add, rename or move a link' },
      {
        kind: 'path',
        items: ['Content', 'Site Settings', 'Navigation (menus)'],
        link: { doc: 'siteSettings', field: 'navItems' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Content`, then `Site Settings`, and click the `Navigation (menus)` tab.',
          'Under `Top menu links`, click the button that adds an item and choose `Link` or `Dropdown menu`.',
          'Type the `Label`: the words people see.',
          'Choose `A page on this site` and pick the page. For somewhere else, choose `Another website`.',
          'Drag the items into order.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Your list becomes the whole menu.',
        text: 'While it is empty the website uses its built-in menu. As soon as you add one link, only your links show, so add every one you want. Six fit.',
      },
      { kind: 'h', text: 'The short way, for a page you built' },
      {
        kind: 'p',
        text: 'In `Live preview`, open `All pages`, click the three dots beside the page and choose `Add to menu` or `Remove from menu`. The link goes at the end. Publish `Site Settings` after, because the menu is kept there. It is grayed out when the menu is full, and while the website is still using its built-in menu.',
      },
      { kind: 'h', text: 'A menu that drops down' },
      {
        kind: 'p',
        text: 'Choose `Dropdown menu`, give it a `Menu label`, and add a link for each page under it.',
      },
      { kind: 'h', text: 'The small words on a phone' },
      {
        kind: 'p',
        text: 'On a phone each link can end in two or three small words. Type them in the link’s `Menu note (optional)`. Courses, Faculty and Pricing write their own.',
      },
      {
        kind: 'fold',
        title: 'A link shows an address typed by hand',
        body: [
          {
            kind: 'p',
            text: 'Older links use `Address (typed by hand)`. It works, but it breaks if the page’s address changes. Clear it and pick the page instead.',
          },
        ],
      },
      { kind: 'seealso', items: ['footer', 'header-button', 'archive-a-page'] },
    ],
  },
  {
    slug: 'footer',
    category: 'Menus and settings',
    title: 'The footer',
    icon: 'link',
    lead: 'The A to Z of links at the foot of every page, and the details beside it.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Content', 'Site Settings', 'Navigation (menus)'],
        link: { doc: 'siteSettings', field: 'footerColumns' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Content`, then `Site Settings`, and click the `Navigation (menus)` tab.',
          'Find `Footer index links` and open a column.',
          'Add a link, or click one to change it.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'The website sorts the links A to Z by itself. The columns only keep your list tidy here. A page linked twice shows once.',
      },
      {
        kind: 'table',
        head: ['To change', 'Go to'],
        rows: [
          ['Privacy and Accessibility links', '`Footer index: extra links`, on the same tab'],
          ['The address, hours and email', 'The `Identity & contact` tab'],
          ['The social links and the credit', 'The `Social & footer` tab'],
        ],
      },
      { kind: 'seealso', items: ['top-menu', 'office-hours'] },
    ],
  },
  {
    slug: 'header-button',
    category: 'Menus and settings',
    title: 'The header button and the logo',
    icon: 'brandKit',
    lead: 'The button at the top right of every page, and the name at the top left.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'The button' },
      {
        kind: 'path',
        items: ['Content', 'Site Settings', 'Navigation (menus)'],
        link: { doc: 'siteSettings', field: 'headerCta' },
      },
      {
        kind: 'p',
        text: 'Open `Header button`. `Button text` is what it says, and `Where the button goes` is where it leads. Leave both empty for the built-in one. Turn off `Show the header button` to take it away everywhere.',
      },
      { kind: 'h', text: 'The logo' },
      {
        kind: 'path',
        items: ['Content', 'Site Settings', 'Identity & contact'],
        link: { doc: 'siteSettings', field: 'logo' },
      },
      {
        kind: 'p',
        text: 'The website sets the Academy’s name in type. To use a picture instead, upload it to `Logo (optional)`, with the spare space around it trimmed off, and fill in its alt text. Remove it and the typed name comes back.',
      },
      {
        kind: 'p',
        text: 'The small picture in a browser tab is `Favicon (browser tab icon)`, on the same tab.',
      },
      { kind: 'seealso', items: ['top-menu', 'brand'] },
    ],
  },
  {
    slug: 'newsletter',
    category: 'Menus and settings',
    title: 'The newsletter sign-up',
    icon: 'message',
    lead: 'Turn it on or off, and change what it says.',
    diy: 'mixed',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Content', 'Site Settings', 'Newsletter'],
        link: { doc: 'siteSettings', field: 'newsletter' },
      },
      {
        kind: 'p',
        text: 'You can change the `Heading`, the `Blurb`, the `Button label` and the `Success message` here. `Enable newsletter signup` turns the whole thing on or off. Press `Publish` after.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Leave the address boxes alone.',
        text: `\`Form action URL\` and \`Audience / list ID\` connect the form to the newsletter service. If you change services, ask ${SITE.contactName}.`,
      },
      { kind: 'seealso', items: ['footer', 'home-page-sections'] },
    ],
  },
  {
    slug: 'search-sharing',
    category: 'Menus and settings',
    title: 'How a page looks in Google',
    icon: 'search',
    lead: 'The title and the line under it, and the card when somebody shares a link.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Open a page and click its `Search & sharing` tab. On a course the tab is `SEO`. On a wide screen these boxes sit in a card headed `Google`. Pictures of the Google result and of a shared link redraw as you type.',
      },
      { kind: 'h', text: 'The four boxes' },
      {
        kind: 'table',
        head: ['Box', 'What to put in it'],
        rows: [
          [
            '`SEO title`',
            'The line people click in Google. 50 to 60 characters. Empty uses the page’s own title.',
          ],
          [
            '`SEO description`',
            'The sentence under it, 150 to 160 characters. Write it to a person deciding whether to click.',
          ],
          [
            '`Social share image`',
            'The picture in a text or a post. Empty uses the one for the whole website.',
          ],
          ['`Hide this page from search engines`', 'Off for every ordinary page.'],
        ],
      },
      { kind: 'p', text: 'All four can stay empty. Press `Publish` when you change one.' },
      { kind: 'h', text: 'Keep a page out of Google' },
      {
        kind: 'p',
        text: 'Turn on `Hide this page from search engines` and publish. People with the address can still open it, so use it for a page you hand out by link, never for anything secret.',
      },
      {
        kind: 'fold',
        title: 'Google still shows the old words',
        body: [
          {
            kind: 'p',
            text: 'It can take days to notice a change, and it sometimes picks its own words. What you write is a strong hint, not an order.',
          },
        ],
      },
      { kind: 'seealso', items: ['before-you-publish', 'photos', 'new-page'] },
    ],
  },
  {
    slug: 'brand',
    category: 'Menus and settings',
    title: 'What you can and cannot change',
    icon: 'brandKit',
    lead: 'The design is set, so every page looks like the same school.',
    diy: 'mixed',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['Yours to change', 'Set for you'],
        rows: [
          ['Every word and photo', 'The fonts'],
          ['Which sections a page has, and their order', 'The colors, and which band gets which'],
          ['A section’s look, where it has one', 'Spacing, and how it all stacks on a phone'],
          ['One colored word in a heading', 'The small green line over a heading'],
          ['A course’s cover color and shape', 'How a cover is drawn'],
        ],
      },
      {
        kind: 'p',
        text: 'That is why there is no color picker. Every pairing has been checked so the words stay easy to read.',
      },
      {
        kind: 'p',
        text: `If a campaign needs something special, [ask ${SITE.contactName}](guide:diy-vs-nathan).`,
      },
      { kind: 'seealso', items: ['section-looks', 'course-cover'] },
    ],
  },
];
