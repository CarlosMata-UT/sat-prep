import { notFound } from 'next/navigation';
import { deleteAssignment, updateAssignment } from '../../actions';
import { ScheduleFields } from '../../schedule-fields';
import { ActionForm } from '@/components/action-form';
import { PageHeader } from '@/components/page-header';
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
      <PageHeader title={assignment.modules?.title} back={{ href: '/mentor', label: 'Timeline' }}>
        <p>Change or delete this assignment</p>
      </PageHeader>
      {assignment.status === 'assigned'
        ? (
          <div className="panel form-card">
            <ActionForm action={updateAssignment.bind(null, id)} submitLabel="Save changes">
              <ScheduleFields kind={assignment.kind} releaseAt={assignment.release_at} dueAt={assignment.due_at} />
            </ActionForm>
            <ActionForm
              action={deleteAssignment.bind(null, id)}
              submitLabel="Delete assignment"
              confirmText="Delete this assignment?"
              variant="danger"
            />
          </div>
        )
        : <p className="empty">The quiz has already been started, so this assignment can no longer be changed.</p>}
    </>
  );
}
