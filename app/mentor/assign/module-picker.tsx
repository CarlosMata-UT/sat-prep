'use client';

import { useState } from 'react';
import { UnitMark } from '@/components/unit-mark';
import type { Unit, UnitItem } from '@/lib/curriculum';

export interface PickerModule
{
  id: string;
  title: string;
}

interface Props
{
  students: { id: string; name: string }[];
  units: Unit<PickerModule>[];
  // What a student has already done, by "student id/module id".
  notes: Record<string, string>;
  studentId?: string;
  moduleId?: string;
}

// The student and the module, because what is shown next to a module depends on the student.
export function ModulePicker({ students, units, notes, studentId, moduleId }: Props)
{
  const [student, setStudent] = useState(studentId ?? students[0]?.id ?? '');
  const [selected, setSelected] = useState(moduleId ?? '');
  const [search, setSearch] = useState('');
  const first = units.find((unit) => unit.items.some((item) => item.module.id === moduleId)) ?? units[0];
  const [openUnit, setOpenUnit] = useState(first?.key);

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (unit: Unit<PickerModule>, item: UnitItem<PickerModule>) =>
  {
    const text = `${item.module.title} ${unit.name}`.toLowerCase();
    return words.every((word) => text.includes(word));
  };
  const shown = units
    .map((unit) => ({ ...unit, items: unit.items.filter((item) => matches(unit, item)) }))
    .filter((unit) => unit.items.length > 0);
  const title = units.flatMap((unit) => unit.items).find((item) => item.module.id === selected)?.module.title;

  return (
    <>
      <fieldset className="picker">
        <legend>Choose a module</legend>
        <label className="picker-search">
          Search
          <input
            type="search" value={search} placeholder="For example: percentages"
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) =>
            {
              if (event.key === 'Enter')
              {
                event.preventDefault();
              }
            }}
          />
        </label>
        {shown.length === 0 && <p className="empty">No module matches “{search}”.</p>}
        {shown.map((unit) =>
        {
          const open = words.length > 0 || unit.key === openUnit;
          return (
            <div key={unit.key} className="picker-unit">
              <button
                type="button" className="plain" aria-expanded={open} disabled={words.length > 0}
                onClick={() => setOpenUnit(open ? undefined : unit.key)}
              >
                <UnitMark number={unit.number} section={unit.section} />
                <span>{unit.name}</span>
                <span className="picker-count">{unit.items.length}</span>
              </button>
              {open && unit.items.map(({ module, number, name, kind }) => (
                <label key={module.id} className="picker-option">
                  <input
                    type="radio" name="picked" value={module.id} checked={module.id === selected}
                    onChange={() => setSelected(module.id)}
                  />
                  <span className="module-number">{number}</span>
                  <span>{kind === 'review' ? `Review: ${name}` : name}</span>
                  <span className="picker-note">{notes[`${student}/${module.id}`]}</span>
                </label>
              ))}
            </div>
          );
        })}
      </fieldset>
      {/* Keeps the choice when its unit is closed or the search hides it. */}
      <input type="hidden" name="moduleId" value={selected} />
      <div className="chosen" aria-live="polite">
        <span>You are assigning</span>
        <strong>{title ?? 'Nothing chosen yet'}</strong>
      </div>
      <label className="assign-student">
        Student
        <select name="studentId" value={student} onChange={(event) => setStudent(event.target.value)}>
          {students.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
    </>
  );
}
