# The Presbyterian Academy — Operations Playbook

Tactical reference for common tasks. `CLAUDE.md` is the architecture and design reference; this file is the "how do I actually do X" guide.

If you are a future Claude session and you can only read one doc, read `CLAUDE.md`. This file is the second one to open when you need to do something specific (deploy, patch, audit, regenerate). This repo was cut loose from the church starter it was forked from (2026-08-25); the starter machinery (rebrand, modules, starter seed) is gone.

> **Sanity is the single source of truth for all site content.** Every content field (page copy, headings, buttons/links, images, nav menus, SEO, the worship service time, contact details) should be populated on a launched site, so the Studio mirrors the live site. The inline strings in `src/pages/*.astro` are safety-net fallbacks (placeholder-church copy in the template), not the live content. To change anything a visitor sees, edit it in Sanity Studio and rebuild — do not edit the `.astro` copy expecting it to change the site. Repeated values are single-sourced: worship time = `siteSettings.worshipService`, address/phone/email = `siteSettings`. Field-by-field map: `docs/agent/editor-vs-hardcoded.md`.

---

2026-10-03: staging abandoned; main is the only branch.

## Deploy

The site is `output: 'static'` + `@astrojs/cloudflare` adapter. Two paths:

### Auto-deploy via GitHub → Cloudflare

This is the normal path. Cloudflare watches `main` on GitHub.

```bash
git add -A
git commit -m "..."
git push origin main
```

Cloudflare detects the push, runs `npm run build` in their CI, and deploys the resulting `dist/` to the Worker. Takes about 1 to 2 minutes. Watch in the Cloudflare dashboard under Workers → [your-worker-name] → Deployments.

**Verify a deploy landed:**

```bash
# Wait until a specific marker is in the live HTML, then continue
until curl -s "https://your-worker.workers.dev/?cb=$(date +%s)" | grep -q 'SOMETHING_FROM_THIS_BUILD'; do sleep 5; done
echo "deploy live"
```

Use `until ! grep -q '...'` (with the bang) when waiting for something to be **removed** from the HTML — `until grep -qv` doesn't do what it looks like.

### Manual deploy

```bash
npm run deploy
# = npm run build && wrangler deploy
```

Only needed if you're testing a config change locally before committing, or if the auto-deploy webhook is broken.

### Sanity → Cloudflare deploy hook

The site is fully prerendered, so a Sanity content edit doesn't change the live HTML until a rebuild. A Sanity webhook is configured and hits a Cloudflare deploy hook. The flow:

1. Editor publishes a document in Sanity Studio
2. Sanity POSTs to the Cloudflare deploy hook
3. Cloudflare rebuilds + deploys in about 1 to 2 minutes
4. New content is live

If a content change isn't appearing on the live site after a few minutes:

- Check the webhook fired (Sanity Studio → Manage → API → Webhooks)
- Check the Cloudflare deploy hook is configured (Workers → Settings → Triggers → Deploy hooks)
- Try a manual `git push` to force a rebuild

### Rebuild webhook filter (recommended)

The webhook lives at manage.sanity.io → API → Webhooks. The recommended GROQ filter is a deny-list:

```
!(_id in path("drafts.**")) && !(_type in ["media.tag", "sanity.imageAsset", "sanity.fileAsset", "sanity.assetSourceData", "studioWeek", "previewShare"])
```

`studioWeek` (Home's hand-ticked weekly jobs, starter card 111) and `previewShare` (private preview links, card 117) are the Studio's own bookkeeping and never change a page; without them in the list, ticking a job or making a preview link rebuilds the site. (Added 2026-10-18; the live filter needs the same edit by hand.)

This filter skips rebuilds triggered by draft saves and internal Sanity asset-management events (tagging an uploaded photo, rotating an image, etc.), which don't affect live HTML. New content types are covered automatically because the filter excludes only the named system types and lets everything else through. The old hand-maintained allow-list approach (explicitly listing every `_type` that should trigger a rebuild) silently dropped new types until a developer remembered to add them. The deny-list is safer: add a new schema type and it triggers rebuilds out of the box.

If the webhook currently has no filter or uses an allow-list, replace the filter with the deny-list above and save. No other webhook config changes are needed.

### Phased launch: turning sections on and off

The site has a section visibility system that lets you launch now and finish sections later, without leaving half-built pages on the live site.

**How to turn a section off:**

1. Open the Studio and click "Site Settings" in the left sidebar.
2. Click the "Section visibility" tab at the top of the document.
3. Find the toggle for the section you want to hide.
4. Flip it off.
5. Click the blue Publish button.
6. The site rebuilds in about 1 to 3 minutes. Once live, the section disappears from the menu, footer, homepage, and its own page redirects visitors to the home page instead.

**Important notes:**

- An unset toggle is the same as ON. You only see a change when you explicitly flip something to off and publish.
- Turning a section off does not delete or unpublish any content. All drafts and published documents are untouched. Turn the toggle back on and everything reappears after the next rebuild.
- Core pages (Home, About, Services, FAQ, Contact, Journal, Privacy, 404) are not toggleable and are always live.
- Detail pages for a toggled-off section (like `/portfolio/[slug]`) also disappear. The build skips generating those pages entirely, so they 404 cleanly.

**Why this is useful:** lets you launch the site while a section is still being built, without pressure to finish everything at once.

### Publishing on a certain day

There is no scheduled publishing in this Studio (removed 2026-12-19, starter card 247). GitHub ran the old job about every 8 hours, not every half hour, so a time an editor picked meant little. To put something out on a certain day, leave it as a draft and press Publish on that day. A notice can also be published ahead of time with `Show from (optional)` set: visitors see nothing until that day, and it comes down after its end date. Sanity's own paid Schedule Publish button stays switched off (`scheduledDrafts: { enabled: false }` in `sanity.config.ts`).

### Field comments

Sanity Studio includes a built-in Comments feature (the speech-bubble icon that appears next to field labels when you hover). Available by default, no plugin or config needed.

**How to use it:**

1. Hover over any field label in a document.
2. Click the speech-bubble icon.
3. Type a question or note and click Submit.

Comments stay attached to the specific field until resolved. Comments do not affect published content in any way.

### Studio deploys with the site

There is no separate Studio deploy (since the 2026-08-26 fold into the root
package): the Studio is embedded at `/studio` and ships with every
`npm run deploy`. The old `studio:deploy` script is gone, and running
`npx sanity deploy` is FORBIDDEN — it would recreate a separate hosted Studio
that silently drifts stale (see sanity.cli.ts).

The one Studio-specific rule that remains: **never click "Remove field" in
the Studio.** It deletes that field's data across every document with the
field populated and cannot be undone without a dataset restore. It appears
when the running Studio's schema is older than the data — which, with the
embedded Studio, only happens between editing a schema and deploying.

The sequence after any schema edit:

1. Edit the schema file in `src/sanity/schemaTypes/`.
2. `npm run typegen` to regenerate `src/lib/sanity.types.ts` (CI fails if you
   forget to commit it).
3. Commit + deploy. The deploy ships site and Studio together.

---

## Seed placeholder content

Seed scripts bootstrap document types with placeholder content for a fresh dataset. The reusable scripts in `scripts/` cover the core content types. Modules may include their own seed scripts documented in `docs/modules/`.

All seed scripts should be idempotent. Prefer `setIfMissing` (only fills empty fields) so existing editor customizations are not overwritten. Use `createOrReplace` only for canonical guide/reference content that should always match the seed file.

See the "Patch Sanity content programmatically" section below for the client setup pattern to copy.

**Important: seeded content is placeholder.** Before launch, replace all fabricated content (example press items, placeholder pricing, dummy affiliate URLs, sample guide PDFs) with real content.

### Mirror the live page copy into Studio (`seed-page-copy.mjs`) — SUPERSEDED

**Do not run this with `--apply` any more (2026-08-27).** It fills page-copy fields that Phase 5 of the page-builder conversion removed from the schemas: home's wayfinding / stats / strip copy, about's mission / beliefs / teach / why / faculty band, get-started's request and Calendly copy. That content is now section blocks in each page's **Page sections** array, so applying the script would write unknown fields back into the documents. The script and this entry stay as the record of the 2026-06 editability pass.

To mirror live copy into Studio today, there is nothing to mirror: the sections ARE the copy. If a page ever falls back to `src/lib/default-sections.ts` because its array is empty, re-run that page's `scripts/seed-builder-*.mjs`, which is itself historical (see its header).

```bash
node scripts/seed-page-copy.mjs            # dry run: lists the empty fields it would fill
NCS_PRODUCTION_WRITE=yes node scripts/seed-page-copy.mjs --apply    # patch them (backup + dry run first)
```

It patches only the `homePage`, `aboutPage`, `getStartedPage`, `facultyPage`, and `siteSettings` (the `funder` line) docs, fills **only empty fields** (`setIfMissing` semantics, never clobbers edited copy), and is idempotent — re-running once the fields are set does nothing. The built-in copy lives in the `HOME` / `ABOUT` / `GET_STARTED` / `FACULTY` / `SETTINGS` blocks at the top of the script; keep those in sync with the `.astro` fallbacks if you change one.

### Set the hero slideshow + academic photos (`seed-academic-images.mjs`)

The school's placeholder-photo seeder. It sets the home hero to its 6-image Ken Burns slideshow (`homePage.heroImages`) and REPLACES every empty or church-era (`teach-*` / `study-*` / `community-*` / `place-*`) course cover and page hero with an academic CC0 photo from `src/assets/placeholders/acad-*.jpg`. It protects real editor images and already-seeded `acad-*` (so it is idempotent), and leaves faculty headshots (pravatar) alone.

```bash
node scripts/seed-academic-images.mjs            # dry run: what it would set/replace
NCS_PRODUCTION_WRITE=yes node scripts/seed-academic-images.mjs --apply    # set hero + replace covers/heroes
NCS_PRODUCTION_WRITE=yes node scripts/seed-academic-images.mjs --apply --force-hero  # also OVERWRITE an already-set hero
```

The curated picks are bundled in `src/assets/placeholders/acad-*.jpg`; the one-off Openverse curation tooling (probe + collector + downloads) is gitignored scratch under `scripts/_*`. The photos are public-domain placeholders for real Academy photography. CC0 has little smiling-students / teacher-at-work stock, so for warmer faces supply a Pexels/Unsplash key or real photography.

### Mirror the FULL editability pass into Studio (`seed-editability.mjs`)

The broader companion to `seed-page-copy.mjs` (added 2026-06-15). Render-neutral (it seeds the exact `.astro` fallback copy, so the live site does not change) and idempotent. It does only-empty `setIfMissing` patches on the 10 existing singletons (closing-CTA bands + the pricing stats / course-detail labels / resources empty-state + the nav/footer menus + designer credit), PLUS `createIfNotExists` for the docs that were missing entirely: the 5 singletons `contactPage` / `eventsPage` / `notFoundPage` / `privacyPage` / `accessibilityPage` (the legal bodies as Portable Text), 5 `faqCategory`, 11 `faqItem`, and 3 recurring `event` docs. It took the dataset 39 -> 63 published docs so Studio mirrors the live site, and made `/faq` + `/events` render from real editable content. NOT seeded: `siteSettings.phone` + socials (need real values).

```bash
node scripts/seed-editability.mjs            # dry run: 40 field patches + 24 new docs
NCS_PRODUCTION_WRITE=yes node scripts/seed-editability.mjs --apply    # write to the live dataset, then rebuild
```

Its privacy body states the live analytics truth (GA4 on, it sets cookies, in the wording Nathan approved 2026-10-04). If analytics ever changes, change that copy, the stored `privacyPage` and the `LegalBodyBlock.astro` fallback together.

### The production second factor on every write (2026-10-13)

Every script here that writes to Sanity is a dry run unless it gets `--apply`, and on the `production` dataset (the only one this site has) `--apply` also needs `NCS_PRODUCTION_WRITE=yes` set in the same command (PowerShell: `$env:NCS_PRODUCTION_WRITE='yes'; node scripts/x.mjs --apply; Remove-Item Env:NCS_PRODUCTION_WRITE`). Scripts on `scripts/lib/sanity-lib.mjs` get it at import; the ones that build their own client call `scripts/lib/production-guard.mjs`. The rule and the backtick warning that goes with it: `.claude/rules/sanity-and-scripts.md`.

### Check stored data against the schema (`npm run audit:data`)

Read only. Walks every published and draft document against the compiled schema and reports array items with no `_type` or `_key`, orphan fields (stored data with no schema field, which the Studio shows as an "Unknown fields" banner), wrong kinds and unknown types. Exit 1 on any finding. To fix missing `_type`: back up (`npx sanity dataset export production <file> --raw`, outside the repo), `node scripts/backfill-array-types.mjs` (dry run), then `NCS_PRODUCTION_WRITE=yes node scripts/backfill-array-types.mjs --apply`, then re-run the audit. Orphan fields are NOT unset by any script here: removing them deletes data, so they wait for Nathan (`docs/PENDING.md`).

Both scripts import `scripts/lib/sanity-lib.mjs`, which needs a token. If the local `.env` has none (it did not on 2026-10-13), run them through the Sanity CLI login instead: `PUBLIC_SANITY_PROJECT_ID=uz2sl3zp npx sanity exec scripts/audit-data-vs-schema.mjs --with-user-token`, and for the write `NCS_PRODUCTION_WRITE=yes PUBLIC_SANITY_PROJECT_ID=uz2sl3zp npx sanity exec scripts/backfill-array-types.mjs --with-user-token -- --apply`. `sanity dataset export` also needs `--project-id uz2sl3zp` when run non-interactively. First run, 2026-10-13: 63 typeless items backfilled, 2 orphan fields left open.

---

## Routes inventory

Core routes that ship with the starter:

| Path                                                      | Notes                                       |
| --------------------------------------------------------- | ------------------------------------------- |
| `/`                                                       | Home                                        |
| `/about`                                                  | About                                       |
| `/faq`                                                    | FAQ grouped by category                     |
| `/contact`                                                | Contact details + map                       |
| `/events`                                                 | Events index (upcoming + recurring rhythms) |
| `/events/[slug]`                                          | Event detail                                |
| `/worship`, `/what-we-believe`, `/music`, `/pastor-staff` | About Us pages                              |
| `/grow`, `/serve`, `/kids`, `/food`                       | Get Involved + food ministry                |
| `/use-our-space`, `/weddings`, `/give`                    | Space + giving                              |
| `/journal`                                                | Journal/blog index                          |
| `/journal/[slug]`                                         | Post detail                                 |
| `/privacy`                                                | Privacy policy                              |
| `/404`                                                    | Custom 404                                  |
| `/sitemap-index.xml`                                      | Auto-generated by @astrojs/sitemap          |

Additional routes are added by opt-in modules under `modules/`. See `docs/modules/` for which routes each module adds.

---

## Before launch checklist

The items below apply to any project built on this starter. Replace the angle-bracketed placeholders with project-specific values.

**Wire identity:**

- [ ] `src/data/site.ts` — set real `name`, `domain`, `url`, `storageKeyPrefix`, `themeStorageKey`, `brandColors`
- [ ] `src/styles/globals.css` — replace placeholder palette tokens and font imports with the project's brand
- [ ] Regenerate `public/og-default.png` via `npm run og` after updating brand inputs in `scripts/generate-og-default.mjs`
- [ ] Per-page share cards: `npm run og:pages` draws `public/og/*.png` and writes `src/data/ogPages.json`, the list BaseLayout checks. A route with no card takes `og-default.png`. A new page singleton that should have its own card needs a row in `SINGLETONS` in `scripts/generate-og-pages.mjs`.
- Share cards are set in the site's own fonts, drawn from `scripts/og-assets/glyphs.json` (no system fonts, so Cloudflare's builder draws the same card as any machine). Change the fonts, then run `node scripts/og-assets/make-glyphs.mjs`. `scripts/lib/og-text.test.mjs` fails if a card could fall back to another font.
- [ ] Replace `public/favicon.svg` with the project's favicon

**Wire Sanity:**

- [ ] Create Sanity project; set `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` in `.env` and Cloudflare → Workers → Variables
- [ ] Set `SANITY_API_READ_TOKEN` (scoped read token from Sanity Manage → API → Tokens)
- [ ] Set `SANITY_API_WRITE_TOKEN` in `.env` locally for running seed/patch scripts
- [ ] Run `npm run studio:deploy` to publish the Studio
- [ ] Configure the Sanity → Cloudflare rebuild webhook with the deny-list filter (see above)

**Wire external services:**

- [x] Forms: since 2026-10-13 every Sanity-built form posts to the site's own `/api/contact/` endpoint (D1 `presacademy-contact`, Cloudflare Email Routing, Turnstile). See "Form submissions" below. Still open: the verified destination address and the live `notified = 1` test (`docs/PENDING.md`).
- [ ] Calendly: set `PUBLIC_CALENDLY_URL` env var to the real booking URL
- [x] Cloudflare Web Analytics: on since 2026-12-14 (manual JS snippet, not Automatic setup, so Cloudflare injects nothing). The beacon token is the `PUBLIC_CF_ANALYTICS_TOKEN` build variable in Workers Builds. It is not in `wrangler.jsonc`.
- [x] Google Analytics 4: live since 2026-10-04 (`PUBLIC_GA_ID` = `G-1S5Z7MGZ9J`, GA4 property 557366198), set as a BUILD variable in Cloudflare Workers Builds. The Privacy Policy stored in Sanity (the `privacyBody` section of `privacyPage`) names Google Analytics and its cookies; keep that true if analytics ever changes.

**Seed + populate content:**

- [ ] Run applicable seed scripts for a fresh dataset
- [ ] Replace all placeholder/sample content with real content before launch
- [ ] Toggle off any modules that are not yet ready (via Site Settings → Section visibility in Studio)

**Pre-flight validation:**

- [ ] Lighthouse: Performance 95+, Accessibility 100, Best Practices 100, SEO 100 on the deployed Cloudflare URL
- [ ] Contact form test submission reaches the correct inbox
- [ ] All external links open in a new tab with correct `rel` attributes
- [ ] Sitemap submitted to Google Search Console

---

## The Studio kit (Home, Messages, preview links, the change note)

The Studio is the Academy's admin (starter cards 106 to 120, adopted 2026-10-18): Home, Quick update, Content, Live preview, Messages, New term, Site Guide and Checkup in the side menu, with every list beside them (the interface, 2026-12-19: `docs/agent/studio-design.md`). Settings live in `src/sanity/kit.config.ts`; how it all works is `docs/agent/studio-kit.md`. Everything below is a one-time switch; until it is set, each piece says "not set up yet" in plain words and nothing else is affected. The open list is `docs/PENDING.md`, "Switch on the Studio kit's server half".

### Visitor numbers (Home's Visitors card, PORTS.md card 115)

Home's Visitors card reads Cloudflare Web Analytics through `/api/studio/visitors/` (signed-in Studio members only). It replaced the old Site stats tool (Workers request counts) on 2026-10-18. Web Analytics is on (manual JS snippet since 2026-12-14; the site renders its own beacon, which skips automated browsers and local addresses, starter card 239). Steps 2 to 6 below are still open; step 1 is done:

1. **Done 2026-12-14: Web Analytics is on** for presbyterianacademy.org, and its beacon token is set as the `PUBLIC_CF_ANALYTICS_TOKEN` **build** variable in Cloudflare Workers Builds, so visits are counted. That is NOT the site tag.
2. **Find the site tag.** Open the site in Web Analytics: the address bar ends in `siteTag~in=<32 characters>`.
3. **Create the read-only token.** My Profile, API Tokens, Create Token, Create Custom Token: one permission row, **Account**, **Account Analytics**, **Read**; Account Resources: Include, this account. Copy it once.
4. **Give it to the Worker as a secret** (never in the repo or in chat): `npx wrangler secret put CF_ANALYTICS_TOKEN`. Keep a copy in 1Password.
5. **Add the site tag** to `wrangler.jsonc` `vars` as `"CF_WEB_ANALYTICS_SITE_TAG"` (`CF_ACCOUNT_ID` is already there).
6. Deploy, open `/studio`, check the card shows numbers (cached ten minutes). "Could not load just now" means Cloudflare refused: check the token's permission first (`npx wrangler tail` shows `visitors: Cloudflare answered <status>`).

### Messages (the form inbox, card 117)

The Messages tool lists `contact_submissions` from the D1 `presacademy-contact` (the same rows as "Form submissions" below) with a status staff set (New, Needs a person, Replied, Spam). The status lives in a second table; apply its migration once:

```powershell
npx wrangler d1 migrations apply presacademy-contact --remote
```

`0002` creates `message_status`. `0003_mail.sql` (starter card 127) is carried only so the shared mail code and its tests match the starter: it creates the empty newsletter and RSVP tables, which nothing here writes to while the email backbone is off. Nothing personal is written to Sanity.

### Private preview links (card 117)

"Share a preview" in a page's publish menu makes a link that shows that page's draft for 1 to 14 days, signed with the Worker secret `SHARE_PREVIEW_SECRET` (48 random characters; rotating it stops every link). Set it without printing it:

```powershell
node -e "process.stdout.write(require('crypto').randomBytes(36).toString('base64url'))" | npx wrangler secret put SHARE_PREVIEW_SECRET
```

The older one-hour "Copy share link" stays.

### The morning change note (card 117)

`.github/workflows/change-note.yml` opens a GitHub issue "What changed on <date>" each morning there were Studio edits (who, what, which page). It needs only the `SANITY_AUTH_TOKEN` repo secret (the backup's READ token). Uncomment its `schedule:` and watch the repo (Custom, Issues) to get the email.

### Put one document back from a backup (card 111)

`npm run restore:doc -- <document id>` reads the newest encrypted backup from the backup workflow (or `--from YYYY-MM-DD` for an older one), shows a field-by-field summary, and with `--apply` (plus `NCS_PRODUCTION_WRITE=yes` on production) writes it back as a DRAFT for someone to check and publish.

### The Studio's art

The Studio is dressed in the site's own Term Issue grammar, all of it drawn from the cover tokens in `src/styles/globals.css` by `npm run gen:studio-art` (re-run it after changing a cover colour or ornament, and commit the files). List-row icons (`src/assets/brand/icon-*.svg`) are tiny course covers whose meaning is built from the covers' own ornaments (a disc over a half-moon is a teacher, the diagonal a pennant). Home's banner shows the masthead's three fanned covers as its mark (`public/studio-art/mark-issue.svg`), a shelf of issues, fronts and spines with their numbers in Plex Mono, standing on the eight-colour spine strip (`cover-shelf.svg`, `cover-shelf-phone.svg`), and "Academy" in Fraunces italic and brass (`fraunces-italic-wght.woff2`, SIL Open Font License, copied from `@fontsource-variable/fraunces`), as the nameplate sets it. The /studio splash shows the hero's fan of three covers (`issue-fan.svg`, placed by `src/sanity/StudioSplashMotif.astro`). The rest of `public/studio-art/` (one cover per colour pair, each ornament alone, the spine strip) is an art kit for later surfaces. The exception is `public/studio-art/large/`: the large drawings on Home, empty lists, the welcome and finished screens (starter card 249). The script does not make those; replace them whole, never edit them (`docs/agent/studio-design.md`).

The Studio's design language (starter card 128: the Site Guide, Help for this page, and the kit surfaces drawn after it) takes the same grammar from `studio.look` in `brand/brand.config.json`: the section marker is a cover standing beside two spines (`marker-cover.svg`), numbered steps are square stones in green, oxblood, slate and ink joined by a brass rule, the three callout tones are slate (note), brass (tip) and oxblood (careful), banners stand the shelf along their foot, the featured "Start here" panel carries an endpaper of the eight ornaments (`texture-endpaper.svg`), the colour edge is the eight-colour spine strip in the site's order, and banner titles are set in brass Fraunces italic. `src/sanity/studioLook.css` adds what the look has no key for: Plex Mono numbers and small labels, the Site Guide's lists as a numbered contents page (N°01, N°02 ...). Home's "View the website" brass pill is `homeBanner.style.chip` in `src/sanity/kit.config.ts` (card 135). Check it on the dev-only bench: `/kit-harness/guide/?view=index` and `/kit-harness/studio/`.

## Form submissions

The contact form and the express-interest form (both built in Studio under Content, Forms) post to the site's own Worker endpoint, `/api/contact/` (`src/pages/api/contact.ts`, starter card 45). Web3Forms and hCaptcha are retired for the forms; only the newsletter fallback can still use Web3Forms.

**What happens to a submission, in order:**

1. The Worker drops obvious bots silently (the hidden honeypot field, and anything sent faster than a person could type), then checks the Cloudflare Turnstile token against the `TURNSTILE_SECRET` secret.
2. It **stores** the submission in the D1 database `presacademy-contact`, table `contact_submissions`.
3. Only then does it **email** it through the `EMAIL` binding (Cloudflare Email Routing on presbyterianacademy.org, from `CONTACT_FROM` to the verified destination in `CONTACT_TO`; both are Worker secrets and the address is never written in this repo). The email's Reply-To is the visitor.
4. It records the outcome on the row: `notified = 1`, or `notified = 0` with the reason in `notify_error`.
5. In the background it reports a short preview (name, subject, the message's start; never the email or a phone number) to the studio dashboard Inbox through the `SITE_DATA` binding (starter card 210, `src/lib/site-inbox.ts`). A failure there never touches the visitor.

A visitor gets "Thank you" whenever the row was stored, even if the email failed. So **a 200 response proves nothing; the `notified` column does.**

**Read the latest submissions:**

```powershell
npx wrangler d1 execute presacademy-contact --remote --command "SELECT id, received_at, name, subject, notified, notify_error FROM contact_submissions ORDER BY id DESC LIMIT 20"
```

Add `email, message` to the column list to read a whole enquiry. Any row with `notified = 0` is a message nobody was emailed about: read it, answer it, then fix whatever `notify_error` says.

**How each form maps onto the row** (`src/lib/form-to-contact.ts`): `name` is the Name field, or First name and Last name joined; `email` is the form's Email field; `subject` names the form ("Contact form", "Express interest form"); `message` holds every other answer as `Label: value` lines in form order.

**Secrets** (set with `npx wrangler secret put <NAME>`, never in a file): `TURNSTILE_SECRET`, `CONTACT_TO`, `CONTACT_FROM`. The Turnstile sitekey is public and defaults in `FormRenderer.tsx`; `PUBLIC_TURNSTILE_SITEKEY` overrides it at build time. Local testing: `docs/agent/deployment.md`, "Testing the forms locally".

## Audit Sanity content

Before debugging any "content looks wrong" report, get ground truth on what the dataset actually holds:

```bash
node scripts/sanity-audit.mjs            # counts by type, missing docs, unpublished drafts
node scripts/sanity-audit.mjs --fields   # + per-document empty/absent field diff
node scripts/sanity-audit.mjs --doc siteSettings   # dump one document
```

Read-only, safe any time. Also exposed as the `/sanity-audit` slash command. The summary distinguishes the three states that get conflated in every content mystery: what's **published** (what a build sees), what's in **drafts** (what Studio shows an editor), and what's **live** (the last build's HTML).

---

## Patch Sanity content programmatically

For one-off content updates (backfilling new fields, fixing typos across many docs), write a script in `scripts/`. Pattern:

```js
import { createClient } from '@sanity/client';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const env = Object.fromEntries(
  readFileSync(resolve(root, '.env'), 'utf-8')
    .split('\n')
    .filter((l) => l && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const [k, ...v] = l.split('=');
      return [k.trim(), v.join('=').trim()];
    }),
);

const client = createClient({
  projectId: env.PUBLIC_SANITY_PROJECT_ID,
  dataset: env.PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: env.PUBLIC_SANITY_API_VERSION ?? '2026-05-01',
  useCdn: false,
  token: env.SANITY_API_WRITE_TOKEN,
});

// ... your patch logic ...
```

Then `node scripts/your-script.mjs`.

**Idempotency.** Always make patch scripts re-runnable. Use `setIfMissing` (only fills empty fields) or check the current value before writing.

**Portable Text blocks** need `_key` (use `randomUUID()`), `_type: 'block'`, `style` (e.g. `'normal'`, `'h2'`), `markDefs: []`, and `children` with their own `_key`.

**Key gotcha when editing page copy:** most page singleton fields already have Sanity content, so changing a code fallback in an Astro page does NOT change the live site — the Sanity value wins. To change displayed copy on a populated field you must patch Sanity. Only genuinely-empty fields render their code fallback.

**Annotation cleanup:** Sanity Canvas (AI-assisted drafting) sometimes lets prefix annotations like `[NEW per audit, softer framing] …` or `[TODO: fill in …]` slip into published content. If a project adopts Canvas, write a scan script for these patterns using the client pattern above (the reference build's was a ~60-line dry-run/apply script over every document's string fields).

Re-run after large Canvas batches.

---

## Run Lighthouse / performance audits

If a regression is suspected:

```bash
# Build locally to check bundle sizes
npm run build
# Astro logs every chunk + image emit in the build output.

# Quick diff between branches
git diff main HEAD -- src/components src/pages
```

For end-to-end Lighthouse runs against the deployed site, use Chrome DevTools' bundled Lighthouse or the chrome-devtools MCP. The MCP path:

```
mcp__plugin_chrome-devtools-mcp_chrome-devtools__navigate_page → URL
mcp__plugin_chrome-devtools-mcp_chrome-devtools__emulate → viewport "360x640x1.875,mobile,touch" + colorScheme light
mcp__plugin_chrome-devtools-mcp_chrome-devtools__lighthouse_audit → device "mobile"
```

Note: the MCP lighthouse_audit only returns Accessibility / BP / SEO / Agentic. For Performance metrics use `performance_start_trace` which gives LCP / CLS / breakdown.

**Always test on the workers.dev URL,** not the live production domain until DNS is cut over.

### Common diagnostic findings (most are unscored)

| Lighthouse flag                              | What it's actually saying                                     | Fix                                                                                                                              |
| -------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| "Reduce unused JavaScript"                   | React + Astro runtime has unreachable error-handling branches | Unavoidable without Preact swap. Accept.                                                                                         |
| "Improve image delivery — Est savings X KiB" | Loaded files are slightly bigger than display needs           | Tighten srcset breakpoints if X > 100 KiB. Otherwise theoretical.                                                                |
| "Avoid long main-thread tasks (78 ms found)" | Radix Sheet hydration on `MobileNav`                          | Fires after LCP/FCP. Real-user INP is fine. Accept.                                                                              |
| "Render-blocking SanityImage.css (18 KiB)"   | The whole Tailwind output is chunked under that name          | Extracting critical CSS is high effort for marginal LCP benefit at current scores. Skip.                                         |
| "Uses third-party cookies (sanitySession)"   | Sanity CDN sets a session cookie                              | `crossorigin="anonymous"` BREAKS Sanity images. Skip.                                                                            |
| "No CSP"                                     | Astro's `security.csp` would satisfy this                     | DON'T enable — ClientRouter's runtime inline scripts get blocked. See CLAUDE.md gotcha #10 and `docs/agent/stack-and-config.md`. |

---

## The logo and the icons

The site's masthead sets the name in type (no logo file), and the mark is `public/favicon.svg` (the green PA square), with `favicon.png`, `favicon.ico` and `apple-touch-icon.png` beside it and `public/site.webmanifest` naming them. Editors can override the browser-tab icon in Site Settings (Favicon). The Studio's wordmark is `src/assets/brand/wordmark-dark.svg`, and the Studio phone app's icons are `icon-192.png`, `icon-512.png` and `icon-maskable-512.png` (the PA square on its green plate). The wordmark and all the Studio art are made by `npm run gen:studio-art`; re-run it after a cover colour changes.

The starter-era `src/assets/logo-{light,dark}.{png,svg}` files and the two scripts that made them (`generate-logo-variants.mjs`, `optimize-logo-files.mjs`) were removed on 2026-10-18: nothing rendered them, and the PNGs were another studio client's logo.

---

## Common Sanity tasks

### The "View this page on the live site" banner

Every page-document form in Studio shows a help banner at the top with a deep link to that page on the live site, plus the publish-then-rebuild reminder. It is a root-input component (`src/sanity/components/PageHelpBanner.tsx` + `StudioFormInput.tsx`) composed with `CharacterCountInput` into the single `form.components.input` slot, and the link is built from a dedicated `LIVE_SITE_URL` in `sanity.config.ts` (the doc path comes from `pathForDoc`). If a new page type or route should show the banner, wire its path into `pathForDoc`; if the live domain changes, update `LIVE_SITE_URL`. Adding the banner does NOT enable Sanity's click-to-edit Presentation tool — that needs SSR and cannot run on this static build (see `content-editability-audit.md`).

### Add a new field to a page singleton

1. Edit `src/sanity/schemaTypes/<page>.ts` — add `defineField(...)`.
2. `npm run typegen` (runs schema-extract + sanity typegen).
3. Add the field to the GROQ projection in `src/lib/queries.ts`.
4. Use the field in the corresponding Astro page with a sensible fallback.
5. Write a backfill script in `scripts/` to set the value on the existing production doc (use `setIfMissing` so future editor changes aren't clobbered).
6. `npm run studio:deploy` to push the new field to the hosted Studio.
7. Commit + push.

---

## Backups & restore

`.github/workflows/sanity-backup.yml` exports the production dataset nightly and
keeps each export as a 14-day workflow artifact (full with assets on Mondays and manual runs, documents only on other nights; the Monday full file is also copied to R2 weekly). See `docs/agent/ci-cd-and-ops.md` for the kinds and the restore runbook. Restore:

```sh
npx sanity dataset import <artifact>.tar.gz production --replace
```

from the repo root, logged in as an admin.

**Validating a backup without importing it** (the drill WCP ran 2026-08-31):
download the artifact, extract it, and check the pieces — every `data.ndjson`
line parses as JSON, the keystone documents are present, and the asset file
count matches `count(*[_type in ["sanity.imageAsset","sanity.fileAsset"]])`
live. That proves the artifact is a usable import file with zero risk.

**Do NOT rehearse the import into a scratch dataset without checking dataset
visibility first.** On free-tier Sanity projects, NEW datasets are created
PUBLIC ("Private datasets are not available") even when `production` itself is
private — so a rehearsal import can silently publish everything in the export.
Check what `sanity dataset create` says about visibility before any import
that is not into `production`. (Learned the safe way on WCP, whose export
holds the family directory.) Also: deploy/editor tokens cannot create datasets
(`sanity.project.datasets/create` grant) — dataset creation needs an admin
`sanity login`.

---

## Cloudflare zone rules

Set in the dashboard (presbyterianacademy.org, Rules, Redirect Rules), not in this repo. The API token cannot read them.

1. **apex to www**: `presbyterianacademy.org` 301s to `www.presbyterianacademy.org` (2026-10-09).
2. **Slashless page paths 301 to trailing slash** (2026-10-26): on `www.presbyterianacademy.org`, a GET or HEAD for a path with no trailing slash and no dot 301s to the same path plus `/`, keeping the query string. Without it, Workers static assets answer `/about` with a **307**, which Google treats as temporary, so the slashless URL can stay canonical in Search Console. It skips `/api/`, `/files/`, `/cdn-cgi/`, `/preview` and `/studio`, because those are Worker routes and a 301 would turn a POST into a GET. **If you add a new SSR route prefix, add it to the rule's exclusions.**

## Common gotchas (the ones that have bitten at least once)

| Symptom                                                                    | Cause                                                                                                                                                                                                  | Fix                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Theme reverts to light after clicking a nav link                           | View Transitions reset html className on swap                                                                                                                                                          | The anti-FOUC script in BaseLayout listens for `astro:after-swap` and re-applies. Don't remove that listener.                                                                                                                                                                     |
| Footer logo renders broken / empty                                         | Footer is below first paint, head script ran before footer img existed in DOM                                                                                                                          | Same anti-FOUC script has a `DOMContentLoaded` listener for exactly this. Don't remove.                                                                                                                                                                                           |
| Sanity image broken with CORS error                                        | `crossorigin="anonymous"` was added to a `<img>` pointing at `cdn.sanity.io`                                                                                                                           | Remove the `crossorigin` attribute. Sanity CDN doesn't send Access-Control-Allow-Origin headers.                                                                                                                                                                                  |
| Inline scripts blocked, theme/polish all break                             | Someone enabled `security.csp` in `astro.config.mjs`                                                                                                                                                   | Remove the config block. See CLAUDE.md → Stack → Astro config don'ts.                                                                                                                                                                                                             |
| Logo renders squished                                                      | width/height attributes on the `<img>` don't match the actual file dimensions                                                                                                                          | Make sure `<Image width={X} height={Y}>` uses dimensions matching the source's intrinsic aspect ratio.                                                                                                                                                                            |
| `text-link` className override on white BG doesn't work                    | Tailwind v4 sorts utilities alphabetically; `text-link` beats `text-bg` later in the cascade                                                                                                           | Add a component prop (like `CtaLink`'s `onDark`) instead of trying to override via className.                                                                                                                                                                                     |
| Eyebrow text fails Lighthouse contrast on light mode                       | `text-foreground/65` on light backgrounds = ~3.6:1 (fails AA)                                                                                                                                          | Bump to `text-foreground/80` (~5.4:1, passes). Don't add new `/65` instances on muted/background surfaces.                                                                                                                                                                        |
| TOC sidebar empty on a long-form post                                      | No h2/h3/h4 in the body                                                                                                                                                                                | Add headings in Sanity. `extractHeadings()` only sees those three levels.                                                                                                                                                                                                         |
| Playwright `fullPage` screenshot is mostly blank                           | `[data-reveal]` elements start at `opacity: 0` until the IntersectionObserver fires                                                                                                                    | `page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible')))` before screenshot.                                                                                                                                                |
| Build fails on fresh clone with Sanity query errors                        | `PUBLIC_SANITY_PROJECT_ID` is not set                                                                                                                                                                  | Expected — `sanityFetch` returns fallbacks when unconfigured. Set the env var to connect a real project.                                                                                                                                                                          |
| Studio shows a field empty but the live site shows a value (or vice versa) | Three different layers can disagree: the published doc (what builds read), a draft overlay (what Studio shows), and the last build's HTML (what visitors see). A stale Studio tab is a fourth suspect. | Run `node scripts/sanity-audit.mjs` — it prints drafts vs published. If published has the value: hard-refresh the Studio tab. If published is right but the site is wrong: trigger a rebuild (`/rebuild`). Never "fix" by re-typing content until you know which layer disagrees. |
| Image optimizer path mismatch after adapter upgrade                        | `@astrojs/cloudflare` bumped without verifying                                                                                                                                                         | Run a build and check pages reference files that exist under `dist/client/_astro/`. See CLAUDE.md gotcha #8.                                                                                                                                                                      |
| Featured section shows wrong item as the hero                              | Falling back to date-based default                                                                                                                                                                     | Toggle `featured: true` on the item to pin. Sections sort `featured desc, publishedAt desc`.                                                                                                                                                                                      |
| Copy implies the school is long-established                                | The school was **founded in 2026**                                                                                                                                                                     | Do NOT add a founding year, "Est." line, or "decades of" framing. The founding-year stats and "Est. 1998" were scrubbed (commits f2b71fa, 82bb126); keep stats honest for a new school (credentialed faculty, in-person cohorts, scholarships, Westminster grounding).            |

---

## Useful one-liners

```bash
# Find every <img> in the codebase
# (Sanity-sourced imgs are handled by SanityImage.astro; local ones use Astro <Image>)
grep -rn '<img' src/

# Find every client: directive (Astro hydration audit)
grep -rn 'client:' src/

# Check what's actually deployed on the workers URL
curl -s "https://your-worker.workers.dev/?cb=$(date +%s)" | grep -oE 'SOMETHING_TO_LOOK_FOR'
```

---

## When something feels wrong

1. **Check the deployed workers URL first**, not localhost — the bug might already be fixed and just hasn't been redeployed.
2. **Open Chrome DevTools and check Console + Network** — most of the "weird" bugs in this codebase have been either CSP violations, CORS issues, or theme/View Transitions interaction. All show up loudly in DevTools.
3. **Read CLAUDE.md and the matching `.claude/rules/` file** before changing anything. The non-obvious fixes are documented; reverting them tends to re-break the same bugs.
4. **Run `npm run build` locally** — Astro's build output catches a lot (missing imports, schema mismatches, image-pipeline errors).
5. **Diff against the last known-good commit** — `git log --oneline -20` then `git diff <hash>..HEAD -- src/path`.

---

_See `CLAUDE.md` for the full architecture reference._
