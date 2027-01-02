import Link from 'next/link';
import { LocalTime } from '@/components/local-time';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import {
  describeRecommendation, explainRecommendation, RECOMMENDATIONS, reviewSchema, suggestedKind, worstFirst,
  type Review,
} from '@/lib/review';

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
  // The recommendations are listed from most to least serious.
  const groups = RECOMMENDATIONS
    .map((recommendation) => ({
      recommendation,
      items: reviews.filter((review) => review.recommendation === recommendation),
    }))
    .filter((group) => group.items.length > 0);

  function renderItem(review: Review)
  {
    const retake = open.find((assignment) =>
      assignment.student_id === review.student_id && assignment.module_id === review.module_id);
    const query = new URLSearchParams({
      student: review.student_id,
      module: review.module_id,
      kind: suggestedKind(review.recommendation),
    });
    const title = modules.get(review.module_id);
    return (
      <li key={`${review.student_id}/${review.module_id}`} className="concern">
        <div className="concern-score">
          <strong>{review.score_pct}%</strong>
          <span className="meter" aria-hidden="true"><i style={{ width: `${review.score_pct}%` }} /></span>
        </div>
        <div className="concern-text">
          <h3><Link href={`/mentor/review/${review.student_id}/${review.module_id}`}>{title}</Link></h3>
          <p className="muted">
            {students.get(review.student_id)}, {review.attempt_count} {review.attempt_count === 1 ? 'attempt' : 'attempts'}
          </p>
          {review.weak_skills.length > 0 && (
            <>
              <p className="weak-label">Weak skills</p>
              <ul className="weak">
                {review.weak_skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </>
          )}
        </div>
        {retake
          ? <p className="concern-done"><strong>Retake assigned</strong> Due <LocalTime iso={retake.due_at} /></p>
          : <Link className="button" href={`/mentor/assign?${query}`} aria-label={`Assign ${title}`}>Assign</Link>}
      </li>
    );
  }

  return (
    <>
      <PageHeader title="Needs attention">
        {reviews.length > 0 && (
          <p>{reviews.length === 1 ? '1 module' : `${reviews.length} modules`}, most serious first. The mark on each bar is the 80% needed to pass.</p>
        )}
      </PageHeader>
      {reviews.length === 0 && <p className="empty">Nothing needs attention right now.</p>}
      {groups.map(({ recommendation, items }) => (
        <section key={recommendation} className={`concerns ${recommendation}`}>
          <div className="concerns-head">
            <h2>{describeRecommendation(recommendation)}</h2>
            <p>{explainRecommendation(recommendation)}</p>
          </div>
          <ol>{items.map(renderItem)}</ol>
        </section>
      ))}
    </>
  );
}
