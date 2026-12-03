import { rooms, findRoom } from '../data/exhibitions.js';
import { inventions } from '../data/inventions.js';
import { el, image, link, badge, pageHeader } from './dom.js';
import { stampRoom, getProgress } from './passport.js';

export const getRoomExhibits = (roomId, items = inventions) =>
  items.filter((item) => item.room === roomId).sort((a, b) => a.year - b.year);

export function getStats(items = inventions) {
  const historical = items.filter((item) => item.status === 'historical').length;
  return { rooms: rooms.length, exhibits: items.length, historical, fictional: items.length - historical };
}

export const inventionCard = (item) =>
  el('li', { class: 'card' },
    image(item.id, ''),
    el('div', { class: 'card-body' },
      badge(item.status),
      el('h3', {}, item.name),
      el('p', { class: 'meta' }, `${item.year} · ${item.creator}`),
      el('p', {}, item.description),
      el('a', { class: 'btn btn-ghost', href: `#/invention/${item.id}`, 'aria-label': `Details: ${item.name}` }, 'Details')));

export const roomCard = (room) => {
  const featured = getRoomExhibits(room.id).filter((item) => item.status === 'historical').slice(-2);
  return el('li', { class: 'card' },
    image(`room-${room.id}`, `Illustration for the ${room.short} room`),
    el('div', { class: 'card-body' },
      el('h3', {}, room.name),
      el('p', {}, room.description),
      el('p', { class: 'meta' }, `Featured: ${featured.map((item) => item.name).join(' · ')}`),
      link(`#/room/${room.id}`, 'Explore the room', 'btn')));
};

export function renderMuseum(container) {
  container.replaceChildren(
    pageHeader('Exhibition rooms', 'Six themes, one story. Choose where to begin.'),
    el('ul', { class: 'grid' }, rooms.map(roomCard)));
}

/** Renders one room and stamps the passport. Returns false for an unknown room. */
export function renderRoom(container, roomId, storage) {
  const room = findRoom(roomId);
  if (!room) return false;
  const { count, total } = getProgress(stampRoom(room.id, storage));
  const exhibits = getRoomExhibits(room.id);
  const section = (title, status) => [
    el('h2', {}, title),
    el('ul', { class: 'grid' }, exhibits.filter((item) => item.status === status).map(inventionCard)),
  ];
  container.replaceChildren(
    pageHeader(`${room.icon} ${room.name}`, room.description),
    el('p', { class: 'notice' }, `Passport stamped: ${count} of ${total} rooms. `, link('#/passport', 'View passport')),
    ...section('Achievements', 'historical'),
    ...section('Imagined futures (fiction)', 'fictional'),
    el('div', { class: 'actions' }, link('#/museum', '← All rooms', 'btn btn-ghost')));
  return true;
}
