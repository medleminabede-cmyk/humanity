import { describe, it, expect } from 'vitest';
import {
  MAX_QUERY_LENGTH, normalize, sanitizeQuery, searchInventions, filterInventions, sortInventions, queryCollection,
} from '../js/search.js';

const items = [
  { name: 'Beta Télescope', creator: 'ESA', description: 'stars', year: 2021, room: 'space', status: 'historical' },
  { name: 'Alpha Vaccine', creator: 'Lab', description: 'health', year: 2020, room: 'medicine', status: 'historical' },
  { name: 'Gamma Village', creator: 'Moon (fictional)', description: 'stars', year: 2034, room: 'space', status: 'fictional' },
];
const names = (list) => list.map((item) => item.name.split(' ')[0]);

describe('search', () => {
  it('ignores case and accents', () => {
    expect(normalize('  Télescope ')).toBe('telescope');
    expect(names(searchInventions(items, 'TELESCOPE'))).toEqual(['Beta']);
  });

  it('requires every word and returns all for an empty query', () => {
    expect(searchInventions(items, 'stars 2034')).toHaveLength(1);
    expect(searchInventions(items, '')).toHaveLength(3);
  });

  it('validates the input', () => {
    expect(sanitizeQuery(42)).toBe('');
    expect(sanitizeQuery('a'.repeat(500))).toHaveLength(MAX_QUERY_LENGTH);
    expect(searchInventions(items, '<script>')).toHaveLength(0);
  });
});

describe('filtering and sorting', () => {
  it('filters by room, status and year range', () => {
    expect(names(filterInventions(items, { room: 'space', status: 'historical' }))).toEqual(['Beta']);
    expect(names(filterInventions(items, { from: '2021', to: '2030' }))).toEqual(['Beta']);
    expect(filterInventions(items, { from: 'abc' })).toHaveLength(3);
    expect(filterInventions(items)).toHaveLength(3);
  });

  it('sorts without changing the original list', () => {
    expect(names(sortInventions(items, 'year-desc'))).toEqual(['Gamma', 'Beta', 'Alpha']);
    expect(names(sortInventions(items, 'name'))).toEqual(['Alpha', 'Beta', 'Gamma']);
    expect(names(sortInventions(items, 'bogus'))).toEqual(['Alpha', 'Beta', 'Gamma']);
    expect(items[0].name).toBe('Beta Télescope');
  });

  it('combines search, filters and sort', () => {
    expect(names(queryCollection(items, { query: 'stars', sort: 'year-desc' }))).toEqual(['Gamma', 'Beta']);
  });
});
