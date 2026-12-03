import { useState } from 'react';
import { InventionGrid } from '../../components/InventionCard/InventionGrid';
import { PageHeader } from '../../components/PageHeader';
import { inventions } from '../../data/inventions';
import { defaultCriteria, queryCollection, type Criteria } from '../../utils/search';
import { Filters } from './Filters';

// Remembered while the app is open, so that "back to the collection" restores the filters.
let remembered: Criteria = defaultCriteria;

export function Collection() {
  const [criteria, setCriteria] = useState(remembered);
  const apply = (next: Criteria) => {
    remembered = next;
    setCriteria(next);
  };
  const found = queryCollection(inventions, criteria);
  return (
    <>
      <PageHeader title="Invention collection" lead="Search, filter and sort every exhibit." />
      <Filters criteria={criteria} onChange={(changes) => apply({ ...criteria, ...changes })} />
      <button type="button" className="btn btn-ghost" onClick={() => apply(defaultCriteria)}>Clear filters</button>
      <p role="status" className="meta">
        {found.length === 0 ? 'No exhibit matches these filters.' : `${found.length} exhibit${found.length > 1 ? 's' : ''}`}
      </p>
      <InventionGrid items={found} />
    </>
  );
}
