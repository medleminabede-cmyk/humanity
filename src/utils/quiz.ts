import type { Question } from '../types';

export interface QuizState {
  index: number;
  score: number;
  selected: number | null;
}

export const initialQuiz: QuizState = { index: 0, score: 0, selected: null };

/** Records an answer once; invalid or repeated answers are ignored. */
export function answerQuestion(state: QuizState, choice: number, questions: readonly Question[]): QuizState {
  const question = questions[state.index];
  const valid = question !== undefined && Number.isInteger(choice) && choice >= 0 && choice < question.options.length;
  if (!valid || state.selected !== null) return state;
  return { ...state, selected: choice, score: state.score + (choice === question.answer ? 1 : 0) };
}

export const nextQuestion = (state: QuizState): QuizState =>
  state.selected === null ? state : { ...state, index: state.index + 1, selected: null };

export type ResultTier = 'retry' | 'good' | 'excellent';

/** `message` keeps its historical English text for compatibility; `tier` lets the UI translate it. */
export function getResult(score: number, total: number) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  let tier: ResultTier = 'retry';
  let message = 'Visit the rooms again and give it another try.';
  if (percent >= 80) { tier = 'excellent'; message = 'Excellent! You are a true time traveler.'; }
  else if (percent >= 50) { tier = 'good'; message = 'Well done. A few rooms still hold secrets.'; }
  return { percent, tier, message };
}
