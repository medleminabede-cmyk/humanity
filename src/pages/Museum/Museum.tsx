import { RoomCard } from '../../components/MuseumRoom/RoomCard';
import { PageHeader } from '../../components/PageHeader';
import { rooms } from '../../data/exhibitions';

export function Museum() {
  return (
    <>
      <PageHeader title="Exhibition rooms" lead="Six themes, one story. Choose where to begin." />
      <ul className="grid">{rooms.map((room) => <RoomCard key={room.id} room={room} />)}</ul>
    </>
  );
}
