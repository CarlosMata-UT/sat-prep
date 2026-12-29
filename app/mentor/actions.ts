'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireRole } from '@/lib/auth';
import { toMessage } from '@/lib/errors';
import {
  assigneeSchema, firstError, moduleSchema, parseId, questionSchema, resourceSchema, scheduleSchema,
  type FormState,
} from '@/lib/validation';

// The generated types do not know that these database arguments accept null.
const NEW_ID = null as unknown as string;

export async function saveModule(moduleId: string | null, _state: FormState, data: FormData): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const input = moduleSchema.safeParse({
    title: data.get('title'),
    body: data.get('body'),
    skillIds: data.getAll('skillIds'),
  });
  if (!input.success)
  {
    return { error: firstError(input.error) };
  }
  const { data: id, error } = await supabase.rpc('save_module', {
    p_module_id: moduleId === null ? NEW_ID : parseId(moduleId),
    p_title: input.data.title,
    p_body: input.data.body,
    p_skill_ids: input.data.skillIds,
  });
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath('/mentor', 'layout');
  redirect(`/mentor/modules/${id}`);
}

export async function setModuleStatus(
  moduleId: string,
  status: 'draft' | 'published',
): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const { error } = await supabase.from('modules')
    .update({ status: status === 'published' ? 'published' : 'draft' })
    .eq('id', parseId(moduleId));
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath('/mentor', 'layout');
  return {};
}

export async function saveResource(
  moduleId: string,
  resourceId: string | null,
  _state: FormState,
  data: FormData,
): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const input = resourceSchema.safeParse(Object.fromEntries(data));
  if (!input.success)
  {
    return { error: firstError(input.error) };
  }
  const { error } = resourceId === null
    ? await supabase.from('resources').insert({ ...input.data, module_id: parseId(moduleId) })
    : await supabase.from('resources').update(input.data).eq('id', parseId(resourceId));
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath(`/mentor/modules/${moduleId}`);
  return {};
}

export async function deleteResource(moduleId: string, resourceId: string): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const { error } = await supabase.from('resources').delete().eq('id', parseId(resourceId));
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath(`/mentor/modules/${moduleId}`);
  return {};
}

export async function saveQuestion(
  moduleId: string,
  questionId: string | null,
  _state: FormState,
  data: FormData,
): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const input = questionSchema.safeParse({
    skillId: data.get('skillId'),
    prompt: data.get('prompt'),
    choices: data.getAll('choices'),
    answer: data.get('answer'),
    explanation: data.get('explanation'),
  });
  if (!input.success)
  {
    return { error: firstError(input.error) };
  }
  const { error } = await supabase.rpc('save_question', {
    p_question_id: questionId === null ? NEW_ID : parseId(questionId),
    p_module_id: parseId(moduleId),
    p_skill_id: input.data.skillId,
    p_prompt: input.data.prompt,
    p_choices: input.data.choices,
    p_answer: input.data.answer,
    p_explanation: input.data.explanation,
  });
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath(`/mentor/modules/${moduleId}`);
  redirect(`/mentor/modules/${moduleId}`);
}

export async function deleteQuestion(moduleId: string, questionId: string): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const { error } = await supabase.from('questions').delete().eq('id', parseId(questionId));
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath(`/mentor/modules/${moduleId}`);
  redirect(`/mentor/modules/${moduleId}`);
}

export async function createAssignment(_state: FormState, data: FormData): Promise<FormState>
{
  const { supabase, profile } = await requireRole('mentor');
  const fields = Object.fromEntries(data);
  const assignee = assigneeSchema.safeParse(fields);
  if (!assignee.success)
  {
    return { error: firstError(assignee.error) };
  }
  const schedule = scheduleSchema.safeParse(fields);
  if (!schedule.success)
  {
    return { error: firstError(schedule.error) };
  }
  const { error } = await supabase.from('assignments').insert({
    mentor_id: profile.id,
    student_id: assignee.data.studentId,
    module_id: assignee.data.moduleId,
    kind: schedule.data.kind,
    release_at: schedule.data.releaseAt,
    due_at: schedule.data.dueAt,
  });
  if (error)
  {
    return { error: toMessage(error) };
  }
  revalidatePath('/mentor');
  redirect('/mentor');
}

const ALREADY_STARTED = 'The quiz has already been started, so this assignment can no longer be changed.';

export async function updateAssignment(assignmentId: string, _state: FormState, data: FormData): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const schedule = scheduleSchema.safeParse(Object.fromEntries(data));
  if (!schedule.success)
  {
    return { error: firstError(schedule.error) };
  }
  const { data: changed, error } = await supabase.from('assignments')
    .update({
      kind: schedule.data.kind,
      release_at: schedule.data.releaseAt,
      due_at: schedule.data.dueAt,
    })
    .eq('id', parseId(assignmentId))
    .select('id');
  if (error)
  {
    return { error: toMessage(error) };
  }
  if (changed.length === 0)
  {
    return { error: ALREADY_STARTED };
  }
  revalidatePath('/mentor');
  redirect('/mentor');
}

export async function deleteAssignment(assignmentId: string): Promise<FormState>
{
  const { supabase } = await requireRole('mentor');
  const { data: removed, error } = await supabase.from('assignments')
    .delete()
    .eq('id', parseId(assignmentId))
    .select('id');
  if (error)
  {
    return { error: toMessage(error) };
  }
  if (removed.length === 0)
  {
    return { error: ALREADY_STARTED };
  }
  revalidatePath('/mentor');
  redirect('/mentor');
}
