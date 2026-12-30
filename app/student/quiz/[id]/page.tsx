import { notFound, redirect } from 'next/navigation';
import { QuizForm } from './quiz-form';
import { Markdown } from '@/components/markdown';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { choicesSchema, idOrNotFound } from '@/lib/validation';

export default async function QuizPage({ params }: PageProps<'/student/quiz/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('student');
  const { data: attempt } = await supabase.from('attempts')
    .select('submitted_at, assignments(modules(title))')
    .eq('id', id)
    .maybeSingle();
  if (!attempt)
  {
    notFound();
  }
  if (attempt.submitted_at)
  {
    redirect(`/student/results/${id}`);
  }
  const rows = unwrap(await supabase.from('attempt_questions')
    .select('question_id, questions(prompt, choices)')
    .eq('attempt_id', id)
    .order('position'));

  // Markdown is rendered here, so the browser gets finished HTML.
  const questions = rows.map((row) => ({
    id: row.question_id,
    prompt: <Markdown text={row.questions?.prompt ?? ''} />,
    choices: choicesSchema.parse(row.questions?.choices)
      .map((choice, index) => <Markdown key={index} text={choice} inline />),
  }));

  return (
    <>
      <PageHeader title={attempt.assignments?.modules?.title}>
        <p>10 questions. Your picks are saved in this browser until you submit.</p>
      </PageHeader>
      <QuizForm attemptId={id} questions={questions} />
    </>
  );
}
