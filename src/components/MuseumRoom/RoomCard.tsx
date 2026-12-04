import { useLocale } from '../../hooks/useLocale';
import type { Room } from '../../types';
import { getRoomExhibits } from '../../utils/museum';
import { Image } from '../Image';

export function RoomCard({ room }: { room: Room }) {
  const { t } = useLocale();
  const featured = getRoomExhibits(room.id).filter((item) => item.status === 'historical').slice(-2);
  return (
    <li className="card">
      <div className="img-wrap"><Image name={`room-${room.id}`} alt={`${room.short} room`} /></div>
      <div className="card-body">
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <p className="meta">{t('card.featured', { names: featured.map((item) => item.name).join(' · ') })}</p>
        <a className="btn" href={`#/room/${room.id}`} aria-label={`${t('card.exploreRoomFor')} ${room.name}`}>{t('card.exploreRoom')}</a>
      </div>
    </li>
  );
}
