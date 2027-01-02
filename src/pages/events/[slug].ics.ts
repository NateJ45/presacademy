// Safe to edit by hand
// =============================================================================
// /events/<slug>.ics: an "Add to calendar" file for a monthly event (2026-12-06)
// =============================================================================
// Prerendered for each recurring event whose schedule label reads as a monthly
// rhythm ("First Tuesday, 7pm"; src/lib/recurrence.ts). One VEVENT with a
// monthly repeat rule, so subscribing once covers every month. Events whose
// label does not parse get no file, and the Events page shows no link for them.
// Cloudflare serves the .ics extension as text/calendar.

import type { APIRoute, GetStaticPaths } from 'astro';
import { getRecurringEvents } from '@/lib/queries';
import { buildIcs, nextDates, parseMonthlyRule, todayIn } from '@/lib/recurrence';
import { site } from '@/data/site';
import { buildableAddress } from '@/lib/web-address';

export const prerender = true;

export const getStaticPaths: GetStaticPaths = async () => {
  const events: any[] = (await getRecurringEvents().catch(() => [])) ?? [];
  return events
    .filter(
      (ev) =>
        !ev.sample && buildableAddress(ev?.slug?.current) && parseMonthlyRule(ev.scheduleLabel),
    )
    .map((ev) => ({ params: { slug: ev.slug.current }, props: { ev } }));
};

export const GET: APIRoute = ({ props }) => {
  const ev = (props as { ev: any }).ev;
  const rule = parseMonthlyRule(ev.scheduleLabel)!;
  const [firstDate] = nextDates(rule, todayIn(site.timeZone), 1);
  const host = new URL(site.url).host;
  const body = buildIcs({
    uid: `${ev.slug.current}@${host}`,
    title: ev.title ?? 'Event',
    rule,
    firstDate,
    timeZone: site.timeZone,
    description: ev.summary ?? null,
    location: ev.location ?? null,
    url: `${site.url}/events/`,
  });
  return new Response(body, {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
