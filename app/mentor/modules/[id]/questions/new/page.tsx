import { QuestionForm } from '../question-form';
import { PageHeader } from '@/components/page-header';
import { idOrNotFound } from '@/lib/validation';

export default async function NewQuestionPage({ params }: PageProps<'/mentor/modules/[id]/questions/new'>)
{
  const moduleId = idOrNotFound((await params).id);
  return (
    <>
      <PageHeader title="New question" back={{ href: `/mentor/modules/${moduleId}`, label: 'Module' }} />
      <div className="form"><QuestionForm moduleId={moduleId} /></div>
    </>
  );
}
