import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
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
      <PageHeader title="Modules" aside={<Link className="button" href="/mentor/modules/new">New module</Link>} />
      {modules.length === 0 && <p className="empty">There are no modules yet.</p>}
      <ul className="list grid">
        {modules.map((module) => (
          <li key={module.id} className="card link-card">
            <h2><Link href={`/mentor/modules/${module.id}`}>{module.title}</Link></h2>
            <p className="meta">
              <span className={`badge ${module.status === 'published' ? 'good' : ''}`}>
                {module.status === 'published' ? 'Published' : 'Draft'}
              </span>
              <span className="muted">{module.questions[0]?.count ?? 0} questions</span>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
