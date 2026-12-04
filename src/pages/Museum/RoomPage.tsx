import { useEffect } from 'react';
import { Icon } from '../../components/Icon';
import { InventionGrid } from '../../components/InventionCard/InventionGrid';
import { PageHeader } from '../../components/PageHeader';
import { useLocale } from '../../hooks/useLocale';
import { usePassport } from '../../hooks/usePassport';
import { getProgress } from '../../services/storageService';
import type { Room } from '../../types';
import { getRoomExhibits } from '../../utils/museum';

export function RoomPage({ room }: { room: Room }) {
  const { visited, stamp } = usePassport();
  const { t } = useLocale();
  useEffect(() => stamp(room.id), [room.id, stamp]);
  const { count, total } = getProgress(visited);
  const exhibits = getRoomExhibits(room.id);
  return (
    <>
      <PageHeader title={room.name} lead={room.description} icon={room.id} />
      <p className="notice">{t('room.stamped', { count, total })}<a href="#/passport">{t('room.viewPassport')}</a></p>
      <h2>{t('room.achievements')}</h2>
      <InventionGrid items={exhibits.filter((item) => item.status === 'historical')} />
      <h2>{t('room.imaginedFutures')}</h2>
      <InventionGrid items={exhibits.filter((item) => item.status === 'fictional')} />
      <div className="actions">
        <a className="btn btn-ghost" href="#/museum"><Icon name="chevron-start" className="icon-start" />{t('room.allRooms')}</a>
      </div>
    </>
  );
}
