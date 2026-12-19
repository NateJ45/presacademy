# Site Guide audit (2026-12-19)

A working list for rewriting the guides as wiki pages. Delete this file when the rewrite lands.

**How it was checked.** Every guide and tour in `src/sanity/guides/content.ts` and
`src/sanity/studio-tours.ts` was read against the Studio running on the test bench with invented
sample data (Home, the tables, the editors and their menus), and against the code for what the bench
cannot show (Live preview's panel, Messages with real mail, the event and faculty editors).

**Result.** 42 guides: **36 say something that is no longer true**, 6 are true as they stand
(`help-panel`, `schedule-a-publish`, `messages`, `cancel-a-class`, `office-hours`, `end-of-term`),
though most of those are thin. All 6 pictures show the old Studio. Of the 5 tours, 4 are true and
Home's misses cards. The clips are already gone.

## Wrong in many guides at once

| The guides say                           | The Studio has                                                                                                                                                                                                                              |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The small arrow beside Publish"         | Three dots at the bottom right, beside the second Publish button. The solid Publish at the top has no menu.                                                                                                                                 |
| `Unpublish`                              | `Take off the website`, with Undo. Pages do not have it: they use Archive, or Move to Trash.                                                                                                                                                |
| `SEO` or `SEO preview` tab on pages      | `Search & sharing`. Courses still have a tab called `SEO`. The preview view is called `Google preview`.                                                                                                                                     |
| "Open Catalog, then Courses, then `+`"   | Courses, Terms, Faculty, Events, Notices, Questions and Forms are lines in the side menu. Each opens a table with a `New course` (and so on) button.                                                                                        |
| `Add item` to add a section              | `Add a section`, or `Add the first section`, which opens a window with pictures, groups and a search box.                                                                                                                                   |
| "Insert a saved section"                 | The same window, under Saved sections.                                                                                                                                                                                                      |
| "Version history in the top right"       | A `History` button under Publish.                                                                                                                                                                                                           |
| "Take the tour again", "Ask Nathan card" | `Show me around` and an `Email Nathan` link at the foot of Home.                                                                                                                                                                            |
| "Open Preview"                           | `Live preview` in the side menu.                                                                                                                                                                                                            |
| "Site Settings (top of the menu)"        | Open `Content`, then `Site Settings`, or search for it.                                                                                                                                                                                     |
| Where a setting sits                     | On a wide screen, settings sit in cards on the right (Status, Web address, Image, Organize, Google). A card shows only what belongs to the tab you are on, so "open the Cover tab" is still right. On a narrow screen they are in the form. |

## Guide by guide

"Small" is a wrong name or path. "Large" needs a new page, not an edit.

| Guide                | Out of date                                                                                                                                | What to do                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `start-here`         | Small: "Take the tour again"; Report is not in the menu list                                                                               | Cut to one screen. Move the menu list to "Find your way around"                                      |
| `glossary`           | Small: Unpublish, the colored dot (now a status word), SEO and SEO preview tabs                                                            | Keep. Add the status words: Live, Changes, Draft, Scheduled, Ended, Archived                         |
| `diy-vs-nathan`      | Large: the Ask Nathan card is gone; it sends redirects to Nathan while `rename-a-page` teaches them                                        | Keep, as "Who to ask"                                                                                |
| `home-page`          | Small: the order of the cards; no mention of the picture of the site or the checklist count                                                | Keep, in the order on screen                                                                         |
| `website-status`     | Small: the line sits under the New button, not under the account                                                                           | Merge into "Is my change on the website yet?"                                                        |
| `help-panel`         | True                                                                                                                                       | Merge with `check-a-page`: one page for Ready to publish, Before you publish and Help for this page  |
| `quick-update`       | Small: misses "Change the office hours for a day"                                                                                          | Keep as the hub; each job links to its own page                                                      |
| `edit-page`          | Large: SEO tab, Publish menu. "These build themselves" is one 400-word paragraph                                                           | Split: edit a page; the Home page, section by section; what builds itself                            |
| `new-page`           | Large: the `+` path, and `Add to menu` is gone from the page list. It leaves out some templates                                            | Rewrite                                                                                              |
| `page-housekeeping`  | Large: `Add to menu` is gone. Archive now waits for Publish, with a `Publish now` button. A restored page comes back to the menu by itself | Split: copy a page; archive and restore                                                              |
| `rename-a-page`      | Small: the path to Redirects                                                                                                               | Split: rename a page; forward an old address                                                         |
| `share-a-draft`      | Small: the Publish menu                                                                                                                    | Merge with `share-a-preview` as "Show someone a page before it goes live": one hour or up to 14 days |
| `share-a-preview`    | Small: the Publish menu                                                                                                                    | Merge (above). Keep both addresses working                                                           |
| `schedule-a-publish` | True                                                                                                                                       | Keep. Say it also sits in the Status card                                                            |
| `saved-sections`     | Large: "Insert a saved section", the path, the Publish menu                                                                                | Split: save and reuse; the seasonal ones as a fold-out                                               |
| `check-a-page`       | Small: the Publish menu                                                                                                                    | Merge (see `help-panel`)                                                                             |
| `sections`           | Large: `Add item`, "five bands" (there are eight groups), no Copy and Paste, no section window, no Previous and Next. 908 words            | Split: add a section; move, copy or remove one; which section to use, as a table                     |
| `undo-a-change`      | Small: Version history, the Publish menu                                                                                                   | Keep. Add History as its own heading                                                                 |
| `section-looks`      | Small: "Preview", "the edit panel"; looks are now picture choices                                                                          | Split: pick a look; bold, italic and one colored word                                                |
| `top-menu`           | Large: the whole "one-click way" part describes `Add to menu`, which is gone; the path to Site Settings                                    | Split: the top menu; the phone menu's notes; the footer; the header button and logo                  |
| `search-sharing`     | Small: courses, tracks and faculty keep these boxes in the Google card                                                                     | Keep                                                                                                 |
| `photos`             | Small: alt text and the hero photo can sit in the Image card                                                                               | Split: add a photo; the photo behind a headline                                                      |
| `courses`            | Large: the path, `Add item`, where fields sit. 788 words for five jobs                                                                     | Split: add a course; its cover; when it runs; its price; feature it                                  |
| `tracks`             | Small: the path                                                                                                                            | Keep                                                                                                 |
| `faculty`            | Small: where the portrait and teaching areas sit                                                                                           | Split: add a teacher; the spoken introduction; the order they show in                                |
| `terms`              | Small: the path; the dates and status are in the cards at the right                                                                        | Merge with `new-term`: one page for what a term is, one for the season's checklist                   |
| `new-term`           | Small: the tool marks steps Set, Check or To do, not only green                                                                            | Keep                                                                                                 |
| `enrollment`         | Small: in the week list, "Full (Closed in the full editor)" has three places to look                                                       | Keep. Move the seats part to `seats`                                                                 |
| `seats`              | Small: the desk way. Seats right now is also on the course itself                                                                          | Keep                                                                                                 |
| `end-of-term`        | True                                                                                                                                       | Keep                                                                                                 |
| `post-event`         | Small: `Unpublish`; the school years are links over the table                                                                              | Split: add an event; repeating events; change or take one down                                       |
| `announcements`      | Small: Start and End are now "Show from" and "Hide after"; how to see which are up (the Up now and Ended tabs)                             | Keep                                                                                                 |
| `testimonials`       | Small: the path and `+`                                                                                                                    | Keep                                                                                                 |
| `faqs`               | Large: "FAQ Items", a fixed list of categories. The list is Questions, and groups are Question groups you can add                          | Rewrite. Say a question with no group can land in an odd spot                                        |
| `forms`              | Small: the path                                                                                                                            | Split: change a question; split a form into steps; where messages go (merge with `messages`)         |
| `messages`           | True, thin                                                                                                                                 | Merge with the last part of `forms`                                                                  |
| `cancel-a-class`     | True                                                                                                                                       | Keep                                                                                                 |
| `office-hours`       | True                                                                                                                                       | Keep. Say how to reach Site Settings                                                                 |
| `pricing`            | Small: "Pricing Tiers" and the path                                                                                                        | Split: price levels; the Pricing page's words                                                        |
| `brand`              | Small: section looks; much of it explains the design, not a job                                                                            | Cut to "What you can and cannot change"                                                              |
| `site-stats`         | Small: the card also shows Google search numbers, and Report has the monthly view                                                          | Merge with a new Report page                                                                         |
| `trash`              | Small: "Used on" is not a tab on most types just now (see below); "Older deleted items" is "Archived and older deleted items"              | Split: put something in the Trash; bring it back; fold out the rest                                  |

## Pictures

`offering-status`, `quick-update-tiles`, `seats-form`, `term-editor`, `quick-update-reminder` and
`new-term-tool` were all taken on 2026-10-19 in the old Studio. Retake all six on the bench. New ones
worth having: Home, the courses table, a course in the editor with its cards, the Add a section window,
the three dots menu open, and Live preview's page outline.

## Tours

| Tour                   | Verdict                                                                                                                           |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| First run (8 stops)    | True. "The green Publish button, in the bar at the top" is right                                                                  |
| Home (5 stops)         | Misses the big buttons, Coming up and Visitors. Put the stops in screen order                                                     |
| Quick update (5 stops) | True                                                                                                                              |
| Site Guide (1 stop)    | True, but write it again for the new layout: search, the page tree, On this page                                                  |
| New term (2 stops)     | True. "Turn green" should name the words Set, Check and To do                                                                     |
| To add                 | The editor (status, Publish, the cards, the three dots, Help) and Live preview, if the shared tour code can open on those screens |

The welcome and "What's new" are true.

## Missing

- The lists: search, sort, the tabs, ticking rows to publish or trash several at once.
- Search and the keyboard shortcuts (Ctrl K, the `?` sheet), and the New button.
- The editor: the status word, the cards, the three dots menu, History.
- Live preview: the page outline, Desktop and Phone, Edit mode.
- The section window: its tabs, Previous and Next, copying a section to another page.
- Site Settings as a whole, and the newsletter sign-up.
- Teaching areas, the Resources page, Report and Checkup.
- Using the Studio on a phone.
- "Something's wrong?": my change is not showing; Publish is gray; I cannot move this to the Trash; my
  notice is not showing; a course says the wrong seats; the link I sent has stopped working.

## Proposed sections

About 55 short pages. Existing addresses stay; a guide that is split keeps its address on the first part.

1. **Start here**: How it works; Find your way around; What Home shows; Who to ask; Words you will see
2. **Every week**: Quick update; Answer messages; Put up a notice; Mark a course full; Cancel or move a
   class; Add an event; Repeating events; Change or take down an event; Office hours and closures
3. **The term**: What a term is; Open a new term; Enrollment, week by week; Close a term
4. **Courses and people**: Add a course; Its cover; When it runs; Its price; Feature a course; Tracks;
   Teaching areas; Add a teacher; The spoken introduction; Testimonials; Questions and their groups;
   Price levels
5. **Pages**: Edit a page; The Home page, section by section; Add a section; Move, copy or remove a
   section; Which section to use; Pick a look; Save a section and reuse it; Work in Live preview; Build a
   new page; Copy a page; Archive and restore; Add a photo; The Pricing page; Forms
6. **Menus and settings**: The top menu; The footer; The header button and logo; Newsletter sign-up; How
   a page looks in Google; What you can and cannot change
7. **Publish and fix**: Is my change on the website yet?; Before you publish; Publish at a set time; Show
   someone a page first; Undo and History; Put something in the Trash, and bring it back; Rename a page;
   Forward an old address; Something's wrong?
8. **The Studio itself**: Lists and tables; Search and shortcuts; Checkup; Visitors and the Report; On
   your phone

## Found on the way: features to settle before writing about them

1. **`Google preview` and `Used on` are missing from documents opened in the new tables** (courses,
   terms, faculty, forms, custom pages). `src/sanity/interface/collections/CollectionPane.tsx` opens them
   with a bare `S.document()`, which does not pick up the per-type tabs. Pricing tiers, which kept their
   plain list, still have them. A shared file: reported to the starter.
2. **`Add to menu`, `Remove from menu` and the `In menu` mark are gone from Live preview's page list.**
   The Academy's own list had them; the shared one does not. Either they come back, or the guides teach
   Site Settings only. Also reported.
3. One help text is stale: a question's Category says "Content > FAQ Categories" (now Question
   groups).

## Links into the guides that must survive

`GUIDE_FOR_FIELD` opens these headings, so a rewrite changes both together: `courses` (Set when it runs;
Design its cover; Set the cost), `seats` (When a new term opens), `terms` (Add a term), `post-event` (Add
an event), `search-sharing` (The four boxes). `GUIDES_FOR_TYPE` names guides by address for each document
type, and the tests check both.
