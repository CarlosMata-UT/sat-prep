import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/page-header';
import { QuizSheet } from '@/components/quiz-sheet';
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
      <PageHeader
        title={attempt.assignments?.modules?.title}
        back={{ href: '/student', label: 'My modules' }}
        aside={(
          <p className="score"><strong>{attempt.score_pct}%</strong> {correct} of {rows.length} correct</p>
        )}
      >
        <p>Quiz results</p>
      </PageHeader>
      <div className="quiz">
        <QuizSheet
          rows={rows.map((row) => ({ picked: row.answer, correct: row.correct_answer }))}
          summary="Your answers"
        />
        <ol className="list quiz-questions">
          {rows.map((row) => (
            <ReviewedQuestion
              key={row.question_id}
              id={`question-${row.question_position}`}
              question={{ ...row, position: row.question_position }}
              answerLabel="Your answer"
              heading="h2"
            />
          ))}
        </ol>
      </div>
    </>
  );
}
