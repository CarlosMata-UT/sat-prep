import Link from 'next/link';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function ModulesPage()
{
  const { supabase } = await requireRole('mentor');
  const modules = unwrap(await supabase.from('modules')
    .select('id, title, status, questions(count)')
    .order('title'));

  return (
    <>
      <div className="row">
        <h1>Modules</h1>
        <Link className="button" href="/mentor/modules/new">New module</Link>
      </div>
      {modules.length === 0 && <p>There are no modules yet.</p>}
      <ul className="list">
        {modules.map((module) => (
          <li key={module.id} className="card row">
            <Link href={`/mentor/modules/${module.id}`}>{module.title}</Link>
            <span className="muted">
              {module.questions[0]?.count ?? 0} questions · {module.status === 'published' ? 'Published' : 'Draft'}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
