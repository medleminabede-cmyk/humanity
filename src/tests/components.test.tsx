// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { InventionCard } from '../components/InventionCard/InventionCard';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { roomIds, rooms } from '../data/exhibitions';
import { inventions } from '../data/inventions';
import { questions } from '../data/quiz';
import { LocaleProvider } from '../hooks/useLocale';
import { loadVisited, saveVisited } from '../services/storageService';
import { buildTour } from '../utils/museum';

const open = (hash: string) => {
  window.location.hash = hash;
  return render(<App />);
};
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const detailLinks = () => screen.queryAllByRole('link', { name: /^Details:/ });

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.location.hash = '';
});

describe('components', () => {
  it('renders the six museum rooms', () => {
    open('#/museum');
    for (const room of rooms) expect(screen.getByRole('heading', { name: room.name })).toBeTruthy();
  });

  it('renders an invention card with its status', () => {
    const invention = inventions.find((item) => item.status === 'fictional')!;
    render(<LocaleProvider><ul><InventionCard invention={invention} /></ul></LocaleProvider>);
    expect(screen.getByText('FICTIONAL FUTURE SCENARIO')).toBeTruthy();
    expect(screen.getByRole('link', { name: `Details: ${invention.name}` })).toBeTruthy();
  });

  it('displays the timeline', () => {
    open('#/timeline/2036-2046');
    expect(screen.getByRole('heading', { name: '2036–2046' })).toBeTruthy();
    expect(screen.queryByText('REAL')).toBeNull();
  });

  it('renders every other page', () => {
    for (const hash of ['#/', '#/invention/jwst', '#/invention/moonbase', '#/timeline', '#/tour', '#/passport', '#/quiz']) {
      open(hash);
      expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
      cleanup();
    }
  });

  it('shows not found and error states', () => {
    open('#/room/casino');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
    cleanup();
    const Broken = (): never => { throw new Error('boom'); };
    const original = console.error;
    console.error = () => {};
    render(<ErrorBoundary><Broken /></ErrorBoundary>);
    console.error = original;
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('toggles the mobile menu', () => {
    open('#/');
    click('Menu');
    expect(screen.getByRole('button', { name: 'Menu' }).getAttribute('aria-expanded')).toBe('true');
  });
});

describe('interactions', () => {
  it('searches, filters and clears the collection', () => {
    open('#/collection');
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'webb' } });
    expect(detailLinks()).toHaveLength(1);
    fireEvent.change(screen.getByRole('combobox', { name: 'Category' }), { target: { value: 'medicine' } });
    expect(detailLinks()).toHaveLength(0);
    click('Clear filters');
    expect(detailLinks()).toHaveLength(inventions.length);
  });

  it('stamps a visited room', () => {
    open('#/room/space');
    expect(loadVisited()).toEqual(['space']);
  });

  it('unlocks the title and resets the passport', () => {
    saveVisited(roomIds);
    open('#/passport');
    expect(screen.getByText(/TIME TRAVELER - HUMANITY 2046/)).toBeTruthy();
    click('Reset passport');
    expect(screen.getByText('0 of 6 rooms visited')).toBeTruthy();
  });

  it('completes the guided tour', () => {
    open('#/tour');
    click('Start the guided tour');
    click('Next');
    click('Previous');
    for (let i = 1; i < buildTour().length; i += 1) click('Next');
    click('Finish tour');
    expect(screen.getByRole('heading', { name: 'Tour complete' })).toBeTruthy();
    expect(loadVisited()).toEqual([...roomIds]);
    click('Restart tour');
    click('End tour');
  });

  it('completes and restarts the quiz', () => {
    open('#/quiz');
    questions.forEach((question, index) => {
      const choice = index === 0 ? (question.answer + 1) % question.options.length : question.answer;
      click(question.options[choice]!);
      click(index === questions.length - 1 ? 'See results' : 'Next question');
    });
    expect(screen.getByRole('heading', { name: new RegExp(`${questions.length - 1} / ${questions.length}`) })).toBeTruthy();
    click('Restart quiz');
    expect(screen.getByText(/Question 1 of/)).toBeTruthy();
  });
});
