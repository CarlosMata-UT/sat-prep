import Link from 'next/link';
import { notFound } from 'next/navigation';
import { startQuiz } from '../../actions';
import { ActionForm } from '@/components/action-form';
import { LocalTime } from '@/components/local-time';
import { Markdown } from '@/components/markdown';
import { StatusBadge } from '@/components/status-badge';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { idOrNotFound } from '@/lib/validation';

export default async function AssignmentPage({ params }: PageProps<'/student/assignments/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('student');
  const { data: assignment } = await supabase.from('assignments')
    .select('kind, status, due_at, completed_at, module_id, modules(title, body), attempts(id)')
    .eq('id', id)
    .maybeSingle();
  if (!assignment)
  {
    notFound();
  }
  const resources = unwrap(await supabase.from('resources')
    .select('id, title, url')
    .eq('module_id', assignment.module_id)
    .order('position').order('title'));
  const showLesson = assignment.kind === 'module';

  return (
    <>
      <p><Link href="/student">My modules</Link></p>
      <div className="row">
        <h1>{assignment.modules?.title}</h1>
        <StatusBadge assignment={assignment} />
      </div>
      <p className="muted">Due <LocalTime iso={assignment.due_at} /></p>

      {showLesson && (
        <div className="lesson"><Markdown text={assignment.modules?.body ?? ''} /></div>
      )}
      {showLesson && resources.length > 0 && (
        <section>
          <h2>Resources</h2>
          <ul>
            {resources.map((resource) => (
              <li key={resource.id}>
                <a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Quiz</h2>
        {assignment.status === 'completed' && assignment.attempts
          ? <Link className="button" href={`/student/results/${assignment.attempts.id}`}>See results</Link>
          : (
            <>
              <p>10 questions. You will see the answers after you submit.</p>
              <ActionForm
                action={startQuiz.bind(null, id)}
                submitLabel={assignment.attempts ? 'Continue quiz' : 'Start quiz'}
              />
            </>
          )}
      </section>
    </>
  );
}
