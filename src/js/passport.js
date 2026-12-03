import { rooms, roomIds } from '../data/exhibitions.js';
import { el, button, link, pageHeader } from './dom.js';
import { readJson, writeJson } from './storage.js';

export const STORAGE_KEY = 'humanity2046.passport.v1';
export const TITLE = 'TIME TRAVELER – HUMANITY 2046';

/** Keeps only known room ids, without duplicates, whatever was stored. */
export function sanitizeVisited(data) {
  if (!Array.isArray(data)) return [];
  return roomIds.filter((id) => data.includes(id));
}

export const loadVisited = (storage) => sanitizeVisited(readJson(STORAGE_KEY, storage));

/** Stamps a room and returns the new list of visited rooms. */
export function stampRoom(roomId, storage) {
  const visited = sanitizeVisited([...loadVisited(storage), roomId]);
  writeJson(STORAGE_KEY, visited, storage);
  return visited;
}

export const resetPassport = (storage) => writeJson(STORAGE_KEY, [], storage);

export function getProgress(visited) {
  const count = sanitizeVisited(visited).length;
  return { count, total: roomIds.length, complete: count === roomIds.length };
}

export function renderPassport(container, storage) {
  const visited = loadVisited(storage);
  const { count, total, complete } = getProgress(visited);
  const stamps = rooms.map((room) => {
    const earned = visited.includes(room.id);
    return el('li', { class: earned ? 'stamp earned' : 'stamp' },
      el('div', { class: 'stamp-icon', 'aria-hidden': 'true' }, room.icon),
      el('h3', {}, room.short),
      el('p', {}, earned ? 'Stamped' : 'Not visited yet'),
      link(`#/room/${room.id}`, `Visit ${room.short}`));
  });
  const reset = button('Reset passport', () => {
    resetPassport(storage);
    renderPassport(container, storage);
  }, 'btn btn-ghost');

  container.replaceChildren(
    pageHeader('Digital passport', 'Enter each room to collect its stamp.'),
    el('p', {}, `${count} of ${total} rooms visited`),
    el('progress', { max: total, value: count, 'aria-label': 'Rooms visited' }),
    ...(complete ? [el('p', { class: 'title-unlocked', role: 'status' }, `🏆 ${TITLE}`)] : []),
    el('ul', { class: 'grid' }, stamps),
    el('div', { class: 'actions' }, reset),
  );
}
