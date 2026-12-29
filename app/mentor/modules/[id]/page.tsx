import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ModuleForm } from '../module-form';
import { ResourceFields } from './resource-fields';
import { deleteResource, saveResource, setModuleStatus } from '../../actions';
import { ActionForm } from '@/components/action-form';
import { Markdown } from '@/components/markdown';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { idOrNotFound } from '@/lib/validation';

export default async function ModulePage({ params }: PageProps<'/mentor/modules/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('mentor');
  const { data: module } = await supabase.from('modules')
    .select('id, title, body, status, module_skills(skill_id, skills(name))')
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
  const published = module.status === 'published';

  return (
    <>
      <p><Link href="/mentor/modules">All modules</Link></p>
      <div className="row">
        <h1>{module.title}</h1>
        <span className={`badge ${published ? 'good' : 'neutral'}`}>{published ? 'Published' : 'Draft'}</span>
      </div>
      <p>
        {published
          ? 'You can assign this module. Moving it back to draft stops new assignments but keeps existing ones.'
          : 'Publish this module to assign it. It needs at least 10 questions.'}
      </p>
      <ActionForm
        key={module.status}
        action={setModuleStatus.bind(null, id, published ? 'draft' : 'published')}
        submitLabel={published ? 'Move to draft' : 'Publish'}
        variant="secondary"
      />

      <section>
        <h2>Lesson</h2>
        <ModuleForm module={module} skillIds={module.module_skills.map((row) => row.skill_id)} />
      </section>

      <section>
        <h2>Resources</h2>
        {resources.map((resource) => (
          <details key={resource.id} className="card">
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
        <h3>Add a resource</h3>
        <ActionForm key={resources.length} action={saveResource.bind(null, id, null)} submitLabel="Add resource">
          <ResourceFields nextPosition={(resources.at(-1)?.position ?? 0) + 1} />
        </ActionForm>
      </section>

      <section>
        <div className="row">
          <h2>Questions</h2>
          <Link className="button" href={`/mentor/modules/${id}/questions/new`}>New question</Link>
        </div>
        <p>{questions.length} questions. The target is 20.</p>
        <ul>
          {module.module_skills.map((row) => (
            <li key={row.skill_id}>
              {row.skills?.name}: {questions.filter((question) => question.skill_id === row.skill_id).length}
            </li>
          ))}
        </ul>
        <ol className="list">
          {questions.map((question) => (
            <li key={question.id} className="card">
              <Markdown text={question.prompt} />
              <Link href={`/mentor/modules/${id}/questions/${question.id}`}>Edit question</Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
