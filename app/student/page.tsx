import Link from 'next/link';
import { AnswerSheet } from '@/components/answer-sheet';
import { ScoreBubbles } from '@/components/bubbles';
import { LocalTime } from '@/components/local-time';
import { StatusBadge } from '@/components/status-badge';
import { describeKind } from '@/lib/assignments';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function StudentPage()
{
  const { supabase, profile } = await requireRole('student');
  const assignments = unwrap(await supabase.from('assignments')
    .select('id, kind, status, due_at, completed_at, modules(title, quiz_size), attempts(score_pct)')
    .order('due_at'));
  const open = assignments.filter((assignment) => assignment.status !== 'completed');
  const done = assignments.filter((assignment) => assignment.status === 'completed').reverse();
  const [next, ...later] = open;

  function isExam(assignment: typeof assignments[number]): boolean
  {
    return assignment.modules?.quiz_size === 20;
  }

  function kindLabel(assignment: typeof assignments[number]): string
  {
    return isExam(assignment) ? 'Unit exam' : describeKind(assignment.kind);
  }

  function actionLabel(assignment: typeof assignments[number]): string
  {
    if (assignment.status === 'in_progress')
    {
      return isExam(assignment) ? 'Continue exam' : 'Continue quiz';
    }
    if (isExam(assignment))
    {
      return 'Open exam';
    }
    return assignment.kind === 'quiz_only' ? 'Open quiz' : 'Open lesson';
  }

  function renderItem(assignment: typeof assignments[number])
  {
    const score = assignment.attempts?.score_pct;
    return (
      <li key={assignment.id} className="entry">
        <div>
          <h3><Link href={`/student/assignments/${assignment.id}`}>{assignment.modules?.title}</Link></h3>
          <p className="muted">
            {kindLabel(assignment)} · Due <LocalTime iso={assignment.due_at} />
          </p>
        </div>
        {typeof score === 'number' && (
          <p className="score-line"><strong>{score}%</strong> <ScoreBubbles score={score} /></p>
        )}
        <StatusBadge assignment={assignment} />
      </li>
    );
  }

  return (
    <>
      <div className="spotlight">
        <div className="spotlight-text">
          <h1>Hi, {profile.name}</h1>
          {next
            ? (
              <>
                <h2>{next.modules?.title}</h2>
                <p>{kindLabel(next)} · Due <LocalTime iso={next.due_at} /></p>
                <p className="spotlight-action">
                  <Link className="button" href={`/student/assignments/${next.id}`}>{actionLabel(next)}</Link>
                  <StatusBadge assignment={next} />
                </p>
              </>
            )
            : <h2>You have nothing to do right now.</h2>}
        </div>
        <AnswerSheet />
      </div>

      {later.length > 0 && (
        <section>
          <h2>Also to do</h2>
          <ul className="list">{later.map(renderItem)}</ul>
        </section>
      )}
      {done.length > 0 && (
        <section>
          <h2>Completed</h2>
          <ul className="list">{done.map(renderItem)}</ul>
        </section>
      )}
    </>
  );
}
