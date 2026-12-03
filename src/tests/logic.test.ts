import { describe, expect, it } from 'vitest';
import { inventions } from '../data/inventions';
import { periods } from '../data/timeline';
import { questions } from '../data/quiz';
import { buildTour, findPeriod, getPeriodItems, getStats, moveStep } from '../utils/museum';
import { answerQuestion, getResult, initialQuiz, nextQuestion } from '../utils/quiz';
import { activeSection, parseRoute } from '../utils/routing';

describe('museum content', () => {
  it('never presents a future event as real', () => {
    expect(inventions.filter((i) => i.year > 2026 && i.status !== 'fictional')).toEqual([]);
    expect(getStats().real + getStats().fictional).toBe(inventions.length);
  });

  it('places every exhibit in exactly one period', () => {
    expect(periods.reduce((sum, p) => sum + getPeriodItems(p).length, 0)).toBe(inventions.length);
    expect(findPeriod('1900-1910')).toBeNull();
  });

  it('visits six rooms and keeps tour steps within bounds', () => {
    expect(new Set(buildTour().map((step) => step.room.id)).size).toBe(6);
    expect(moveStep(0, -1, 5)).toBe(0);
    expect(moveStep(4, 1, 5)).toBe(4);
  });
});

describe('quiz scoring', () => {
  it('scores once and ignores invalid answers', () => {
    const right = questions[0]!.answer;
    const state = answerQuestion(initialQuiz, right, questions);
    expect(state.score).toBe(1);
    expect(answerQuestion(state, right, questions)).toBe(state);
    expect(answerQuestion(initialQuiz, 99, questions)).toBe(initialQuiz);
    expect(nextQuestion(initialQuiz)).toBe(initialQuiz);
    expect(nextQuestion(state).index).toBe(1);
  });

  it('computes the result', () => {
    expect(getResult(7, 7).percent).toBe(100);
    expect(getResult(4, 7).message).toContain('Well done');
    expect(getResult(0, 0).percent).toBe(0);
  });
});

describe('navigation', () => {
  it('parses routes and rejects hostile ones', () => {
    expect(parseRoute('#/room/space')).toEqual({ page: 'room', param: 'space' });
    expect(parseRoute('').page).toBe('home');
    for (const hash of ['#/admin', '#/room/<script>', '#/room/a/b', '#/constructor']) {
      expect(parseRoute(hash).page).toBe('notfound');
    }
    expect(activeSection('invention')).toBe('collection');
  });
});
