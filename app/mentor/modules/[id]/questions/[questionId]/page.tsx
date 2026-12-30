import { notFound } from 'next/navigation';
import { QuestionForm } from '../question-form';
import { deleteQuestion } from '../../../../actions';
import { ActionForm } from '@/components/action-form';
import { PageHeader } from '@/components/page-header';
import { requireRole } from '@/lib/auth';
import { choicesSchema, idOrNotFound } from '@/lib/validation';

export default async function EditQuestionPage({ params }: PageProps<'/mentor/modules/[id]/questions/[questionId]'>)
{
  const values = await params;
  const moduleId = idOrNotFound(values.id);
  const questionId = idOrNotFound(values.questionId);
  const { supabase } = await requireRole('mentor');
  const { data: question } = await supabase.from('questions')
    .select('id, skill_id, prompt, choices, answer_keys(answer, explanation)')
    .eq('id', questionId)
    .eq('module_id', moduleId)
    .maybeSingle();
  if (!question)
  {
    notFound();
  }

  return (
    <>
      <PageHeader title="Edit question" back={{ href: `/mentor/modules/${moduleId}`, label: 'Module' }}>
        <p>Changes do not affect quizzes that are already graded.</p>
      </PageHeader>
      <div className="card">
        <QuestionForm
          moduleId={moduleId}
          question={{
            id: question.id,
            skillId: question.skill_id,
            prompt: question.prompt,
            choices: choicesSchema.parse(question.choices),
            answer: question.answer_keys?.answer,
            explanation: question.answer_keys?.explanation,
          }}
        />
        <ActionForm
          action={deleteQuestion.bind(null, moduleId, questionId)}
          submitLabel="Delete question"
          confirmText="Delete this question?"
          variant="danger"
        />
      </div>
    </>
  );
}
