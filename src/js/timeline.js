import { inventions } from '../data/inventions.js';
import { el, link, badge, pageHeader } from './dom.js';

export const PERIODS = Object.freeze([
  { id: '2006-2015', from: 2006, to: 2015 },
  { id: '2016-2025', from: 2016, to: 2025 },
  { id: '2026-2035', from: 2026, to: 2035 },
  { id: '2036-2046', from: 2036, to: 2046 },
]);

export const findPeriod = (id) => PERIODS.find((period) => period.id === id) ?? null;

export const getPeriodItems = (periodId, items = inventions) => {
  const period = findPeriod(periodId);
  if (!period) return [];
  return items
    .filter((item) => item.year >= period.from && item.year <= period.to)
    .sort((a, b) => a.year - b.year);
};

export function renderTimeline(container, periodId) {
  const period = periodId === null ? PERIODS[0] : findPeriod(periodId);
  if (!period) return false;
  const items = getPeriodItems(period.id);
  const label = (p) => p.id.replace('-', '–');
  container.replaceChildren(
    pageHeader('Time travel timeline', 'Select a period, from 2006 to 2046.'),
    el('nav', { class: 'periods', 'aria-label': 'Periods' }, PERIODS.map((p) =>
      el('a', { class: 'btn btn-ghost', href: `#/timeline/${p.id}`, 'aria-current': p.id === period.id ? 'true' : null }, label(p)))),
    items.some((item) => item.status === 'fictional')
      ? el('p', { class: 'notice' }, 'This period contains fictional scenarios. They are imagined, not verified facts.')
      : null,
    el('h2', {}, label(period)),
    el('ol', { class: 'timeline' }, items.map((item) =>
      el('li', { class: item.status },
        el('p', { class: 'meta' }, String(item.year)),
        el('h3', {}, link(`#/invention/${item.id}`, item.name)),
        badge(item.status),
        el('p', {}, item.description)))));
  return true;
}
