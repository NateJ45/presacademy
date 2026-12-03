// Safe to edit by hand.
// The interest form's steps and prefill (edtech rethink Phase 3, 2026-12-03).
// Pure, so FormRenderer.tsx stays a renderer and form-steps.test.ts pins the
// rules:
//
//   splitSteps     A field with a "Step title" starts a new step. A form with no
//                  step titles is one step, exactly as before.
//   prefillValues  A link can fill fields by name: /get-started/?term=Spring%202027
//                  fills the field named "term". A dropdown only takes a value
//                  that is one of its options, so a stale link never invents an
//                  answer; checkboxes are never filled from a link.
//   linkedCourse   ?course=<title> names the course the visitor came from. With
//                  no field called "course" it rides along as context: shown
//                  above the form and added to the message.
//   interestHref   builds those links for the course pages and the finder.

import type { FormFieldDef, FormValues } from './form-to-contact';

export interface FormStep {
  title: string | null;
  names: string[];
}

/** Longest value a link may put into a field; anything longer is cut. */
const MAX_PREFILL = 200;

export function splitSteps(fields: FormFieldDef[]): FormStep[] {
  const steps: FormStep[] = [];
  for (const f of fields) {
    const title = (f.stepTitle ?? '').trim();
    if (title || steps.length === 0) steps.push({ title: title || null, names: [] });
    steps[steps.length - 1].names.push(f.name);
  }
  // A leading untitled step with no fields cannot happen (it is created by the
  // first field), so every step has at least one field.
  return steps.length > 0 ? steps : [{ title: null, names: [] }];
}

function clean(v: string | null): string {
  return (v ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_PREFILL);
}

export function prefillValues(fields: FormFieldDef[], search: string): FormValues {
  const params = new URLSearchParams(search);
  const out: FormValues = {};
  for (const f of fields) {
    if (f.type === 'checkbox' || !params.has(f.name)) continue;
    const value = clean(params.get(f.name));
    if (!value) continue;
    if (f.type === 'select') {
      const hit = (f.options ?? []).find((o) => o.toLowerCase() === value.toLowerCase());
      if (hit) out[f.name] = hit;
      continue;
    }
    out[f.name] = value;
  }
  return out;
}

export function linkedCourse(fields: FormFieldDef[], search: string): string | null {
  if (fields.some((f) => f.name === 'course')) return null;
  const value = clean(new URLSearchParams(search).get('course')).slice(0, 120);
  return value || null;
}

export function interestHref(
  base: string,
  context: { course?: string | null; courseInterest?: string | null; term?: string | null },
): string {
  const [path, hash] = base.split('#');
  const url = new URL(path || '/', 'https://x.invalid');
  for (const [k, v] of Object.entries(context)) {
    if (v && v.trim()) url.searchParams.set(k, v.trim());
  }
  return `${url.pathname}${url.search}${hash ? `#${hash}` : ''}`;
}
