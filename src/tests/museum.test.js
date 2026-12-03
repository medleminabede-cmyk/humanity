import { describe, it, expect } from 'vitest';
import { rooms, findRoom } from '../data/exhibitions.js';
import { inventions } from '../data/inventions.js';
import { getRoomExhibits, getStats } from '../js/museum.js';

describe('museum data', () => {
  it('has six rooms, each with real and fictional exhibits', () => {
    expect(rooms).toHaveLength(6);
    for (const room of rooms) {
      const statuses = new Set(getRoomExhibits(room.id).map((item) => item.status));
      expect(statuses.has('historical')).toBe(true);
      expect(statuses.has('fictional')).toBe(true);
    }
  });

  it('gives every invention all required fields and a unique id', () => {
    for (const item of inventions) {
      for (const key of ['id', 'name', 'creator', 'description', 'context', 'impact']) {
        expect(item[key].length).toBeGreaterThan(0);
      }
      expect(findRoom(item.room) === null).toBe(false);
    }
    expect(new Set(inventions.map((item) => item.id)).size).toBe(inventions.length);
  });

  it('never presents a future event as historical', () => {
    for (const item of inventions) {
      if (item.year > 2026) expect(item.status).toBe('fictional');
      if (item.status === 'fictional') expect(item.creator).toContain('(fictional)');
    }
  });

  it('computes statistics from the collection', () => {
    const stats = getStats();
    expect(stats.rooms).toBe(6);
    expect(stats.historical + stats.fictional).toBe(stats.exhibits);
    expect(findRoom('unknown')).toBeNull();
  });
});
