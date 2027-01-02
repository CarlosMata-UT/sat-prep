// Sorts modules into the units of the course. Units come from the numbers in the titles,
// such as "4.1 Area and volume" and "Unit 4 exam: Geometry". Modules without a number go
// by their skills, so modules the mentor writes end up in the right unit too.

export interface CourseModule
{
  id: string;
  title: string;
  skills: { section: string; domain: string }[];
}

export type ModuleKind = 'lesson' | 'review' | 'exam';

export interface UnitItem<T>
{
  module: T;
  number: string;
  name: string;
  kind: ModuleKind;
}

export interface Unit<T>
{
  key: string;
  number: string;
  name: string;
  section: string;
  items: UnitItem<T>[];
}

const KIND_ORDER: ModuleKind[] = ['lesson', 'review', 'exam'];

export function parseTitle(title: string): { unit: string; number: string; name: string; kind: ModuleKind }
{
  const exam = /^Unit (\d+) exam: (.+)$/.exec(title);
  if (exam)
  {
    return { unit: exam[1] ?? '', number: '', name: 'Unit exam', kind: 'exam' };
  }
  const [, unit = '', part = '', rest = title] = /^(\d+)\.(\d+) (.+)$/.exec(title) ?? [];
  const isReview = rest.startsWith('Review: ');
  return {
    unit,
    number: unit && `${unit}.${part}`,
    name: isReview ? rest.slice('Review: '.length) : rest,
    kind: isReview ? 'review' : 'lesson',
  };
}

// The section and domain that most of the skills belong to.
function mainArea(skills: CourseModule['skills']): { section: string; domain: string }
{
  const count = (domain: string) => skills.filter((skill) => skill.domain === domain).length;
  return [...skills].sort((a, b) => count(b.domain) - count(a.domain) || a.domain.localeCompare(b.domain))[0]
    ?? { section: 'Other', domain: 'No skills yet' };
}

export function groupIntoUnits<T extends CourseModule>(modules: T[]): Unit<T>[]
{
  const entries = modules.map((module) =>
    ({ module, ...parseTitle(module.title), ...mainArea(module.skills) }));

  // A unit is named after the area of its lessons, because reviews can mix areas.
  const areas = new Map<string, { section: string; domain: string }>();
  for (const kind of KIND_ORDER)
  {
    for (const entry of entries.filter((item) => item.unit && item.kind === kind))
    {
      areas.set(entry.unit, areas.get(entry.unit) ?? { section: entry.section, domain: entry.domain });
    }
  }

  const units = new Map<string, Unit<T>>();
  for (const { module, unit, number, name, kind, section, domain } of entries)
  {
    const unitNumber = unit || [...areas].find(([, area]) => area.domain === domain)?.[0] || '';
    const area = areas.get(unitNumber) ?? { section, domain };
    const key = unitNumber || domain;
    const group = units.get(key) ?? { key, number: unitNumber, name: area.domain, section: area.section, items: [] };
    group.items.push({ module, number, name, kind });
    units.set(key, group);
  }

  const byNumber = (a: string, b: string) =>
    Number(!a) - Number(!b) || a.localeCompare(b, 'en', { numeric: true });
  for (const unit of units.values())
  {
    unit.items.sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind)
      || byNumber(a.number, b.number) || a.name.localeCompare(b.name));
  }
  return [...units.values()].sort((a, b) => a.section.localeCompare(b.section)
    || byNumber(a.number, b.number) || a.name.localeCompare(b.name));
}
