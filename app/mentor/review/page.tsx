import Link from 'next/link';
import { ScoreBubbles } from '@/components/bubbles';
import { LocalTime } from '@/components/local-time';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { describeRecommendation, reviewSchema, suggestedKind, worstFirst } from '@/lib/review';

export default async function NeedsAttentionPage()
{
  const { supabase } = await requireRole('mentor');
  const [reviewResult, openResult, studentResult, moduleResult] = await Promise.all([
    supabase.from('module_review').select('*').neq('recommendation', 'passed'),
    supabase.from('assignments')
      .select('student_id, module_id, due_at')
      .neq('status', 'completed')
      .order('due_at'),
    supabase.from('profiles').select('id, name').eq('role', 'student'),
    supabase.from('modules').select('id, title'),
  ]);
  const reviews = reviewSchema.array().parse(unwrap(reviewResult)).sort(worstFirst);
  const open = unwrap(openResult);
  const students = new Map(unwrap(studentResult).map((student) => [student.id, student.name]));
  const modules = new Map(unwrap(moduleResult).map((module) => [module.id, module.title]));

  return (
    <>
      <PageHeader title="Needs attention">
        <p>{reviews.length === 1 ? '1 module' : `${reviews.length} modules`}, most serious first</p>
      </PageHeader>
      {reviews.length === 0 && <p className="empty">Nothing needs attention right now.</p>}
      <ol className="list">
        {reviews.map((review) =>
        {
          const retake = open.find((assignment) =>
            assignment.student_id === review.student_id && assignment.module_id === review.module_id);
          const query = new URLSearchParams({
            student: review.student_id,
            module: review.module_id,
            kind: suggestedKind(review.recommendation),
          });
          return (
            <li key={`${review.student_id}/${review.module_id}`} className="card review">
              <p className="big-score">{review.score_pct}%</p>
              <div>
                <div className="row">
                  <h2>
                    <Link href={`/mentor/review/${review.student_id}/${review.module_id}`}>
                      {modules.get(review.module_id)}
                    </Link>
                  </h2>
                  <span className="badge late">{describeRecommendation(review.recommendation)}</span>
                </div>
                <p>
                  {students.get(review.student_id)} · {review.attempt_count} {review.attempt_count === 1 ? 'attempt' : 'attempts'}
                </p>
                <p><ScoreBubbles score={review.score_pct} /></p>
                <p>Weak skills: {review.weak_skills.length > 0 ? review.weak_skills.join(', ') : 'none'}</p>
                {retake
                  ? <p><strong>Retake assigned</strong> · Due <LocalTime iso={retake.due_at} /></p>
                  : <p><Link className="button" href={`/mentor/assign?${query}`}>Assign</Link></p>}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
