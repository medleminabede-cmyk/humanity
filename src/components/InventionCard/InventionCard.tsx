import { useLocale } from '../../hooks/useLocale';
import type { Invention } from '../../types';
import { Image } from '../Image';
import { StatusBadge } from '../StatusBadge';

export function InventionCard({ invention }: { invention: Invention }) {
  const { t } = useLocale();
  return (
    <li className="card">
      <div className="img-wrap"><Image name={invention.id} alt="" /></div>
      <div className="card-body">
        <StatusBadge status={invention.status} />
        <h3>{invention.name}</h3>
        <p className="meta">{`${invention.year} · ${invention.creator}`}</p>
        <p>{invention.description}</p>
        <a className="btn btn-ghost" href={`#/invention/${invention.id}`} aria-label={`${t('card.detailsFor')} ${invention.name}`}>
          {t('card.details')}
        </a>
      </div>
    </li>
  );
}
