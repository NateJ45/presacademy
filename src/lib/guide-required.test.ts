// Safe to edit by hand
// =============================================================================
// A guide for adding something names every box the Studio insists on
// =============================================================================
// Leave one out and the person following the guide is stopped at Publish with no idea why
// (2026-12-19: the steps for an event, a teacher and a term never mentioned the address).
// The required boxes are read from the schema files, top-level fields only.
// =============================================================================

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { guides } from '../sanity/guides/content.ts';
import { guideTexts } from './guide-wiki.ts';
import { findGuide } from './studio-look.ts';

const GUIDE_FOR_TYPE: Record<string, string> = {
  course: 'courses',
  event: 'post-event',
  facultyMember: 'faculty',
  term: 'terms',
  track: 'tracks',
  teachingArea: 'teaching-areas',
  testimonial: 'testimonials',
  faqItem: 'faqs',
  pricingTier: 'pricing',
  announcement: 'announcements',
  page: 'new-page',
  redirect: 'redirects',
};

/** Titles of the required top-level fields: prettier puts those at four spaces. */
function requiredTitles(type: string): string[] {
  const file = new URL(`../sanity/schemaTypes/${type}.ts`, import.meta.url);
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  return text
    .split(/\n {4}(?=defineField\()/)
    .slice(1)
    .map((field) => field.split('\n    }),')[0])
    .filter((field) => /^ {6}validation:[\s\S]*?\.required\(\)/m.test(field))
    .map((field) => /^ {6}title: (['"])(.+)\1,/m.exec(field)?.[2] ?? '')
    .filter(Boolean);
}

for (const [type, slug] of Object.entries(GUIDE_FOR_TYPE)) {
  test(`the guide "${slug}" names every box a ${type} needs`, () => {
    const guide = findGuide(guides, slug);
    assert.ok(guide, `no guide ${slug}`);
    const required = requiredTitles(type);
    assert.ok(required.length || type === 'pricingTier', `${type}: no required box found`);
    const text = guideTexts(guide).join('\n');
    assert.deepEqual(
      required.filter((title) => !text.includes('`' + title + '`')),
      [],
      `${slug} never mentions these`,
    );
  });
}
