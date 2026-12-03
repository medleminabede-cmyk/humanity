/** Pure search, filter and sort logic for the collection. */
export const MAX_QUERY_LENGTH = 80;

export const normalize = (text) =>
  String(text).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

export const sanitizeQuery = (value) =>
  typeof value === 'string' ? normalize(value.slice(0, MAX_QUERY_LENGTH)) : '';

export function searchInventions(items, query) {
  const words = sanitizeQuery(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = normalize(`${item.name} ${item.creator} ${item.description} ${item.year}`);
    return words.every((word) => haystack.includes(word));
  });
}

const isYear = (value) => value !== '' && value !== null && value !== undefined && Number.isInteger(Number(value));

export function filterInventions(items, { room = '', status = '', from = '', to = '' } = {}) {
  return items.filter((item) =>
    (!room || item.room === room)
    && (!status || item.status === status)
    && (!isYear(from) || item.year >= Number(from))
    && (!isYear(to) || item.year <= Number(to)));
}

export const SORTS = Object.freeze({
  'year-asc': { label: 'Year: oldest first', compare: (a, b) => a.year - b.year || a.name.localeCompare(b.name) },
  'year-desc': { label: 'Year: newest first', compare: (a, b) => b.year - a.year || a.name.localeCompare(b.name) },
  name: { label: 'Name: A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
});

export const sortInventions = (items, key) =>
  [...items].sort((SORTS[key] ?? SORTS['year-asc']).compare);

export const queryCollection = (items, criteria) =>
  sortInventions(filterInventions(searchInventions(items, criteria.query), criteria), criteria.sort);
