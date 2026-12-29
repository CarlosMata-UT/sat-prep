import Link from 'next/link';
import { notFound } from 'next/navigation';
import { deleteAssignment, updateAssignment } from '../../actions';
import { ScheduleFields } from '../../schedule-fields';
import { ActionForm } from '@/components/action-form';
import { requireRole } from '@/lib/auth';
import { idOrNotFound } from '@/lib/validation';

export default async function EditAssignmentPage({ params }: PageProps<'/mentor/assignments/[id]'>)
{
  const id = idOrNotFound((await params).id);
  const { supabase } = await requireRole('mentor');
  const { data: assignment } = await supabase.from('assignments')
    .select('kind, status, release_at, due_at, modules(title)')
    .eq('id', id)
    .maybeSingle();
  if (!assignment)
  {
    notFound();
  }

  return (
    <>
      <p><Link href="/mentor">Back to timeline</Link></p>
      <h1>{assignment.modules?.title}</h1>
      {assignment.status === 'assigned'
        ? (
          <>
            <ActionForm action={updateAssignment.bind(null, id)} submitLabel="Save changes">
              <ScheduleFields kind={assignment.kind} releaseAt={assignment.release_at} dueAt={assignment.due_at} />
            </ActionForm>
            <ActionForm
              action={deleteAssignment.bind(null, id)}
              submitLabel="Delete assignment"
              confirmText="Delete this assignment?"
              variant="danger"
            />
          </>
        )
        : <p>The quiz has already been started, so this assignment can no longer be changed.</p>}
    </>
  );
}
