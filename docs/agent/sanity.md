# Content data and Sanity integration

> Static identity in site.ts, everything editable in Sanity, Studio config, queries, and the typed-client flow.

## Content data and Sanity integration

The starter has two parallel content sources:

### `src/data/site.ts` — static identity (rare edits)

Hardcoded constants that don't change between deploys: domain name, GitHub repo URL, Calendly URL template, brand asset paths, the `localStorage` key prefix for the theme system. A developer edits these in code when something structural shifts.

```ts
// `_name` and `_domain` are set once; derived fields auto-update.
const _name = 'The Presbyterian Academy';
const _domain = 'presbyterianacademy.org';
const _slug = slugifyName(_name); // "the-presbyterian-academy"

export const site = {
  name: _name,
  domain: _domain,
  url: `https://www.${_domain}`,
  storageKeyPrefix: _slug, // derived — never needs manual editing
  themeStorageKey: _slug + '-theme',
  // ... etc
} as const;
```

Only the two quoted `_name` and `_domain` literals ever need editing.
`storageKeyPrefix` and `themeStorageKey` are derived from `_name` at module load
time, so they are always in sync and do not appear in `bootstrap.config.json`.
The domain feeds the canonical URL, OG tags, and the sitemap reference in `robots.txt`.

### Sanity — the single source of truth for all content

**All publicly-visible content lives in Sanity, and every content field is populated, so the Studio mirrors the live site exactly.** Page copy, headings, buttons/links, images, the nav menus, SEO, and contact details are all Sanity fields. Editors change content in Studio (the static site rebuilds and the change goes live); they never touch code for routine copy updates.

The inline strings in `src/pages/*.astro` are **safety-net fallbacks** (the inline-fallback pattern) that render only if a field is ever left empty, so a section can never go blank. They are not the live content — a populated Sanity field always overrides them. Repeated values are single-sourced (address/phone/email via `siteSettings`), so a change is one edit.

> **Content-editability pass (2026-06-14).** A six-agent audit found "Sanity is the single source of truth" was substantially FALSE for the school pages: large swaths of the home, about, get-started, faculty, and detail pages were hardcoded with no matching field. That pass re-schematized the singletons (see below), added the missing fields, and shipped `scripts/seed-page-copy.mjs` to mirror the live wording into Studio. The authoritative page-by-page map is now **`docs/agent/content-editability-audit.md`**; it supersedes the older "everything editable" claim in `editor-vs-hardcoded.md`.

> School re-schema note (2026-06-14): the schema set below is the lay-SCHOOL schema, not the church-starter's. The church singletons (`homePage`, `aboutPage`) were rewritten to clean school fields and the church orphan fields were removed (a GROQ check confirmed the docs held no data in them, so removal is clean — no "unknown field" warnings). The church collections (sermon, ministry, staffMember, worshipResource, etc.) and the interior-designer schemas (service, philosophyPoint, journal*) are gone; the opt-in module schemas under `docs/modules/` are not active for this project.

> **Placeholder images in the dataset (2026-06-14).** `scripts/seed-placeholder-images.mjs`
> (commit 8a644e5) seeds the dataset with placeholder imagery so the site renders fully
> while real photography is pending. It uploads placeholders and patches ONLY empty image
> fields (idempotent — it never clobbers an editor's real images): course `coverImage`s and
> page `heroImage`s come from the in-repo Pexels library (`src/assets/placeholders/teach-*`,
> `study-*`, `community-*`); faculty `photo`s come from `pravatar.cc`. Run
> `node scripts/seed-placeholder-images.mjs` for a dry run, add `--apply` to write; the
> initial apply patched 22 docs (8 course covers, 5 faculty portraits, 9 page heroes incl.
> home). The editor replaces these with real photography later. Full detail in `images.md`.
> (Static deploys show them only after a rebuild; the dev server shows them immediately.)

> **Seed page copy into Studio (2026-06-14).** `scripts/seed-page-copy.mjs` mirrors the
> live wording into Studio so the Studio matches the live site after the re-schema. It
> writes the current inline-fallback copy from `index.astro` / `about.astro` (and a few
> get-started / faculty / siteSettings fields) into any EMPTY field on the `homePage`,
> `aboutPage`, `getStartedPage`, `facultyPage`, and `siteSettings` (`funder`) docs. It is
> only-empty (never clobbers copy an editor changed) and idempotent. Run
> `node scripts/seed-page-copy.mjs` for a dry run, add `--apply` to write, then
> `npm run studio:deploy`. Run it once after deploying the new home/about schema. This is
> the companion to the editability pass: the new fields are empty until this runs, so
> Studio would otherwise show blanks where the live site shows real copy.

> **Full editability seed (2026-06-15).** `scripts/seed-editability.mjs` extended this across the whole
> site: it seeded the closing-CTA bands + the new fields on all singletons and **created the
> previously-missing docs** — the `contactPage` / `eventsPage` / `notFoundPage` / `privacyPage` /
> `accessibilityPage` singletons (legal bodies as Portable Text), 5 `faqCategory`, 11 `faqItem`, and 3
> recurring `event` docs — taking the dataset 39 -> 63 published docs. Render-neutral, only-empty +
> `createIfNotExists`, idempotent. So `/faq` and `/events` now render from real editable content rather
> than copy hardcoded in the page. See `OPERATIONS.md` and the 2026-06-15 changelog.

**Settings and globals:**

- `siteSettings` (singleton) — school name, tagline, mission, public email + phone, **street address** (`addressLine` + `cityStateZip`), social links; a **`funder`** string (renders the footer line "Made possible by the [name]" on every page; clear it to hide the line); a **Navigation (menus)** group (`navItems` header menu + `footerColumns` footer columns); a **`favicon`** image; a **Connect & integrations** group (watch / give / app / directory / registration / prayer URLs); and a newsletter config. Phone + address surface site-wide (tap-to-call, header bar, footer, map links) and feed the LocalBusiness JSON-LD. Every field falls back to `src/data/site.ts` when blank.

**School catalog collections:**

- `course` — the catalog (title, syllabus copy, `coverImage`, sessions, `schedule`, `seatsNote`, pricing `tier` reference, instructor references, `teachingArea`, `term`, `featured`, `syllabusUrl` from an uploaded file). Drives `/courses` + `/courses/[slug]`.
- `facultyMember` — instructors (name, `photo`, degrees, `denomination`/`ordination`, `yearsTeaching`, `specializations`, `email`, bio, publications). Drives `/faculty` + `/faculty/[slug]`.
- `term` — academic terms (the date/term/city the home "next cohort" line and course schedules derive from).
- `pricingTier` — named price tiers referenced by courses and shown on `/pricing`.
- `teachingArea` — the subject taxonomy courses are tagged with.
- `testimonial` — student quotes (with `featured`) shown in the home testimonials strip.
- `event` — info sessions, lectures, term starts (audience, cost, registration, contact, `allDay`, `featuredOnHome`). Drives `/events` + `/events/[slug]`.
- `faqItem` + `faqCategory` — FAQ questions (question, Portable Text answer, category, displayOrder); drive the FAQ page, grouped by `faqPage.categoryOrder`.
- `form` — configurable contact/inquiry forms (native field builder OR external embed); referenced from contact / get-started and droppable as a page block.
- `announcement` — scheduled site banner (enabled + date window, info/special/urgent style).
- `ctaBlock` — reusable object type (label + linkType + target) embedded in other schemas.

**Page singletons:**

- Core: `homePage`, `aboutPage`, `faqPage`, `contactPage`, `eventsPage`, `privacyPage`, `accessibilityPage`, `notFoundPage` (all created + seeded as of 2026-06-15). `homePage` and `aboutPage` were rewritten to school fields in the 2026-06-14 editability pass — see the field groups below.
- Per-page school singletons (via the `definePageSingleton` factory, in `schoolPages.ts`): `coursesPage`, `facultyPage`, `pricingPage`, `getStartedPage`, `forYouPage`, `resourcesPage`.
- `page` — generic type for brand-new pages at `/<slug>`, built entirely from the block library.

`homePage` field groups (school): hero (eyebrow / headline / subhead / `heroImages[]` / button labels / `nextCohortLabel`); page copy (`wayfinding[]`, `stats[]` with per-stat count-up, `tickerTopics[]`, plus eyebrow + headline + link-label fields for the Start-here / Courses / Faculty / Testimonials strips — the strips' CARDS still come from the catalog collections); `flexibleSections[]`; closing `finalCta*`; SEO. `aboutPage` field groups: hero; page copy (`mission*`, `believe*` + a `beliefs[]` array + `believeFootnote`, `teach*`, `why*`, `facultyBand*`); `flexibleSections[]`; closing `finalCta*`; SEO. The factory-built school singletons share `seoTitle`/`seoDescription`, a `heroImage` (with alt), a `heroKeyword` accent, a `flexibleSections[]` page-builder array, and `finalCta*` closing copy, plus per-page extras (e.g. `getStartedPage` adds `requestEyebrow`/`requestHeadline`/`requestBody` and the Calendly fields; `facultyPage` adds an `emptyState`). Every field falls back to the literal in its `.astro` page when empty, so the live design is unchanged until edited. The block library (`src/sanity/schemaTypes/blocks.ts`) and the background/media system are shared across every page; see `page-architecture.md`.

**Previously-orphaned detail fields now rendered** (closed in the editability pass): course `syllabusUrl` / `seatsNote` / pricing-`tier` unit; faculty `specializations` / `yearsTeaching` / `email`; event `allDay`. These existed in the schema but had no template output before.

**In-Studio help** (the Site Guide tool) is NOT a Sanity singleton: it is repo-based, locked code (`src/sanity/guides/content.ts` + `src/sanity/components/GuideView.tsx`, shown by the Studio kit), which replaces the old `studioGuide`/`studioNotes`/`studioPlaybook` singletons.

### The deploy rule (read this first)

The Studio is embedded at `/studio` and ships with every site build, so there is no separate studio deploy. After ANY schema change: edit schema, `npm run typegen`, commit, deploy. Until the new build is live the Studio's schema is older than the data and can show "unknown fields" next to a "Remove field" prompt. **Never click "Remove field":** it deletes that field's data across every document and cannot be undone without a dataset restore.

### Env-driven config and the graceful-empty build

The Sanity client is configured entirely from environment variables:

```
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
```

`src/lib/sanity.ts` exports `sanityFetch(query, params, fallback)`. When `PUBLIC_SANITY_PROJECT_ID` is absent or set to the placeholder value `"your-project-id"`, `sanityFetch` returns the fallback without any network call. This means `npm run build` succeeds on a fresh clone with no Sanity project configured -- pages render empty-state content. Configure the env vars when you have a real Sanity project; until then the build is safe to run.

```ts
// src/lib/sanity.ts (abbreviated)
export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  fallback: T,
): Promise<T> {
  if (isSanityUnconfigured()) return fallback;
  return client.fetch<T>(query, params);
}
```

The `isSanityUnconfigured` guard and the fallback pattern are load-bearing. Do not remove them.

### Typed client and committed types

The Sanity client is at `src/lib/sanity.ts`. It exports both `client` (the typed CDN client for queries) and `urlFor()` (for building image URLs from asset references).

`npm run typegen` runs `sanity typegen generate` against the schemas in `src/sanity/schemaTypes/` and writes `src/lib/sanity.types.ts`. That file is committed to the repo so collaborators get full type safety without needing to run typegen themselves. Run `npm run typegen` locally after any schema change before testing.

All GROQ queries live in `src/lib/queries.ts`. Each page has a typed query function that pulls the singleton plus any auto-populated collections it needs.

### Section visibility rule

`siteSettings` has a `sectionVisibility` object field. `src/lib/sectionVisibility.ts` exports `getSectionVisibility(raw)`, which converts the raw Sanity object into a flat boolean map. The critical rule: `value !== false`. Undefined, null, or true all produce true (visible). Only an explicit false produces false (hidden). This rule is what makes a freshly-configured project safe to deploy before all optional sections have content.

### The authoring kit (2026-10-18, starter PORTS.md card 109)

- **Templates.** `src/sanity/templates.ts`: the custom-page templates (Basics, Enrollment, Teaching, Partners; shown as "Group: Title"), and the course and event starters. Each `value` is a function, so every new document gets fresh `_key`s (`freshKeys` in `src/lib/authoring.ts`). The stock `page` template is hidden in the menus; "Basics: Blank page" stands in for it. Every word a template writes starts `Example:`, because the school's facts are still placeholder; `src/lib/templates.test.ts` checks types, keys, the marker and em-dashes.
- **Saved sections.** `sectionPreset.section` holds up to twelve sections (was one). Every page-builder field (`flexibleSections` and `page.sections`, `PAGE_SECTION_MEMBERS` in `blocks.ts`) spreads `pageBuilderAuthoring`, whose input adds **Insert a saved section**: Add a copy, or Add synced (published presets only). The live preview's Saved sections panel adds a whole pattern in order.
- **Synced sections.** `syncedSection` (in `blocks.ts`, NOT in `FLEXIBLE_SECTION_MEMBERS`, so no loop) references a preset. `SECTION_MEMBERS` in `src/lib/queries.ts` resolves it into `sections` through the same arms (`SECTION_ARMS`), and `SectionRenderer.astro` expands it with `expandSyncedSections()`; `_editKey` points the preview's controls at the synced block. It is in `SELF_FILLING_SECTIONS`.
- **Seasonal patterns.** `src/sanity/sectionPatterns.ts` (enrollment open, apply by soon, info session, term begins, first week, term ends, between terms, course full, help with the cost, Advent or Lent study, share with your congregation). `node --experimental-strip-types scripts/seed-section-patterns.mjs` writes each as a DRAFT `pattern-<id>`, never overwriting; production needs `--apply` and `NCS_PRODUCTION_WRITE=yes`.
- **Warnings.** `pageRules` in `kit.config.ts` (custom pages: at most one course finder, next-issue band and form; a nudge past fifteen sections) plus the built-in ones (empty section, leftover `Example:`, a synced section with nothing picked). Warnings only, never errors (`src/lib/page-guardrails.ts`).

### Studio configuration notes

**All-fields default.** The `default: true` property is removed from every schema field group definition. Without it, Studio opens documents on the "All fields" tab instead of a single group, so editors see everything without needing to know which group a field lives in.

**Studio branding (2026-10-18, starter cards 110, 116, 118 to 120).** The Studio's name, mark, colours and fonts come from `brand/brand.config.json`: the title is `name`, the icon is `public/favicon.svg`, the theme (`src/sanity/studioTheme.ts`) takes Geneva Green as the accent and Green Deep (`studio.chrome`) for the top bar, on a warm paper, with Fraunces and Source Sans 3 loaded from `src/sanity/studioFonts.css`; the colour gate is `studio-theme.test.ts`. List-row and desk icons are tiny course covers (`src/sanity/brandIconArt.tsx`, drawn by `npm run gen:studio-art`), Home's banner carries a shelf of covers, and `/studio/` is the site's own page (`src/pages/studio/index.astro`, wording in `src/sanity/studioEdges.config.ts`). The frame around it all (side menu, Home, tables, editor cards) is `src/sanity/studioInterface.config.ts` (2026-12-19, card 241). Detail: `docs/agent/studio-kit.md`, `docs/agent/studio-interface.md`, `docs/agent/studio-design.md`.

**No document preview.** This is a static site (`output: 'static'`) with no draft-preview environment, so documents show the **form only** — there is no iframe "Preview" tab. The old one loaded the last PUBLISHED build (not the editor's draft) and only changed after a rebuild, which misled editors. `urlForDoc` / `SITE_URL_FOR_PREVIEW` stay in `sanity.config.ts` as hooks if a real preview (SSR deploy + Sanity's Presentation tool + draft-mode `sanityFetch`) is added later.

**"View on the live site" help banner (2026-06-14).** A per-document banner sits at the top of every form: "You are editing: [title]", the publish-to-live reminder, and a button that opens that document's page on the live site. It is `src/sanity/components/PageHelpBanner.tsx`, wired through `src/sanity/components/StudioFormInput.tsx` — Sanity allows only ONE component at `form.components.input`, so `StudioFormInput` composes two aids in that single slot: at the document root (`props.id === 'root'`) it prepends the banner; for every other field it delegates to the existing `CharacterCountInput`. The banner links via `LIVE_SITE_URL` in `sanity.config.ts`, a constant kept deliberately independent of `SITE_URL_FOR_PREVIEW` (which may point at localhost in dev) so the deployed Studio always sends editors to the real site. `urlForDoc` was split into `pathForDoc(type, doc)` (path only, shared with the banner) + the base URL. `PageHelpBanner` returns null for docs with no public page (e.g. Site Settings). `LIVE_SITE_URL` carries the production domain.

**Document badges fix.** `src/sanity/components/documentBadges.tsx` (the "Featured" / "Needs a photo" / "Add SEO" status pills, registered via `document.badges`) had its `SEO_PAGE_TYPES` and `PHOTO_FIELD` lists pointing at deleted church types. They now list the live SCHOOL types (`homePage`, `aboutPage`, `coursesPage`, `facultyPage`, `pricingPage`, `getStartedPage`, `forYouPage`, `resourcesPage`, `eventsPage`, `faqPage`, `contactPage`, `privacyPage` for SEO; `course.coverImage` / `facultyMember.photo` / `event.image` for the photo check).

**SEO length warnings.** `.warning()` validations on `seoTitle` (warns around 60 characters) and `seoDescription` (warns around 160 characters) across all page singletons (the core ones plus the factory-built school singletons). Editors see an amber warning if the text is getting too long for Google to show in full. A warning, not an error, so it does not block publishing.

**Vision/GROQ plugin gating.** The `visionTool()` plugin (the in-Studio GROQ query runner) is conditionally registered only when `process.env.NODE_ENV !== 'production'`. The Vision tab appears in local dev Studio but does not clutter the hosted editor.

### Publishing confidence + the section palette (2026-08-28, PORTS.md cards 19/20/24/25)

Four Studio capabilities ported from `ncs-astro-sanity-starter`. The files carrying the
`PORTABLE: canonical copy` marker on their first line are byte-identical to the starter's
copies and must not be edited here; `node scripts/sync-check.mjs` proves it. Everything
repo-specific lives in `src/sanity/pageBuilderConfig.ts`, which is the ONE file to edit
when a section type, a route, or a builder field name changes.

- **Share a draft** (`src/sanity/components/shareDraftLink.tsx`). "Copy share link" in a
  page's publish menu and a share button on each row of the preview page list. It mints a
  Presentation preview secret and hands back a `/api/draft-mode/enable?...` URL, so an
  outside reviewer reads the draft with no Sanity login. The secret's TTL is a hard-coded
  hour inside `@sanity/preview-url-secret` and cannot be widened, and every surface says
  so. Offered only for the types in `SHAREABLE_TYPES` (`sanity.config.ts`): the ones with
  a real `/preview/*` route. Share links need HTTPS, so test them deployed.
- **Publish later** (`src/sanity/schemaTypes/_publishAt.ts`, `scripts/publish-due.mjs`,
  `.github/workflows/publish-due.yml`). A "Publishing" tab with one datetime field; a
  dependency-free script publishes anything due every half hour. `PUBLISH_AT_GROUP` and
  `publishAtField()` are spread TOGETHER into a type's `groups` and `fields`, always: a
  field naming a group its type never declared is a fatal Studio 6.4 runtime error. It is
  on `page` and on every page singleton that has a `groups` array; `eventsPage` is
  deliberately group-less, so it is skipped. NOTE: this publishes the DOCUMENT. The public
  site is a static build deployed by hand, so a scheduled page reaches the website at the
  next build (see `docs/PENDING.md`).
- **Saved sections** (`src/sanity/schemaTypes/sectionPreset.ts`,
  `src/sanity/actions/saveSectionPreset.tsx`, `addSectionToPage` in
  `src/sanity/pageOps.ts`). "Save a section as preset..." captures one band of a page as a
  `sectionPreset` document; the "Saved sections" group under the preview page list adds a
  COPY of it to the draft of whichever page the preview is showing, at the bottom.
- **Check this page** (`src/lib/page-checks.ts` + its tests,
  `src/sanity/actions/checkPage.tsx`). A courtesy read-through for missing alt text, empty
  sections, and links to addresses no page owns. It never blocks publish and never edits.

**Insert-menu thumbnails.** `FLEXIBLE_SECTIONS_OPTIONS` in `blocks.ts` adds a grid view to
the "+ Add section" picker, each tile loading `/studio-thumbs/<sectionType>.jpg`.
The "Add a section" window (the shared interface, since 2026-12-19) takes its pictures from the
same files through `sections.picture` in `src/sanity/studioInterface.config.ts`, and the
Academy's own block names from `sections.words` there. Which blocks it offers is still
`PAGE_SECTION_MEMBERS` minus `HIDDEN_FROM_INSERT`. Held by `src/lib/studio-sections.test.ts`.
Regenerate those images with `npm run build && npm run studio-thumbs`
(`scripts/studio-thumbs.mjs`). They are screenshots of this site's own built pages, so
re-run after a design change or a new section type. This renderer stamps no per-section
attribute on the live HTML (page-parity holds it byte-identical), so the script locates a
section by its POSITION among `main`'s children, verified against text it fetched from
Sanity. The page is settled first exactly as `tests/helpers.ts` settles it (every reveal and
grid stagger in its end state, lazy images loaded), or card grids come out blank. A type with
no example anywhere on the site is captured from the example sections page
`/style-guide/sections/` (`src/pages/style-guide/sections.astro`: fixtures with "Example:"
words, each in a `[data-thumb="<type>"]` wrapper; noindex and out of the sitemap); only a type
with no fixture there either gets a branded placeholder. A band shorter than 180px at 600 wide
(the ticker) is letterboxed on the paper. Run it with `SANITY_API_READ_TOKEN` in `.env`: an
anonymous build leaves Home's and Courses' sections out, those pages are skipped, and any type
found only there falls back to a placeholder (keep the committed picture instead of the
placeholder in that case). The whole
folder is about 200 KB at 600px / JPEG quality 80.

### Auto-populated lists

Several pages pull their content from collections automatically:

- Courses on `/courses`: `course` documents, filterable by `teachingArea` / instructor / `term`; `featured` ones surface in the home Start-here rail.
- Faculty on `/faculty`: `facultyMember` documents; each course links to the instructor(s) who teach it.
- Events on `/events`: upcoming `event` documents by date; `featuredOnHome` ones appear on the home page.
- Testimonials in the home testimonials strip: `testimonial` documents (`featured` first).
- FAQs on the FAQ page: `faqItem` documents grouped by `category`, in the order defined in `faqPage.categoryOrder`.
- The site banner: the single enabled `announcement` within its date window (resolved at build).

This means adding an `event` with `featuredOnHome: true` makes it appear on both `/events` and the home page without touching any other document.

### Canvas (AI-assisted writing)

[Sanity Canvas](https://www.sanity.io/docs/canvas) is a separate workspace from Studio -- an AI-assisted free-form drafting tool that creates drafts in the production dataset. Editors use it for longer content; drafts flow into Studio for review and publish.

Two schema-level controls govern what Canvas sees:

**Excluded from Canvas entirely** (`options.canvasApp.exclude: true`):

- All page singletons + the generic `page` -- marketing copy is structural; edit fields directly in Studio.
- `siteSettings` -- configuration, not prose.

**Available in Canvas with per-field voice hints** (`options.canvasApp.purpose`):

- `faqItem` -- question, answer (the `purpose` strings carry the warm, plain-English church voice).

The `purpose` strings carry compressed voice guidance for each field. These are NOT a hard guardrail -- editors should still apply the project voice in review.

**Deploying Canvas annotation changes:** run `npm run studio:deploy`. Canvas reads the deployed Studio schema, so new `canvasApp.purpose` or `exclude` changes need a Studio redeploy to take effect.

**Activating Canvas** for the project (one-time): the toggle lives in [manage.sanity.io](https://manage.sanity.io) under the project's Canvas section.

## Live draft preview (2026-08-25)

The Studio is **embedded at `/studio`** (`@sanity/astro`, mounted in `astro.config.mjs`); the hosted `*.sanity.studio` deploy is retired. The **Presentation** tool gives editors click-to-edit live preview of their unpublished drafts:

- `src/sanity/resolve.ts` maps `/preview/*` routes to documents (`mainDocuments`). The singleton table `SINGLETON_PREVIEW_PATHS` is defined in `src/sanity/locations.ts` and re-exported here, which is where every caller imports it from; keep it in sync with `SINGLETON_BY_PATH` in `src/pages/preview/[...slug].astro`.
- `src/sanity/locations.ts` maps documents back to pages: the **"Used on"** panel. It QUERIES the dataset rather than naming one page per type (the hardcoded version under-reported every document shown on more than one page, replaced 2026-08-29). Three arms: `references($id)` for documents a page picks by name, the section-type arm for self-filling blocks (a faculty strip fetches the roster itself, so no reference exists), and an ALWAYS list for the pinned code regions (every course is in the catalog, every teacher is in the roster). Read its header before editing it.
- `src/lib/sanity-resolve.test.ts` is the **drift gate** over both files. Nothing type-checks a GROQ filter string against the schema, so a filter naming a field that does not exist fails silently: Presentation just stops following the preview. The test reads the schema source and pins that `page.slug` IS Sanity's `slug` type here (so the filters keep `.current`, the opposite of the WCP repo, which stores a plain string), the route order, both page-builder array names, and every section type the "Used on" resolver watches for.
- `src/sanity/components/PreviewNavigator.tsx` docks a page list beside the preview: main pages vs custom pages, status dots (amber = published with unpublished edits, hollow = never published), a live-page link per published row, and "+ New page".
- The site half lives in `src/lib/cms-preview.ts` (draft-aware stega client), `src/pages/preview/`, `src/pages/api/draft-mode/`, `src/layouts/PreviewLayout.astro`, and `src/components/preview/VisualEditingOverlay.tsx`. See `.claude/rules/live-preview.md` (formerly the CLAUDE.md "Live draft preview" section) for the gotchas, especially the stega-on-enum trap.
