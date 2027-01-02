import Link from 'next/link';
import { z } from 'zod';
import { ModulePicker } from './module-picker';
import { createAssignment } from '../actions';
import { ScheduleFields } from '../schedule-fields';
import { ActionForm } from '@/components/action-form';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { groupIntoUnits } from '@/lib/curriculum';
import { unwrap } from '@/lib/errors';

// The Assign button on "Needs attention" fills in the form through the URL.
const prefillSchema = z.object({
  student: z.uuid().optional().catch(undefined),
  module: z.uuid().optional().catch(undefined),
  kind: z.enum(['module', 'quiz_only']).optional().catch(undefined),
});

export default async function AssignPage({ searchParams }: PageProps<'/mentor/assign'>)
{
  const prefill = prefillSchema.parse(await searchParams);
  const { supabase } = await requireRole('mentor');
  const [studentResult, moduleResult, openResult, reviewResult] = await Promise.all([
    supabase.from('profiles').select('id, name').eq('role', 'student').order('name'),
    supabase.from('modules')
      .select('id, title, module_skills(skills(section, domain))')
      .eq('status', 'published'),
    supabase.from('assignments').select('student_id, module_id').neq('status', 'completed'),
    supabase.from('module_review').select('student_id, module_id, score_pct'),
  ]);
  const students = unwrap(studentResult);
  const modules = unwrap(moduleResult).map(({ id, title, module_skills: rows }) =>
    ({ id, title, skills: rows.flatMap((row) => row.skills ?? []) }));
  const notes = Object.fromEntries([
    ...unwrap(reviewResult).map((row) => [`${row.student_id}/${row.module_id}`, `Last score ${row.score_pct}%`]),
    ...unwrap(openResult).map((row) => [`${row.student_id}/${row.module_id}`, 'Already assigned']),
  ]);

  if (students.length === 0 || modules.length === 0)
  {
    return (
      <>
        <PageHeader title="Assign a module" />
        <p className="empty">{students.length === 0 ? 'No student is linked to you yet.' : 'Publish a module first.'}</p>
      </>
    );
  }

  if (prefill.module && !modules.some((module) => module.id === prefill.module))
  {
    return (
      <>
        <PageHeader title="Assign a module" />
        <p className="empty">This module is a draft. <Link href={`/mentor/modules/${prefill.module}`}>Publish it</Link> before you assign it.</p>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Assign a module" />
      <div className="assign">
        <ActionForm action={createAssignment} submitLabel="Assign">
          <ModulePicker
            students={students} units={groupIntoUnits(modules)} notes={notes}
            studentId={prefill.student} moduleId={prefill.module}
          />
          <ScheduleFields kind={prefill.kind} releaseAt={new Date().toISOString()} />
        </ActionForm>
      </div>
    </>
  );
}
