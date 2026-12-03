import { PageHeader } from '../../components/PageHeader';
import { Timeline } from '../../components/Timeline/Timeline';
import { periods } from '../../data/timeline';
import type { Period } from '../../types';
import { getPeriodItems } from '../../utils/museum';

const label = (period: Period) => period.id.replace('-', '–');

export function TimelinePage({ period }: { period: Period }) {
  const items = getPeriodItems(period);
  return (
    <>
      <PageHeader title="Time travel timeline" lead="Select a period, from 2006 to 2046." />
      <nav className="periods" aria-label="Periods">
        {periods.map((p) => (
          <a key={p.id} className="btn btn-ghost" href={`#/timeline/${p.id}`} aria-current={p.id === period.id ? 'true' : undefined}>
            {label(p)}
          </a>
        ))}
      </nav>
      {items.some((item) => item.status === 'fictional') && (
        <p className="notice">
          This period contains future scenarios, labelled as fictional. Items labelled REAL have actually happened.
        </p>
      )}
      <h2>{label(period)}</h2>
      <Timeline items={items} />
    </>
  );
}
