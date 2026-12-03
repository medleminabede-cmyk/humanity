import { describe, it, expect } from 'vitest';
import { inventions } from '../data/inventions.js';
import { PERIODS, findPeriod, getPeriodItems } from '../js/timeline.js';

describe('timeline', () => {
  it('places every exhibit in exactly one period', () => {
    const total = PERIODS.reduce((sum, period) => sum + getPeriodItems(period.id).length, 0);
    expect(total).toBe(inventions.length);
  });

  it('returns items inside the period, oldest first', () => {
    const years = getPeriodItems('2016-2025').map((item) => item.year);
    expect(years.every((year) => year >= 2016 && year <= 2025)).toBe(true);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });

  it('shows only fiction after 2036 and handles unknown periods', () => {
    expect(getPeriodItems('2036-2046').every((item) => item.status === 'fictional')).toBe(true);
    expect(findPeriod('1900-1910')).toBeNull();
    expect(getPeriodItems('1900-1910')).toEqual([]);
  });
});
