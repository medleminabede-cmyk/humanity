import { rooms } from '../data/exhibitions.js';
import { inventions } from '../data/inventions.js';
import { el, link } from './dom.js';
import { getStats, inventionCard, roomCard } from './museum.js';

export const FEATURED = Object.freeze(['crispr', 'jwst', 'mrna']);

export function renderHome(container) {
  const stats = getStats();
  const stat = (value, label) => el('div', { class: 'stat' }, el('strong', {}, String(value)), label);
  container.replaceChildren(
    el('section', { class: 'hero' },
      el('p', { class: 'eyebrow' }, 'The Museum of Human Achievements'),
      el('h1', {}, 'HUMANITY 2046'),
      el('p', { class: 'lead' }, 'Discover yesterday\'s achievements, explore today\'s innovations, imagine tomorrow\'s world.'),
      el('p', { class: 'lead' }, 'You leave 2026, travel to 2046, and return to share what you saw. Real achievements and imagined futures are always labelled.'),
      el('div', { class: 'actions' },
        link('#/museum', 'Explore Museum', 'btn'),
        link('#/timeline/2036-2046', 'Discover the Future', 'btn btn-ghost'))),
    el('div', { class: 'stats' },
      stat(stats.rooms, 'exhibition rooms'),
      stat(stats.exhibits, 'exhibits'),
      stat(stats.historical, 'historical achievements'),
      stat(stats.fictional, 'fictional scenarios')),
    el('h2', {}, 'Featured inventions'),
    el('ul', { class: 'grid' }, FEATURED.map((id) => inventionCard(inventions.find((item) => item.id === id)))),
    el('h2', {}, 'Featured exhibition rooms'),
    el('ul', { class: 'grid' }, rooms.slice(0, 3).map(roomCard)),
    el('div', { class: 'actions' }, link('#/museum', 'See all six rooms', 'btn')));
}
