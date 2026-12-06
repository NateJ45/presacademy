# Design Brief — NCS Church Starter (reference design system)

The one-file design system reference. Attach this (plus screenshots) when asking
any AI agent or designer for visual work on this site. Tokens are declared
in `src/styles/globals.css` and that file is the source of truth; if this brief
and the CSS ever disagree, the CSS wins. Deeper rationale lives in `docs/agent/`
(theme-and-color, design-tokens, polish-layer, animation).

This is the REFERENCE design the starter ships with (developed for a historic
1901 sanctuary, benchmarked against the strongest church sites, then evolved for
The Presbyterian Academy lay-formation school; see `docs/research/`, including
the 2026-06-14 brand-direction debate). A new church can keep it wholesale,
reskin the tokens (see docs/bootstrap/NEW-PROJECT.md § Design seam) while keeping
the system, or replace it. When reskinning, update this brief to match.
Last synced: 2026-06-14 (brand evolution — Direction A).

## Essence

A Reformed lay-formation school with a warm, plain-spoken voice. The design
language is **clean, bookish, near-white paper + deep Reformed green**: a
printed-book and study-hall feel that reads modern but long-standing and
credible. It should feel like a well-set academic catalog or a serious
reading room, NOT a church. Deep forest green ("chapel") carries the structural
moments; oxblood survives only as a sparing secondary accent. Polish and elevate
this direction; never swap it mid-project.

> **Brand evolution (Direction A, 2026-06-14).** The starter originally shipped
> the "Oxblood & Stone" palette (cream paper, walnut ink, oxblood interactions,
> oxblood structural bands, a Romanesque arch, and a paper-grain texture). A
> stakeholder read that as "too old," and a structured multi-agent debate
> (grounded in real seminaries, divinity schools, and modern Christian-formation
> brands) concluded the "old" read came from the _sanctuary layer_ (the arches,
> the grain, the oxblood bands), not from the serif or the warmth. The verdict
> was **evolve, don't pivot**: keep the serif-over-sans bones, the near-white
> warmth, and the deep structural bands; swap the anchor to green, retire the
> arch and the grain, and add an editorial "rubric" mark. Full writeup:
> `docs/research/2026-06-14-brand-direction-debate.md`. The CSS token names
> `chapel` / `chapel-ink` were KEPT for reversibility and now carry GREEN, not
> oxblood.

**The signature moves** (use them, don't dilute them):

1. **The eyebrow rubric** (`.eyebrow`, `.eyebrow-inverse`) — a short brand-green
   leading rule set before every section / hero eyebrow, the manuscript "rubric"
   that introduces a headline. This is the unifying mark that REPLACES the
   retired arch. On dark / green / photo surfaces add `.eyebrow-inverse` so the
   rule lifts to brass (`#C7A875`) and stays visible.
2. **Deep green structural bands** — utility bar, footer, closing CTA, quote
   band. Always `bg-chapel`/`bg-chapel-deep` (forest green `#2A4233` / `#1F3227`)
   with cream `text-chapel-foreground`, in BOTH themes (static, intentionally not
   theme-flipped). These read green now, de-churched from the old oxblood.
3. **Keyword emphasis** — one word/phrase of a display headline in a second
   color. On near-white: `text-chapel-ink` (now green, home hero). On photo-scrim
   heroes: lifted brass `#C9A06A` via the `heroKeyword` Sanity field +
   Hero.astro's `keyword` prop. One flourish per headline, never stacked with the
   script accent or rotator.
4. **Serif display over a humanist sans body** — Fraunces display, Source Sans 3
   body. A deliberate credibility asset (the peer norm at prestige academic
   institutions); KEPT through the evolution.
5. **Green + brass pairing** — Aged Brass (`#A87C3E`) survives as the hairline
   accent against the green anchor (rules, small badges, the inverse rubric).
   Use it scarce, as a hairline, so it stays a signature.
6. **Course covers** (Term Issue, 2026-10-13; `CourseCover.astro`, the "Course
   covers" block in `globals.css`, `src/lib/cover.ts`). Every course is drawn
   as a small-press book cover: a 2:3 front in one of eight fixed colours with a
   CSS-only ornament (circle, stripes, half-moon, cross, dots, ring, diagonal,
   steps), the catalog code and subject in Plex Mono, a status tag, the
   Fraunces title and the teacher. The back is a paper face with the course's
   one question, week one and the facts. Covers are STATIC in both themes like
   the chapel bands; only a theme-aware hairline (`--cover-hairline`) changes,
   so a pale cover keeps an edge on the pale page and a dark one on the dark
   page. The flip happens only under `(hover: hover)`, no reduced-motion
   preference and `sm` up, on hover or keyboard focus; everywhere else the back
   renders as page text beside the cover (phones) or below it, so nothing is
   hover-only. An empty colour or ornament is derived from the teaching area and
   slug, so every course has a cover without a photo. This replaced the photo
   well on the course card.
7. **Mono catalog details.** IBM Plex Mono 400 (`font-mono`) is the catalog
   voice: small uppercase with open tracking (0.06 to 0.08em) for codes,
   subjects, status tags and the "The question" / "Week one" labels. It is a
   detail face, never body or headings. On home the `.mono-detail` class
   carries it (the next-cohort line, notes beside headings, signatures).
8. **The home page is an issue** (Term Issue PR 2, 2026-10-13; the "Term
   Issue home" block in `globals.css`). The hero is a cover: the next term's
   name in light Fraunces at up to 13rem (`.issue-title`, the year italic in
   `chapel-ink`) beside a fanned stack of three course covers. Sections open
   on a big light Fraunces heading (`.issue-h2`), never an eyebrow. The
   departments: a **contents page** with dot leaders (`.dot-leader`, a
   dotted rule that fills the gap between a name and a value), the cover
   grid, a **reply card** finder (static paper on the static green band, like
   the cover backs; oxblood question numbers and focus ring), contributors,
   **letters** (ruled columns, an italic "To the faculty,", a drop initial in
   `--issue-accent` on the first) and a **rates box** (2px ruled box,
   dot-leader rows) beside a dashed oxblood **coupon**. `--issue-accent` is
   oxblood `#7A2A2C` on the light page and a lifted `#E0A49B` in dark.
9. **The issue's back page and running head** (Term Issue PR 4,
   2026-10-13). Home closes on the dark ink band (`.issue-band`,
   `--color-cover-ink`, static in both themes like the chapel bands, cream
   text, lifted brass `#C7A875` mono kicker): **Next issue** (the term after
   next, one of its courses as a cover tilted -3deg, the sign-up form on the
   band) and **For pastors** (a small CSS drawing of the bulletin insert on
   cover paper, with the eight cover colours as tiny covers; decoration only,
   aria-hidden). Two bands in a row share a hairline and, from 64rem, the
   second mirrors the first. The header utility bar is the issue's running
   head in Plex Mono ("Spring 2027 term · registration opens Sun 15 Nov ·
   first class Tue 26 Jan"; it says "enrolling now" only when the term's
   dates or status make it true). The footer colophon credits the type: "Set
   in Fraunces, Source Sans and IBM Plex Mono." Every course also gets a
   share image drawn as its cover (`scripts/lib/render-og.mjs`
   `renderCourseOg`).
10. **The chrome: spine strip, masthead, contents sheet, back cover** (the
    chrome redesign, 2026-10-13; `Header.astro`, `MastheadNav.astro`,
    `MobileNav.tsx`, `ThemeToggle.tsx`, `Footer.astro`, the "chrome" block in
    `globals.css`, the pure decisions in `src/lib/chrome.ts`). The site's frame
    reads as the printed issue the home page already is:
    - **Spine strip.** A thin band of the eight cover colours, like the spines
      on a shelf, across the very top of the masthead (6px, 5px on phones), the
      condensed bar (4px) and the top of the footer (8px, 7px on phones).
      Static in both themes, like the covers.
    - **Masthead.** The green top bar keeps the issue line (Plex Mono, dimmer
      dots) and adds "Visit a class, free" and a small Light / Dark segmented
      control. Under it the nameplate on one line, "The Presbyterian
      _Academy_" (Fraunces, the italic word in `chapel-ink`), with a mono
      subline (tagline and town). On the right, "Spring 2027 issue" beside three
      tiny fanned covers (the next term's courses first, then Start here, then
      featured) and the one green button. Then the ruled nav strip: a 2px rule
      over, a 1px rule under, Fraunces items, the current page underlined in
      green, and a mono note built from real counts ("Eight courses · five
      teachers · in West Chester Township"). The masthead never sticks or
      shrinks; a separate condensed bar (nameplate, term tag, nav, button) is
      `position: fixed` and slides in with `transform` once the masthead has
      scrolled away (zero CLS; no slide under reduced motion).
    - **Contents sheet.** On phones and tablets a bordered "Contents" button
      opens a full-screen sheet drawn as a contents page: a light Fraunces
      "Contents" heading and the term tag, each menu item a dotted-leader row
      ending in a short mono fact ("8 this year", "5 teachers", "from $95", or
      the item's Studio "Menu note"), a shelf of tiny covers linking to their
      courses, one Request information button, the office hours and the Light /
      Dark control.
    - **Back cover.** The footer, on the deepest green: a **Colophon** (the
      nameplate, the mission plus "published each term in {town}, and made
      possible by the {funder}", and a Where / Office / Write list), an
      **Index** (every footer link once, A to Z, a small brass initial at each
      new letter, flowing in two CSS columns so the reading order stays
      alphabetical) and **In this issue** (the term's lead cover, "Browse the
      issue" and an outline Request information button). A mono bottom line
      carries the copyright, the type credit and the designer credit.

11. **Inner page headers speak the issue's voice** (UX pass, 2026-12-06;
    `PageHeader.astro`). Every text-hero page (About, Courses, Faculty,
    Events, Pricing, Get Started, For You, Resources and the rest) sets its h1
    in light Fraunces at the issue scale (`.issue-h2 .issue-h2--xl`) and its
    subhead as the italic `.issue-deck`, the same pair as the home cover. The detail pages
    (course, teacher, event, track) and the 404 set their h1 in the same
    classes. Photo heroes (`Hero.astro`, `PhotoHero.astro`) keep their own
    type over the scrim. The
    eyebrow rubric and the closing brass hairline stay.

The italic display "moment" (epigraphs, blockquotes) is now quieted to true
epigraphs only, and the calligraphic script accent stays OFF by default.

**Retired in Direction A** (don't reintroduce without a deliberate decision):

- **Retired on home by the Term Issue (2026-10-13):** the photo hero and its
  slideshow, the graph-paper hero (`.hero-atmos` and its `.surface-grid` /
  `.surface-dots` siblings were deleted, nothing else used them), the 01 to
  04 wayfinding strip, the stat row, the topics ticker and the eyebrow on
  every section. The ticker, stat and numbered-card blocks (and their CSS)
  stay available to other pages. PR 4 also retired the header's pulsing
  `.enroll-dot` and its "Now enrolling" label (the issue line replaced them).
- **Retired by the chrome redesign (2026-10-13):** the sticky header with its
  hide-on-scroll-down script (`.site-header[data-state]`), the sliding
  `.nav-underline`, the hamburger drawer, the footer's oversized two-line
  wordmark, its CTA pair, the five titled link columns, the "PA" monogram
  seal and the faint dot pattern on the footer band.

- **The Romanesque arch.** `--arch-radius` is neutralized to a quiet modern
  rounding (`clamp(0.5rem, 1vw, 0.85rem)`); `.arch-top` / `.arch-top-sm` now
  render near-rectangular. The arch utilities remain in the codebase but no
  longer read as a Romanesque crown.
- **The paper grain.** The 4% `body::before` SVG-noise texture is set to
  `opacity: 0` (rule kept for easy restore). Large flat near-white fills are
  intentional now; don't paper-grain them back.

## Palette

Direction A: green-anchored, near-white, soft near-black. Oxblood is demoted
from the lead/field color to a sparing secondary accent (`--color-oxblood`).
The `chapel` token names are kept but now carry green.

| Token (utility)                  | Light                           | Dark                                  | Role                                          |
| -------------------------------- | ------------------------------- | ------------------------------------- | --------------------------------------------- |
| `bg-background`                  | `#FAF8F4` near-white warm paper | `#1E1A17`                             | page surface                                  |
| `text-foreground`                | `#1F1B18` soft near-black       | `#F1EAD9`                             | body text                                     |
| `bg-card` / `bg-popover`         | `#FFFFFF` white                 | `#2A2420`                             | raised surfaces                               |
| `bg-muted`                       | `#F1F0EB` warm grey             | `#262019`                             | quiet alt bands                               |
| `bg-primary` (static)            | `#33503F` Geneva Green          | same                                  | CTA pills (white text)                        |
| `text-link`                      | `#33503F` Geneva Green          | `#9CC6AC`                             | inline links, green text                      |
| `bg-chapel` (static)             | `#2A4233` forest green          | same                                  | structural bands                              |
| `bg-chapel-deep` (static)        | `#1F3227` forest green deepest  | same                                  | footer/CTA deepest base                       |
| `text-chapel-foreground`         | `#F1EAD9` cream                 | same                                  | text on chapel                                |
| `text-chapel-ink`                | `#33503F` green                 | `#9CC6AC`                             | keyword emphasis on page bg                   |
| `text-gold` / `bg-gold` (static) | `#A87C3E` Aged Brass            | (dark ref `#C9A06A` via `--gold-ink`) | hairline rules, small accents, inverse rubric |
| `--color-oxblood`                | `#7A2A2C` Oxblood               | same                                  | demoted; sparing secondary accent only        |
| `border-border-soft`             | `#EAE7DF`                       | —                                     | faint warm dividers                           |
| `--issue-accent` (var only)      | `#7A2A2C` oxblood               | `#E0A49B`                             | Term Issue: waitlist, coupon, drop initial    |

**Cover palette** (`--color-cover-<name>` / `-fg`, in an `@theme static` block,
the same in both themes; every pair is at least 4.5:1, pinned by
`src/lib/cover.test.ts`):

| Cover     | Background | Text      |
| --------- | ---------- | --------- |
| green     | `#33503F`  | `#EDE4CF` |
| ink       | `#222A25`  | `#D9C79F` |
| cream     | `#F7F1E1`  | `#33503F` |
| oxblood   | `#7A2A2C`  | `#F2E6D6` |
| brass     | `#C9A46A`  | `#2A2116` |
| sage      | `#A9B9A7`  | `#1F2B23` |
| slate     | `#3E4F5C`  | `#E8E2D2` |
| parchment | `#E4D3B4`  | `#7A2A2C` |

The cover back is paper `#F8F6EF` with ink `#1F231F`, muted `#51564F` and a
rule in the cover colour (sage uses the deeper `#7E937C`; cream and parchment
use their text colour).

Anchor deepens to `#2A4233` (Green Deep) for a deeper green where needed.
Dark mode lifts the primary to green `#74A98A` and link/keyword green to
`#9CC6AC`; the warm near-black surfaces are unchanged.

Contrast guardrails that already bit once: eyebrows on light surfaces need
`text-foreground/80`+ (`/65` fails AA); white-on-`bg-primary` (green) is for
semibold-small or large text; cream-on-chapel (green) is ~9:1+, always safe.

## Type

- Display: **Fraunces** (variable, + italic) via `font-display`. Headings are
  weight 400, `letter-spacing: -0.01em`, `line-height: 1.1` (heroes:
  `leading-headline-tight` = 1.05).
- Body: **Source Sans 3 Variable** via the default `font-body` on `html`.
- Mono: **IBM Plex Mono**, regular 400 only, via `font-mono` (added 2026-10-13
  for the course covers). Like the other two it has a measured "IBM Plex Mono
  Fallback" face (Courier New / Liberation Mono), so the swap does not shift
  layout.
- Fluid scale tokens: `text-h1` clamp(2.5–5rem) … `text-h6` 1rem. Hero h1 uses
  `text-h1`; section headlines `text-h2`; card titles `text-h4`/`h5`.
- Eyebrows: uppercase, `tracking-eyebrow` (0.18em), small size, muted color
  (`text-foreground/80` on light; on chapel use `text-chapel-foreground/80`).
  An eyebrow that introduces a headline also carries the `.eyebrow` rubric class
  (green leading rule), or `.eyebrow-inverse` on dark / green / photo surfaces.
- Italic display is the approved "moment" device, now quieted to true epigraphs
  and blockquotes only (not hero accent words). The calligraphic `font-script`
  accent is OFF by default.

## Space + layout

- Fluid spacing tokens: `xs s m l` + `section-md` clamp(3–5rem) +
  `section-lg` clamp(4–7rem). Sections use `py-section-lg` (or `-md` for
  compact bands). Content max width: `max-w-content` (82.5rem).
- Rhythm rule from the design direction: alternate near-white / white-card /
  green-chapel bands and alternate image side so pages read as composed
  sections, not a uniform stack. Asymmetry is on-brand; chaos is not.
- Mobile first reality: most visitors are at ~375px. Anything new must be
  checked there before desktop.
- Mobile responsive idioms (current): large two-column images are constrained
  on mobile rather than left to go full-width and dominate the column. Constrain
  with a shorter aspect ratio (the home split-hero is `aspect-[3/2] lg:aspect-[4/5]`,
  the 404 photo `aspect-[3/2] md:aspect-[5/6]` + text-first) or a capped, centered
  width (the faculty-detail portrait is `max-w-[240px]` centered on mobile).
  Cover-on-top cards compact to a thumbnail + text row on mobile so card lists
  scroll fast (CourseCard: the cover sits beside its back content on phones and above it
  from `sm` up). And `overflow-x: clip`
  on `html` / `body` guards against the scroll-reveal animations' horizontal
  overflow (see Motion below).

## Motion (refined kinetic editorial, CSS-first)

Defaults: 440ms `cubic-bezier(0.16,1,0.3,1)` on all interactive elements. The
motion system is CSS-first (transform / opacity / clip-path only, so zero CLS),
and the whole thing is neutralized by a `prefers-reduced-motion` reset block at
the end of the motion section in `globals.css`. The home page is the showcase.

Base idioms (all in globals.css): `[data-reveal]` scroll reveal (+`is-visible`),
`[data-stagger-grid]` card stagger, `.card-lift` hover, `.press-tactile` CTA
press, `.img-zoom`/`.img-tint` photo hover, `.hero-entry-stagger` load-in, hero
Ken Burns, `.link-underline`, the condensed masthead bar's slide
(`.masthead-bar`), View Transitions cross-fade.

The "refined kinetic editorial" idioms (added 2026-06-14, the academic-notebook
layer):

- **Kinetic hero headline** (`.kinetic-words`) — each word sits in an
  overflow-hidden box and rises into place on load, lightly staggered by a
  `--i` index. Transform-only, so it stays LCP-safe.
- **Graph-paper atmosphere**: RETIRED 2026-10-13 (Term Issue PR 2). The
  `.hero-atmos` / `.surface-grid` / `.surface-dots` classes and the
  `--grid-rgb` token were deleted with the old home hero, their only user.
- **Choreographed reveals + eyebrow draw** — `[data-reveal]` gains directional
  variants (`.reveal-l` / `.reveal-r`) and a headline clip-wipe (`.reveal-rise`,
  a display line wiping up from its own baseline via clip-path + transform), and
  the eyebrow rubric now DRAWS ITSELF IN: `.eyebrow::before` scales its leading
  rule from 0 keyed to `[data-reveal].is-visible`. `SectionHeading`'s wrapper is
  `[data-reveal]`, so the reveal + eyebrow-draw cascade to nearly every section.
- **Topics ticker** (`.marquee` / `.marquee__group`) — a slow, edge-faded,
  hover-pausing ticker; two identical groups loop seamlessly at -50%.
- **Stat count-up** (`[data-countup-grid]` / `[data-countup]`) — numbers climb
  from 0 to their value as the band enters view (easeOutCubic, snaps to the
  exact final text). Year-style stats opt out by carrying no `data-countup`.
- **Image parallax** (`.parallax-slow`) — a CSS scroll-driven drift on hero
  media (`animation-timeline: view()`), `@supports`-guarded so it degrades to a
  static element where unsupported.
- **Micro-interactions** — `.link-arrow` (arrow nudge on hover/focus),
  `.card-link` (green border on hover), `.img-tint-evergreen` (green duotone
  image hover, pairs with `.img-zoom`).

Do not add JS-driven decorative animation; do not exceed these durations; animate
transform / opacity / clip-path only, never height or top. Performance (Lighthouse
100s, zero CLS) is defended and the kinetic pass did not regress it.

## Component idioms

- Buttons: pill (`rounded-full`), uppercase tracked label. Primary = green fill
  (`bg-primary`) + white text; secondary = outline. Always `.press-tactile`.
- Cards: `bg-card` (white), soft border, `.card-lift`, generous padding. Title
  serif, meta as eyebrow. Card images now use the quiet modern rounding (the
  arch is retired), not a Romanesque crown.
- Photos: through `SanityImage.astro` (Sanity) or Astro `<Image>` (local). The
  `.arch-top` / `.arch-top-sm` utilities still exist but render near-rectangular
  in Direction A; treat them as a soft rounding, not an arch.
- Section heading pattern: rubric eyebrow (`.eyebrow`) + serif headline (optional
  green keyword span) + optional lede. Use `SectionHeading.astro`.
- **Touch targets.** Every link, button and form control is at least 44 by 44px
  at phone width. `.hit-44` (invisible area, add `relative`) for standalone links
  and buttons, `.tap-44` (real box, label in a `.link-underline` span) for stacked
  lists like the footer, `.check-44` for checkboxes. Never put `.hit-44` on a
  `.link-underline` element (both draw on `::after`). Scan: `scripts/measure-tap-targets.mjs`.
- **The back cover.** The footer is composed as the back of the issue
  (signature move 10): Colophon, Index and In this issue under brass mono
  kickers, with a mono bottom line. Keep the bookish read on any footer work,
  and keep the index in CSS columns (never a row-wise grid) so the DOM stays
  A to Z.
- **Rule & Ledger frame** (404, framed media). Framed photos now use a brass top
  rule above a clean rectangular crop, not a Romanesque arch. The arch was
  retired in Direction A; treat `.arch-top` as a soft rounding only.
- **Contributors rows** (Term Issue, 2026-10-13). The faculty strip's
  `contributors` style reads like the contributors page of a small press issue:
  ruled two-column rows under a dark top rule, a 104px 4:5 portrait (initials in
  Fraunces when there is no photo), the credential line, an "In this issue:"
  line in the mono catalog face (`font-mono`, `text-link`), the "On my desk"
  line in Fraunces italic, and a quiet play button (ringed glyph, 44px tall,
  length in mono) with the transcript in a `<details>` under it. No motion.
- No paper grain. `body::before` is set to `opacity: 0` in Direction A; large
  flat near-white fills are intentional and read clean, not dead.

## Hard rules for any visual change

1. Verify in BOTH themes and BOTH viewports (375 / 1280) before calling it done
   (`/visual-verify`; remember the `[data-reveal]` blank-screenshot gotcha).
   LIGHT is the default theme (the site no longer follows the OS preference);
   light is primary, but dark must still read as the brand.
2. No new fonts, no new dependencies, no client-side JS for decoration. (The
   one deliberate exception so far: IBM Plex Mono 400, approved 2026-10-13 for
   the Term Issue covers.)
3. Desktop nav stays server-rendered; reveal observers stay (Lenis was removed 2026-10-13; scrolling is native).
4. No em-dashes in visitor-facing copy. Voice rules: `docs/brand/voice.md`.
5. Defend Lighthouse 100/100/100/100 and zero CLS (animate transform/opacity
   only; never height/top).
6. Content comes from Sanity. Don't bake copy into components; wire a field
   with an inline fallback (see CLAUDE.md content model).
7. The school was **founded in 2026.** Never reintroduce a founding year, an
   "Est." line, or long-history / large-enrollment claims (the old "Est. 1998 /
   a thousand learners / long view" placeholder copy was removed everywhere).
   Stats lead with structure and standards (credentialed faculty, in-person
   cohorts, need-based scholarships, Westminster grounding), not age or size.
