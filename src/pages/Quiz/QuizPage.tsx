import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { QuestionPanel } from '../../components/Quiz/QuestionPanel';
import { useLocale } from '../../hooks/useLocale';
import { questions } from '../../data/quiz';
import { answerQuestion, getResult, initialQuiz, nextQuestion } from '../../utils/quiz';

const RESULT_KEYS = { retry: 'quiz.resultRetry', good: 'quiz.resultGood', excellent: 'quiz.resultExcellent' } as const;

export function QuizPage() {
  const { t } = useLocale();
  const [state, setState] = useState(initialQuiz);
  const question = questions[state.index];

  if (!question) {
    const { percent, tier } = getResult(state.score, questions.length);
    return (
      <>
        <PageHeader title={t('quiz.resultsTitle')} />
        <div className="panel">
          <h2>{t('quiz.scoreHeading', { score: state.score, total: questions.length, percent })}</h2>
          <p>{t(RESULT_KEYS[tier])}</p>
          <button type="button" className="btn" onClick={() => setState(initialQuiz)}>{t('quiz.restart')}</button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={t('quiz.title')} />
      <div className="progress-row">
        <progress max={questions.length} value={state.index} aria-label={t('quiz.progress')} />
        <p className="meta">{t('quiz.questionMeta', { index: state.index + 1, total: questions.length, score: state.score })}</p>
      </div>
      <QuestionPanel
        key={state.index}
        question={question}
        selected={state.selected}
        isLast={state.index === questions.length - 1}
        onAnswer={(choice) => setState(answerQuestion(state, choice, questions))}
        onNext={() => setState(nextQuestion(state))}
      />
    </>
  );
}
