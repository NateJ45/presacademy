// The Academy's term card and "Coming up" rules (studio-term.ts).
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  comingRows,
  latest,
  localDay,
  pickTerm,
  seatsOf,
  shortDay,
  splitTermTitle,
  termLine,
} from './studio-term.ts';

const today = '2026-12-19';
const term = (over: object) => ({
  _id: 't',
  title: 'Spring 2027',
  startDate: '2027-01-26',
  ...over,
});

describe('pickTerm', () => {
  it('prefers the term taking enrollment, then the next to begin, then the one in session', () => {
    const open = term({ _id: 'open', startDate: '2027-06-01', status: 'open' });
    const next = term({ _id: 'next', status: 'upcoming' });
    const now = term({
      _id: 'now',
      startDate: '2026-09-01',
      endDate: '2026-12-30',
      status: 'inSession',
    });
    assert.equal(pickTerm([now, next, open], today)?._id, 'open');
    assert.equal(pickTerm([now, next], today)?._id, 'next');
    assert.equal(pickTerm([now], today)?._id, 'now');
  });
  it('never shows a closed, ended or dateless term', () => {
    assert.equal(
      pickTerm(
        [
          term({ status: 'closed' }),
          term({ status: 'inSession', startDate: '2026-01-01', endDate: '2026-05-01' }),
          term({ startDate: null }),
        ],
        today,
      ),
      null,
    );
  });
});

describe('termLine', () => {
  it('is built from the dates the term has', () => {
    assert.equal(
      termLine(term({ status: 'open', registrationDeadline: '2027-01-10' }), today),
      'Registration open · apply by Jan 10 · begins Jan 26',
    );
    assert.equal(
      termLine(term({ status: 'open', registrationDeadline: '2026-12-15' }), today),
      'Registration open · applications closed Dec 15 · begins Jan 26',
    );
    assert.equal(termLine(term({}), today), 'begins Jan 26');
  });
  it('keeps a plain date on its own day', () => {
    assert.equal(shortDay('2027-01-01'), 'Jan 1');
    assert.equal(localDay(new Date(2026, 0, 5, 23, 30)), '2026-01-05');
  });
});

describe('the words', () => {
  it('splits the year off a term name', () => {
    assert.deepEqual(splitTermTitle('Spring 2027'), ['Spring', '2027']);
    assert.deepEqual(splitTermTitle('Summer intensive'), ['Summer intensive', '']);
  });
  it('lets "Seats right now" win over the cohort', () => {
    assert.equal(seatsOf({ _id: 'c', seatsNow: 'closed', offering: 'open' }).word, 'Full');
    assert.equal(seatsOf({ _id: 'c', offering: 'waitlist' }).word, 'Waitlist');
    assert.equal(seatsOf({ _id: 'c' }).word, 'Open');
  });
});

describe('comingRows', () => {
  it('puts everything with a day ahead in order and drops what has passed', () => {
    const rows = comingRows(
      {
        events: [
          { _id: 'drafts.e1', title: 'Info night', start: '2027-01-05T00:00:00Z' },
          { _id: 'e0', title: 'Old', start: '2026-01-05T00:00:00Z' },
        ],
        notices: [{ _id: 'n1', message: 'Enrollment is open', endDate: '2026-12-25T00:00:00Z' }],
        scheduled: [
          { _id: 'drafts.p', _type: 'page', name: 'Lent', publishAt: '2027-02-01T00:00:00Z' },
        ],
        terms: [term({ status: 'open', registrationDeadline: '2026-12-19' })],
      },
      new Date(2026, 11, 19, 12),
    );
    assert.deepEqual(
      rows.map((r) => `${r.what}:${r.id}`),
      ['Apply by:t', 'Notice comes down:n1', 'Event:e1', 'Term begins:t', 'Publishes by itself:p'],
    );
  });
});

describe('latest', () => {
  it('keeps one row per document, the draft over the live copy', () => {
    const rows = latest([
      { _id: 'a', title: 'old' },
      { _id: 'drafts.a', title: 'new' },
      { _id: 'drafts.b', title: 'only a draft' },
    ]);
    assert.deepEqual(rows, [
      { _id: 'a', title: 'new', onSite: true },
      { _id: 'b', title: 'only a draft', onSite: false },
    ]);
  });
});
