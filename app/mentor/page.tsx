import Link from 'next/link';
import { LocalTime } from '@/components/local-time';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { describeKind, describeStatus, isPast } from '@/lib/assignments';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function TimelinePage()
{
  const { supabase } = await requireRole('mentor');
  const assignments = unwrap(await supabase.from('assignments')
    .select('id, kind, status, release_at, due_at, completed_at, student_id, module_id, modules(title)')
    .order('release_at')
    .order('created_at'));

  const released = assignments.filter((assignment) => isPast(assignment.release_at));
  const upcoming = assignments.filter((assignment) => !isPast(assignment.release_at));

  function renderItem(assignment: typeof assignments[number])
  {
    return (
      <li key={assignment.id} className={describeStatus(assignment).tone}>
        <p className="when">
          {isPast(assignment.release_at) ? 'Released' : 'Releases'} <LocalTime iso={assignment.release_at} />
        </p>
        <article className="card">
          <div className="row">
            <h2>{assignment.modules?.title}</h2>
            <StatusBadge assignment={assignment} />
          </div>
          <p>{describeKind(assignment.kind)} · Due <LocalTime iso={assignment.due_at} /></p>
          {assignment.completed_at && <p>Completed <LocalTime iso={assignment.completed_at} /></p>}
          {assignment.status === 'completed' && (
            <Link href={`/mentor/review/${assignment.student_id}/${assignment.module_id}`}>See attempts</Link>
          )}
          {assignment.status === 'assigned' && (
            <Link href={`/mentor/assignments/${assignment.id}`}>Change or delete</Link>
          )}
        </article>
      </li>
    );
  }

  return (
    <>
      <PageHeader title="Timeline" aside={<Link className="button" href="/mentor/assign">Assign a module</Link>} />
      {assignments.length === 0
        ? <p className="empty">Nothing is assigned yet.</p>
        : (
          <ol className="timeline">
            {released.map(renderItem)}
            <li className="now"><strong>Now</strong></li>
            {upcoming.map(renderItem)}
          </ol>
        )}
    </>
  );
}
