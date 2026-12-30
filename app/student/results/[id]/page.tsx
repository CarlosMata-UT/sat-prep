import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ReviewedQuestion } from '@/components/reviewed-question';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { idOrNotFound } from '@/lib/validation';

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

  return (
    <>
      <p><Link href="/student">My modules</Link></p>
      <h1>Results: {attempt.assignments?.modules?.title}</h1>
      <p className="score">{attempt.score_pct}%</p>
      <p>{correct} of {rows.length} correct</p>
      <ol className="list">
        {rows.map((row) => (
          <ReviewedQuestion
            key={row.question_id}
            question={{ ...row, position: row.question_position }}
            answerLabel="Your answer"
            heading="h2"
          />
        ))}
      </ol>
    </>
  );
}
