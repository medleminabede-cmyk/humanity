import { rooms, findRoom } from '../data/exhibitions.js';
import { inventions } from '../data/inventions.js';
import { el, image, link, badge, pageHeader } from './dom.js';
import { inventionCard } from './museum.js';
import { queryCollection, SORTS, MAX_QUERY_LENGTH } from './search.js';

export const defaultCriteria = () => ({ query: '', room: '', status: '', from: '', to: '', sort: 'year-asc' });

export const findInvention = (id) => inventions.find((item) => item.id === id) ?? null;

// Kept while the app is open so that "back to collection" restores the filters.
let criteria = defaultCriteria();

function field(label, control) {
  return el('label', { class: 'field' }, label, control);
}

function select(name, options, update) {
  const node = el('select', { name }, options.map(([value, text]) => el('option', { value }, text)));
  node.value = criteria[name];
  node.addEventListener('change', () => update(name, node.value));
  return node;
}

export function renderCollection(container) {
  const results = el('ul', { class: 'grid' });
  const count = el('p', { role: 'status', class: 'meta' });
  const refresh = () => {
    const found = queryCollection(inventions, criteria);
    results.replaceChildren(...found.map(inventionCard));
    count.textContent = found.length === 0
      ? 'No exhibit matches these filters.'
      : `${found.length} exhibit${found.length > 1 ? 's' : ''}`;
  };
  const update = (name, value) => {
    criteria = { ...criteria, [name]: value };
    refresh();
  };

  const search = el('input', { type: 'search', name: 'query', maxlength: MAX_QUERY_LENGTH, autocomplete: 'off', placeholder: 'Name, inventor, year…' });
  search.value = criteria.query;
  search.addEventListener('input', () => update('query', search.value));

  const years = [...new Set(inventions.map((item) => item.year))].sort((a, b) => a - b).map((y) => [String(y), String(y)]);
  const filters = el('div', { class: 'filters', role: 'search' },
    field('Search', search),
    field('Category', select('room', [['', 'All categories'], ...rooms.map((r) => [r.id, r.short])], update)),
    field('Status', select('status', [['', 'All'], ['historical', 'Historical'], ['fictional', 'Fictional']], update)),
    field('From year', select('from', [['', 'Any'], ...years], update)),
    field('To year', select('to', [['', 'Any'], ...years], update)),
    field('Sort by', select('sort', Object.entries(SORTS).map(([key, s]) => [key, s.label]), update)));
  const clear = el('button', { type: 'button', class: 'btn btn-ghost', onClick: () => {
    criteria = defaultCriteria();
    renderCollection(container);
  } }, 'Clear filters');

  refresh();
  container.replaceChildren(pageHeader('Invention collection', 'Search, filter and sort every exhibit.'), filters, clear, count, results);
}

/** Detailed view of one exhibit. Returns false for an unknown id. */
export function renderInvention(container, id) {
  const item = findInvention(id);
  if (!item) return false;
  const section = (title, text) => [el('h3', {}, title), el('p', {}, text)];
  container.replaceChildren(
    pageHeader(item.name),
    el('div', { class: 'detail' },
      image(item.id, `Illustration of ${item.name}`),
      el('div', {},
        badge(item.status),
        item.status === 'fictional'
          ? el('p', { class: 'notice' }, 'This is an imagined scenario. It has not happened and is not a forecast.')
          : null,
        el('p', { class: 'meta' }, `${item.year} · ${findRoom(item.room).name} · ${item.creator}`),
        ...section('Description', item.description),
        ...section(item.status === 'fictional' ? 'Context of the scenario' : 'Historical context', item.context),
        ...section('Impact on humanity', item.impact))),
    el('div', { class: 'actions' },
      link('#/collection', '← Back to the collection', 'btn btn-ghost'),
      link(`#/room/${item.room}`, 'Visit the room', 'btn')));
  return true;
}
