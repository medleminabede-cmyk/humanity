import { rooms } from '../data/exhibitions.js';
import { el, image, link, badge, button, pageHeader } from './dom.js';
import { getRoomExhibits } from './museum.js';
import { stampRoom } from './passport.js';

/** One introduction per room, followed by one real achievement and one imagined future. */
export const buildTour = () => rooms.flatMap((room) => {
  const exhibits = getRoomExhibits(room.id);
  const picks = [exhibits.find((i) => i.status === 'historical'), exhibits.find((i) => i.status === 'fictional')];
  return [{ room, item: null }, ...picks.filter(Boolean).map((item) => ({ room, item }))];
});

export const moveStep = (index, delta, length) => Math.min(Math.max(index + delta, 0), length - 1);

export function renderTour(container, storage) {
  const steps = buildTour();

  const start = () => show(0);
  const finish = () => container.replaceChildren(
    pageHeader('Tour complete', 'You are back in the present. Share what you discovered.'),
    el('div', { class: 'actions' },
      link('#/passport', 'See my passport', 'btn'),
      link('#/quiz', 'Take the quiz', 'btn btn-ghost'),
      button('Restart tour', start, 'btn btn-ghost')));

  function show(index) {
    const { room, item } = steps[index];
    stampRoom(room.id, storage);
    const last = index === steps.length - 1;
    const previous = button('Previous', () => show(moveStep(index, -1, steps.length)), 'btn btn-ghost');
    if (index === 0) previous.setAttribute('disabled', '');
    const heading = el('h2', { tabindex: '-1' }, item ? item.name : room.name);
    container.replaceChildren(
      pageHeader('Guided tour'),
      el('p', { class: 'meta' }, `Stop ${index + 1} of ${steps.length} · ${room.icon} ${room.short}`),
      el('progress', { max: steps.length, value: index + 1, 'aria-label': 'Tour progress' }),
      el('div', { class: 'panel' },
        image(item ? item.id : `room-${room.id}`, ''),
        heading,
        item ? badge(item.status) : null,
        el('p', {}, item ? `${item.year} · ${item.description}` : room.intro),
        item ? el('p', {}, item.impact) : el('p', {}, room.description),
        el('div', { class: 'actions' },
          previous,
          button(last ? 'Finish tour' : 'Next', () => (last ? finish() : show(index + 1))),
          button('End tour', finish, 'btn btn-ghost'))));
    heading.focus();
  }

  container.replaceChildren(
    pageHeader('Guided tour', `Your guide leads you through six rooms in ${steps.length} stops. Each room visited is stamped in your passport.`),
    el('div', { class: 'actions' }, button('Start the guided tour', start)));
}
