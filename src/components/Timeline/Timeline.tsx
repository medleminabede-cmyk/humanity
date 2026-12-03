import type { Invention } from '../../types';
import { StatusBadge } from '../StatusBadge';

export function Timeline({ items }: { items: readonly Invention[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.id} className={item.status}>
          <p className="meta">{item.year}</p>
          <h3><a href={`#/invention/${item.id}`}>{item.name}</a></h3>
          <StatusBadge status={item.status} />
          <p>{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
