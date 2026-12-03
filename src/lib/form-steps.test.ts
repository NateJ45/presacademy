import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { interestHref, linkedCourse, prefillValues, splitSteps } from './form-steps.ts';
import type { FormFieldDef } from './form-to-contact.ts';

// Pins the interest form's steps and link prefill (edtech rethink Phase 3).

const fields: FormFieldDef[] = [
  { label: 'First name', name: 'firstName', type: 'text', stepTitle: 'About you' },
  { label: 'Email', name: 'email', type: 'email' },
  {
    label: 'Topic',
    name: 'courseInterest',
    type: 'select',
    options: ['Scripture', 'Church History'],
    stepTitle: 'What you are looking for',
  },
  { label: 'Term', name: 'term', type: 'select', options: ['Spring 2027'] },
  { label: 'Keep me posted', name: 'news', type: 'checkbox' },
  { label: 'Message', name: 'message', type: 'textarea' },
];

describe('splitSteps', () => {
  it('starts a step at each step title', () => {
    assert.deepEqual(splitSteps(fields), [
      { title: 'About you', names: ['firstName', 'email'] },
      { title: 'What you are looking for', names: ['courseInterest', 'term', 'news', 'message'] },
    ]);
  });

  it('is one untitled step when no field has a title', () => {
    const plain = fields.map(({ stepTitle: _s, ...f }) => f);
    assert.equal(splitSteps(plain).length, 1);
    assert.equal(splitSteps(plain)[0].title, null);
    assert.equal(splitSteps(plain)[0].names.length, fields.length);
  });

  it('keeps untitled leading fields in a first step of their own', () => {
    const lead: FormFieldDef[] = [{ label: 'A', name: 'a', type: 'text' }, ...fields];
    assert.deepEqual(splitSteps(lead)[0], { title: null, names: ['a'] });
    assert.equal(splitSteps(lead).length, 3);
  });
});

describe('prefillValues', () => {
  it('fills text by name and a dropdown only with one of its options', () => {
    const v = prefillValues(
      fields,
      '?firstName=%20Ann%20&courseInterest=scripture&term=Fall%202031&news=1',
    );
    assert.deepEqual(v, { firstName: 'Ann', courseInterest: 'Scripture' });
  });

  it('caps a long value', () => {
    const v = prefillValues(fields, `?message=${'x'.repeat(500)}`);
    assert.equal((v.message as string).length, 200);
  });
});

describe('linkedCourse', () => {
  it('reads ?course= when the form has no course field', () => {
    assert.equal(linkedCourse(fields, '?course=Reading%20the%20Bible'), 'Reading the Bible');
    assert.equal(linkedCourse(fields, ''), null);
  });

  it('leaves it to the field when the form has one', () => {
    const withField: FormFieldDef[] = [
      ...fields,
      { label: 'Course', name: 'course', type: 'text' },
    ];
    assert.equal(linkedCourse(withField, '?course=X'), null);
  });
});

describe('interestHref', () => {
  it('adds only the values it has and keeps a hash', () => {
    assert.equal(
      interestHref('/get-started/#form', {
        course: 'Prayer & the Psalms',
        courseInterest: '',
        term: 'Spring 2027',
      }),
      '/get-started/?course=Prayer+%26+the+Psalms&term=Spring+2027#form',
    );
    assert.equal(interestHref('/get-started/', {}), '/get-started/');
  });
});
