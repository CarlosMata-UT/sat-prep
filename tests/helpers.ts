import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/supabase/database.types';

export type Client = SupabaseClient<Database>;

export interface TestUser
{
  id: string;
  client: Client;
}

export interface TestQuestion
{
  id: string;
  skillId: string;
  answer: string;
}

export interface TestModule
{
  id: string;
  skillIds: string[];
  questions: TestQuestion[];
}

// Tests only ever run against the local Supabase stack.
function readLocalStack(): { url: string; publishableKey: string; secretKey: string }
{
  const output = execFileSync('npx', ['supabase', 'status', '-o', 'env'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const values = new Map([...output.matchAll(/^(\w+)="?(.*?)"?$/gm)].map((m) => [m[1], m[2]]));
  const url = values.get('API_URL');
  const publishableKey = values.get('PUBLISHABLE_KEY');
  const secretKey = values.get('SECRET_KEY');
  if (!url || !publishableKey || !secretKey)
  {
    throw new Error('Local Supabase is not running. Run: npx supabase start');
  }
  if (!['127.0.0.1', 'localhost'].includes(new URL(url).hostname))
  {
    throw new Error(`Refusing to run tests against ${url}`);
  }
  return { url, publishableKey, secretKey };
}

const stack = readLocalStack();
const options = { auth: { persistSession: false, autoRefreshToken: false } };

export const admin: Client = createClient<Database>(stack.url, stack.secretKey, options);

export function anonymousClient(): Client
{
  return createClient<Database>(stack.url, stack.publishableKey, options);
}

export function must<T>(result: { data: T; error: { message: string } | null }): NonNullable<T>
{
  if (result.error)
  {
    throw new Error(result.error.message);
  }
  if (result.data === null || result.data === undefined)
  {
    throw new Error('No data returned.');
  }
  return result.data as NonNullable<T>;
}

// Creates test data and remembers it, so cleanUp removes only what was created.
export class Fixture
{
  private readonly userIds: string[] = [];
  private readonly moduleIds: string[] = [];
  private readonly skillIds: string[] = [];

  async user(role: 'mentor' | 'student' | null): Promise<TestUser>
  {
    const email = `test-${randomUUID()}@example.com`;
    const password = randomUUID();
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error)
    {
      throw created.error;
    }
    const id = created.data.user.id;
    this.userIds.push(id);
    if (role)
    {
      must(await admin.from('profiles').insert({ id, role, name: `Test ${role}` }).select());
    }
    const client = anonymousClient();
    const signedIn = await client.auth.signInWithPassword({ email, password });
    if (signedIn.error)
    {
      throw signedIn.error;
    }
    return { id, client };
  }

  async link(mentor: TestUser, student: TestUser): Promise<void>
  {
    must(await admin.from('mentorships')
      .insert({ mentor_id: mentor.id, student_id: student.id })
      .select());
  }

  // questionsPerSkill [6, 4] makes two skills, with 6 and 4 questions.
  async module(questionsPerSkill: number[], publish = true, quizSize = 10): Promise<TestModule>
  {
    const { id } = must(await admin.from('modules')
      .insert({ title: `Test ${randomUUID()}`, body: 'Lesson', quiz_size: quizSize })
      .select('id')
      .single());
    this.moduleIds.push(id);
    must(await admin.from('resources')
      .insert({ module_id: id, type: 'link', title: 'Link', url: 'https://example.com', position: 1 })
      .select());

    const skillIds: string[] = [];
    const questions: TestQuestion[] = [];
    for (const count of questionsPerSkill)
    {
      const skill = must(await admin.from('skills')
        .insert({ section: 'Math', domain: 'Test', name: `Test ${randomUUID()}` })
        .select('id')
        .single());
      this.skillIds.push(skill.id);
      skillIds.push(skill.id);
      must(await admin.from('module_skills').insert({ module_id: id, skill_id: skill.id }).select());
      const rows = must(await admin.from('questions')
        .insert(Array.from({ length: count }, (_, index) => ({
          module_id: id,
          skill_id: skill.id,
          prompt: `Question ${index + 1}`,
          choices: ['1', '2', '3', '4'],
        })))
        .select('id'));
      const keys = rows.map((row, index) => ({
        question_id: row.id,
        answer: 'ABCD'.charAt(index % 4),
        explanation: 'Because.',
      }));
      must(await admin.from('answer_keys').insert(keys).select());
      questions.push(...keys.map((key) =>
        ({ id: key.question_id, skillId: skill.id, answer: key.answer })));
    }
    if (publish)
    {
      must(await admin.from('modules').update({ status: 'published' }).eq('id', id).select());
    }
    return { id, skillIds, questions };
  }

  async assignment(
    mentor: TestUser,
    student: TestUser,
    module: TestModule,
    releaseInHours = -1,
  ): Promise<string>
  {
    const hour = 3_600_000;
    const release = Date.now() + releaseInHours * hour;
    const row = must(await admin.from('assignments')
      .insert({
        mentor_id: mentor.id,
        student_id: student.id,
        module_id: module.id,
        kind: 'module',
        release_at: new Date(release).toISOString(),
        due_at: new Date(release + 48 * hour).toISOString(),
      })
      .select('id')
      .single());
    return row.id;
  }

  async cleanUp(): Promise<void>
  {
    const assignments = must(await admin.from('assignments')
      .select('id, attempts(id)')
      .in('student_id', this.userIds));
    const assignmentIds = assignments.map((row) => row.id);
    const attempts = must(await admin.from('attempts').select('id').in('assignment_id', assignmentIds));
    const attemptIds = attempts.map((row) => row.id);
    const results = [
      await admin.from('notification_outbox').delete().in('assignment_id', assignmentIds),
      await admin.from('responses').delete().in('attempt_id', attemptIds),
      await admin.from('attempt_questions').delete().in('attempt_id', attemptIds),
      await admin.from('attempts').delete().in('id', attemptIds),
      await admin.from('assignments').delete().in('id', assignmentIds),
      await admin.from('modules').delete().in('id', this.moduleIds),
      await admin.from('skills').delete().in('id', this.skillIds),
    ];
    for (const id of this.userIds)
    {
      results.push(await admin.auth.admin.deleteUser(id) as never);
    }
    const failed = results.find((result) => result.error);
    if (failed?.error)
    {
      throw new Error(`Clean-up failed: ${failed.error.message}`);
    }
  }
}

// Answers for a quiz: the first `correctCount` right, the rest wrong.
export function buildAnswers(
  module: TestModule,
  questionIds: string[],
  correctCount: number,
): Record<string, string>
{
  return Object.fromEntries(questionIds.map((id, index) =>
  {
    const key = module.questions.find((question) => question.id === id);
    if (!key)
    {
      throw new Error('Question is not in the module.');
    }
    const wrong = key.answer === 'A' ? 'B' : 'A';
    return [id, index < correctCount ? key.answer : wrong];
  }));
}

export async function startQuiz(student: TestUser, assignmentId: string)
{
  const attemptId = must(await student.client.rpc('start_quiz', { p_assignment_id: assignmentId }));
  const rows = must(await student.client.from('attempt_questions')
    .select('question_id')
    .eq('attempt_id', attemptId)
    .order('position'));
  return { attemptId, questionIds: rows.map((row) => row.question_id) };
}
