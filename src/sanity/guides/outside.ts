// Safe to edit by hand
// =============================================================================
// Names in the guides that are NOT in this Studio
// =============================================================================
// src/lib/guide-wording.test.ts fails when a guide puts a button, menu or screen in
// `backticks` that the Studio does not have. The few that belong somewhere else are
// listed here, under where they are found. Never list a Studio name here to quiet the
// test: fix the guide.
// =============================================================================

export const OUTSIDE_NAMES: Record<string, string[]> = {
  // "Put the Studio on your phone": the phone's own share sheet and browser menu.
  'iPhone, in Safari': ['Share', 'Add to Home Screen', 'Add'],
  'Android, in Chrome': ['Install app', 'Add to Home screen'],
};
