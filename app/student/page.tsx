import Link from 'next/link';
import { LocalTime } from '@/components/local-time';
import { StatusBadge } from '@/components/status-badge';
import { describeKind } from '@/lib/assignments';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function StudentPage()
{
  const { supabase } = await requireRole('student');
  const assignments = unwrap(await supabase.from('assignments')
    .select('id, kind, status, due_at, completed_at, modules(title), attempts(score_pct)')
    .order('due_at'));
  const open = assignments.filter((assignment) => assignment.status !== 'completed');
  const done = assignments.filter((assignment) => assignment.status === 'completed').reverse();

  function renderItem(assignment: typeof assignments[number])
  {
    const score = assignment.attempts?.score_pct;
    return (
      <li key={assignment.id} className="card">
        <div className="row">
          <h3><Link href={`/student/assignments/${assignment.id}`}>{assignment.modules?.title}</Link></h3>
          <StatusBadge assignment={assignment} />
        </div>
        <p className="muted">
          {describeKind(assignment.kind)} · Due <LocalTime iso={assignment.due_at} />
          {typeof score === 'number' && ` · Score ${score}%`}
        </p>
      </li>
    );
  }

  return (
    <>
      <h1>My modules</h1>
      <h2>To do</h2>
      {open.length === 0 ? <p>You have nothing to do right now.</p> : <ul className="list">{open.map(renderItem)}</ul>}
      {done.length > 0 && (
        <>
          <h2>Completed</h2>
          <ul className="list">{done.map(renderItem)}</ul>
        </>
      )}
    </>
  );
}
