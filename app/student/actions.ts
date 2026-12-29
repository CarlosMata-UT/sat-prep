'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireRole } from '@/lib/auth';
import { toMessage } from '@/lib/errors';
import { answersSchema, parseId, type FormState } from '@/lib/validation';

export async function startQuiz(assignmentId: string): Promise<FormState>
{
  const { supabase } = await requireRole('student');
  const { data: attemptId, error } = await supabase.rpc('start_quiz', {
    p_assignment_id: parseId(assignmentId),
  });
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath('/student', 'layout');
  redirect(`/student/quiz/${attemptId}`);
}

export async function submitQuiz(attemptId: string, answers: unknown): Promise<FormState>
{
  const { supabase } = await requireRole('student');
  const input = answersSchema.safeParse(answers);
  if (!input.success)
  {
    return { error: 'The answers could not be read. Refresh the page and try again.' };
  }
  const { error } = await supabase.rpc('submit_quiz', {
    p_attempt_id: parseId(attemptId),
    p_answers: input.data,
  });
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath('/student', 'layout');
  return {};
}
