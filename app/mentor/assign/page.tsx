import Link from 'next/link';
import { z } from 'zod';
import { createAssignment } from '../actions';
import { ScheduleFields } from '../schedule-fields';
import { ActionForm } from '@/components/action-form';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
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
  const [studentResult, moduleResult] = await Promise.all([
    supabase.from('profiles').select('id, name').eq('role', 'student').order('name'),
    supabase.from('modules').select('id, title').eq('status', 'published').order('title'),
  ]);
  const students = unwrap(studentResult);
  const modules = unwrap(moduleResult);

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
      <div className="panel form-card">
        <ActionForm action={createAssignment} submitLabel="Assign">
          <label>
            Student
            <select name="studentId" defaultValue={prefill.student}>
              {students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}
            </select>
          </label>
          <label>
            Module
            <select name="moduleId" defaultValue={prefill.module}>
              {modules.map((module) => <option key={module.id} value={module.id}>{module.title}</option>)}
            </select>
          </label>
          <ScheduleFields kind={prefill.kind} releaseAt={new Date().toISOString()} />
        </ActionForm>
      </div>
    </>
  );
}
