import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function ModulesPage()
{
  const { supabase } = await requireRole('mentor');
  const modules = unwrap(await supabase.from('modules')
    .select('id, title, status, questions(count), module_skills(skills(section, domain))')
    .order('title'));
  const sectionOf = (module: typeof modules[number]) => module.module_skills[0]?.skills?.section ?? 'No skills yet';
  const sections = [...new Set(modules.map(sectionOf))].sort();

  // The domain most of the module's skills belong to. Reviews can include a skill from another one.
  function domainOf(module: typeof modules[number]): string
  {
    const domains = module.module_skills.flatMap((item) => item.skills?.domain ?? []);
    const count = (domain: string) => domains.filter((item) => item === domain).length;
    return domains.sort((a, b) => count(b) - count(a) || a.localeCompare(b))[0] ?? 'Other';
  }

  // In the order of the modules' titles, which are numbered.
  function domainsIn(section: string): [string, typeof modules][]
  {
    const groups = new Map<string, typeof modules>();
    for (const item of modules.filter((module) => sectionOf(module) === section))
    {
      const domain = domainOf(item);
      groups.set(domain, [...(groups.get(domain) ?? []), item]);
    }
    return [...groups];
  }

  return (
    <>
      <PageHeader title="Modules" aside={<Link className="button" href="/mentor/modules/new">New module</Link>} />
      {modules.length === 0 && <p className="empty">There are no modules yet.</p>}
      <div className="columns">
        {sections.map((section) => (
          <section key={section}>
            <h2>{section}</h2>
            {domainsIn(section).map(([domain, group]) => (
              <div key={domain}>
                <h3 className="unit">{domain}</h3>
                <ul className="list">
                  {group.map((module) => (
                    <li key={module.id} className="entry">
                      <div>
                        <h4><Link href={`/mentor/modules/${module.id}`}>{module.title}</Link></h4>
                        <p className="muted">{module.questions[0]?.count ?? 0} questions</p>
                      </div>
                      <span className={`badge ${module.status === 'published' ? 'good' : ''}`}>
                        {module.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
