import { Markdown } from './markdown';
import { LETTERS } from '@/lib/letters';
import type { Json } from '@/lib/supabase/database.types';
import { choicesSchema } from '@/lib/validation';

interface Props
{
  question: {
    position: number;
    skill: string;
    prompt: string;
    choices: Json;
    answer: string | null;
    is_correct: boolean;
    correct_answer: string;
    explanation: string;
  };
  answerLabel: string;
  id?: string;
  heading: 'h2' | 'h3';
}

// A question after submission, with the given answer, the right one and why.
export function ReviewedQuestion({ question, answerLabel, id, heading: Heading }: Props)
{
  function describeChoice(letter: string): string
  {
    const notes = [
      letter === question.answer ? answerLabel : '',
      letter === question.correct_answer ? 'Correct answer' : '',
    ];
    return notes.filter(Boolean).join(' · ');
  }

  return (
    <li id={id} className="question">
      <div className="row">
        <Heading>Question {question.position}</Heading>
        <span className={`badge ${question.is_correct ? 'good' : 'late'}`}>
          {question.is_correct ? 'Correct' : question.answer ? 'Incorrect' : 'Not answered'}
        </span>
      </div>
      <p className="muted">{question.skill}</p>
      <Markdown text={question.prompt} />
      <ul className="list">
        {choicesSchema.parse(question.choices).map((choice, index) =>
        {
          const letter = LETTERS[index]!;
          const tone = letter === question.correct_answer ? 'good' : letter === question.answer ? 'late' : '';
          return (
            <li key={letter} className={`choice ${tone}`}>
              <span className="letter">{letter}</span>
              <span><Markdown text={choice} inline /></span>
              <em>{describeChoice(letter)}</em>
            </li>
          );
        })}
      </ul>
      <div className="explanation">
        <p><strong>Explanation</strong></p>
        <Markdown text={question.explanation} />
      </div>
    </li>
  );
}
