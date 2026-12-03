import type { Question } from '../../types';

interface Props {
  question: Question;
  selected: number | null;
  isLast: boolean;
  onAnswer: (choice: number) => void;
  onNext: () => void;
}

function optionClass(choice: number, selected: number | null, answer: number): string {
  const base = 'btn btn-ghost option';
  if (selected === null) return base;
  if (choice === answer) return `${base} correct`;
  return choice === selected ? `${base} wrong` : base;
}

export function QuestionPanel({ question, selected, isLast, onAnswer, onNext }: Props) {
  const answered = selected !== null;
  const verdict = selected === question.answer
    ? '✅ Correct.'
    : `❌ Not quite. Answer: ${question.options[question.answer]}.`;
  return (
    <div className="panel">
      <fieldset>
        <legend>{question.question}</legend>
        {question.options.map((text, choice) => (
          <button
            key={text}
            type="button"
            className={optionClass(choice, selected, question.answer)}
            disabled={answered}
            onClick={() => onAnswer(choice)}
          >
            {text}
          </button>
        ))}
      </fieldset>
      <p role="status">{answered ? `${verdict} ${question.explanation}` : ''}</p>
      <button type="button" className="btn" disabled={!answered} onClick={onNext}>
        {isLast ? 'See results' : 'Next question'}
      </button>
    </div>
  );
}
