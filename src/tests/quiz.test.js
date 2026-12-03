import { describe, it, expect } from 'vitest';
import { questions } from '../data/quiz.js';
import { createQuiz, answer, next, getResult } from '../js/quiz.js';

describe('quiz', () => {
  it('has valid questions', () => {
    for (const q of questions) {
      expect(q.options.length).toBeGreaterThan(1);
      expect(q.options[q.answer] === undefined).toBe(false);
    }
  });

  it('scores a correct answer only once', () => {
    let state = answer(createQuiz(), questions[0].answer);
    expect(state.score).toBe(1);
    state = answer(state, questions[0].answer);
    expect(state.score).toBe(1);
  });

  it('ignores invalid choices and does not skip unanswered questions', () => {
    const start = createQuiz();
    expect(answer(start, 99)).toBe(start);
    expect(answer(start, '1')).toBe(start);
    expect(next(start)).toBe(start);
    expect(next(answer(start, 0)).index).toBe(1);
  });

  it('computes the final result', () => {
    expect(getResult(7, 7).percent).toBe(100);
    expect(getResult(4, 7).message).toContain('Well done');
    expect(getResult(1, 7).message).toContain('again');
    expect(getResult(0, 0).percent).toBe(0);
  });
});
