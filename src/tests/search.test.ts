import { describe, expect, it } from 'vitest';
import type { Invention } from '../types';
import {
  MAX_QUERY_LENGTH, defaultCriteria, filterInventions, queryCollection, sanitizeQuery, searchInventions, sortInventions,
} from '../utils/search';

const make = (name: string, year: number, extra: Partial<Invention> = {}): Invention => ({
  id: name.toLowerCase(), name, year, room: 'space', status: 'historical',
  creator: 'Lab', description: 'stars', context: 'c', impact: 'i', ...extra,
});
const items = [make('Béta', 2021), make('Alpha', 2020, { room: 'medicine' }), make('Gamma', 2034, { status: 'fictional' })];
const names = (list: Invention[]) => list.map((item) => item.name);

describe('search and filtering', () => {
  it('ignores case and accents, and requires every word', () => {
    expect(names(searchInventions(items, 'BETA'))).toEqual(['Béta']);
    expect(searchInventions(items, 'stars 2034')).toHaveLength(1);
    expect(searchInventions(items, '')).toHaveLength(3);
  });

  it('validates the input', () => {
    expect(sanitizeQuery('a'.repeat(500))).toHaveLength(MAX_QUERY_LENGTH);
    expect(searchInventions(items, '<script>')).toHaveLength(0);
  });

  it('filters by room, status and years, ignoring invalid years', () => {
    expect(names(filterInventions(items, { room: 'space', status: 'historical' }))).toEqual(['Béta']);
    expect(names(filterInventions(items, { from: '2021', to: '2030' }))).toEqual(['Béta']);
    expect(filterInventions(items, { from: 'abc' })).toHaveLength(3);
  });
});

describe('sorting', () => {
  it('sorts by year or name without changing the input', () => {
    expect(names(sortInventions(items, 'year-asc'))).toEqual(['Alpha', 'Béta', 'Gamma']);
    expect(names(sortInventions(items, 'year-desc'))).toEqual(['Gamma', 'Béta', 'Alpha']);
    expect(names(sortInventions(items, 'name'))).toEqual(['Alpha', 'Béta', 'Gamma']);
    expect(items[0]?.name).toBe('Béta');
    expect(queryCollection(items, { ...defaultCriteria, query: 'stars' })).toHaveLength(3);
  });
});
