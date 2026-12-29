import { createAssignment } from '../actions';
import { ScheduleFields } from '../schedule-fields';
import { ActionForm } from '@/components/action-form';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

export default async function AssignPage()
{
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
        <h1>Assign a module</h1>
        <p>{students.length === 0 ? 'No student is linked to you yet.' : 'Publish a module first.'}</p>
      </>
    );
  }

  return (
    <>
      <h1>Assign a module</h1>
      <ActionForm action={createAssignment} submitLabel="Assign">
        <label>
          Student
          <select name="studentId">
            {students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}
          </select>
        </label>
        <label>
          Module
          <select name="moduleId">
            {modules.map((module) => <option key={module.id} value={module.id}>{module.title}</option>)}
          </select>
        </label>
        <ScheduleFields releaseAt={new Date().toISOString()} />
      </ActionForm>
    </>
  );
}
