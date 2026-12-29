import Link from 'next/link';
import { QuestionForm } from '../question-form';
import { idOrNotFound } from '@/lib/validation';

export default async function NewQuestionPage({ params }: PageProps<'/mentor/modules/[id]/questions/new'>)
{
  const moduleId = idOrNotFound((await params).id);
  return (
    <>
      <p><Link href={`/mentor/modules/${moduleId}`}>Back to module</Link></p>
      <h1>New question</h1>
      <QuestionForm moduleId={moduleId} />
    </>
  );
}
