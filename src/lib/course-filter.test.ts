import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  anyActive,
  cohortStatus,
  facetSlug,
  matches,
  type ActiveFilters,
} from './course-filter.ts';

// Pins the catalog chip bar's rule (OR within a facet, AND across facets) and
// the cohort status words the cover tag, course page and action bar share.

const none: ActiveFilters = {
  topics: new Set(),
  teachers: new Set(),
  levels: new Set(),
  formats: new Set(),
  term: '',
};
const card = {
  topics: ['confessions', 'history'],
  teachers: ['smith'],
  term: 'spring-2027',
  level: 'intro',
  format: 'in-person',
};

describe('facetSlug', () => {
  it('turns a schema value into a data-attribute token', () => {
    assert.equal(facetSlug('In person'), 'in-person');
    assert.equal(facetSlug(' Foundational '), 'foundational');
    assert.equal(facetSlug(null), '');
  });
});

describe('matches', () => {
  it('matches everything with nothing switched on', () => {
    assert.equal(matches(card, none), true);
    assert.equal(anyActive(none), false);
  });

  it('is OR within a facet', () => {
    assert.equal(matches(card, { ...none, levels: new Set(['intro', 'advanced']) }), true);
    assert.equal(matches(card, { ...none, topics: new Set(['scripture', 'history']) }), true);
  });

  it('is AND across facets', () => {
    assert.equal(
      matches(card, { ...none, levels: new Set(['intro']), formats: new Set(['in-person']) }),
      true,
    );
    assert.equal(
      matches(card, { ...none, levels: new Set(['intro']), formats: new Set(['hybrid']) }),
      false,
    );
  });

  it('never matches a facet the course leaves blank once that facet is on', () => {
    const blank = { ...card, level: '', format: '' };
    assert.equal(matches(blank, { ...none, levels: new Set(['intro']) }), false);
    assert.equal(matches(blank, none), true);
  });

  it('filters by term exactly', () => {
    assert.equal(matches(card, { ...none, term: 'spring-2027' }), true);
    assert.equal(matches(card, { ...none, term: 'fall-2027' }), false);
    assert.equal(anyActive({ ...none, term: 'fall-2027' }), true);
  });
});

describe('cohortStatus', () => {
  it('names the term when seats are open', () => {
    assert.equal(
      cohortStatus({ status: 'open', term: { title: 'Spring 2027' } }),
      'Open · Spring 2027',
    );
    assert.equal(cohortStatus({ status: 'open' }), 'Open');
  });

  it('says waitlist or closed plainly, and nothing with no cohort', () => {
    assert.equal(cohortStatus({ status: 'waitlist', term: { title: 'Spring 2027' } }), 'Waitlist');
    assert.equal(cohortStatus({ status: 'closed' }), 'Closed');
    assert.equal(cohortStatus(null), null);
    assert.equal(cohortStatus({ status: undefined }), null);
  });
});
