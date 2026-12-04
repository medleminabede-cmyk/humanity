import { roomIds } from '../data/exhibitions';
import type { Locale, RoomId, ThemePreference } from '../types';

/** The only module that touches localStorage. */
export const STORAGE_KEY = 'humanity2046.passport.v1';
export const THEME_KEY = 'humanity2046.theme.v1';
export const LOCALE_KEY = 'humanity2046.locale.v1';

export type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem'>;

const THEME_VALUES: readonly ThemePreference[] = ['light', 'dark', 'system'];
const LOCALE_VALUES: readonly Locale[] = ['en', 'fr', 'ar'];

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

export function loadTheme(storage?: KeyValueStorage): ThemePreference {
  try {
    const value = (storage ?? window.localStorage).getItem(THEME_KEY);
    return (THEME_VALUES as readonly string[]).includes(value ?? '') ? (value as ThemePreference) : 'system';
  } catch {
    return 'system';
  }
}

export function saveTheme(theme: ThemePreference, storage?: KeyValueStorage): boolean {
  try {
    (storage ?? window.localStorage).setItem(THEME_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function loadLocale(storage?: KeyValueStorage): Locale {
  try {
    const value = (storage ?? window.localStorage).getItem(LOCALE_KEY);
    return (LOCALE_VALUES as readonly string[]).includes(value ?? '') ? (value as Locale) : 'en';
  } catch {
    return 'en';
  }
}

export function saveLocale(locale: Locale, storage?: KeyValueStorage): boolean {
  try {
    (storage ?? window.localStorage).setItem(LOCALE_KEY, locale);
    return true;
  } catch {
    return false;
  }
}
