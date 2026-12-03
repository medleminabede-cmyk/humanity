import { describe, it, expect, beforeEach } from 'vitest';
import { roomIds } from '../data/exhibitions.js';
import { questions } from '../data/quiz.js';
import { inventions } from '../data/inventions.js';
import { installFakeDocument, createNode, memoryStorage } from './helpers/fake-dom.js';
import { el, image } from '../js/dom.js';
import { showRoute, pageTitle, initApp } from '../js/app.js';
import { renderCollection } from '../js/collections.js';
import { renderQuiz } from '../js/quiz.js';
import { renderTour, buildTour } from '../js/guided-tour.js';
import { renderPassport, stampRoom, loadVisited, TITLE } from '../js/passport.js';
import { renderRoom } from '../js/museum.js';

let page;
beforeEach(() => {
  installFakeDocument();
  globalThis.localStorage = memoryStorage();
  page = createNode('main');
});

const cards = () => page.findAll((n) => n.tag === 'li' && n.className === 'card').length;
const control = (name) => page.findAll((n) => n.attributes.name === name)[0];

describe('safe DOM', () => {
  it('inserts markup as plain text', () => {
    const node = el('p', {}, '<img src=x onerror=alert(1)>');
    expect(node.children).toEqual(['<img src=x onerror=alert(1)>']);
  });

  it('marks images that fail to load', () => {
    const img = image('missing', '');
    img.emit('error');
    expect(img.className).toBe('img-error');
  });
});

describe('routes', () => {
  it('renders every page', () => {
    const hashes = ['#/', '#/museum', '#/room/space', '#/collection', '#/invention/jwst', '#/invention/moonbase',
      '#/timeline', '#/timeline/2036-2046', '#/tour', '#/passport', '#/quiz'];
    for (const hash of hashes) {
      expect(['notfound', 'error'].includes(showRoute(page, hash))).toBe(false);
      expect(page.children.length).toBeGreaterThan(0);
    }
  });

  it('shows a not found page for unknown content', () => {
    for (const hash of ['#/room/casino', '#/invention/nothing', '#/timeline/1900', '#/nope']) {
      expect(showRoute(page, hash)).toBe('notfound');
    }
  });

  it('shows an error state when a view fails', () => {
    const original = console.error;
    console.error = () => {};
    const result = showRoute(page, '#/', { home: () => { throw new Error('boom'); } });
    console.error = original;
    expect(result).toBe('error');
    expect(page.textContent).toContain('Something went wrong');
    expect(pageTitle(result)).toContain('Error');
  });

  it('wires the menu, title and navigation', () => {
    const nodes = { app: page, 'primary-nav': createNode('nav'), 'nav-toggle': createNode('button'), 'skip-link': createNode('button') };
    const current = createNode('a');
    current.setAttribute('data-section', 'quiz');
    nodes['primary-nav'].append(current);
    const handlers = {};
    const win = { location: { hash: '#/quiz' }, addEventListener: (t, h) => { handlers[t] = h; }, scrollTo: () => {} };
    const doc = { getElementById: (id) => nodes[id], title: '' };
    initApp(doc, win);
    expect(current.getAttribute('aria-current')).toBe('page');
    nodes['nav-toggle'].emit('click');
    expect(nodes['nav-toggle'].getAttribute('aria-expanded')).toBe('true');
    nodes['skip-link'].emit('click');
    expect(page.focused).toBe(true);
    win.location.hash = '#/museum';
    handlers.hashchange();
    expect(doc.title).toContain('Museum');
    expect(current.getAttribute('aria-current')).toBeNull();
    expect(nodes['nav-toggle'].getAttribute('aria-expanded')).toBe('false');
  });
});

describe('interactive features', () => {
  it('updates the collection when searching and filtering, then clears', () => {
    renderCollection(page);
    expect(cards()).toBe(inventions.length);
    control('query').value = 'webb';
    control('query').emit('input');
    expect(cards()).toBe(1);
    control('room').value = 'medicine';
    control('room').emit('change');
    expect(page.textContent).toContain('No exhibit matches');
    page.button('Clear filters').emit('click');
    expect(cards()).toBe(inventions.length);
  });

  it('plays the whole quiz, with a wrong answer, and restarts', () => {
    renderQuiz(page);
    questions.forEach((q, i) => {
      const choice = i === 0 ? (q.answer + 1) % q.options.length : q.answer;
      page.button(q.options[choice]).emit('click');
      page.button(i === questions.length - 1 ? 'See results' : 'Next question').emit('click');
    });
    expect(page.textContent).toContain(`${questions.length - 1} / ${questions.length}`);
    page.button('Restart quiz').emit('click');
    expect(page.textContent).toContain('Question 1 of');
  });

  it('walks through the tour and stamps all rooms', () => {
    renderTour(page);
    page.button('Start the guided tour').emit('click');
    page.button('Next').emit('click');
    page.button('Previous').emit('click');
    for (let i = 1; i < buildTour().length; i += 1) page.button('Next').emit('click');
    page.button('Finish tour').emit('click');
    expect(page.textContent).toContain('Tour complete');
    expect(loadVisited()).toEqual([...roomIds]);
    page.button('Restart tour').emit('click');
    page.button('End tour').emit('click');
    expect(page.textContent).toContain('Tour complete');
  });

  it('unlocks the title and resets the passport', () => {
    renderRoom(page, 'space');
    for (const id of roomIds) stampRoom(id);
    renderPassport(page);
    expect(page.textContent).toContain(TITLE);
    page.button('Reset passport').emit('click');
    expect(loadVisited()).toEqual([]);
    expect(page.textContent).toContain('0 of 6');
  });
});
