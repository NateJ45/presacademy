// Safe to edit by hand
// =============================================================================
// This site has no guide clips (removed 2026-12-19)
// =============================================================================
// The six recorded clips showed the Studio before its new interface, and Nathan
// decided the Site Guide is written pages and pictures only. The empty registry
// stays because the shared kit (src/sanity/kit/GuideVideos.tsx) and its test
// import it: with nothing here the "Watch how it is done" row and the Watch
// buttons do not draw. Delete this file when the shared code stops importing it.
// =============================================================================

import type { GuideVideoData } from '../../lib/guide-videos.ts';

export const GUIDE_VIDEOS: Record<string, GuideVideoData> = {};
