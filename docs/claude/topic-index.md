# Topic index: deep docs under docs/

Moved out of CLAUDE.md. Read when a task touches one of these areas; open the doc with the Read tool.

Read these on demand. They are NOT auto-loaded; open with the Read tool when a task touches the area.

**Note:** some `docs/agent/` deep-dives still carry examples from the builds this repo descends from. Trust the patterns; ignore off-brand nouns, and fix them when you touch a file.

| Area                                                                               | Doc                                                                                |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Open loops registry (read early each session)**                                  | `docs/PENDING.md`                                                                  |
| **Test-suite map (which suite covers what)**                                       | `docs/TESTING.md`                                                                  |
| **Design brief (one-file system: palette, type, motion, idioms, hard rules)**      | `design.md`; live visual reference: the secret `/style-guide` route                |
| **Product strategy (register, users, anti-references, design principles)**         | `PRODUCT.md` (root); companion to `design.md`, read by the Impeccable design skill |
| Stack detail + astro.config landmines                                              | `docs/agent/stack-and-config.md`                                                   |
| Page + section architecture, nav, visibility toggles                               | `docs/agent/page-architecture.md`                                                  |
| Client review layer (notes pill, shot list; off on this live site)                 | `docs/agent/client-notes.md`                                                       |
| Office facts: address, office hours by day, closures, To-confirm tags, JSON-LD     | `docs/agent/business-facts.md`                                                     |
| Brand colors + theme system (light/dark discipline)                                | `docs/agent/theme-and-color.md`                                                    |
| Polish layer (card-lift, scroll, script accents)                                   | `docs/agent/polish-layer.md`                                                       |
| Animation layer (native scroll, motion, scroll-reveal, Ken Burns hero)             | `docs/agent/animation.md`                                                          |
| Typography + spacing tokens                                                        | `docs/agent/design-tokens.md`                                                      |
| Component catalog + long-read layout                                               | `docs/agent/components.md`                                                         |
| Component sourcing guide (approved sources, token-remap cheat sheet)               | `docs/agent/component-sources.md`                                                  |
| Error + empty states                                                               | `docs/agent/error-states.md`                                                       |
| Image handling                                                                     | `docs/agent/images.md`                                                             |
| Accessibility                                                                      | `docs/agent/accessibility.md`                                                      |
| SEO + JSON-LD                                                                      | `docs/agent/seo.md`                                                                |
| Performance budgets + Lighthouse                                                   | `docs/agent/performance.md`                                                        |
| Content data + Sanity integration                                                  | `docs/agent/sanity.md`                                                             |
| Content editability (live page-by-page map)                                        | `docs/agent/content-editability-audit.md`                                          |
| Deployment + env vars + rebuild model                                              | `docs/agent/deployment.md`                                                         |
| CI/CD, Sanity backups, uptime, Turnstile (ops hardening)                           | `docs/agent/ci-cd-and-ops.md`                                                      |
| Change history                                                                     | `docs/agent/changelog.md`                                                          |
| Launch-gate checklist                                                              | `docs/bootstrap/setup-checklist.md`                                                |
| Research (peer audits, lay-school IA patterns, the 2026-06 brand-direction debate) | `docs/research/`                                                                   |
| Placeholder media licensing                                                        | `src/assets/placeholders/MANIFEST.md`                                              |

## Docs map (moved from CLAUDE.md)

Path-scoped rules (load automatically when you touch matching files):

- `.claude/rules/live-preview.md`: the `/preview/**` SSR draft preview, stega, SSE proxy, in-canvas controls.
- `.claude/rules/build-and-deps.md`: gotchas #8, #11 to #18, #22 (adapter, workerd, wrangler pin, Sanity version pins, deploy config, never regenerate the lockfile).
- `.claude/rules/sanity-and-scripts.md`: gotcha #19, build pipeline, seeds and standalone scripts.
- `.claude/rules/pages-and-routes.md`: routes table, page-builder conversion, pinned code regions.
- `.claude/rules/ui-and-verification.md`: gotchas #9 and #21, the both-themes-both-viewports verification loop.
- `.claude/rules/site-copy-voice.md`: voice for live-site copy.
- `.claude/rules/portable-files.md`: PORTABLE-marked files and the shared-file sync system.

Tracked Claude setup: `.claude/settings.json` (PORTABLE, deny rules for `git reset --hard` and force pushes; never edit here) and `docs/claude/family-conventions.md` (PORTABLE, imported above). `.claude/settings.local.json` stays git-ignored for personal allow rules.

Read on demand:

- `docs/claude/family-conventions.md`: PORTABLE, imported above; the code conventions and working-with-Claude text shared by every site repo.
- `docs/claude/project-state.md`: current state, stack-pin history, brand direction. Read for background.
- `docs/claude/file-ownership.md`: safe-to-edit vs foundation file lists. Read before touching foundation files.
- `docs/claude/topic-index.md`: index of every `docs/agent/*` deep dive, research and checklists. Read when a task touches those areas.
- `docs/agent/studio-kit.md`: the Studio kit (PORTABLE, from the starter): Home, Site Guide, Checkup, Trash, the look, the edges, Messages, preview links.
- `docs/agent/studio-design.md`: the design of this Studio's interface (menu groups, Home, tables, editor layout, colors) and where each part lives.
- `docs/agent/studio-guides.md`: how the Site Guide works and how to write a page (PORTABLE). The Academy’s pages are in `src/sanity/guides/`, one file for each pair of sections. `docs/agent/studio-pictures.md`: how the guide pictures are taken.
- `docs/agent/studio-interface.md`: the shared interface (PORTABLE, from the starter): every setting, the screenshot bench, how to switch it off.
- `docs/PENDING.md` (open loops), `docs/TESTING.md`, `OPERATIONS.md`, `design.md`, `PRODUCT.md`, `docs/agent/changelog.md` (change history).
