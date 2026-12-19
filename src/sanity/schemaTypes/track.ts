// Track: an ordered run of courses a layperson can follow from first to last
// (edtech rethink Phase 2, 2026-12-03). The order of `courses` IS the order a
// student takes them; the first course also joins the "Start here" rail
// (`getStartHereCourses` in src/lib/queries.ts), so a track needs no separate
// "recommended" flag.
//
// The course <-> track link is ONE-DIRECTIONAL, like course <-> faculty: a
// track lists its courses, and a course page finds "part of the X track" by
// GROQ back-query. There is deliberately no `tracks` field on course.
//
// A track renders at /tracks/<slug> and as a card above the catalog on
// /courses. With no published track, nothing renders anywhere.

import { defineType, defineField, defineArrayMember } from 'sanity';
import { archivedField } from './archived';
import { slugProblem } from '../../lib/slug-rule';

export const track = defineType({
  name: 'track',
  title: 'Track',
  type: 'document',
  __experimental_search: [
    { path: 'title', weight: 5 },
    { path: 'summary', weight: 2 },
  ],
  fields: [
    archivedField(),
    defineField({
      name: 'title',
      title: 'Track name',
      type: 'string',
      description: 'Plain words. Example: "Reading the Bible well".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      description: 'The end of the link: presbyterianacademy.org/tracks/<this>.',
      options: { source: 'title', maxLength: 64 },
      validation: (Rule) => Rule.required().custom(slugProblem),
    }),
    defineField({
      name: 'summary',
      title: 'What you come away with',
      type: 'text',
      rows: 3,
      description:
        'One or two sentences on where the track leaves a student. Shown on the track card and at the top of its page.',
      validation: (Rule) => Rule.max(280).warning('Best kept under 280 characters.'),
    }),
    defineField({
      name: 'lengthNote',
      title: 'How long it takes',
      type: 'string',
      description: 'Example: "Four courses over about two years". Leave empty to hide.',
    }),
    defineField({
      name: 'courses',
      title: 'Courses, in order',
      type: 'array',
      description:
        'Drag to set the order a student takes them. The first one also appears in the "Start here" rail.',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'course' }] })],
      validation: (Rule) =>
        Rule.required().min(2).unique().error('A track needs at least two different courses.'),
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers come first on the courses page.',
      initialValue: 10,
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
      validation: (Rule) => Rule.max(60).warning('Best kept under 60 characters.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(160).warning('Best kept under 160 characters.'),
    }),
  ],
  preview: {
    select: { title: 'title', courses: 'courses' },
    prepare: ({ title, courses }) => ({
      title: title ?? 'Untitled track',
      subtitle: courses?.length ? `${courses.length} courses` : 'No courses yet',
    }),
  },
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrder',
      by: [
        { field: 'displayOrder', direction: 'asc' },
        { field: 'title', direction: 'asc' },
      ],
    },
  ],
});
