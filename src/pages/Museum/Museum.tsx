import { RoomCard } from '../../components/MuseumRoom/RoomCard';
import { PageHeader } from '../../components/PageHeader';
import { rooms } from '../../data/exhibitions';
import { useLocale } from '../../hooks/useLocale';

export function Museum() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader title={t('museum.title')} lead={t('museum.lead')} />
      <ul className="grid">{rooms.map((room) => <RoomCard key={room.id} room={room} />)}</ul>
    </>
  );
}
