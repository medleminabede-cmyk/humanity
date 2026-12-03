import type { Invention } from '../types';

export const MAX_QUERY_LENGTH = 80;

export const SORT_LABELS = {
  'year-asc': 'Year: oldest first',
  'year-desc': 'Year: newest first',
  name: 'Name: A to Z',
} as const;

export type SortKey = keyof typeof SORT_LABELS;

export interface Criteria {
  query: string;
  room: string;
  status: string;
  from: string;
  to: string;
  sort: SortKey;
}

export const defaultCriteria: Criteria = { query: '', room: '', status: '', from: '', to: '', sort: 'year-asc' };

export const normalize = (text: string): string =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

export const sanitizeQuery = (value: string): string => normalize(value.slice(0, MAX_QUERY_LENGTH));

export function searchInventions(items: readonly Invention[], query: string): Invention[] {
  const words = sanitizeQuery(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = normalize(`${item.name} ${item.creator} ${item.description} ${item.year}`);
    return words.every((word) => haystack.includes(word));
  });
}

const isYear = (value: string): boolean => value !== '' && Number.isInteger(Number(value));

export function filterInventions(items: readonly Invention[], filters: Partial<Criteria>): Invention[] {
  const { room = '', status = '', from = '', to = '' } = filters;
  return items.filter((item) =>
    (!room || item.room === room)
    && (!status || item.status === status)
    && (!isYear(from) || item.year >= Number(from))
    && (!isYear(to) || item.year <= Number(to)));
}

export function sortInventions(items: readonly Invention[], key: SortKey): Invention[] {
  const byName = (a: Invention, b: Invention) => a.name.localeCompare(b.name);
  return [...items].sort((a, b) => {
    if (key === 'name') return byName(a, b);
    const direction = key === 'year-desc' ? -1 : 1;
    return direction * (a.year - b.year) || byName(a, b);
  });
}

export const queryCollection = (items: readonly Invention[], criteria: Criteria): Invention[] =>
  sortInventions(filterInventions(searchInventions(items, criteria.query), criteria), criteria.sort);
