import Link from 'next/link';
import { AnswerSheet } from '@/components/answer-sheet';
import { ScoreBubbles } from '@/components/bubbles';
import { LocalTime } from '@/components/local-time';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { describeKind } from '@/lib/assignments';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function StudentPage()
{
  const { supabase, profile } = await requireRole('student');
  const assignments = unwrap(await supabase.from('assignments')
    .select('id, kind, status, due_at, completed_at, modules(title), attempts(score_pct)')
    .order('due_at'));
  const open = assignments.filter((assignment) => assignment.status !== 'completed');
  const done = assignments.filter((assignment) => assignment.status === 'completed').reverse();
  const [next, ...later] = open;

  function renderItem(assignment: typeof assignments[number])
  {
    const score = assignment.attempts?.score_pct;
    return (
      <li key={assignment.id} className="card link-card">
        <div className="row">
          <h3><Link href={`/student/assignments/${assignment.id}`}>{assignment.modules?.title}</Link></h3>
          <StatusBadge assignment={assignment} />
        </div>
        <p className="muted">
          {describeKind(assignment.kind)} · Due <LocalTime iso={assignment.due_at} />
        </p>
        {typeof score === 'number' && (
          <p className="score-line"><strong>{score}%</strong> <ScoreBubbles score={score} /></p>
        )}
      </li>
    );
  }

  return (
    <>
      <PageHeader title={`Hi, ${profile.name}`} aside={<AnswerSheet />}>
        <p>{open.length} to do · {done.length} completed</p>
      </PageHeader>

      {next
        ? (
          <article className="card next">
            <div>
              <p className="tag">Up next</p>
              <h2>{next.modules?.title}</h2>
              <p>{describeKind(next.kind)} · Due <LocalTime iso={next.due_at} /></p>
              <StatusBadge assignment={next} />
            </div>
            <Link className="button" href={`/student/assignments/${next.id}`}>
              {next.status === 'in_progress' ? 'Continue' : 'Open'}
            </Link>
          </article>
        )
        : <p className="empty">You have nothing to do right now.</p>}

      {later.length > 0 && (
        <section>
          <h2>Also to do</h2>
          <ul className="list grid">{later.map(renderItem)}</ul>
        </section>
      )}
      {done.length > 0 && (
        <section>
          <h2>Completed</h2>
          <ul className="list grid">{done.map(renderItem)}</ul>
        </section>
      )}
    </>
  );
}
