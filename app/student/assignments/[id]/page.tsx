import Link from 'next/link';
import { notFound } from 'next/navigation';
import { startQuiz } from '../../actions';
import { ActionForm } from '@/components/action-form';
import { LocalTime } from '@/components/local-time';
import { Markdown } from '@/components/markdown';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { idOrNotFound } from '@/lib/validation';

const RESOURCE_TYPES: Record<string, string> = {
  youtube: 'YouTube',
  khan: 'Khan Academy',
  link: 'Website',
};

export default async function AssignmentPage({ params }: PageProps<'/student/assignments/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('student');
  const { data: assignment } = await supabase.from('assignments')
    .select('kind, status, due_at, completed_at, module_id, modules(title, body, quiz_size), attempts(id)')
    .eq('id', id)
    .maybeSingle();
  if (!assignment)
  {
    notFound();
  }
  const resources = unwrap(await supabase.from('resources')
    .select('id, type, title, url')
    .eq('module_id', assignment.module_id)
    .order('position').order('title'));
  const size = assignment.modules?.quiz_size ?? 10;
  const noun = size === 10 ? 'quiz' : 'exam';
  const showLesson = assignment.kind === 'module';

  return (
    <>
      <PageHeader title={assignment.modules?.title} back={{ href: '/student', label: 'My modules' }}>
        <p className="meta">
          <StatusBadge assignment={assignment} />
          <span>Due <LocalTime iso={assignment.due_at} /></span>
        </p>
      </PageHeader>

      <div className={showLesson ? 'split' : undefined}>
        {showLesson && (
          <article className="lesson"><Markdown text={assignment.modules?.body ?? ''} /></article>
        )}
        <div className="side">
          <div className="quiz-card">
            <h2>{noun === 'quiz' ? 'Quiz' : 'Exam'}</h2>
            {assignment.status === 'completed' && assignment.attempts
              ? <Link className="button" href={`/student/results/${assignment.attempts.id}`}>See results</Link>
              : (
                <>
                  <p>{size} questions. You will see the answers after you submit.</p>
                  <ActionForm
                    action={startQuiz.bind(null, id)}
                    submitLabel={`${assignment.attempts ? 'Continue' : 'Start'} ${noun}`}
                  />
                </>
              )}
          </div>
          {showLesson && resources.length > 0 && (
            <div className="resources">
              <h2>Resources</h2>
              <ul className="list">
                {resources.map((resource) => (
                  <li key={resource.id}>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title}</a>
                    <span className="muted">{RESOURCE_TYPES[resource.type]} · Opens in a new tab</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
