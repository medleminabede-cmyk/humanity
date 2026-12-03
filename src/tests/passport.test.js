import { describe, it, expect } from 'vitest';
import { roomIds } from '../data/exhibitions.js';
import { STORAGE_KEY, sanitizeVisited, loadVisited, stampRoom, resetPassport, getProgress } from '../js/passport.js';
import { memoryStorage, brokenStorage } from './helpers/fake-dom.js';

describe('passport', () => {
  it('stamps each room once and ignores unknown rooms', () => {
    const storage = memoryStorage();
    stampRoom('space', storage);
    stampRoom('space', storage);
    stampRoom('casino', storage);
    expect(loadVisited(storage)).toEqual(['space']);
  });

  it('is complete only after all six rooms', () => {
    expect(getProgress(roomIds.slice(0, 5)).complete).toBe(false);
    expect(getProgress(roomIds)).toEqual({ count: 6, total: 6, complete: true });
  });

  it('survives corrupted or tampered data', () => {
    expect(loadVisited(memoryStorage({ [STORAGE_KEY]: '{not json' }))).toEqual([]);
    expect(loadVisited(memoryStorage({ [STORAGE_KEY]: '{"a":1}' }))).toEqual([]);
    expect(sanitizeVisited(['<img>', 'space', 'space'])).toEqual(['space']);
  });

  it('does not crash when storage is unavailable', () => {
    expect(loadVisited(brokenStorage)).toEqual([]);
    expect(stampRoom('space', brokenStorage)).toEqual(['space']);
    expect(resetPassport(brokenStorage)).toBe(false);
  });
});
