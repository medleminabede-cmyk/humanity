import { InventionGrid } from '../../components/InventionCard/InventionGrid';
import { RoomCard } from '../../components/MuseumRoom/RoomCard';
import { rooms } from '../../data/exhibitions';
import { findInvention, getStats } from '../../utils/museum';
import type { Invention } from '../../types';

const featured = ['crispr', 'jwst', 'mrna']
  .map(findInvention)
  .filter((item): item is Invention => item !== null);

export function Home() {
  const stats = getStats();
  const figures = [
    [stats.rooms, 'exhibition rooms'],
    [stats.exhibits, 'exhibits'],
    [stats.real, 'real achievements'],
    [stats.fictional, 'fictional scenarios'],
  ] as const;
  return (
    <>
      <section className="hero">
        <p className="eyebrow">The Museum of Human Achievements</p>
        <h1>HUMANITY 2046</h1>
        <p className="lead">Discover yesterday&apos;s achievements, explore today&apos;s innovations, imagine tomorrow&apos;s world.</p>
        <p className="lead">You leave 2026, travel to 2046, and return to share what you saw. Real achievements and imagined futures are always labelled.</p>
        <div className="actions">
          <a className="btn" href="#/museum">Explore Museum</a>
          <a className="btn btn-ghost" href="#/timeline/2036-2046">Discover the Future</a>
        </div>
      </section>
      <div className="stats">
        {figures.map(([value, label]) => (
          <div className="stat" key={label}><strong>{value}</strong>{label}</div>
        ))}
      </div>
      <h2>Featured inventions</h2>
      <InventionGrid items={featured} />
      <h2>Exhibition previews</h2>
      <ul className="grid">{rooms.slice(0, 3).map((room) => <RoomCard key={room.id} room={room} />)}</ul>
      <div className="actions"><a className="btn" href="#/museum">See all six rooms</a></div>
    </>
  );
}
