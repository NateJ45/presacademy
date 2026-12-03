# TESTING — which suite covers what

The map of the repo's automated checks. This is the **family test standard**:
every Astro site in the studio runs the same gates, with the same script
names, copied from the WCP site repo (the reference implementation).

## The suites

| Suite                | Command                                                                   | Browser / runtime                                                  | Covers                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Type check + lint    | `npm run check` (= `astro check && npm run lint`)                         | TypeScript via `@astrojs/check`, eslint                            | Every `.astro` / `.ts` / `.tsx` file type-checks (0 errors); eslint flat config in `eslint.config.js`                                                                                                                                                                                                                                                                                                  |
| Format check         | `npm run format:check` (fix with `npm run format`)                        | prettier + `prettier-plugin-astro` + `prettier-plugin-tailwindcss` | The whole repo is prettier-clean (`.prettierrc`, exclusions in `.prettierignore`)                                                                                                                                                                                                                                                                                                                      |
| Unit tests           | `npm run test:unit`                                                       | Node's built-in test runner (`node --test`, type-stripped)         | Pure functions in `src/lib/*.test.ts`: sectionVisibility, slugify, utils, intro-audio, **theme-tokens**, **cover**, **term-issue** and **chrome** (see below); then `npm run test:scripts` on `scripts/lib/*.test.mjs`: the production write guard (`sanity-lib`, `production-guard`, against `https://example.invalid`, never production) and the `audit:data` schema loader and array-type inference |
| E2E: chromium        | `npm test` (= `playwright test`; `npm run test:ui`)                       | Desktop Chrome                                                     | ALL Playwright suites: smoke, axe a11y light + dark, dark-mode focus indicators, reflow at 320/768/1024/1440, reduced motion                                                                                                                                                                                                                                                                           |
| E2E: webkit-iphone   | same command (second project)                                             | Real WebKit, iPhone 14 profile                                     | The viewport-agnostic suites only: smoke + the light-mode axe sweep + reduced motion. Safari's engine finds layout/JS issues Chromium never will; reflow drives its own viewports, which conflicts with mobile emulation                                                                                                                                                                               |
| Visual regression    | `npm run test:visual`                                                     | Desktop Chrome, reduced motion                                     | Full-page screenshots of `/style-guide` in light + dark against the committed Linux baselines in `tests/visual/__screenshots__/` (`playwright.visual.config.ts`). Baselines are generated in CI only; see below                                                                                                                                                                                        |
| Internal links       | `npm run check:links` (after `npm run build`)                             | linkinator over `dist/client`                                      | Every internal link in the static build resolves. External URLs and the `/studio`, `/preview`, `/api` plumbing are skipped                                                                                                                                                                                                                                                                             |
| Lighthouse CI        | `npx lhci autorun` (after `npm run build`)                                | Headless Chrome, mobile default                                    | Budgets on every fixed route per `lighthouserc.json`. **Accessibility is a hard error gate (minScore 1)**, LCP (4.5s) and CLS (0.1) are error gates; SEO / best-practices warn at 0.95, performance warns at 0.85                                                                                                                                                                                      |
| Canonical-file drift | `npm run sync-check`                                                      | Node, dependency-free                                              | Every file whose first lines carry `PORTABLE: canonical copy`, byte-diffed against `ncs-astro-sanity-starter`, the library of record (line endings normalized). Point at it with `NCS_STARTER_DIR`                                                                                                                                                                                                     |
| CI                   | `.github/workflows/ci.yml` (push / PR / dispatch)                         | GitHub Actions                                                     | `static` (drift gate, typegen-staleness guard, astro check, lint, format, unit) and `site` (empty-env build with Studio, link check, uploads `dist/client`) run in parallel; `e2e` runs Playwright in 3 shards on that uploaded build (`PLAYWRIGHT_SKIP_BUILD=1`; the visual suite rides on shard 1). REQUIRED checks `build` and `test` are aggregators over them. See `docs/agent/ci-cd-and-ops.md`  |
| Lighthouse workflow  | `.github/workflows/lighthouse.yml` (PR sample / main / weekly / dispatch) | GitHub Actions                                                     | The Lighthouse gate above, as its own workflow. Not a required check. PRs touching score-moving paths audit a sample of 8 URLs (one per template, `--collect.url`); main pushes with the same paths filter, a weekly cron and dispatch audit all 15 URLs from `lighthouserc.json`                                                                                                                      |

## What the Playwright suites assert

All of them iterate `tests/routes.ts` — the single source of truth for the
fixed public routes. Add a route there when a new fixed page ships. Dynamic
`[slug]` detail routes are excluded from the fixed list (content-dependent;
the CI empty-env build emits none), but smoke discovers up to one real
course/faculty/event detail page from the built sitemap and tests it when the
local build has content (`discoverDetailRoutes` in `tests/helpers.ts`).

- **`tests/smoke.spec.ts`** — every route answers 200 (after the static
  server's `/about` → `/about/` redirect) and renders a real `<title>`
  carrying the school name (BaseLayout appends the brand suffix to every
  page, and `site.name` is imported so the rebrand script keeps the
  assertion true).
- **`tests/a11y.spec.ts`** — axe-core tagged WCAG 2.0, 2.1 and 2.2 A/AA plus
  `best-practice` on every route, zero violations. The tags matter: a plain
  `analyze()` skips `target-size` (SC 2.5.8), the one machine-checkable
  WCAG 2.2 AA rule. `best-practice` keeps the rules Lighthouse also scores on.
- **`tests/a11y-dark.spec.ts`** — the same sweep with dark mode forced, plus
  a focus pass on `/contact` and `/get-started`: every visible form field and
  main-content control is focused and must show a visible indicator (outline
  or box-shadow that differs from rest). axe never focuses anything and has
  no focus-contrast rule — this pass covers that blind spot; the indicator's
  _contrast_ is pinned by `src/lib/theme-tokens.test.ts`.
- **`tests/reduced-motion.spec.ts`** (PORTABLE, starter PORTS.md card 61) —
  under `reducedMotion: 'reduce'`, every route has nothing `running` in
  `document.getAnimations()` 2.5s after `domcontentloaded`. Holds the
  reduced-motion reset in globals.css (`transition-duration: 0s` + delay `0s`,
  never 0.01ms, which strands WebKit transitions). Runs on chromium AND
  webkit-iphone.
- **`tests/studio-boot.spec.ts`** (site copy of the starter's, card 120) — `/studio/`
  is the site's own page before JavaScript runs: the school's name as the title,
  its icon, the branded splash on a non-white ground in light and dark, no
  sideways scroll. The signed-in Studio is not covered (it needs a login).
- **`tests/page-weight.spec.ts`** (PORTABLE, starter card 197) — every route
  stays inside its weight budget: HTML, inline CSS, scripts, images, the LCP
  picture, preloaded fonts and JSON-LD types. The numbers are this site's own,
  in `tests/page-weight.config.json` (the only file edited here; measured
  2026-10-27 plus about 25%). It imports `tests/fixtures.ts` (PORTABLE, card 75).
- **`tests/reflow.spec.ts`** — WCAG 1.4.10: no horizontal overflow at a
  320px viewport, then a second sweep resizing through 1440/1024/768 without
  reload. Measured on `document.scrollingElement.scrollWidth` (+1px rounding
  tolerance) — note globals.css clips `overflow-x` on html/body, which hides
  a scrollbar from users but NOT from this measurement, so genuinely
  too-wide content still fails.

`tests/helpers.ts` exports `settle(page)`: waits for web fonts, then forces
the site's entire motion system to its end state (the `[data-reveal]` /
`[data-stagger-grid]` observers, `.hero-entry-stagger` + `.kinetic-words`
load choreography, `.img-curtain`, `.step-connector`, marquee/Ken Burns
loops). The injected CSS mirrors the `prefers-reduced-motion` block in
`src/styles/globals.css` — keep the two in sync when the motion vocabulary
grows. Without settling, axe sees half-faded text (false contrast results)
and _skips_ still-hidden opacity-0 content entirely.

## Visual regression (the style guide wall)

`tests/visual/styleguide.spec.ts` (own config: `playwright.visual.config.ts`)
takes one full-page screenshot of `/style-guide` per theme and diffs it
against `tests/visual/__screenshots__/` at a 1% pixel tolerance. The page
qualifies because it is fixture-driven: the token tables, type scale, and
example components are written into the page, not read from Sanity, so its
pixels move only when the design system moves. CMS-driven pages are never
screenshotted (they change with content and would flake).

Baselines are platform-sensitive (font rasterisation differs between Windows
and the Linux runners), so they are generated **in CI only** by
`.github/workflows/update-visual-baselines.yml` (manual dispatch), which
commits them with the Actions bot. A local Windows run diffs against Linux
truth and fails; that is expected, CI is the arbiter. When a red diff is an
INTENDED design change, look at the `visual-diffs` artifact first, then
dispatch the baselines workflow on the branch, then dispatch CI by hand (bot
pushes never trigger workflows).

## The Presentation drift gate

`src/lib/sanity-resolve.test.ts` reads SOURCE TEXT (never imports the Studio
modules) and pins the facts `src/sanity/resolve.ts` and `src/sanity/locations.ts`
assume about the rest of the repo. It exists because a GROQ filter string is not
type-checked against the schema: a filter naming a field that does not exist
fails **silently**, and Presentation simply stops following the preview. The
gate holds four things: `page.slug` is Sanity's `slug` type here (so the filters
keep `.current`, deliberately the opposite of the WCP repo, where `page.slug` is
a plain string that must hold slashes), the singleton routes are generated from
one map and the `:slug` catch-all comes last, the "Used on" query looks in BOTH
page-builder array names and excludes drafts and trashed pages, and every section
type the "Used on" resolver watches for still exists in `blocks.ts`.

## The theme-token unit test

`src/lib/theme-tokens.test.ts` (with the WCAG math in `src/lib/contrast.ts`)
parses the REAL token values out of `src/styles/globals.css` — the `@theme`
blocks plus the `:root` / `.dark` semantic maps, following `var()` aliases —
and asserts AA (4.5:1 text, 3:1 UI/focus) for the load-bearing pairs in BOTH
themes: body/muted/card text, links, gold-ink text, the status pill, button
text on the static primary fill, the chapel band, and the `--ring` focus
indicator against page and card. It runs in milliseconds under `npm test`,
which is what lets it catch a palette edit at authoring time — the class of
dark-mode bug (invisible focus ring, sub-3:1 border) that axe, Lighthouse,
and the resting-DOM sweeps can never see.

Known documented shortfall: the resting `--input` field border measures
~1.21:1 (light) and ~1.58:1 (dark composite) against the page — under the
3:1 SC 1.4.11 UI threshold. Fields stay identifiable via labels/fill and the
focused state gets the fully-passing ring, so the test pins the TRUE current
floors with a TODO instead of failing; raising the floors to 3:1 requires
darkening `--input` in both themes first.

## The course cover unit test

`src/lib/cover.test.ts` (Term Issue, 2026-10-13) pins the cover system in `src/lib/cover.ts`: the colour and ornament fallback is deterministic (same course, same cover, every build), courses in one teaching area share a colour, unknown stored values fall back instead of rendering a broken cover, and the hash reaches all eight buckets. It also reads `src/styles/globals.css`: every cover colour named in `cover.ts` must have its `--color-cover-<name>` and `-fg` tokens, every pair must clear 4.5:1 (covers are static, so one check covers both themes), and the paper back must clear AA for its ink, muted text and the green link. The cover tokens live in an `@theme static` block: they are only read through `var()` in an inline style, so a plain `@theme` block would tree-shake them out of the shipped CSS and every cover would render with no colour (that happened once during the build).

The flip is CSS only and never runs under reduced motion (the rule is inside `(hover: hover) and (prefers-reduced-motion: no-preference)`), so it needs no entry in the reduced-motion block or in `settle()`; `settle()`'s global `transition: none` already covers it. The `/style-guide` cover grid is the only place CI sees covers (the empty-env build has no courses), so the axe, reflow and visual suites exercise them there.

## The Term Issue home tests

`src/lib/term-issue.test.ts` (PR 2, 2026-10-13) pins the small decisions behind the home page in `src/lib/term-issue.ts`: the hero title split ("Spring 2027" to "Spring" over "2027", a title with no year stays whole), the hero's three covers (Start here first, topped up from Featured, no repeats), the contents row's teacher surnames and status line (next term: sessions and status; a later term: its season; nothing upcoming: "new dates soon"), and the course finder's rule (question 2 wins, then question 1, then the default). `theme-tokens.test.ts` also pins `--issue-accent` (the oxblood of the waitlist status, coupon and drop initial) at 4.5:1 on page and card in both themes.

PR 4 (2026-10-13) adds the header issue line (`issueLine`: "enrolling now" only when registration is open by status or by date, the opening date before that, "registration closed" after the apply-by date or when marked closed, nothing guessed when the dates are missing), `shortDay` ("Tue 26 Jan", read in UTC so the weekday never slips) and `fillTermTokens` (the Next issue block's `{term}` / `{season}`). `sanity-resolve.test.ts` pins that the course "Used on" resolver watches `sectionNextIssue`, and `section-coach.test.ts` covers `sectionForPastors` through its registry checks (coached when it has neither the PDF nor the link). PR 4 ships no animation (the header's pulsing `.enroll-dot` was removed with "Now enrolling"). Its two home sections need a later term or an uploaded file, so the credential-less CI build renders neither; they were verified by hand against live data plus a temporary render fixture: both themes at 375 and 1280, the 320px reflow check and the 44px scan.

No new animation class shipped: the only new motion is a hover transition on the hero's lead cover inside `(hover: hover) and (prefers-reduced-motion: no-preference)`, which `settle()`'s global `transition: none` already neutralises. The home's new sections all fill from the catalog, so the credential-less CI build renders none of them (as with the old rails); the axe, reflow and reduced-motion suites see the new hero only in its no-term form (the `heroHeadline` h1, no covers). Everything else was verified by hand against live data: both themes at 375 and 1280, a 320px reflow check, every finder path, cover hover and keyboard focus, and the 44px scan.

## The masthead and back cover tests (2026-10-13)

`src/lib/form-steps.test.ts` (2026-12-03) pins the interest form's steps (a step title starts a step; none means one page), link prefill (fields by name, a dropdown only with one of its options, no checkboxes, a length cap), the "Asking about" course and `interestHref`.

`src/lib/course-filter.test.ts` (2026-12-03) pins the catalog chip bar's rule (OR within a facet, AND across facets, a blank level or format never matches once that facet is on, the term exact), `facetSlug` ("In person" to "in-person") and `cohortStatus`, the "Open · Spring 2027" / "Waitlist" / "Closed" words the cover tag, the course page card and the phone action bar share.

`src/lib/chrome.test.ts` pins the pure decisions in `src/lib/chrome.ts`: number words for the mono notes, the nav-strip note built from real counts (a plain description, never an invented number, when the dataset is empty), the Contents-menu facts (Courses, Faculty and Pricing counted from the data, then the link's Studio `menuNote`, then a built-in note), the footer index (de-duplicated by address, A to Z ignoring case, an initial only on the first entry of each letter), the shelf order (next term, then Start here, then featured) and the "Eight courses, first class Tue 26 Jan" line. `term-issue.test.ts` now expects the phone issue line "Spring 2027 · first class 26 Jan".

The one new animation is the condensed masthead bar's slide (`.masthead-bar`): it is in the reduced-motion block in `globals.css` and in `settle()`. The style-guide visual baselines move with the new chrome (refresh them with `update-visual-baselines.yml`, below). Verified by hand on the built site (both themes, 375 and 1280): CLS 0 while scrolling down and up on home, /courses, /faculty, /pricing and /contact; the condensed bar shown past the masthead and `inert` again at the top; the Contents dialog opened by keyboard, focus trapped, Escape closing it with focus back on the opener; the scroll locked while it is open.

## How parity verification works

`scripts/page-parity.mjs` guards the page-builder conversion's core promise:
the 13 singleton pages must render byte-identical HTML before and after their
markup moves into Sanity section types. It has two modes, and **neither one
builds** (the caller builds; both read an existing `dist/client` and warn if
that build is over an hour old):

```powershell
npm run build
node scripts/page-parity.mjs capture            # snapshot all 13 pages
# ...convert a page, then rebuild...
npm run build
node scripts/page-parity.mjs compare            # PASS/DIFF per page, exit 1 on any diff
node scripts/page-parity.mjs compare privacy    # one page only
```

Before diffing, each page's HTML is normalized so two identical rebuilds match
exactly: `/_astro/` asset content hashes collapse to `.HASH.`, Astro's
generated scoped-style ids collapse to `astro-cid-CID`, and whitespace
_between_ tags plus trailing whitespace is dropped. Everything else (text,
classes, ids, aria, inline styles, JSON-LD) stays byte-faithful, because that
is exactly what must not drift. The script header explains each rule.

**Baselines are HTML, so Tailwind must not scan them (2026-10-03, vault gotcha `committed-parity-baselines-feed-tailwind`).** Tailwind v4 skips only gitignored paths. `globals.css` therefore carries `@source not` for `scripts/.parity`, `docs` and the root `*.md`; without it every class named in an old baseline or in prose kept a dead rule alive in the shipped sheet (67 declarations, 3,297 bytes of `BaseLayout.*.css` on this repo) and the compare could pass because the baselines fed the build. Note the compare normalizes the stylesheet's hashed filename and never reads the CSS itself, so check the sheet separately: after the exclusion, `npm run build`, recapture, `npm run build` again must give a byte-identical `dist/client/_astro/BaseLayout.*.css` and 13/13 PASS. Keep utility class names out of prose in any NEW committed directory the scanner can see, or add it to the `@source not` list. The baselines had also drifted far behind the site (0/13 on an untouched main: title separator, preconnect, theme-script formatting) and were recaptured 2026-10-03.

Baselines live in `scripts/.parity/*.html` and **are committed**: git history
is the record of when a baseline legitimately moved. Re-capture only when you
mean to move it, and say so in the commit message. Verified 2026-08-26: a
capture followed by a clean rebuild reports 13/13 PASS, and an injected
one-attribute change is caught with a unified diff.

## Gotchas (each cost real time)

- **On Windows the build needs wrangler's workerd, not the plugin's — this is
  now automatic.** Since the Astro 7 + @astrojs/cloudflare 14 upgrade
  (2026-08-25), the build prerenders through @cloudflare/vite-plugin's
  miniflare, whose pinned workerd 1.20260526.1 aborts on startup here
  (`std::terminate() called with no exception`, surfaced as
  `MiniflareCoreError ERR_RUNTIME_FAILURE` right after "prerendering static
  routes"). It is NOT shell-dependent (Git Bash and PowerShell fail alike)
  and not config-dependent (minimal miniflare configs with the same binary
  work; only the full prerender config crashes). The workerd nested under
  wrangler, 1.20260825.1, runs the identical config fine.

  `npm run build` now routes through `scripts/with-workerd.mjs`, which points
  `MINIFLARE_WORKERD_PATH` at wrangler's binary on win32 when the caller has
  not set one. So `npm run build`, `npm run deploy`, and `npx playwright test`
  all just work with no manual env setup. (This bit a real deploy on
  2026-08-26: the workaround was documented but not wired into the build, so
  `npm run deploy` died at prerender.) `playwright.config.ts` keeps its own
  copy of the same logic. In CI the shards set `PLAYWRIGHT_SKIP_BUILD=1` (card 70), so the config's webServer only serves the downloaded `dist/client`; unset locally, it still builds fresh. Linux CI is unaffected and stays on the stock
  binary. Delete the wrapper when @astrojs/cloudflare bumps its
  miniflare/workerd.

- **Anything stale holding :4321 silently invalidates the e2e run.** The
  Playwright webServer has `reuseExistingServer` locally, so an orphaned
  server (a forgotten `wrangler dev`/`npm run preview`, an old http-server,
  or a SIBLING project's test server: on 2026-09-05 a whole run passed axe
  against another site's pages) becomes the test target and every result is
  meaningless. Check with `netstat -ano | findstr :4321` before trusting a
  surprising local run. When the port belongs to someone else, move the run
  instead of killing it: `$env:PLAYWRIGHT_PORT = 4399; npm test` (both
  Playwright configs and the dark-mode storage origin honor it; CI never
  sets it). Relatedly, a running `wrangler dev` holds a lock on
  `dist/client` and used to make the build fail with EPERM while emptying
  `dist`. **This is now handled automatically**: the `prebuild` hook runs
  `scripts/free-dist.mjs`, which stops any node/workerd process whose command
  line mentions BOTH this project's directory AND a dev server
  (wrangler/miniflare/http-server/astro preview), printing the PIDs it kills.
  Windows-only; a no-op on Linux CI. If you ever need to do it by hand,
  remember: **killing `workerd.exe` alone is NOT enough** — the parent
  `wrangler`/node process keeps the handle (and can respawn the child), so
  the lock survives and the next build still fails. Find and kill the whole
  set by command line:

  ```powershell
  Get-CimInstance Win32_Process -Filter "Name='node.exe' OR Name='workerd.exe'" |
    Where-Object { $_.CommandLine -match 'wrangler|miniflare|http-server|sanity' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
  ```

  Never blanket-kill `node.exe`: the editor/agent session is itself node.

- **Static-server trailing slashes.** `http-server` (the e2e server) serves
  `/about` via a redirect to `/about/` — tests follow it and assert the final 200. It has NO clean-URL mapping, so the 404 page is addressed as
  `/404.html` in `tests/routes.ts`. Lighthouse serves `dist/client` itself
  (`staticDistDir`) and addresses files directly, so `lighthouserc.json`
  lists `/about/index.html` and `/404.html`.
- **`check:links` must skip by `127.0.0.1`, not `localhost`.** linkinator
  serves `dist/client` on `http://127.0.0.1:<port>`, so a skip pattern of
  `^(?!http://localhost)` (the WCP script) skips the root page itself and
  reports "Successfully scanned 0 links": green, and checking nothing. This
  repo's script skips `^https?://(?!127\.0\.0\.1)` and scans ~40 internal
  links on the empty-env build; if the count ever reads 0, the check is
  broken, not the site.
- **Dark mode in tests = the visitor path, not a hack.** The theme choice
  lives in localStorage under `site.themeStorageKey` (raw string `'dark'`,
  not JSON — see `ThemeToggle.tsx`). `a11y-dark.spec.ts` pre-seeds it via
  `test.use({ storageState })`, so BaseLayout's anti-FOUC bootstrap applies
  `.dark` + `color-scheme: dark` before first paint, exactly like a returning
  dark-mode visitor; the explicit class-add after load is belt-and-braces.
- **Windows-only: local `lhci autorun` dies with an EPERM temp-cleanup crash.**
  chrome-launcher's `destroyTmp` `rmSync` hits a Defender lock on the
  `%TEMP%\lighthouse.*` profile dir and the whole run aborts after the FIRST
  URL (no report saved — worse than the "exit 1 but audits passed" variant).
  Verified fix on this machine (2026-08-25): wrap that `rmSync` in a
  try/catch in chrome-launcher's `dist/chrome-launcher.js` (since
  2026-09-05 `@lhci/cli` is a devDependency, so the copy to patch is under
  `node_modules/`, not the npx cache) — after which all 15 URLs audit and
  assertions run to completion. There are TWO copies to patch (2026-09-06):
  `node_modules/chrome-launcher/` (lhci's) and the nested
  `node_modules/lighthouse/node_modules/chrome-launcher/` (the one that
  actually runs the audits); patching only the first still crashes. An
  `npm ci` (or lhci version bump) brings the crash back; re-apply the same
  one-liner to both. Linux CI is the real Lighthouse gate and is unaffected.
- **CLS gate (0.1) and the web fonts.** Fraunces and Source Sans 3 load
  with `font-display: swap`, so the first paint is a system font and the
  page reflows when the real faces arrive. On the Linux runner, which has
  neither Georgia nor Times and fell to DejaVu Serif, that reflow alone was
  0.10 to 0.22 CLS on `/courses`, `/resources` and `/style-guide`
  (2026-09-05). The fix is the pair of "Fallback" `@font-face` families at
  the top of `src/styles/globals.css` (Fraunces Fallback, Source Sans 3
  Fallback, and since 2026-10-13 IBM Plex Mono Fallback over Courier New /
  Liberation Mono, measured at a 0.9998 width ratio with identical line boxes): local Times / Arial (Liberation on Linux) with `size-adjust` and
  ascent/descent overrides MEASURED against the rendered web font, so text
  wraps identically before and after the swap. Local Windows runs
  under-report this shift (Georgia and Times are installed), so a green
  local CLS is not proof; the numbers to trust are CI's. If either font
  package gets a major bump, re-measure (real sentences, in Chrome, web
  font vs fallback width ratio) and update the percentages; the table
  metrics in the woff2 describe the variable font's default instance and
  are 4 to 12 percent off. Font preloads were tried and rejected: they cut
  nothing further once the fallback matches, and Lighthouse's simulation
  puts preloaded fonts on the LCP path (home LCP 1.5s to 2.6s).
- **CI runs the e2e suite with no Sanity credentials on purpose** (empty
  `PUBLIC_SANITY_PROJECT_ID` → `sanityFetch()` fallbacks): every fixed route
  still renders, and the dynamic-detail smoke test skips itself when the
  sitemap lists no detail pages. Locally, the real `.env` makes the build
  full-fat and the detail test run.
