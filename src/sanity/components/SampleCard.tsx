// Safe to edit by hand.
// =============================================================================
// "Still a sample": what the website still labels as an example (2027-01-02)
// =============================================================================
// Lists every published teacher, price, term, meeting time, event and quote that
// still holds the words the site was first filled with, each a link to it. The
// rule is src/lib/sample-content.ts, the same one the website uses, so a row
// leaves this list when its real words are published. Nothing to tick.

import type { SanityClient } from 'sanity';
import { useStudioLink } from '../kit/shared';
import { useQueue } from '../interface/home/useQueue';
import { Skeleton } from '../interface/ui/EmptyState';
import { sampleRows, type SampleRow } from '../../lib/sample-content';

const LIVE = 'archived != true && !(_id in path("drafts.**")) && !(_id in path("versions.**"))';

async function loadSamples(client: SanityClient): Promise<SampleRow[]> {
  const docs = await client.fetch(
    `{
      "teachers": *[_type == "facultyMember" && ${LIVE}]{
        _id, name, "bio": pt::text(bio), humanLine, yearsTeaching,
        degrees, publications, affiliations
      },
      "tiers": *[_type == "pricingTier" && ${LIVE}]{ _id, name, amount, summary, includes },
      "terms": *[_type == "term" && ${LIVE}]{ _id, title, startDate, endDate, registrationDeadline },
      "courses": *[_type == "course" && ${LIVE}]{ _id, title, offerings[]{ schedule } },
      "events": *[_type == "event" && ${LIVE}]{ _id, title, scheduleLabel, start },
      "praise": *[_type == "testimonial" && ${LIVE}]{ _id, quote, name, role, city }
    }`,
    {},
    // Published: what visitors see today.
    { perspective: 'published' },
  );
  return sampleRows(docs);
}

export function SampleCard() {
  const state = useQueue(loadSamples);
  const linkTo = useStudioLink();
  // Nothing left (or no answer): the card has nothing to say.
  if (state.kind === 'failed' || (state.kind === 'ok' && !state.data.length)) return null;
  return (
    <section className="asu-card pa-samples" aria-label="Still a sample">
      <header className="ahm-card__head">
        <h2 className="ahm-card__title">Still a sample</h2>
      </header>
      {state.kind === 'loading' ? (
        <Skeleton lines={3} label="Looking for sample content" />
      ) : (
        <>
          <p className="ahm-calm">
            The website marks these as examples. Type the real words and publish, and the mark goes
            by itself.
          </p>
          <ul className="pa-dates">
            {state.data.map((r) => (
              <li key={r.id}>
                <a className="pa-samples__row" {...linkTo({ doc: r.id, type: r.type })}>
                  <span className="pa-dates__title">{r.title}</span>
                  <span className="pa-dates__what">{r.what}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
