import type { Invention } from '../../types';
import { Image } from '../Image';
import { StatusBadge } from '../StatusBadge';

export function InventionCard({ invention }: { invention: Invention }) {
  return (
    <li className="card">
      <Image name={invention.id} alt="" />
      <div className="card-body">
        <StatusBadge status={invention.status} />
        <h3>{invention.name}</h3>
        <p className="meta">{`${invention.year} · ${invention.creator}`}</p>
        <p>{invention.description}</p>
        <a className="btn btn-ghost" href={`#/invention/${invention.id}`} aria-label={`Details: ${invention.name}`}>
          Details
        </a>
      </div>
    </li>
  );
}
