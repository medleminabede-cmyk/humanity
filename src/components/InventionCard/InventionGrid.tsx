import type { Invention } from '../../types';
import { InventionCard } from './InventionCard';

export function InventionGrid({ items }: { items: readonly Invention[] }) {
  return (
    <ul className="grid">
      {items.map((item) => <InventionCard key={item.id} invention={item} />)}
    </ul>
  );
}
