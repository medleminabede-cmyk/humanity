import { describe, it, expect } from 'vitest';
import { parseRoute, activeSection } from '../js/navigation.js';
import { moveStep, buildTour } from '../js/guided-tour.js';

describe('navigation', () => {
  it('parses known routes', () => {
    expect(parseRoute('')).toEqual({ page: 'home', param: null });
    expect(parseRoute('#/room/space')).toEqual({ page: 'room', param: 'space' });
    expect(parseRoute(undefined).page).toBe('home');
  });

  it('rejects unknown or hostile hashes', () => {
    for (const hash of ['#/admin', '#/room/<script>', '#/room/a/b', '#/constructor', `#/room/${'a'.repeat(60)}`]) {
      expect(parseRoute(hash).page).toBe('notfound');
    }
  });

  it('highlights the parent section', () => {
    expect(activeSection('room')).toBe('museum');
    expect(activeSection('invention')).toBe('collection');
    expect(activeSection('quiz')).toBe('quiz');
  });

  it('keeps tour steps within bounds and visits all rooms', () => {
    expect(moveStep(0, -1, 5)).toBe(0);
    expect(moveStep(4, 1, 5)).toBe(4);
    expect(moveStep(2, 1, 5)).toBe(3);
    expect(new Set(buildTour().map((step) => step.room.id)).size).toBe(6);
  });
});
