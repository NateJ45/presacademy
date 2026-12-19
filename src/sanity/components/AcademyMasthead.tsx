// Safe to edit by hand
// The masthead at the head of the Studio's menu: the school's nameplate on deep green, with the
// strip of course-cover spines under it (docs/agent/studio-design.md). Used by
// src/sanity/studioInterface.config.ts; the look is in src/sanity/studioInterface.css.
import { useState } from 'react';

/** The nameplate's built address, from the boot data /studio writes (the same one StudioLook.tsx reads). */
function wordmarkSrc(): string | null {
  if (typeof document === 'undefined') return null;
  try {
    const text = document.getElementById('ncs-studio-boot')?.textContent;
    const src = text ? (JSON.parse(text) as { wordmark?: { src?: unknown } }).wordmark?.src : null;
    return typeof src === 'string' && src ? src : null;
  } catch {
    return null;
  }
}

export function AcademyMasthead() {
  const [src] = useState(wordmarkSrc);
  return (
    <span className="pa-mast">
      {src ? (
        <img className="pa-mast__plate" src={src} alt="" draggable={false} />
      ) : (
        <span className="pa-mast__name">
          The Presbyterian <em>Academy</em>
        </span>
      )}
      <span className="pa-mast__spines" aria-hidden />
    </span>
  );
}
