// Safe to edit by hand
// Pins src/lib/recurrence.ts: which schedule labels count as a monthly rhythm,
// the next dates (first and last weekdays, month and year rollover, today
// itself), and the calendar file's repeat rule and time.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildIcs, nextDates, parseMonthlyRule, todayIn } from './recurrence.ts';

describe('parseMonthlyRule', () => {
  it('reads the live labels', () => {
    assert.deepEqual(parseMonthlyRule('First Tuesday, 7pm'), {
      nth: 1,
      weekday: 2,
      hour: 19,
      minute: 0,
    });
    assert.deepEqual(parseMonthlyRule('Third Thursday, 7pm'), {
      nth: 3,
      weekday: 4,
      hour: 19,
      minute: 0,
    });
  });
  it('reads minutes, "of the month", last, and no time', () => {
    assert.deepEqual(parseMonthlyRule('Second Monday of the month at 7:30 pm'), {
      nth: 2,
      weekday: 1,
      hour: 19,
      minute: 30,
    });
    assert.equal(parseMonthlyRule('Last Sunday')?.nth, -1);
    assert.equal(parseMonthlyRule('Last Sunday')?.hour, null);
    assert.equal(parseMonthlyRule('first saturday, 12pm')?.hour, 12);
    assert.equal(parseMonthlyRule('First Saturday, 12am')?.hour, 0);
  });
  it('leaves anything else alone', () => {
    for (const s of [
      'During each term',
      'Saturday, 10am to 2pm',
      'First Tuesday, 7pm to 9pm',
      'Every Tuesday',
      'First Tuesday, 19',
      '',
      null,
    ]) {
      assert.equal(parseMonthlyRule(s), null, String(s));
    }
  });
});

describe('nextDates', () => {
  const firstTue = parseMonthlyRule('First Tuesday, 7pm')!;
  const thirdThu = parseMonthlyRule('Third Thursday, 7pm')!;
  it('counts from today, rolling into the next year', () => {
    // December 2026: first Tuesday is the 1st, so from the 6th it is January.
    assert.deepEqual(nextDates(firstTue, '2026-12-06', 3), [
      '2027-01-05',
      '2027-02-02',
      '2027-03-02',
    ]);
    assert.deepEqual(nextDates(thirdThu, '2026-12-06', 3), [
      '2026-12-17',
      '2027-01-21',
      '2027-02-18',
    ]);
  });
  it('keeps today itself', () => {
    assert.equal(nextDates(thirdThu, '2026-12-17', 1)[0], '2026-12-17');
  });
  it('finds the last weekday of a month', () => {
    const lastFri = parseMonthlyRule('Last Friday')!;
    assert.deepEqual(nextDates(lastFri, '2027-01-01', 2), ['2027-01-29', '2027-02-26']);
  });
});

describe('todayIn', () => {
  it('uses the given zone, not UTC', () => {
    // 03:00 UTC on 7 Dec is still 6 Dec in New York.
    assert.equal(todayIn('America/New_York', new Date('2026-12-07T03:00:00Z')), '2026-12-06');
  });
});

describe('buildIcs', () => {
  it('writes a monthly repeat in the Academy zone', () => {
    const ics = buildIcs({
      uid: 'monthly-info-session@presbyterianacademy.org',
      title: 'Monthly info session',
      rule: parseMonthlyRule('First Tuesday, 7pm')!,
      firstDate: '2027-01-05',
      timeZone: 'America/New_York',
      description: 'Ask questions, meet a teacher; free.',
      now: new Date('2026-12-06T12:00:00Z'),
    });
    assert.match(ics, /DTSTART;TZID=America\/New_York:20270105T190000/);
    assert.match(ics, /RRULE:FREQ=MONTHLY;BYDAY=1TU/);
    assert.match(ics, /DTSTAMP:20261206T120000Z/);
    assert.match(ics, /DESCRIPTION:Ask questions\\, meet a teacher\\; free\./);
    assert.doesNotMatch(ics, /DTEND/);
    assert.ok(ics.split('\r\n').every((l) => l.length <= 75));
  });
  it('is all-day without a time', () => {
    const ics = buildIcs({
      uid: 'x',
      title: 'X',
      rule: parseMonthlyRule('Last Sunday')!,
      firstDate: '2027-01-31',
      timeZone: 'America/New_York',
    });
    assert.match(ics, /DTSTART;VALUE=DATE:20270131/);
    assert.match(ics, /BYDAY=-1SU/);
  });
});
