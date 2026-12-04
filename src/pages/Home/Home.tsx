import { Icon, type IconName } from '../../components/Icon';
import { InventionGrid } from '../../components/InventionCard/InventionGrid';
import { RoomCard } from '../../components/MuseumRoom/RoomCard';
import { rooms } from '../../data/exhibitions';
import { useLocale } from '../../hooks/useLocale';
import { findInvention, getStats } from '../../utils/museum';
import type { Invention } from '../../types';

const featured = ['crispr', 'jwst', 'mrna']
  .map(findInvention)
  .filter((item): item is Invention => item !== null);

export function Home() {
  const { t } = useLocale();
  const stats = getStats();
  const figures: readonly (readonly [IconName, number, string])[] = [
    ['museum', stats.rooms, t('home.statRooms')],
    ['folder', stats.exhibits, t('home.statExhibits')],
    ['check-circle', stats.real, t('home.statReal')],
    ['sparkles', stats.fictional, t('home.statFictional')],
  ];
  return (
    <>
      <section className="hero">
        <p className="eyebrow">{t('home.eyebrow')}</p>
        <h1>HUMANITY 2046</h1>
        <p className="lead">{t('home.lead1')}</p>
        <p className="lead">{t('home.lead2')}</p>
        <div className="actions">
          <a className="btn" href="#/museum">{t('home.exploreMuseum')}</a>
          <a className="btn btn-ghost" href="#/timeline/2036-2046">{t('home.discoverFuture')}</a>
        </div>
      </section>
      <div className="stats">
        {figures.map(([icon, value, label]) => (
          <div className="stat" key={label}>
            <Icon name={icon} size={26} className="stat-icon" />
            <strong>{value}</strong>{label}
          </div>
        ))}
      </div>
      <h2>{t('home.featuredInventions')}</h2>
      <InventionGrid items={featured} />
      <h2>{t('home.exhibitionPreviews')}</h2>
      <ul className="grid">{rooms.slice(0, 3).map((room) => <RoomCard key={room.id} room={room} />)}</ul>
      <div className="actions"><a className="btn" href="#/museum">{t('home.seeAllRooms')}</a></div>
    </>
  );
}
