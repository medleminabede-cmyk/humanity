import { Icon } from '../Icon';
import { useLocale } from '../../hooks/useLocale';
import { rooms } from '../../data/exhibitions';
import type { RoomId } from '../../types';

export function Stamps({ visited }: { visited: readonly RoomId[] }) {
  const { t } = useLocale();
  return (
    <ul className="grid">
      {rooms.map((room) => {
        const earned = visited.includes(room.id);
        return (
          <li key={room.id} className={earned ? 'stamp earned' : 'stamp'}>
            <div className="stamp-icon"><Icon name={room.id} size={40} /></div>
            <h3>{room.short}</h3>
            <p>{earned ? t('stamps.stamped') : t('stamps.notVisited')}</p>
            <a href={`#/room/${room.id}`}>{t('stamps.visit', { room: room.short })}</a>
          </li>
        );
      })}
    </ul>
  );
}
