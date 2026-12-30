'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition, type FormEvent, type ReactNode } from 'react';
import { usePicks } from './use-picks';
import { submitQuiz } from '../../actions';
import { LETTERS } from '@/lib/letters';

interface Props
{
  attemptId: string;
  questions: { id: string; prompt: ReactNode; choices: ReactNode[] }[];
}

export function QuizForm({ attemptId, questions }: Props)
{
  const router = useRouter();
  const { picks, pick, clear } = usePicks(attemptId);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const unanswered = questions.filter((question) => !picks[question.id]).length;

  function handleSubmit(event: FormEvent)
  {
    event.preventDefault();
    startTransition(async () =>
    {
      setError(undefined);
      try
      {
        const result = await submitQuiz(attemptId, picks);
        if (result.error)
        {
          setError(result.error);
          return;
        }
        clear();
        router.replace(`/student/results/${attemptId}`);
      }
      catch
      {
        setError('Could not reach the server. Your answers are still here. Please try again.');
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} method="post" className="quiz">
      <nav className="progress" aria-label="Questions">
        <strong>{questions.length - unanswered} of {questions.length} answered</strong>
        <span className="jump">
          {questions.map((question, index) => (
            <a
              key={question.id} href={`#question-${index + 1}`}
              className={picks[question.id] ? 'filled' : undefined}
              aria-label={`Question ${index + 1}, ${picks[question.id] ? 'answered' : 'not answered'}`}
            >
              {index + 1}
            </a>
          ))}
        </span>
      </nav>
      {questions.map((question, index) => (
        <fieldset key={question.id} id={`question-${index + 1}`} className="card question">
          <legend>Question {index + 1}</legend>
          {question.prompt}
          {LETTERS.map((letter, choice) => (
            <label key={letter} className="choice">
              <input
                type="radio" name={question.id} value={letter}
                checked={picks[question.id] === letter}
                onChange={() => pick(question.id, letter)}
              />
              <span className="letter">{letter}</span>
              <span>{question.choices[choice]}</span>
            </label>
          ))}
        </fieldset>
      ))}
      {error && <p role="alert" className="error">{error}</p>}
      <div className="card finish">
        <p>
          {unanswered === 0
            ? 'You answered every question.'
            : `Unanswered questions: ${unanswered}. They will be marked incorrect.`}
        </p>
        <button type="submit" className="primary" disabled={pending}>{pending ? 'Submitting…' : 'Submit quiz'}</button>
      </div>
    </form>
  );
}
