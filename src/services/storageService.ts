import { roomIds } from '../data/exhibitions';
import type { RoomId } from '../types';

/** The only module that touches localStorage. */
export const STORAGE_KEY = 'humanity2046.passport.v1';

export type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem'>;

/** Keeps only known room ids, without duplicates, whatever was stored. */
export const sanitizeVisited = (data: unknown): RoomId[] =>
  Array.isArray(data) ? roomIds.filter((id) => data.includes(id)) : [];

export function loadVisited(storage?: KeyValueStorage): RoomId[] {
  try {
    return sanitizeVisited(JSON.parse((storage ?? window.localStorage).getItem(STORAGE_KEY) ?? '[]'));
  } catch {
    return [];
  }
}

export function saveVisited(visited: readonly RoomId[], storage?: KeyValueStorage): boolean {
  try {
    (storage ?? window.localStorage).setItem(STORAGE_KEY, JSON.stringify(sanitizeVisited(visited)));
    return true;
  } catch {
    return false;
  }
}

export function stampRoom(roomId: RoomId, storage?: KeyValueStorage): RoomId[] {
  const visited = sanitizeVisited([...loadVisited(storage), roomId]);
  saveVisited(visited, storage);
  return visited;
}

export function getProgress(visited: readonly RoomId[]) {
  const count = sanitizeVisited(visited).length;
  return { count, total: roomIds.length, complete: count === roomIds.length };
}
