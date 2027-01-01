import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ModuleForm } from '../module-form';
import { ResourceFields } from './resource-fields';
import { deleteResource, saveResource, setModuleStatus } from '../../actions';
import { ActionForm } from '@/components/action-form';
import { Markdown } from '@/components/markdown';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { idOrNotFound } from '@/lib/validation';

export default async function ModulePage({ params }: PageProps<'/mentor/modules/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('mentor');
  const { data: module } = await supabase.from('modules')
    .select('id, title, body, status, quiz_size, module_skills(skill_id, skills(name))')
    .eq('id', id)
    .maybeSingle();
  if (!module)
  {
    notFound();
  }
  const [resourceResult, questionResult] = await Promise.all([
    supabase.from('resources').select('*').eq('module_id', id).order('position').order('title'),
    supabase.from('questions').select('id, prompt, skill_id').eq('module_id', id).order('created_at').order('id'),
  ]);
  const resources = unwrap(resourceResult);
  const questions = unwrap(questionResult);
  const skillNames = new Map(module.module_skills.map((row) => [row.skill_id, row.skills?.name]));
  const published = module.status === 'published';

  return (
    <>
      <PageHeader title={module.title} back={{ href: '/mentor/modules', label: 'Modules' }} />
      <div className="split editor">
        <div>
          <section id="lesson">
            <h2>Lesson</h2>
            <ModuleForm module={module} skillIds={module.module_skills.map((row) => row.skill_id)} />
          </section>

          <section id="resources">
            <h2>Resources</h2>
            {resources.map((resource) => (
              <details key={resource.id} className="fold">
                <summary>{resource.position}. {resource.title}</summary>
                <ActionForm action={saveResource.bind(null, id, resource.id)} submitLabel="Save resource">
                  <ResourceFields resource={resource} />
                </ActionForm>
                <ActionForm
                  action={deleteResource.bind(null, id, resource.id)}
                  submitLabel="Delete resource"
                  confirmText={`Delete "${resource.title}"?`}
                  variant="danger"
                />
              </details>
            ))}
            <div className="panel">
              <h3>Add a resource</h3>
              <ActionForm key={resources.length} action={saveResource.bind(null, id, null)} submitLabel="Add resource">
                <ResourceFields nextPosition={(resources.at(-1)?.position ?? 0) + 1} />
              </ActionForm>
            </div>
          </section>

          <section id="questions">
            <div className="row">
              <h2>Questions</h2>
              <Link className="button" href={`/mentor/modules/${id}/questions/new`}>New question</Link>
            </div>
            <ol className="list">
              {questions.map((question, index) => (
                <li key={question.id} className="question-row">
                  <strong>{index + 1}</strong>
                  <div>
                    <p className="muted">{skillNames.get(question.skill_id)}</p>
                    <Markdown text={question.prompt} />
                  </div>
                  <Link href={`/mentor/modules/${id}/questions/${question.id}`} aria-label={`Edit question ${index + 1}`}>
                    Edit
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="side">
          <div className="panel">
            <span className={`badge ${published ? 'good' : ''}`}>{published ? 'Published' : 'Draft'}</span>
            <p>
              {published
                ? 'You can assign this module. Moving it back to draft stops new assignments but keeps existing ones.'
                : `Publish this module to assign it. It needs at least ${module.quiz_size} questions.`}
            </p>
            <ActionForm
              key={module.status}
              action={setModuleStatus.bind(null, id, published ? 'draft' : 'published')}
              submitLabel={published ? 'Move to draft' : 'Publish'}
              variant="secondary"
            />
          </div>
          <nav className="contents" aria-label="On this page">
            <a href="#lesson">Lesson</a>
            <a href="#resources">Resources</a>
            <a href="#questions">Questions</a>
          </nav>
          <p>
            <strong>{questions.length} questions.</strong> The target is {module.quiz_size * 2}, and each
            {' '}{module.quiz_size === 10 ? 'quiz' : 'exam'} uses {module.quiz_size}.
          </p>
          <ul className="list skill-counts">
            {module.module_skills.map((row) => (
              <li key={row.skill_id}>
                <span>{row.skills?.name}</span>
                <strong>{questions.filter((question) => question.skill_id === row.skill_id).length}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
