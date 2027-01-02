import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { UnitMark } from '@/components/unit-mark';
import { requireRole } from '@/lib/auth';
import { groupIntoUnits, type ModuleKind, type Unit } from '@/lib/curriculum';
import { unwrap } from '@/lib/errors';

const KINDS: [ModuleKind, string, string][] = [
  ['lesson', 'lesson', 'lessons'],
  ['review', 'review', 'reviews'],
  ['exam', 'exam', 'exams'],
];

function describeContents(unit: Unit<unknown>): string
{
  return KINDS.flatMap(([kind, one, many]) =>
  {
    const count = unit.items.filter((item) => item.kind === kind).length;
    return count > 0 ? `${count} ${count === 1 ? one : many}` : [];
  }).join(', ');
}

export default async function ModulesPage()
{
  const { supabase } = await requireRole('mentor');
  const modules = unwrap(await supabase.from('modules')
    .select('id, title, status, questions(count), module_skills(skills(section, domain))'))
    .map((module) => ({ ...module, skills: module.module_skills.flatMap((row) => row.skills ?? []) }));
  const units = groupIntoUnits(modules);
  const sections = [...new Set(units.map((unit) => unit.section))];

  return (
    <>
      <PageHeader title="Modules" aside={<Link className="button" href="/mentor/modules/new">New module</Link>}>
        <p>Open a module to edit it, or assign it from here.</p>
      </PageHeader>
      {modules.length === 0 && <p className="empty">There are no modules yet.</p>}
      <div className="course">
        {sections.map((section) => (
          <section key={section}>
            <h2>{section}</h2>
            {units.filter((unit) => unit.section === section).map((unit) => (
              <div key={unit.key} className={`unit-card unit-${unit.number}`}>
                <div className="unit-head">
                  <UnitMark number={unit.number} />
                  <div>
                    <h3>{unit.name}</h3>
                    <p>{describeContents(unit)}</p>
                  </div>
                </div>
                <ul>
                  {unit.items.map(({ module, number, name, kind }) => (
                    <li key={module.id}>
                      <span className="module-number">{number}</span>
                      <Link href={`/mentor/modules/${module.id}`}>{name}</Link>
                      {kind === 'review' && <span className="kind">Review</span>}
                      {module.status === 'published'
                        ? (
                          <Link
                            className="assign-link" href={`/mentor/assign?module=${module.id}`}
                            aria-label={`Assign ${module.title}`}
                          >
                            Assign
                          </Link>
                        )
                        : <span className="draft">Draft, {module.questions[0]?.count ?? 0} questions</span>}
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
