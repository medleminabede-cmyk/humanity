import { useEffect } from 'react';
import { InventionGrid } from '../../components/InventionCard/InventionGrid';
import { PageHeader } from '../../components/PageHeader';
import { usePassport } from '../../hooks/usePassport';
import { getProgress } from '../../services/storageService';
import type { Room } from '../../types';
import { getRoomExhibits } from '../../utils/museum';

export function RoomPage({ room }: { room: Room }) {
  const { visited, stamp } = usePassport();
  useEffect(() => stamp(room.id), [room.id, stamp]);
  const { count, total } = getProgress(visited);
  const exhibits = getRoomExhibits(room.id);
  return (
    <>
      <PageHeader title={`${room.icon} ${room.name}`} lead={room.description} />
      <p className="notice">{`Passport stamped: ${count} of ${total} rooms. `}<a href="#/passport">View passport</a></p>
      <h2>Achievements</h2>
      <InventionGrid items={exhibits.filter((item) => item.status === 'historical')} />
      <h2>Imagined futures (fiction)</h2>
      <InventionGrid items={exhibits.filter((item) => item.status === 'fictional')} />
      <div className="actions"><a className="btn btn-ghost" href="#/museum">← All rooms</a></div>
    </>
  );
}
