import { PageHeader } from '../../components/PageHeader';
import { Timeline } from '../../components/Timeline/Timeline';
import { useLocale } from '../../hooks/useLocale';
import { periods } from '../../data/timeline';
import type { Period } from '../../types';
import { getPeriodItems } from '../../utils/museum';

const label = (period: Period) => period.id.replace('-', '–');

export function TimelinePage({ period }: { period: Period }) {
  const { t } = useLocale();
  const items = getPeriodItems(period);
  return (
    <>
      <PageHeader title={t('timeline.title')} lead={t('timeline.lead')} />
      <nav className="periods" aria-label={t('timeline.periodsLabel')}>
        {periods.map((p) => (
          <a key={p.id} className="btn btn-ghost" href={`#/timeline/${p.id}`} aria-current={p.id === period.id ? 'true' : undefined}>
            {label(p)}
          </a>
        ))}
      </nav>
      {items.some((item) => item.status === 'fictional') && (
        <p className="notice">{t('timeline.fictionalNotice')}</p>
      )}
      <h2>{label(period)}</h2>
      <Timeline items={items} />
    </>
  );
}
