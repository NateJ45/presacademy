// Safe to edit by hand
// =============================================================================
// recurrence: turn a monthly schedule label into real dates (2026-12-06)
// =============================================================================
// A recurring event carries a hand-written label like "First Tuesday, 7pm".
// The Events page used to print only that, so a visitor had to work out the
// date themselves and could not put it in a calendar. This reads the common
// "<nth> <weekday>[, <time>]" shape (First to Fourth, or Last) and gives:
//   - the next few dates, as calendar days (YYYY-MM-DD), and
//   - an .ics calendar file with a monthly repeat rule.
// Anything it cannot read ("During each term", "Saturday, 10am to 2pm")
// returns null, and the page simply shows the label as before. Nothing is
// guessed: no end time, no place (the event's own location is used if set).
//
// Dates are worked out as plain calendar days, so no time zone can shift them;
// the time of day only matters for the calendar file, which names the
// Academy's zone (site.timeZone) explicitly.

export interface MonthlyRule {
  /** 1 to 4, or -1 for "last". */
  nth: number;
  /** 0 = Sunday ... 6 = Saturday. */
  weekday: number;
  /** 24-hour clock, or null when the label gives no time. */
  hour: number | null;
  minute: number;
}

const ORDINALS: Record<string, number> = {
  first: 1,
  '1st': 1,
  second: 2,
  '2nd': 2,
  third: 3,
  '3rd': 3,
  fourth: 4,
  '4th': 4,
  last: -1,
};
const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const ICS_DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

/** Reads "First Tuesday, 7pm", "Third Thursday of the month at 7:30 pm", "Last Sunday". */
export function parseMonthlyRule(label: string | null | undefined): MonthlyRule | null {
  if (!label) return null;
  const s = label.toLowerCase().trim();
  const m = s.match(
    /^(first|second|third|fourth|last|1st|2nd|3rd|4th)\s+(sunday|monday|tuesday|wednesday|thursday|friday|saturday)s?\b(.*)$/,
  );
  if (!m) return null;
  const rest = m[3] ?? '';
  // A range ("10am to 2pm") or a second day means it is not a simple rhythm.
  if (/\b(to|until)\b|[-–]\s*\d/.test(rest)) return null;
  let hour: number | null = null;
  let minute = 0;
  const t = rest.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/);
  if (t) {
    hour = Number(t[1]) % 12;
    if (t[3] === 'pm') hour += 12;
    minute = t[2] ? Number(t[2]) : 0;
    if (hour > 23 || minute > 59) return null;
  } else if (/\d/.test(rest)) {
    return null;
  }
  return { nth: ORDINALS[m[1]], weekday: WEEKDAYS.indexOf(m[2]), hour, minute };
}

/** The day of the month the rule falls on in a given month (month is 0-based). */
function dayInMonth(rule: MonthlyRule, year: number, month: number): number {
  if (rule.nth > 0) {
    const firstDow = new Date(Date.UTC(year, month, 1)).getUTCDay();
    return 1 + ((rule.weekday - firstDow + 7) % 7) + (rule.nth - 1) * 7;
  }
  const last = new Date(Date.UTC(year, month + 1, 0));
  const back = (last.getUTCDay() - rule.weekday + 7) % 7;
  return last.getUTCDate() - back;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The next `count` dates on or after `today` (a YYYY-MM-DD calendar day in the
 * Academy's zone), as YYYY-MM-DD strings.
 */
export function nextDates(rule: MonthlyRule, today: string, count: number): string[] {
  const [y0, m0] = today.split('-').map(Number);
  const out: string[] = [];
  for (let i = 0; out.length < count && i < count + 2; i++) {
    const y = y0 + Math.floor((m0 - 1 + i) / 12);
    const m = (m0 - 1 + i) % 12;
    const iso = `${y}-${pad(m + 1)}-${pad(dayInMonth(rule, y, m))}`;
    if (iso >= today) out.push(iso);
  }
  return out;
}

/** Today's calendar day in a time zone, as YYYY-MM-DD. */
export function todayIn(timeZone: string, now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Escapes text for an .ics property value (RFC 5545 3.3.11). */
function icsText(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/([,;])/g, '\\$1');
}

/** Folds a content line at 75 octets-ish (characters are close enough for ASCII copy). */
function fold(line: string): string {
  const parts: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    parts.push(rest.slice(0, 74));
    rest = ' ' + rest.slice(74);
  }
  parts.push(rest);
  return parts.join('\r\n');
}

export interface IcsInput {
  uid: string;
  title: string;
  rule: MonthlyRule;
  /** First occurrence, YYYY-MM-DD. */
  firstDate: string;
  timeZone: string;
  description?: string | null;
  location?: string | null;
  url?: string | null;
  /** Stamp for DTSTAMP, defaults to now. */
  now?: Date;
}

/**
 * A one-event calendar file that repeats monthly. With a time it is a timed
 * event in the Academy's zone (no end time is invented, so calendars show it as
 * starting then); without one it is an all-day event.
 */
export function buildIcs(e: IcsInput): string {
  const day = e.firstDate.replace(/-/g, '');
  const stamp = (e.now ?? new Date())
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d+Z$/, 'Z');
  const byday = `${e.rule.nth}${ICS_DAYS[e.rule.weekday]}`;
  const start =
    e.rule.hour == null
      ? `DTSTART;VALUE=DATE:${day}`
      : `DTSTART;TZID=${e.timeZone}:${day}T${pad(e.rule.hour)}${pad(e.rule.minute)}00`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Presbyterian Academy//Events//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.uid}`,
    `DTSTAMP:${stamp}`,
    start,
    `RRULE:FREQ=MONTHLY;BYDAY=${byday}`,
    `SUMMARY:${icsText(e.title)}`,
  ];
  if (e.description) lines.push(`DESCRIPTION:${icsText(e.description)}`);
  if (e.location) lines.push(`LOCATION:${icsText(e.location)}`);
  if (e.url) lines.push(`URL:${e.url}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
