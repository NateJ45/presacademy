# The Academy's Studio design: the contents page

Status: **built 2026-12-19** (starter card 241). The shared interface (side menu, calm Home,
tables, focused editor) comes from the starter, with its own guide (`studio-interface.md`); this page
says how The Presbyterian Academy fills it in. Who edits and the full list of jobs: `studio-plan.md`.
The tools behind it: `studio-kit.md`.

| What                                           | Where                                                             |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| Menu, Home, tables, editor cards, ready rules  | `src/sanity/studioInterface.config.ts`                            |
| Contents lines, masthead and term card styling | `src/sanity/studioInterface.css`                                  |
| The masthead                                   | `src/sanity/components/AcademyMasthead.tsx`                       |
| The term card and Coming up                    | `src/sanity/components/AcademyHome.tsx`, `src/lib/studio-term.ts` |
| Pictures of every screen                       | `node tools/studio-bench/shoot.mjs` (list in `screens.json`)      |

**Where the build differs from the design below.** A table has one extra column, so the fuller
"as a table" lists stay beside the new ones. Faculty's drag order is its own list, "Change the order".
Messages sits with Home and Quick update at
the head of the menu, so it shows without scrolling. Sanity's field comments stay on, because `OPERATIONS.md` tells the school to use them. Sanity's Tasks are
off. To go back to Sanity's own frame: `enabled: false` in the config.

## The idea

The public site is drawn as a printed term issue: a masthead, a contents page with dotted leaders,
course covers, a strip of eight spine colors. The Studio becomes the **contents page of that issue**.

- The side menu is cream cover paper, not a dark rail. Each list is a contents line: its name, a
  dotted leader, its count in Plex Mono. Groups are set like the departments of a catalog.
- The deep green of today's top bar moves to the head of the menu, as the masthead.
- Home opens on the term, because every job at the Academy hangs off the term it belongs to.

## Who edits, and what they do each week

| Person               | Device                        | Weekly jobs                                                                                                                         |
| -------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| School administrator | Desk; phone for urgent things | Answer messages, mark seats full or waitlisted, put up a notice, remind people enrollment closes, add an info session, move a class |
| Director or dean     | Desk, now and then            | Course copy, faculty, About and Home before a new term                                                                              |
| The studio           | Desk                          | Schema, look, anything the guides mark "Ask for help"                                                                               |

Their words: term, course, cohort, faculty, seats, enrollment, info session, notice. Never "offering",
"document", "singleton" or "schema" on screen.

## The side menu

Order follows the school's work: what is running, who teaches it, what the public reads, what came in.

| Group           | Items, in order                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| (no heading)    | **Home** · **Quick update**                                                                                  |
| **The term**    | **Terms** · **Courses** · **Events** · **New term** (the start-of-term checklist)                            |
| **The school**  | **Faculty** · **Tracks** · **Teaching areas** · **Pricing tiers** · **Testimonials**                         |
| **The website** | **Pages** · **Live preview** · **Notices** · **Questions** · **Forms** · **Media** · **All content**         |
| **The office**  | **Messages** (count of new ones) · **Checkup** · **Report** (administrators only, as now)                    |
| Foot            | Recently edited (last four) · **Site Guide** · **View the website** · Keyboard shortcuts · Collapse the menu |

- **All content** opens the overview: a card per list, then Site settings, Saved sections, Redirects,
  Question groups, Trash, and Archived and older deleted items.
- Vision (the query tool) exists only in local development and falls under "More".
- The phone menu lists the same groups on the same paper. Collapsed, it is a strip of line icons.
- If the shared menu cannot mix lists and tools in one group, the lists sit under Content in this
  order and the groups keep their names.

### Every current tool and list, before and after

| Today                                                              | After                                                                       |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Home, Quick update, Messages, New term, Site Guide, Checkup        | Own menu items, same tools                                                  |
| Report                                                             | The office, still administrators only                                       |
| Content                                                            | "All content", and each of its lists as a menu item                         |
| Live preview, with the page navigator                              | The website, Live preview. The navigator keeps every action it has          |
| Media, and the Unsplash tab in image pickers                       | Unchanged                                                                   |
| Catalog: Courses, Tracks, Terms, Teaching areas, Pricing tiers     | Own menu items                                                              |
| "Courses / Terms / Faculty / Events as a table"                    | Replaced by the full-width tables, which carry all the same columns         |
| Faculty, Testimonials, Pricing tiers, Question groups (drag order) | A table, with **Change the order** in its header opening the same drag list |
| Events by school year, Everything                                  | The Events table, with the school years as a menu in its header             |
| Pages: 14 built-in pages, custom pages, saved sections, redirects  | The Pages table, with the rest as links in its header                       |
| Trash; Archived and older deleted items                            | All content                                                                 |
| Tours, the welcome, What's new, "How this screen works"            | Home's foot and the account menu; stops re-anchored                         |
| Staff view and its switch                                          | Same rule and tool list; the switch is at Home's foot                       |
| The line under the top bar (is the website up to date)             | Kept, and repeated on Home's Your website card                              |

Desk pane ids do not change (`catalog;course`, `content;announcement`, `pages;page`, `event`, and the
rest), because 42 guides, the Checkup, the tours and Home all link to them. The drag lists get new ids.

### Document actions and panels that must survive

Publish with a redirect when the address changes, Move to Trash and Bring it back, Restore and Delete
forever on older deleted items, Undo and Redo with their keys, Save a section as preset, Check this
page, Copy share link, Share a preview, Help for this page, Before you publish, the "How to" chips,
the Google preview and Used on tabs, the Featured, Needs a photo and Add SEO badges, the character
counter, the writing help, and the page templates behind New.

## The top bar

Paper, with a 1px rule under it. Left: the screen's name in Fraunces, with the date or the way back
under it. Middle: the search box (Ctrl K). Right: **New** and the person's menu.

**New** offers Course, Event, Notice, Faculty member, Testimonial, Page, Term. Page opens the Pages
list so the ready-made templates are offered, as Home's button does today.

## Home

Home has one wide card and then two uneven columns, like a contents page facing its cover. It is not
a greeting band over a grid.

1. **The term card** (full width, deepest green, the one dark surface). The next term's name large in
   light Fraunces with the year in italic brass, as the public Home sets it. Under it, one mono line
   built from the term's own dates: "Registration open · apply by Dec 15 · first class Jan 26". Each
   course on that term is a contents line: code, title, dotted leader, then Open, Waitlist or Full.
   A line opens the course. The editor's greeting sits above, small. With no term ahead the card says
   "No term is set up yet" and offers **Open a new term**.
2. **Quick actions**, one row under it: **Mark a course full** (solid green), **Put up a notice**,
   **Add an event**, **Add a course**, **Open a new term**. The first two open Quick update. "Add a
   page" moves from Home's buttons to New.
3. **Left column, wide.** **Needs you**: new messages, Checkup findings, changes not published, pages
   due a fresh look. Then **This week**, today's seven-job checklist with its hand ticks, unchanged.
4. **Right column, narrow.** **Your website** (live or updating, last update, View the website),
   **Coming up** (events, notices ending, publishing set for later, the Apply by date), **Recent
   edits**.
5. **Foot.** Visitors and Google figures in one line, Site Guide, Ask for help, Show me around, How
   this screen works, What's new, the staff view switch.

On a phone the order is greeting and term card (course lines folded behind "See the courses"), quick
actions two by two, Needs you, This week, Your website, Coming up, Recent edits.

The "Your pages" card goes: the menu and All content list the same places. The videos card goes
too: the guides have no clips (removed 2026-12-19). The Academy is new and much of its content is
still placeholder, so Home prints only what is in the dataset and never states a fact of its own.

## Tables

Rows open the focused editor. Every table hides soft-deleted items and has search and row menus.

| List          | First column                           | Other columns                                   | Tabs                                  |
| ------------- | -------------------------------------- | ----------------------------------------------- | ------------------------------------- |
| Courses       | Small drawn cover, title, code in mono | Teaching areas, Terms, Faculty, Seats, Featured | All, This term, Not on a term, Drafts |
| Terms         | Term                                   | Begins, Ends, Apply by, Status                  | All, Ahead, Past                      |
| Faculty       | Portrait or initials, name, role       | Teaching areas, Courses                         | All, Live, Drafts                     |
| Events        | Picture, title, kind                   | When, Where, On Home                            | Coming up, Past, Drafts               |
| Notices       | Message                                | Showing (start to end), Style                   | All, Live, Ended, Drafts              |
| Pages         | Title, address                         | In the menu                                     | All, Live, Drafts                     |
| Smaller lists | Title or question                      | One column that helps: group, course, amount    | All, Live, Drafts                     |

"This term" means the term that is open or in session, else the next one. If site tabs are not
available, Courses uses All, Live and Drafts, and the Terms column does that job.
Bulk actions are Publish and Move to Trash, only for types already in the Trash list.

## The editor, type by type

Writing on the left, small cards on the right. One column on phones and narrow panes. No field,
group or rule changes; this only says where each field is drawn.

| Type            | Status card                | Web address | Image        | Organize                                                                                                                                                                      | Google                                   |
| --------------- | -------------------------- | ----------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `course`        | `seatsNow`, `seatsNowNote` | `slug`      | `coverImage` | `courseCode`, `coverColor`, `coverOrnament`, `level`, `teachingAreas`, `instructors`, `format`, `location`, `priceTier`, `priceNote`, `featured`, `startHere`, `displayOrder` | `seoTitle`, `seoDescription`, `seoImage` |
| `term`          | `status`                   | `slug`      |              | `startDate`, `endDate`, `registrationOpens`, `registrationDeadline`                                                                                                           |                                          |
| `track`         |                            | `slug`      |              | `lengthNote`, `displayOrder`                                                                                                                                                  | `seoTitle`, `seoDescription`             |
| `facultyMember` |                            | `slug`      | `photo`      | `teachingAreas`, `email`, `displayOrder`                                                                                                                                      |                                          |
| `event`         |                            | `slug`      | `image`      | `eventType`, `category`, `audience`, `start`, `end`, `allDay`, `location`, `cost`, `featured`, `featuredOnHome`                                                               |                                          |
| `announcement`  | `enabled`                  |             |              | `style`, `startDate`, `endDate`                                                                                                                                               |                                          |
| `testimonial`   |                            |             | `photo`      | `courseCompleted`, `featured`, `displayOrder`                                                                                                                                 |                                          |
| `page`          |                            | `slug`      | `heroImage`  |                                                                                                                                                                               | the SEO fields                           |

On a course the long list of cohorts (`offerings`) and the session outline stay on the left, where
they have room. Built-in pages and Site settings keep one column, with the same bar and sheet.

**Ready to publish** checks: course (title, address, summary, central question, at least one teacher,
at least one term, Google description), term (begins, ends, Apply by before it begins), faculty member
(role, photo with a description, bio), event (start, place or campus address, sign-up link is a full
address), notice (message, last day), page (title, address, Google description). It never blocks.

## Colors

Both appearances stay. Light is the default. Hex values are the site's own tokens or cover colors
unless marked (new).

| Part                        | Light                  | Contrast | Dark                         | Contrast |
| --------------------------- | ---------------------- | -------- | ---------------------------- | -------- |
| Menu words on the menu      | `#1F1B18` on `#F7F1E1` | 15.2     | `#F1EAD9` on `#171411` (new) | 15.3     |
| Quiet words and counts      | `#5B554B` (new)        | 6.5      | `#B5AB9B` (new)              | 8.1      |
| Open item                   | `#2A4233` on `#EDE4CF` | 8.6      | `#F1EAD9` on `#2E3A32` (new) | 9.9      |
| Marker beside the open item | `#7A2A2C`              | 7.6      | `#E0A49B`                    | 5.6      |
| Count that needs an answer  | `#F2E6D6` on `#7A2A2C` | 7.8      | `#2A1413` on `#E0A49B`       | 8.2      |
| Menu head and term card     | `#F1EAD9` on `#1F3227` | 11.3     | same                         | 11.3     |
| Brass on that green         | `#C7A875` on `#1F3227` | 6.0      | same                         | 6.0      |
| Solid button                | white on `#33503F`     | 8.9      | `#16211B` on `#74A98A`       | 6.1      |
| Quiet text on a card        | `#5B554B` on white     | 7.4      | `#B5AB9B` on `#2A2420`       | 6.8      |
| Focus ring on the menu      | `#33503F`              | 7.9      | `#9CC6AC`                    | 9.7      |

Status pills, words on ground, lowest figure 6.2:

| Tone                  | Light                  | Dark                   |
| --------------------- | ---------------------- | ---------------------- |
| Live, Open            | `#2A4233` on `#DDE6DA` | `#CFE3D5` on `#2B4034` |
| Changes, Waitlist     | `#5E4312` on `#F3E4C3` | `#F0D9A8` on `#4A3A1C` |
| Needs a fix           | white on `#7A2A2C`     | `#2A1413` on `#E0A49B` |
| New message           | `#33434F` on `#DEE4E8` | `#D3DEE6` on `#33434F` |
| Full, Ended, Archived | `#51564F` on `#ECE9E1` | `#CFC6B6` on `#3A332C` |

Oxblood means "answer this" and nothing else. Full is quiet, not red: a full course is good news.
A pill always carries its word, so color is never the only signal.

## Type, mark and art

- **Fraunces** for screen names, group headings (italic, 15px) and the term. **Source Sans 3** for
  everything read or typed. **Plex Mono 400** for counts, course codes and dates only, 12px or larger.
- **Menu head:** the existing nameplate (`wordmark-dark.svg`, "Academy" in brass italic) on the deepest
  green, with the eight-color spine strip (`studio-art/spine-strip.svg`) along its top edge. Collapsed
  and on phones it is the fanned-covers mark (`mark-issue.svg`).
- **Icons:** line icons in the menu and top bar. The small drawn course covers (`brandIconArt.tsx`)
  stay in list rows, tables and empty states.
- **Empty states:** the matching cover (brass for Terms, parchment for Events, oxblood for Notices),
  one line, one button. No terms: "No term is set up yet. Start with its dates."
- **Large drawings** (starter card 249): seven sketched objects in `public/studio-art/large/`, set by
  `largeArt` in `studioInterface.config.ts`. They replace the small cover on an empty screen.

  | Object  | Drawing            | Where                                                          |
  | ------- | ------------------ | -------------------------------------------------------------- |
  | `home`  | a shelf of books   | beside Home's greeting                                         |
  | `rest`  | books with glasses | the Checkup with nothing to fix, "Nothing needs you right now" |
  | `empty` | two bookends       | an empty list or Trash, "Nothing edited yet"                   |
  | `first` | a cup of pencils   | the welcome window                                             |
  | `done`  | a cap on two books | Quick update's and Post a photo's finished screen              |
  | `edit`  | a course book      | Courses, when there are none                                   |
  | `term`  | a desk calendar    | Terms, when there are none                                     |

  `edit` and `term` show only because the config names the type each stands for (`course`, `term`).
  Never in a menu, a row or a button, or beside an error, and always with a title in words. The files
  are drawn outside this repo: replace them whole, do not edit them. How the slot works:
  `studio-interface.md`, "Large drawings".

- **Corners** 4px on cards and covers, like cut paper. **Rules** instead of shadows: a 2px rule over a
  card's heading, 1px between rows. Buttons stay pills, as on the site.
- **Motion:** 150 to 200ms fades, nothing slides or bounces. Off under reduced motion.

## Phones and access

Below about 900px, Sanity's own menu button opens the same paper menu. Targets are at least 44px.
Leaders are decoration and hidden from screen readers, so an item reads "Courses, 8". No sideways
scroll at 320px. Every menu, table and dialog works from the keyboard.

## Guides, tours and docs to change with the build

The first-run tour points at tool tabs in the top bar (Quick update, Content, New term) and at This
week; those stops move to the menu. The Home tour loses its videos stop. Guides that say "in the top
bar" need new words, and the pictures of the old Studio need a fresh capture. Add a What's new entry.
Docs to update: `studio-kit.md`, `studio-plan.md`, `sanity.md`, `changelog.md`, `docs/PENDING.md`.

## Left out, and why

| Left out                                        | Why                                                                       |
| ----------------------------------------------- | ------------------------------------------------------------------------- |
| This Sunday, Rota, Contacts, Requests, Accounts | Church tools, or a job nobody here has                                    |
| Inbox                                           | Messages already does this job for one kind of message                    |
| Calendar                                        | Coming up and the Events table cover a handful of dates a term            |
| Notification bell                               | The Messages count and Needs you already say it, to one main editor       |
| Auburn's setup checklist                        | New term is this site's checklist                                         |
| Earlier versions                                | Stays off: it needs a backup workflow and a token this site does not have |
| Grid view of courses as covers                  | Worth doing later; the table with small covers comes first                |

Messages, Visitors and private preview links each need server settings listed in `docs/PENDING.md`.
Where one is missing, its count or card stays quiet, as it does today. This work adds no new
Cloudflare resource, secret, account or dependency, and writes nothing to the dataset.

## How it will be checked

Type check, lint, format, unit tests and build. Then pictures from the Studio test harness at 320, 375,
1280 and 1440 in light and dark, a sideways-scroll check at each width, a keyboard pass and a reduced
motion pass. Then each row of the two "survive" lists above, ticked one by one.
