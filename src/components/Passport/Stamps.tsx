import { rooms } from '../../data/exhibitions';
import type { RoomId } from '../../types';

export function Stamps({ visited }: { visited: readonly RoomId[] }) {
  return (
    <ul className="grid">
      {rooms.map((room) => {
        const earned = visited.includes(room.id);
        return (
          <li key={room.id} className={earned ? 'stamp earned' : 'stamp'}>
            <div className="stamp-icon" aria-hidden="true">{room.icon}</div>
            <h3>{room.short}</h3>
            <p>{earned ? 'Stamped' : 'Not visited yet'}</p>
            <a href={`#/room/${room.id}`}>{`Visit ${room.short}`}</a>
          </li>
        );
      })}
    </ul>
  );
}
