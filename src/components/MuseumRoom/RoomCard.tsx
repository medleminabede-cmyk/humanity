import type { Room } from '../../types';
import { getRoomExhibits } from '../../utils/museum';
import { Image } from '../Image';

export function RoomCard({ room }: { room: Room }) {
  const featured = getRoomExhibits(room.id).filter((item) => item.status === 'historical').slice(-2);
  return (
    <li className="card">
      <Image name={`room-${room.id}`} alt={`Illustration for the ${room.short} room`} />
      <div className="card-body">
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <p className="meta">{`Featured: ${featured.map((item) => item.name).join(' · ')}`}</p>
        <a className="btn" href={`#/room/${room.id}`} aria-label={`Explore the room: ${room.name}`}>Explore the room</a>
      </div>
    </li>
  );
}
