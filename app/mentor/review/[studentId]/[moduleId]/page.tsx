import { notFound } from 'next/navigation';
import { Bubbles } from '@/components/bubbles';
import { LocalTime } from '@/components/local-time';
import { PageHeader } from '@/components/page-header';
import { ReviewedQuestion } from '@/components/reviewed-question';
import { describeKind } from '@/lib/assignments';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { idOrNotFound } from '@/lib/validation';

export default async function ModuleDetailPage({ params }: PageProps<'/mentor/review/[studentId]/[moduleId]'>)
{
  const values = await params;
  const studentId = idOrNotFound(values.studentId);
  const moduleId = idOrNotFound(values.moduleId);
  const { supabase } = await requireRole('mentor');
  const [studentResult, moduleResult, attemptResult] = await Promise.all([
    supabase.from('profiles').select('name').eq('id', studentId).eq('role', 'student').maybeSingle(),
    supabase.from('modules').select('title').eq('id', moduleId).maybeSingle(),
    supabase.from('attempts')
      .select(`
        id, score_pct, submitted_at,
        assignments!inner(kind),
        attempt_questions(
          position,
          responses(answer, is_correct),
          questions(id, prompt, choices, answer_keys(answer, explanation), module_skills(skills(name)))
        )
      `)
      .eq('assignments.student_id', studentId)
      .eq('assignments.module_id', moduleId)
      .not('submitted_at', 'is', null)
      .order('submitted_at', { ascending: false }),
  ]);
  if (!studentResult.data || !moduleResult.data)
  {
    notFound();
  }
  const attempts = unwrap(attemptResult);

  return (
    <>
      <PageHeader title={moduleResult.data.title} back={{ href: '/mentor/review', label: 'Needs attention' }}>
        <p>{studentResult.data.name}&apos;s attempts</p>
      </PageHeader>
      {attempts.length === 0 && <p className="empty">No finished quizzes yet.</p>}
      {attempts.map((attempt, index) =>
      {
        const answered = [...attempt.attempt_questions].sort((a, b) => a.position - b.position);
        const missed = answered.filter((row) => !row.responses?.is_correct);
        return (
          <section key={attempt.id}>
            <div className="row">
              <h2>Attempt {attempts.length - index}: {attempt.score_pct}%</h2>
              <Bubbles marks={answered.map((row) => (row.responses?.is_correct ? 'right' : 'wrong'))} />
            </div>
            <p className="muted">
              {describeKind(attempt.assignments.kind)} · Submitted <LocalTime iso={attempt.submitted_at!} />
            </p>
            {missed.length === 0
              ? <p>No missed questions.</p>
              : (
                <details open={index === 0}>
                  <summary>Missed questions: {missed.length}</summary>
                  <ol className="list">
                    {missed.map(({ position, responses, questions }) => (
                      <ReviewedQuestion
                        key={questions.id}
                        answerLabel="Her answer"
                        heading="h3"
                        question={{
                          position,
                          skill: questions.module_skills.skills.name,
                          prompt: questions.prompt,
                          choices: questions.choices,
                          answer: responses?.answer ?? null,
                          is_correct: false,
                          correct_answer: questions.answer_keys?.answer ?? '',
                          explanation: questions.answer_keys?.explanation ?? '',
                        }}
                      />
                    ))}
                  </ol>
                </details>
              )}
          </section>
        );
      })}
    </>
  );
}
