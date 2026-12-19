// Foundation, edit with care
// Top-level web addresses that already belong to a page file of their own. A custom page
// may not use one (Astro would see two routes), so the Studio refuses it
// (addressRule({ reserved }) in schemaTypes/page.ts) and src/pages/[slug].astro skips it.
// Keep this in step with src/pages/*.astro.
export const RESERVED_SLUGS: ReadonlySet<string> = new Set([
  'about',
  'contact',
  'courses',
  'tracks',
  'faculty',
  'events',
  'resources',
  'pricing',
  'get-started',
  'for-you',
  'faq',
  'privacy',
  'accessibility',
  'style-guide',
  // The motion wall (/styleguide/motion/, starter card 192, 2026-10-27).
  'styleguide',
  '404',
  // The site's own routes for the Studio and its plumbing (card 120): a custom page on
  // these would collide with /studio/, /preview/ or /api/.
  'studio',
  'preview',
  'api',
]);
