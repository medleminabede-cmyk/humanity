import { parseRoute, activeSection } from './navigation.js';
import { el, link, pageHeader } from './dom.js';
import { renderHome } from './home.js';
import { renderMuseum, renderRoom } from './museum.js';
import { renderCollection, renderInvention } from './collections.js';
import { renderTimeline } from './timeline.js';
import { renderTour } from './guided-tour.js';
import { renderPassport } from './passport.js';
import { renderQuiz } from './quiz.js';

const TITLES = Object.freeze({
  home: 'Home', museum: 'Museum', room: 'Exhibition room', collection: 'Collection', invention: 'Exhibit',
  timeline: 'Timeline', tour: 'Guided tour', passport: 'Passport', quiz: 'Quiz', notfound: 'Page not found',
});

// A view returns false when its parameter does not exist.
const VIEWS = Object.freeze({
  home: (c) => renderHome(c),
  museum: (c) => renderMuseum(c),
  room: (c, p) => renderRoom(c, p),
  collection: (c) => renderCollection(c),
  invention: (c, p) => renderInvention(c, p),
  timeline: (c, p) => renderTimeline(c, p),
  tour: (c) => renderTour(c),
  passport: (c) => renderPassport(c),
  quiz: (c) => renderQuiz(c),
});

const message = (container, title, text) =>
  container.replaceChildren(pageHeader(title, text), el('p', {}, link('#/', 'Back to the entrance', 'btn')));

/** Displays the view matching the hash and returns the page actually shown. */
export function showRoute(container, hash, views = VIEWS) {
  const { page, param } = parseRoute(hash);
  try {
    if (views[page] && views[page](container, param) !== false) return page;
    message(container, 'Page not found', 'This room does not exist in the museum.');
    return 'notfound';
  } catch (error) {
    console.error(error);
    message(container, 'Something went wrong', 'This exhibit could not be displayed. Please try again.');
    return 'error';
  }
}

export const pageTitle = (page) => `${TITLES[page] ?? 'Error'} · HUMANITY 2046`;

export function initApp(doc, win) {
  const container = doc.getElementById('app');
  const nav = doc.getElementById('primary-nav');
  const toggle = doc.getElementById('nav-toggle');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const render = () => {
    const page = showRoute(container, win.location.hash);
    doc.title = pageTitle(page);
    for (const a of nav.querySelectorAll('a')) {
      if (a.dataset.section === activeSection(page)) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    setMenu(false);
  };

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  doc.getElementById('skip-link').addEventListener('click', () => container.focus());
  win.addEventListener('hashchange', () => {
    render();
    win.scrollTo(0, 0);
    container.focus({ preventScroll: true });
  });
  render();
}
