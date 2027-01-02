import { describe, expect, it } from 'vitest';
import { groupIntoUnits } from '@/lib/curriculum';
import { seedModules } from '@/scripts/seed-data/index';
import { skills } from '@/scripts/seed-data/skills';

const areas = new Map(Object.entries(skills).flatMap(([section, domains]) =>
  Object.entries(domains).flatMap(([domain, names]) =>
    names.map((name) => [name, { section, domain }] as const))));

function toModule(title: string, skillNames: string[])
{
  return { id: title, title, skills: skillNames.flatMap((name) => areas.get(name) ?? []) };
}

const course = seedModules.map((module) =>
  toModule(module.title, [...new Set(module.questions.map((question) => question.skill))]));

describe('groupIntoUnits', () =>
{
  it('puts the whole course into its 8 units, in order', () =>
  {
    const units = groupIntoUnits([...course].reverse());
    expect(units.map((unit) => unit.number)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8']);
    expect(units.map((unit) => unit.section)).toEqual([
      ...Array<string>(4).fill('Math'), ...Array<string>(4).fill('Reading and Writing'),
    ]);
    expect(units.flatMap((unit) => unit.items.map((item) => item.module.title)))
      .toEqual(seedModules.map((module) => module.title));
  });

  it('puts a module without a number into the unit of its skills, after the numbered lessons', () =>
  {
    const units = groupIntoUnits([...course, toModule('My circles', ['Circles'])]);
    const names = units[3]!.items.map((item) => item.name);
    expect(names.indexOf('My circles')).toBe(names.indexOf('Circles') + 1);
  });

  it('works when no module has a number or a skill', () =>
  {
    const units = groupIntoUnits([toModule('Geometry', ['Circles']), toModule('Empty', [])]);
    expect(units.map((unit) => [unit.name, unit.number])).toEqual([
      ['Geometry and Trigonometry', ''], ['No skills yet', ''],
    ]);
  });
});
