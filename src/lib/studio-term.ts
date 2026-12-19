// Safe to edit by hand
// =============================================================================
// The term card and "Coming up" on the Academy's Studio Home: the rules
// =============================================================================
// Pure, so studio-term.test.ts can check them. The cards that draw them are in
// src/sanity/components/AcademyHome.tsx; the design is docs/agent/studio-design.md.
//
// Nothing here states a fact about the school: every word about a term comes from
// the term's own fields, and a date that has not been filled in is left out.
// =============================================================================

export interface TermRow {
  _id: string;
  title?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  registrationOpens?: string | null;
  registrationDeadline?: string | null;
  status?: string | null;
}

export interface TermCourseRow {
  _id: string;
  title?: string | null;
  courseCode?: string | null;
  seatsNow?: string | null;
  offering?: string | null;
}

/** "YYYY-MM-DD" for the editor's own day. */
export function localDay(now: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

const isOver = (t: TermRow, today: string) =>
  t.status === 'closed' || (Boolean(t.endDate) && (t.endDate as string) < today);

/** The term the school is working on: the one taking enrollment, else the next to begin, else the one in session. */
export function pickTerm(terms: TermRow[], today: string): TermRow | null {
  const live = terms
    .filter((t) => t.startDate && !isOver(t, today))
    .sort((a, b) => (a.startDate as string).localeCompare(b.startDate as string));
  return (
    live.find((t) => t.status === 'open') ??
    live.find((t) => (t.startDate as string) >= today) ??
    live.find((t) => t.status === 'inSession') ??
    null
  );
}

/** "Jan 26" from a date with no time, the same day in every time zone. */
export function shortDay(date: string): string {
  return new Date(`${date.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

const STATUS: Record<string, string> = {
  upcoming: 'Upcoming',
  open: 'Registration open',
  inSession: 'In session',
  closed: 'Closed',
};

/** "Registration open · apply by Dec 15 · begins Jan 26", from the dates the term has. */
export function termLine(t: TermRow, today: string): string {
  const parts: string[] = [];
  if (t.status && STATUS[t.status]) parts.push(STATUS[t.status]);
  if (t.status === 'upcoming' && t.registrationOpens && t.registrationOpens > today)
    parts.push(`registration opens ${shortDay(t.registrationOpens)}`);
  if (t.registrationDeadline && t.status !== 'inSession')
    parts.push(
      t.registrationDeadline >= today
        ? `apply by ${shortDay(t.registrationDeadline)}`
        : `applications closed ${shortDay(t.registrationDeadline)}`,
    );
  if (t.startDate)
    parts.push(`${t.startDate >= today ? 'begins' : 'began'} ${shortDay(t.startDate)}`);
  if (t.endDate && t.status === 'inSession') parts.push(`ends ${shortDay(t.endDate)}`);
  return parts.join(' · ');
}

/** "Spring 2027" as ["Spring", "2027"], so the year can be set in italic brass as the site does. */
export function splitTermTitle(title: string): [string, string] {
  const m = /^(.*\S)\s+(\d{4}(?:[-–]\d{2,4})?)$/.exec(title.trim());
  return m ? [m[1], m[2]] : [title.trim(), ''];
}

export type Seats = { word: 'Open' | 'Waitlist' | 'Full'; tone: 'ok' | 'warn' | 'quiet' };

/** What the course page says: "Seats right now" wins over the cohort's own status (course.ts). */
export function seatsOf(c: TermCourseRow): Seats {
  const v = c.seatsNow || c.offering;
  if (v === 'waitlist') return { word: 'Waitlist', tone: 'warn' };
  if (v === 'closed') return { word: 'Full', tone: 'quiet' };
  return { word: 'Open', tone: 'ok' };
}

export interface ComingInput {
  events: { _id: string; title?: string | null; start?: string | null }[];
  notices: { _id: string; message?: string | null; endDate?: string | null }[];
  scheduled: { _id: string; _type: string; name?: string | null; publishAt?: string | null }[];
  terms: TermRow[];
}

export interface ComingRow {
  key: string;
  id: string;
  type: string;
  title: string;
  /** What happens that day: "Event", "Notice comes down". */
  what: string;
  /** ISO time, or a plain date. */
  at: string;
}

const bare = (id: string) => id.replace(/^drafts\./, '');
/** A plain date counts as its whole day, so "Apply by" stays up until midnight. */
const endOf = (at: string) => Date.parse(at.length === 10 ? `${at}T23:59:59` : at);

/** Everything with a day ahead of it, soonest first. */
export function comingRows(input: ComingInput, now: Date, limit = 5): ComingRow[] {
  const rows: ComingRow[] = [];
  const add = (
    id: string,
    type: string,
    title: string | null | undefined,
    what: string,
    at?: string | null,
  ) => {
    if (!at || !(endOf(at) >= now.getTime())) return;
    rows.push({
      key: `${bare(id)}:${what}`,
      id: bare(id),
      type,
      title: title?.trim() || 'Untitled',
      what,
      at,
    });
  };
  for (const e of input.events) add(e._id, 'event', e.title, 'Event', e.start);
  for (const n of input.notices)
    add(n._id, 'announcement', n.message, 'Notice comes down', n.endDate);
  for (const d of input.scheduled) add(d._id, d._type, d.name, 'Publishes by itself', d.publishAt);
  for (const t of input.terms) {
    if (t.status === 'closed') continue;
    if (t.status !== 'open') add(t._id, 'term', t.title, 'Registration opens', t.registrationOpens);
    add(t._id, 'term', t.title, 'Apply by', t.registrationDeadline);
    add(t._id, 'term', t.title, 'Term begins', t.startDate);
  }
  return rows.sort((a, b) => endOf(a.at) - endOf(b.at)).slice(0, limit);
}

/** One row per document from a raw read: the draft's words win, `onSite` says if it is published. */
export function latest<T extends { _id: string }>(rows: T[]): (T & { onSite: boolean })[] {
  const ids = rows.map((r) => r._id);
  const live = new Set(ids.filter((id) => !id.startsWith('drafts.')));
  const drafted = new Set(ids.filter((id) => id.startsWith('drafts.')).map(bare));
  return rows
    .filter((r) => r._id.startsWith('drafts.') || !drafted.has(r._id))
    .map((r) => ({ ...r, _id: bare(r._id), onSite: live.has(bare(r._id)) }));
}
