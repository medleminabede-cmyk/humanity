import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Leaderboard } from '../../components/Quiz/Leaderboard';
import { QuestionPanel } from '../../components/Quiz/QuestionPanel';
import { questions } from '../../data/quiz';
import { getConfig } from '../../services/leaderboardService';
import { answerQuestion, getResult, initialQuiz, nextQuestion } from '../../utils/quiz';

const supabase = getConfig();

export function QuizPage() {
  const [state, setState] = useState(initialQuiz);
  const question = questions[state.index];

  if (!question) {
    const { percent, message } = getResult(state.score, questions.length);
    return (
      <>
        <PageHeader title="Quiz results" />
        <div className="panel">
          <h2>{`Your score: ${state.score} / ${questions.length} (${percent}%)`}</h2>
          <p>{message}</p>
          <button type="button" className="btn" onClick={() => setState(initialQuiz)}>Restart quiz</button>
        </div>
        {supabase && <Leaderboard config={supabase} score={state.score} />}
      </>
    );
  }

  return (
    <>
      <PageHeader title="Museum quiz" />
      <p className="meta">{`Question ${state.index + 1} of ${questions.length} · Score ${state.score}`}</p>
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
