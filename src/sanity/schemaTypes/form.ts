// Configurable contact/inquiry form. An editor builds a form here (native
// fields) OR pastes an external embed (Google Form, Jotform). Referenced from
// pages (contact, get-started) and droppable as a page block.
//
// Native submissions go to the site's own endpoint, /api/contact/ (starter
// card 45, 2026-10-13): stored in a Cloudflare D1 database, then emailed to
// the Academy, spam-checked by Cloudflare Turnstile. Nothing here chooses
// where they go any more. The old `provider` object (Web3Forms / Formspree /
// mailto) is HIDDEN, not deleted: removing a field from the schema while
// documents still hold its data makes Studio offer "Remove field", which
// deletes that data everywhere (CLAUDE.md gotcha #1). Hidden is harmless.

import { defineType, defineField, defineArrayMember, type ValidationContext } from 'sanity';
import { archivedField } from './archived';
import { slugProblem } from '../../lib/slug-rule';

// =============================================================================
// Validation must never fire on a field the editor cannot see
// =============================================================================
// The whole `fields` array is HIDDEN when Form type is "Paste an external
// embed", but hiding a field does not switch its validation off. So an editor
// who built native fields, then switched the form to an embed, got Publish
// refused for a blank label on a row that no longer appears anywhere in the
// form. Nothing to click, nothing to fix.
//
// The fix is the one from the WCP site's hubNavMenu (2026-08-29): the rule
// consults the same toggle the `hidden` callback reads, and passes when the
// field is out of sight. Any NEW required rule inside this array needs the
// same guard.
const isEmbedForm = (ctx: ValidationContext) =>
  (ctx.document as { mode?: string } | undefined)?.mode === 'embed';

export const form = defineType({
  name: 'form',
  title: 'Form',
  type: 'document',
  groups: [
    // No `default: true` → the form opens on the implicit "All fields" tab.
    { name: 'content', title: 'Heading + intro' },
    { name: 'fields', title: 'Fields' },
    { name: 'embed', title: 'External embed' },
  ],
  fields: [
    // Soft-delete flag (see ./archived.ts). Hidden; set by the trash actions.
    archivedField(),
    defineField({
      name: 'title',
      title: 'Internal name',
      type: 'string',
      description:
        'For your reference in the Studio, e.g. "Wedding Inquiry". Not shown on the site.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required().custom(slugProblem),
    }),
    defineField({
      name: 'heading',
      title: 'Heading (shown above the form)',
      type: 'string',
      group: 'content',
    }),
    defineField({ name: 'intro', title: 'Intro text', type: 'text', rows: 3, group: 'content' }),
    defineField({
      name: 'mode',
      title: 'Form type',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Build fields here (native)', value: 'native' },
          { title: 'Paste an external embed', value: 'embed' },
        ],
        layout: 'radio',
      },
      initialValue: 'native',
      validation: (Rule) => Rule.required(),
    }),

    // ---- Native mode ----
    defineField({
      name: 'fields',
      title: 'Fields',
      type: 'array',
      group: 'fields',
      hidden: ({ parent }) => parent?.mode === 'embed',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'formField',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (R) =>
                R.custom((value, ctx) => {
                  if (isEmbedForm(ctx)) return true;
                  return value ? true : 'Required';
                }),
            }),
            defineField({
              name: 'name',
              title: 'Field key',
              type: 'string',
              description:
                'Sent with the submission, e.g. "email", "eventDate". Lowercase, no spaces.',
              validation: (R) =>
                R.custom((value, ctx) => {
                  if (isEmbedForm(ctx)) return true;
                  if (!value) return 'Required';
                  return /^[a-zA-Z0-9_]+$/.test(String(value))
                    ? true
                    : 'Use letters, numbers and underscore only';
                }),
            }),
            defineField({
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Short text', value: 'text' },
                  { title: 'Email', value: 'email' },
                  { title: 'Phone', value: 'tel' },
                  { title: 'Long text', value: 'textarea' },
                  { title: 'Dropdown', value: 'select' },
                  { title: 'Checkbox', value: 'checkbox' },
                  { title: 'Date', value: 'date' },
                ],
              },
              initialValue: 'text',
              validation: (R) =>
                R.custom((value, ctx) => (isEmbedForm(ctx) || value ? true : 'Required')),
            }),
            defineField({
              name: 'required',
              title: 'Required',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({ name: 'placeholder', title: 'Placeholder', type: 'string' }),
            defineField({ name: 'helpText', title: 'Help text', type: 'string' }),
            defineField({
              name: 'options',
              title: 'Dropdown options',
              type: 'array',
              of: [{ type: 'string' }],
              hidden: ({ parent }) => parent?.type !== 'select',
            }),
            defineField({
              name: 'width',
              title: 'Width',
              type: 'string',
              options: {
                list: [
                  { title: 'Full', value: 'full' },
                  { title: 'Half', value: 'half' },
                ],
                layout: 'radio',
              },
              initialValue: 'full',
            }),
            // Edtech rethink Phase 3 (2026-12-03): a field with a step title
            // starts a new step ("Step 2 of 3 · What you are looking for"). A
            // form with none stays one page. Rule: src/lib/form-steps.ts.
            defineField({
              name: 'stepTitle',
              title: 'Start a new step here',
              type: 'string',
              description:
                'Optional. Type a short step name, like "About you", to split a long form into steps starting at this field. Leave every field empty for a one-page form.',
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'type', step: 'stepTitle' },
            prepare: ({ title, subtitle, step }) => ({
              title,
              subtitle: step ? `New step: ${step} · ${subtitle}` : subtitle,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'submitLabel',
      title: 'Submit button label',
      type: 'string',
      group: 'fields',
      initialValue: 'Send',
      hidden: ({ parent }) => parent?.mode === 'embed',
    }),
    defineField({
      name: 'successMessage',
      title: 'Success message',
      type: 'text',
      rows: 2,
      group: 'fields',
      initialValue: 'Thank you. We will be in touch soon.',
      hidden: ({ parent }) => parent?.mode === 'embed',
    }),
    // Edtech rethink Phase 3 (2026-12-03): shown under the success message as
    // a numbered "What happens next" list. Empty, the message stands alone.
    defineField({
      name: 'nextSteps',
      title: 'What happens next',
      type: 'array',
      group: 'fields',
      description:
        'Optional. Shown after someone sends the form, as a short numbered list, so they know what to expect.',
      of: [
        {
          type: 'object',
          name: 'formNextStep',
          fields: [
            defineField({
              name: 'title',
              title: 'Step',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({ name: 'body', title: 'Detail', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'title', subtitle: 'body' } },
        },
      ],
      hidden: ({ parent }) => parent?.mode === 'embed',
    }),
    defineField({
      name: 'consentNote',
      title: 'Consent note (small print)',
      type: 'text',
      rows: 2,
      group: 'fields',
      description:
        'Shown under the button. If it contains "privacy policy", that phrase links to /privacy.',
      hidden: ({ parent }) => parent?.mode === 'embed',
    }),

    // ---- Provider (retired 2026-10-13) ----
    // Unused since the forms moved to /api/contact/. Hidden rather than removed
    // so stored values are not orphaned (see the header comment). Its group was
    // removed with it, so the "Where submissions go" tab no longer shows.
    defineField({
      name: 'provider',
      title: 'Where submissions go (retired)',
      type: 'object',
      hidden: true,
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: 'service',
          title: 'Service',
          type: 'string',
          options: {
            list: [
              { title: 'Web3Forms (email delivery, free)', value: 'web3forms' },
              { title: 'Formspree', value: 'formspree' },
              { title: 'Open visitor email app (mailto)', value: 'email' },
            ],
          },
          initialValue: 'web3forms',
        }),
        defineField({
          name: 'accessKey',
          title: 'Access key / form ID',
          type: 'string',
          description:
            'Web3Forms: your access key from web3forms.com. Formspree: the form ID. Leave blank to fall back to the site default or the visitor email app.',
        }),
        defineField({
          name: 'notifyEmail',
          title: 'Notification email',
          type: 'string',
          description:
            'Where replies should go. Used as the mailto target when Service is "Open visitor email app".',
        }),
      ],
    }),

    // ---- Embed mode ----
    defineField({
      name: 'embedUrl',
      title: 'Embed URL (simple iframe)',
      type: 'url',
      group: 'embed',
      description:
        'A page URL to show in an iframe (e.g. a Google Form). For Subsplash/Planning Center script embeds, paste the snippet below instead.',
      hidden: ({ parent }) => parent?.mode !== 'embed',
    }),
    defineField({
      name: 'embedHtml',
      title: 'Embed snippet (HTML)',
      type: 'text',
      rows: 6,
      group: 'embed',
      description:
        'Paste the full embed code from Subsplash, Planning Center, Jotform, etc. Scripts are executed safely.',
      hidden: ({ parent }) => parent?.mode !== 'embed',
    }),
  ],
  preview: {
    select: { title: 'title', mode: 'mode' },
    prepare: ({ title, mode }) => ({
      title: title || 'Form',
      subtitle: mode === 'embed' ? 'External embed' : 'Native form',
    }),
  },
});
