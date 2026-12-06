// Safe to edit by hand.
// Catalog filter island: a wrapping chip bar above the course grid (edtech
// rethink Phase 1, 2026-12-03; it replaced the left filter rail, which stacked
// above the grid on a phone and cost a full screen before the first course).
// Facets in order: Level, Topic, Format, Teacher, then the term select. It shows
// or hides the server-rendered [data-course-card] elements by toggling the
// shared .is-filtered-out utility (the same pattern the faculty chips use). The
// rule lives in src/lib/course-filter.ts (OR within a facet, AND across facets)
// and is pinned by course-filter.test.ts. Cards stay server-rendered (good for
// SEO + no-JS), so this is pure progressive enhancement; without JS every
// course is visible. The chip look matches FacultyFilter.tsx.

import { useEffect, useRef, useState } from 'react';
import { anyActive, matches, type ActiveFilters } from '@/lib/course-filter';

interface Option {
  slug: string;
  label: string;
  count: number;
}

interface Props {
  levels: Option[];
  topics: Option[];
  formats: Option[];
  teachers: Option[];
  terms: { slug: string; label: string }[];
}

/** Past this many teachers the group folds behind a disclosure chip on load. */
const TEACHER_FOLD = 6;

const chipBase =
  'hit-44 relative shrink-0 whitespace-nowrap rounded-[2px] border px-3 py-1 text-xs tracking-[0.1em] uppercase transition-colors';
const chipOn = 'border-primary bg-primary text-primary-foreground';
const chipOff = 'border-border text-foreground/70 hover:border-foreground';

const split = (s: string | undefined) => (s ?? '').split(' ').filter(Boolean);

export default function CourseFilters({ levels, topics, formats, teachers, terms }: Props) {
  const [active, setActive] = useState<ActiveFilters>({
    topics: new Set(),
    teachers: new Set(),
    levels: new Set(),
    formats: new Set(),
    term: '',
  });
  const [teachersOpen, setTeachersOpen] = useState(teachers.length <= TEACHER_FOLD);
  const rootRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [total, setTotal] = useState<number | null>(null);

  // Phones: each facet row scrolls sideways with its scrollbar hidden, so nothing
  // said there were more chips past the edge (2026-12-06). A row that still has
  // chips beyond its right edge gets data-more, which fades that edge (CSS mask,
  // `.facet-row` in globals.css); scrolled to the end, the fade goes. Rows that
  // wrap (sm and up) never overflow, so they never get it.
  useEffect(() => {
    const rows = Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('[data-facet-row]') ?? [],
    );
    const sync = (row: HTMLElement) =>
      row.toggleAttribute('data-more', row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
    const onScroll = (e: Event) => sync(e.currentTarget as HTMLElement);
    const onResize = () => rows.forEach(sync);
    rows.forEach((row) => {
      sync(row);
      row.addEventListener('scroll', onScroll, { passive: true });
    });
    window.addEventListener('resize', onResize);
    return () => {
      rows.forEach((row) => row.removeEventListener('scroll', onScroll));
      window.removeEventListener('resize', onResize);
    };
  }, [teachersOpen]);

  useEffect(() => {
    // Scoped to the catalog grid: the page's "Start here" rail uses the same card,
    // and counting or hiding those too made the count read 10 of 10 for 8 courses.
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>('[data-course-grid] [data-course-card]'),
    );
    setTotal(cards.length);
    let visible = 0;
    for (const card of cards) {
      const ok = matches(
        {
          topics: split(card.dataset.topics),
          teachers: split(card.dataset.teachers),
          term: card.dataset.term ?? '',
          level: card.dataset.level ?? '',
          format: card.dataset.format ?? '',
        },
        active,
      );
      card.classList.toggle('is-filtered-out', !ok);
      if (ok) visible++;
    }
    setShown(visible);
    // The "no courses match those filters" note is only meaningful when there
    // are cards to filter. With an empty catalog the server already renders
    // "the catalog is being prepared"; unhiding this too stacked a second
    // empty state under it after hydration, an 80px layout shift on mobile
    // that showed up as CLS in the (empty-content) Lighthouse gate.
    const empty = document.querySelector<HTMLElement>('[data-course-empty]');
    if (empty) empty.hidden = cards.length === 0 || visible !== 0;
  }, [active]);

  type SetKey = 'topics' | 'teachers' | 'levels' | 'formats';
  function toggle(key: SetKey, slug: string) {
    const next = new Set(active[key]);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    setActive({ ...active, [key]: next });
  }

  function reset() {
    setActive({
      topics: new Set(),
      teachers: new Set(),
      levels: new Set(),
      formats: new Set(),
      term: '',
    });
    // The Clear button removes itself, so hand focus to the first chip rather
    // than dropping it on <body>.
    rootRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
  }

  // A facet with a single option filters nothing (every course shares it), so
  // it is left out, the same way an option with no courses is.
  const groups: { key: SetKey; label: string; options: Option[] }[] = [
    { key: 'levels' as const, label: 'Level', options: levels },
    { key: 'topics' as const, label: 'Topic', options: topics },
    { key: 'formats' as const, label: 'Format', options: formats },
    { key: 'teachers' as const, label: 'Teacher', options: teachers },
  ].filter((g) => g.options.length > 1);

  return (
    <section ref={rootRef} aria-label="Filter courses" className="text-foreground">
      <div className="flex flex-col gap-y-3 lg:flex-row lg:flex-wrap lg:gap-x-10 lg:gap-y-4">
        {groups.map((g) => {
          const folded = g.key === 'teachers' && !teachersOpen;
          return (
            <div
              key={g.key}
              role="group"
              aria-labelledby={`facet-${g.key}`}
              // Phones: one row per facet that scrolls sideways, so four facets cost about
              // four lines instead of most of the screen. sm and up: rows wrap.
              data-facet-row
              className="facet-row -my-1 flex [scrollbar-width:none] items-center gap-x-2 gap-y-3 overflow-x-auto py-1 sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
            >
              <span
                id={`facet-${g.key}`}
                className="mr-1 w-16 shrink-0 text-xs tracking-eyebrow text-foreground/80 uppercase sm:w-auto"
              >
                {g.label}
              </span>
              {folded ? (
                <button
                  type="button"
                  onClick={() => setTeachersOpen(true)}
                  aria-expanded={false}
                  className={`${chipBase} ${active.teachers.size > 0 ? chipOn : chipOff}`}
                >
                  {active.teachers.size > 0
                    ? `${active.teachers.size} chosen`
                    : `Show all ${g.options.length}`}
                </button>
              ) : (
                g.options.map((o) => {
                  const on = active[g.key].has(o.slug);
                  return (
                    <button
                      key={o.slug}
                      type="button"
                      onClick={() => toggle(g.key, o.slug)}
                      aria-pressed={on}
                      className={`${chipBase} ${on ? chipOn : chipOff}`}
                    >
                      {o.label}
                      {/* muted, NOT text-secondary: Cloister Stone as small text
                          fails AA (axe, tests/a11y.spec.ts, 2026-08-25). */}
                      <span className={on ? 'ml-1.5 opacity-80' : 'ml-1.5 text-muted-foreground'}>
                        {o.count}
                      </span>
                      {/* A chosen chip shows a ✕, so it reads as "tap to remove"
                          (aria-pressed already tells a screen reader). */}
                      {on && (
                        <span className="ml-1.5" aria-hidden="true">
                          &times;
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border-soft pt-4">
        {terms.length > 0 && (
          <label className="flex items-center gap-3 text-xs tracking-eyebrow text-foreground/80 uppercase">
            Term
            <select
              value={active.term}
              onChange={(e) => setActive({ ...active, term: e.target.value })}
              className="min-h-[44px] rounded-[2px] border border-border bg-card px-3 py-2 text-sm tracking-normal text-foreground normal-case"
            >
              <option value="">All upcoming terms</option>
              {terms.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        )}
        <span className="text-sm text-foreground/70" aria-live="polite">
          {shown != null && total != null ? (
            <>
              <span className="font-medium text-foreground">{shown}</span> of {total} courses
            </>
          ) : (
            <>&nbsp;</>
          )}
        </span>
        {anyActive(active) && (
          <button type="button" onClick={reset} className={`${chipBase} ${chipOff}`}>
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
