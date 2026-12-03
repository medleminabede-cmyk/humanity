import { questions } from '../data/quiz.js';
import { el, button, pageHeader } from './dom.js';

export const createQuiz = () => ({ index: 0, score: 0, selected: null });

const isChoice = (choice, question) => Number.isInteger(choice) && choice >= 0 && choice < question.options.length;

/** Records an answer once; invalid or repeated answers are ignored. */
export function answer(state, choice, list = questions) {
  const question = list[state.index];
  if (!question || state.selected !== null || !isChoice(choice, question)) return state;
  return { ...state, selected: choice, score: state.score + (choice === question.answer ? 1 : 0) };
}

export const next = (state) =>
  state.selected === null ? state : { ...state, index: state.index + 1, selected: null };

export function getResult(score, total) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  let message = 'Visit the rooms again and give it another try.';
  if (percent >= 80) message = 'Excellent! You are a true time traveler.';
  else if (percent >= 50) message = 'Well done. A few rooms still hold secrets.';
  return { score, total, percent, message };
}

export function renderQuiz(container) {
  let state = createQuiz();

  function showResult() {
    const result = getResult(state.score, questions.length);
    const heading = el('h2', { tabindex: '-1' }, `Your score: ${result.score} / ${result.total} (${result.percent}%)`);
    container.replaceChildren(
      pageHeader('Quiz results'),
      el('div', { class: 'panel' }, heading, el('p', {}, result.message),
        button('Restart quiz', () => { state = createQuiz(); show(); })));
    heading.focus();
  }

  function show() {
    const question = questions[state.index];
    if (!question) return showResult();
    const feedback = el('p', { role: 'status' });
    const nextButton = button(state.index === questions.length - 1 ? 'See results' : 'Next question', () => {
      state = next(state);
      show();
    });
    nextButton.setAttribute('disabled', '');
    const options = question.options.map((text, choice) => button(text, () => {
      state = answer(state, choice);
      const right = state.selected === question.answer;
      options.forEach((option, i) => {
        option.setAttribute('disabled', '');
        if (i === question.answer) option.classList.add('correct');
        else if (i === state.selected) option.classList.add('wrong');
      });
      feedback.textContent = `${right ? '✅ Correct.' : `❌ Not quite. Answer: ${question.options[question.answer]}.`} ${question.explanation}`;
      nextButton.removeAttribute('disabled');
      nextButton.focus();
    }, 'btn btn-ghost option'));
    container.replaceChildren(
      pageHeader('Museum quiz'),
      el('p', { class: 'meta' }, `Question ${state.index + 1} of ${questions.length} · Score ${state.score}`),
      el('div', { class: 'panel' },
        el('fieldset', {}, el('legend', {}, question.question), options),
        feedback, nextButton));
    return undefined;
  }

  show();
}
