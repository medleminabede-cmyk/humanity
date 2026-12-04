import { useLocale } from '../../hooks/useLocale';
import { Icon } from '../Icon';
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
  const { t } = useLocale();
  const answered = selected !== null;
  const isCorrect = selected === question.answer;
  const verdict = isCorrect
    ? t('quiz.correct')
    : t('quiz.incorrect', { answer: question.options[question.answer] ?? '' });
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
      <p role="status" className="quiz-verdict">
        {answered && (
          <>
            <Icon name={isCorrect ? 'check-circle' : 'close'} size={18} className={isCorrect ? 'verdict-ok' : 'verdict-bad'} />
            {`${verdict} ${question.explanation}`}
          </>
        )}
      </p>
      <button type="button" className="btn" disabled={!answered} onClick={onNext}>
        {isLast ? t('quiz.seeResults') : t('quiz.nextQuestion')}
      </button>
    </div>
  );
}
