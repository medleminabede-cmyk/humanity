import { useState } from 'react';
import { InventionGrid } from '../../components/InventionCard/InventionGrid';
import { PageHeader } from '../../components/PageHeader';
import { inventions } from '../../data/inventions';
import { useLocale } from '../../hooks/useLocale';
import { defaultCriteria, queryCollection, type Criteria } from '../../utils/search';
import { Filters } from './Filters';

// Remembered while the app is open, so that "back to the collection" restores the filters.
let remembered: Criteria = defaultCriteria;

export function Collection() {
  const { t } = useLocale();
  const [criteria, setCriteria] = useState(remembered);
  const apply = (next: Criteria) => {
    remembered = next;
    setCriteria(next);
  };
  const found = queryCollection(inventions, criteria);
  return (
    <>
      <PageHeader title={t('collection.title')} lead={t('collection.lead')} />
      <div className="toolbar">
        <Filters criteria={criteria} onChange={(changes) => apply({ ...criteria, ...changes })} />
        <div className="toolbar-row">
          <p role="status" className="meta result-count">
            {found.length === 0
              ? t('collection.noMatches')
              : t(found.length > 1 ? 'collection.exhibitPlural' : 'collection.exhibitSingular', { count: found.length })}
          </p>
          <button type="button" className="btn btn-ghost" onClick={() => apply(defaultCriteria)}>{t('collection.clearFilters')}</button>
        </div>
      </div>
      <InventionGrid items={found} />
    </>
  );
}
