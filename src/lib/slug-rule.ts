// Safe to edit by hand
// What an editor may type as the end of a web address: small letters, numbers and dashes.
//
// Generate always makes a good one; this is for an address typed by hand. A space or a
// capital there gives a link that breaks when people share it, and if it is corrected later
// the Studio files the bad one as a redirect, which can stop the website from deploying
// (2026-12-19; the build's own guard is redirect-spaces.ts).
export function slugProblem(value: unknown): true | string {
  const slug = (value as { current?: unknown } | null | undefined)?.current;
  // Empty is the required rule's business; a few addresses are optional.
  if (typeof slug !== 'string' || slug === '') return true;
  return (
    /^[a-z0-9-]+$/.test(slug) ||
    'Use only small letters, numbers and dashes, like "open-house". Generate makes one for you.'
  );
}
