import { describe, expect, it } from 'vitest';
import { roomIds } from '../data/exhibitions';
import {
  STORAGE_KEY, getProgress, loadVisited, sanitizeVisited, saveVisited, stampRoom, type KeyValueStorage,
} from '../services/storageService';

const memory = (initial?: string): KeyValueStorage => {
  const data = new Map<string, string>(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => void data.set(key, value) };
};
const fail = (): never => { throw new Error('unavailable'); };
const broken: KeyValueStorage = { getItem: fail, setItem: fail };

describe('storage service', () => {
  it('stamps each room once and restores it', () => {
    const storage = memory();
    stampRoom('space', storage);
    stampRoom('space', storage);
    expect(loadVisited(storage)).toEqual(['space']);
  });

  it('rejects corrupted or tampered data', () => {
    expect(loadVisited(memory('{not json'))).toEqual([]);
    expect(loadVisited(memory('{"a":1}'))).toEqual([]);
    expect(sanitizeVisited(['<img>', 'space', 'space'])).toEqual(['space']);
  });

  it('does not crash when storage is unavailable', () => {
    expect(loadVisited(broken)).toEqual([]);
    expect(saveVisited(['space'], broken)).toBe(false);
  });
});

describe('passport progress', () => {
  it('is complete only after all six rooms', () => {
    expect(getProgress(roomIds.slice(0, 5)).complete).toBe(false);
    expect(getProgress(roomIds)).toEqual({ count: 6, total: 6, complete: true });
  });
});
