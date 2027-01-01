import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function ModulesPage()
{
  const { supabase } = await requireRole('mentor');
  const modules = unwrap(await supabase.from('modules')
    .select('id, title, status, questions(count), module_skills(skills(section))')
    .order('title'));
  const sectionOf = (module: typeof modules[number]) => module.module_skills[0]?.skills?.section ?? 'No skills yet';
  const sections = [...new Set(modules.map(sectionOf))].sort();

  return (
    <>
      <PageHeader title="Modules" aside={<Link className="button" href="/mentor/modules/new">New module</Link>} />
      {modules.length === 0 && <p className="empty">There are no modules yet.</p>}
      <div className="columns">
        {sections.map((section) => (
          <section key={section}>
            <h2>{section}</h2>
            <ul className="list">
              {modules.filter((module) => sectionOf(module) === section).map((module) => (
                <li key={module.id} className="entry">
                  <div>
                    <h3><Link href={`/mentor/modules/${module.id}`}>{module.title}</Link></h3>
                    <p className="muted">{module.questions[0]?.count ?? 0} questions</p>
                  </div>
                  <span className={`badge ${module.status === 'published' ? 'good' : ''}`}>
                    {module.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
