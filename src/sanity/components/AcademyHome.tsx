// Safe to edit by hand
// =============================================================================
// The Academy's own cards on the Studio's Home
// =============================================================================
// TermCard      the term the school is working on, set like a contents page
// ComingUpCard  what has a day ahead of it: events, notices coming down, "Apply by"
//
// The rules are in src/lib/studio-term.ts (tested), the look in
// src/sanity/studioInterface.css, the design in docs/agent/studio-design.md.
// Read only: both cards open the thing to change, neither writes.
// =============================================================================
import { useMemo, useState } from 'react';
import type { SanityClient } from 'sanity';
import { useStudioLink } from '../kit/shared';
import { useQueue } from '../interface/home/useQueue';
import { Skeleton } from '../interface/ui/EmptyState';
import {
  comingRows,
  latest,
  localDay,
  pickTerm,
  seatsOf,
  shortDay,
  splitTermTitle,
  termLine,
  type ComingInput,
  type TermCourseRow,
  type TermRow,
} from '../../lib/studio-term';

const RAW = { perspective: 'raw' } as const;
const NOT_ARCHIVED = 'archived != true && !(_id in path("versions.**"))';
const TERM_FIELDS =
  '_id, title, startDate, endDate, registrationOpens, registrationDeadline, status';

// -----------------------------------------------------------------------------
// The term
// -----------------------------------------------------------------------------

type CourseRow = TermCourseRow & { onSite: boolean };

async function loadTerm(
  client: SanityClient,
): Promise<{ term: TermRow | null; courses: CourseRow[] }> {
  const terms = await client.fetch<TermRow[]>(
    `*[_type == "term" && ${NOT_ARCHIVED}]{ ${TERM_FIELDS} }`,
    {},
    RAW,
  );
  const term = pickTerm(latest(terms), localDay(new Date()));
  if (!term) return { term: null, courses: [] };
  const courses = await client.fetch<(TermCourseRow & { termIds?: string[] | null })[]>(
    `*[_type == "course" && ${NOT_ARCHIVED}]{
      _id, title, courseCode, seatsNow,
      "termIds": offerings[].term._ref,
      "offering": offerings[term._ref == $term][0].status
    }`,
    { term: term._id },
    RAW,
  );
  // Filtered after the drafts win, so a course just taken off the term is not listed from its live copy.
  return {
    term,
    courses: latest(courses)
      .filter((c) => c.termIds?.includes(term._id))
      .sort((a, b) => (a.courseCode || a.title || '').localeCompare(b.courseCode || b.title || '')),
  };
}

export function TermCard() {
  const state = useQueue(loadTerm);
  const linkTo = useStudioLink();
  const [open, setOpen] = useState(false);

  if (state.kind === 'failed') return null;
  if (state.kind === 'loading')
    return (
      <section className="asu-card pa-term" data-tour="home-term" aria-label="This term">
        <Skeleton lines={3} label="Reading the term" />
      </section>
    );

  const { term, courses } = state.data;
  if (!term)
    return (
      <section className="asu-card pa-term" data-tour="home-term" aria-label="This term">
        <h2 className="pa-term__name">No term is set up yet</h2>
        <p className="pa-term__line">
          The checklist takes you through the dates, the courses and the rates, in order.
        </p>
        <a className="pa-term__button" {...linkTo({ tool: 'term-setup' })}>
          Open a new term
        </a>
      </section>
    );

  const [name, year] = splitTermTitle(term.title || 'The next term');
  return (
    <section
      className="asu-card pa-term"
      data-tour="home-term"
      data-open={open || undefined}
      aria-label={term.title ?? 'This term'}
    >
      <header className="pa-term__head">
        <h2 className="pa-term__name">
          <a {...linkTo({ doc: term._id, type: 'term' })}>
            {name}
            {year ? <em>{` ${year}`}</em> : null}
          </a>
        </h2>
        <p className="pa-term__line">{termLine(term, localDay(new Date()))}</p>
      </header>
      {courses.length ? (
        <>
          <button
            type="button"
            className="pa-term__fold"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open
              ? 'Hide the courses'
              : `See the ${courses.length === 1 ? 'course' : `${courses.length} courses`}`}
          </button>
          <ol className="pa-term__list">
            {courses.map((c) => {
              const seats = seatsOf(c);
              return (
                <li key={c._id}>
                  <a className="pa-term__row" {...linkTo({ doc: c._id, type: 'course' })}>
                    <span className="pa-term__code">{c.courseCode}</span>
                    <span className="pa-term__title">{c.title || 'Untitled course'}</span>
                    <span className="pa-term__dots" aria-hidden />
                    <span className="pa-term__seats" data-tone={c.onSite ? seats.tone : 'quiet'}>
                      {c.onSite ? seats.word : 'Draft'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </>
      ) : (
        <p className="pa-term__line">
          No course points at this term yet.{' '}
          <a {...linkTo({ pane: 'catalog;course' })}>Open Courses</a> and add it under Offerings.
        </p>
      )}
    </section>
  );
}

// -----------------------------------------------------------------------------
// Coming up
// -----------------------------------------------------------------------------

async function loadComing(client: SanityClient): Promise<ComingInput> {
  const now = new Date().toISOString();
  const raw = await client.fetch<ComingInput>(
    `{
      "events": *[_type == "event" && ${NOT_ARCHIVED} && start > $now]{ _id, title, start },
      "notices": *[_type == "announcement" && ${NOT_ARCHIVED} && enabled == true && endDate > $now]{
        _id, message, endDate
      },
      "scheduled": *[defined(publishAt) && publishAt > $now && _id in path("drafts.**")]{
        _id, _type, publishAt, "name": coalesce(title, name, message)
      },
      "terms": *[_type == "term" && ${NOT_ARCHIVED}]{ ${TERM_FIELDS} }
    }`,
    { now },
    RAW,
  );
  return {
    events: latest(raw.events),
    notices: latest(raw.notices),
    scheduled: raw.scheduled,
    terms: latest(raw.terms),
  };
}

const dayOf = (at: string) =>
  at.length === 10
    ? shortDay(at)
    : new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export function ComingUpCard() {
  const state = useQueue(loadComing);
  const linkTo = useStudioLink();
  const rows = useMemo(
    () => (state.kind === 'ok' ? comingRows(state.data, new Date()) : []),
    [state],
  );
  if (state.kind === 'failed') return null;
  return (
    <section className="asu-card ahm-coming" data-tour="home-coming-up" aria-label="Coming up">
      <header className="ahm-card__head">
        <h2 className="ahm-card__title">Coming up</h2>
      </header>
      {state.kind === 'loading' ? (
        <Skeleton lines={3} label="Reading the dates" />
      ) : rows.length ? (
        <ul className="pa-dates">
          {rows.map((r) => (
            <li key={r.key}>
              <a className="pa-dates__row" {...linkTo({ doc: r.id, type: r.type })}>
                <time className="pa-dates__day" dateTime={r.at}>
                  {dayOf(r.at)}
                </time>
                <span className="pa-dates__words">
                  <span className="pa-dates__title">{r.title}</span>
                  <span className="pa-dates__what">{r.what}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ahm-calm">
          Nothing has a date ahead of it. Events, notices that come down by themselves and term
          dates show here.
        </p>
      )}
    </section>
  );
}
