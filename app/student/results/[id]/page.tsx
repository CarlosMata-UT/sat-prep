import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Markdown } from '@/components/markdown';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { LETTERS } from '@/lib/letters';
import { choicesSchema, idOrNotFound } from '@/lib/validation';

export default async function ResultsPage({ params }: PageProps<'/student/results/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('student');
  const { data: attempt } = await supabase.from('attempts')
    .select('score_pct, submitted_at, assignments(id, modules(title))')
    .eq('id', id)
    .maybeSingle();
  if (!attempt?.submitted_at)
  {
    notFound();
  }
  const rows = unwrap(await supabase.rpc('get_quiz_results', { p_attempt_id: id }));
  const correct = rows.filter((row) => row.is_correct).length;

  function describeChoice(letter: string, row: typeof rows[number]): string
  {
    const notes = [
      letter === row.answer ? 'Your answer' : '',
      letter === row.correct_answer ? 'Correct answer' : '',
    ];
    return notes.filter(Boolean).join(' · ');
  }

  return (
    <>
      <p><Link href="/student">My modules</Link></p>
      <h1>Results: {attempt.assignments?.modules?.title}</h1>
      <p className="score">{attempt.score_pct}%</p>
      <p>{correct} of {rows.length} correct</p>
      <ol className="list">
        {rows.map((row) => (
          <li key={row.question_id} className="card question">
            <div className="row">
              <h2>Question {row.question_position}</h2>
              <span className={`badge ${row.is_correct ? 'good' : 'late'}`}>
                {row.is_correct ? 'Correct' : row.answer ? 'Incorrect' : 'Not answered'}
              </span>
            </div>
            <p className="muted">{row.skill}</p>
            <Markdown text={row.prompt} />
            <ul className="list">
              {choicesSchema.parse(row.choices).map((choice, index) =>
              {
                const letter = LETTERS[index]!;
                const tone = letter === row.correct_answer ? 'good' : letter === row.answer ? 'late' : '';
                return (
                  <li key={letter} className={`choice ${tone}`}>
                    <strong>{letter}</strong>
                    <span><Markdown text={choice} inline /></span>
                    <em>{describeChoice(letter, row)}</em>
                  </li>
                );
              })}
            </ul>
            <h3>Explanation</h3>
            <Markdown text={row.explanation} />
          </li>
        ))}
      </ol>
    </>
  );
}
