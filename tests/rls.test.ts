import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Database } from '@/lib/supabase/database.types';
import {
  anonymousClient, buildAnswers, Fixture, must, startQuiz,
  type Client, type TestModule, type TestUser,
} from './helpers';

type TableName = keyof Database['public']['Tables'];

const TABLES: TableName[] = [
  'profiles', 'mentorships', 'skills', 'modules', 'module_skills', 'resources', 'questions',
  'answer_keys', 'assignments', 'attempts', 'attempt_questions', 'responses', 'ai_messages',
  'notification_outbox',
];
const DENIED = '42501';

const fixture = new Fixture();
let mentor: TestUser;
let student: TestUser;
let otherMentor: TestUser;
let otherStudent: TestUser;
let noProfile: TestUser;
let released: TestModule;
let future: TestModule;
let draft: TestModule;
let openId: string;
let futureId: string;
let doneId: string;
let doneAttemptId: string;

async function count(client: Client, table: TableName): Promise<number | string>
{
  const { data, error } = await client.from(table).select('*');
  return error ? error.code : data.length;
}

beforeAll(async () =>
{
  [mentor, student, otherMentor, otherStudent, noProfile] = await Promise.all([
    fixture.user('mentor'), fixture.user('student'), fixture.user('mentor'),
    fixture.user('student'), fixture.user(null),
  ]);
  await fixture.link(mentor, student);
  released = await fixture.module([6, 6]);
  future = await fixture.module([10]);
  draft = await fixture.module([3], false);
  openId = await fixture.assignment(mentor, student, released);
  futureId = await fixture.assignment(mentor, student, future, 24);
  doneId = await fixture.assignment(mentor, student, released);
  const quiz = await startQuiz(student, doneId);
  doneAttemptId = quiz.attemptId;
  must(await student.client.rpc('submit_quiz', {
    p_attempt_id: doneAttemptId,
    p_answers: buildAnswers(released, quiz.questionIds, 7),
  }));
});

afterAll(() => fixture.cleanUp());

describe('signed-out visitors', () =>
{
  it.each(TABLES)('cannot read %s', async (table) =>
  {
    expect(await count(anonymousClient(), table)).toBe(DENIED);
  });

  it('cannot call the quiz functions', async () =>
  {
    const client = anonymousClient();
    const start = await client.rpc('start_quiz', { p_assignment_id: openId });
    const submit = await client.rpc('submit_quiz', { p_attempt_id: doneAttemptId, p_answers: {} });
    const results = await client.rpc('get_quiz_results', { p_attempt_id: doneAttemptId });
    expect([start, submit, results].map((result) => result.error?.code)).toEqual([DENIED, DENIED, DENIED]);
  });

  it('cannot sign up', async () =>
  {
    const { error } = await anonymousClient().auth.signUp({
      email: `test-${crypto.randomUUID()}@example.com`,
      password: crypto.randomUUID(),
    });
    expect(error?.code).toBe('signup_disabled');
  });
});

describe('an account without a profile', () =>
{
  it.each(TABLES)('sees nothing in %s', async (table) =>
  {
    expect([0, DENIED]).toContain(await count(noProfile.client, table));
  });

  it('cannot give itself a role', async () =>
  {
    const { error } = await noProfile.client.from('profiles')
      .insert({ id: noProfile.id, role: 'mentor', name: 'Me' });
    expect(error?.code).toBe(DENIED);
  });
});

describe('the student', () =>
{
  it('sees only her own released assignments', async () =>
  {
    const rows = must(await student.client.from('assignments').select('id'));
    expect(rows.map((row) => row.id).sort()).toEqual([openId, doneId].sort());
  });

  it('sees only released modules and their resources', async () =>
  {
    const modules = must(await student.client.from('modules').select('id'));
    const resources = must(await student.client.from('resources').select('module_id'));
    expect(modules).toEqual([{ id: released.id }]);
    expect(resources).toEqual([{ module_id: released.id }]);
  });

  it('sees only the questions in her own attempts', async () =>
  {
    const drawn = must(await student.client.from('attempt_questions').select('question_id'));
    const visible = must(await student.client.from('questions').select('id'));
    expect(drawn).toHaveLength(10);
    expect(visible.map((row) => row.id).sort()).toEqual(drawn.map((row) => row.question_id).sort());
  });

  it('can never read answer keys or the outbox', async () =>
  {
    expect(await count(student.client, 'answer_keys')).toBe(0);
    expect(await count(student.client, 'notification_outbox')).toBe(DENIED);
    const joined = must(await student.client.from('questions').select('id, answer_keys(answer)'));
    expect(joined.every((row) => row.answer_keys === null)).toBe(true);
  });

  it('cannot start a quiz before release', async () =>
  {
    const { error } = await student.client.rpc('start_quiz', { p_assignment_id: futureId });
    expect(error?.code).toBe('P0002');
  });

  it('cannot change her role, or anyone\'s profile or mentorship', async () =>
  {
    const role = await student.client.from('profiles').update({ role: 'mentor' }).eq('id', student.id);
    const link = await student.client.from('mentorships')
      .insert({ mentor_id: student.id, student_id: otherStudent.id });
    expect(role.error?.code).toBe(DENIED);
    expect(link.error?.code).toBe(DENIED);
  });

  it('cannot write scores, is_correct, or drawn questions', async () =>
  {
    const results = await Promise.all([
      student.client.from('attempts').update({ score_pct: 100 }).eq('id', doneAttemptId),
      student.client.from('attempts').insert({ assignment_id: openId }),
      student.client.from('responses').update({ is_correct: true }).eq('attempt_id', doneAttemptId),
      student.client.from('responses').delete().eq('attempt_id', doneAttemptId),
      student.client.from('attempt_questions').delete().eq('attempt_id', doneAttemptId),
    ]);
    expect(results.map((result) => result.error?.code)).toEqual(Array(5).fill(DENIED));
  });

  it('cannot change, create or delete assignments', async () =>
  {
    const status = await student.client.from('assignments').update({ status: 'completed' }).eq('id', openId);
    expect(status.error?.code).toBe(DENIED);

    // Allowed for the role by grants, so RLS must match no rows.
    const due = await student.client.from('assignments')
      .update({ due_at: '2099-01-01T00:00:00Z' }).eq('id', openId).select();
    const removed = await student.client.from('assignments').delete().eq('id', openId).select();
    expect(due.data).toEqual([]);
    expect(removed.data).toEqual([]);

    const created = await student.client.from('assignments').insert({
      mentor_id: mentor.id, student_id: student.id, module_id: released.id, kind: 'quiz_only',
      release_at: '2026-01-01T00:00:00Z', due_at: '2026-01-02T00:00:00Z',
    });
    expect(created.error?.code).toBe(DENIED);
  });

  it('cannot write module content', async () =>
  {
    const title = await student.client.from('modules').update({ title: 'Mine' }).eq('id', released.id).select();
    const question = await student.client.from('questions')
      .update({ prompt: 'Mine' }).eq('module_id', released.id).select();
    const key = await student.client.from('answer_keys')
      .insert({ question_id: released.questions[0]!.id, answer: 'A', explanation: 'x' });
    const saved = await student.client.rpc('save_module', {
      p_module_id: released.id, p_title: 'Mine', p_body: '', p_skill_ids: released.skillIds,
    });
    expect(title.data).toEqual([]);
    expect(question.data).toEqual([]);
    expect(key.error?.code).toBe(DENIED);
    expect(saved.error?.code).toBe('P0002');
  });
});

describe('another student', () =>
{
  it.each(['assignments', 'attempts', 'attempt_questions', 'responses', 'questions', 'modules'] as const)(
    'sees nothing in %s',
    async (table) =>
    {
      expect(await count(otherStudent.client, table)).toBe(0);
    },
  );

  it('cannot use the first student\'s quiz', async () =>
  {
    const start = await otherStudent.client.rpc('start_quiz', { p_assignment_id: openId });
    const submit = await otherStudent.client.rpc('submit_quiz', { p_attempt_id: doneAttemptId, p_answers: {} });
    const results = await otherStudent.client.rpc('get_quiz_results', { p_attempt_id: doneAttemptId });
    expect([start, submit, results].map((result) => result.error?.code)).toEqual(['P0002', 'P0002', 'P0002']);
  });
});

describe('the mentor', () =>
{
  it('sees the linked student\'s profile, assignments and results', async () =>
  {
    const profiles = must(await mentor.client.from('profiles').select('id'));
    const assignments = must(await mentor.client.from('assignments').select('id'));
    const attempts = must(await mentor.client.from('attempts').select('id, score_pct'));
    expect(profiles.map((row) => row.id).sort()).toEqual([mentor.id, student.id].sort());
    expect(assignments.map((row) => row.id).sort()).toEqual([openId, futureId, doneId].sort());
    expect(attempts).toEqual([{ id: doneAttemptId, score_pct: 70 }]);
    expect(await count(mentor.client, 'responses')).toBe(10);
  });

  it('reads answer keys and writes content', async () =>
  {
    const keys = must(await mentor.client.from('answer_keys')
      .select('question_id').in('question_id', draft.questions.map((question) => question.id)));
    expect(keys).toHaveLength(3);

    const questionId = must(await mentor.client.rpc('save_question', {
      p_question_id: null as unknown as string,
      p_module_id: draft.id,
      p_skill_id: draft.skillIds[0]!,
      p_prompt: 'New',
      p_choices: ['1', '2', '3', '4'],
      p_answer: 'C',
      p_explanation: 'Because.',
    }));
    const removed = must(await mentor.client.from('questions').delete().eq('id', questionId).select());
    expect(removed).toHaveLength(1);
  });

  it('cannot publish an exam with fewer than 20 questions', async () =>
  {
    const exam = await fixture.module([19], false, 20);
    const publish = await mentor.client.from('modules').update({ status: 'published' }).eq('id', exam.id);
    expect(publish.error?.message).toMatch(/at least 20/);
  });

  it('cannot publish a module with fewer than 10 questions, or assign a draft', async () =>
  {
    const publish = await mentor.client.from('modules').update({ status: 'published' }).eq('id', draft.id);
    const assign = await mentor.client.from('assignments').insert({
      mentor_id: mentor.id, student_id: student.id, module_id: draft.id, kind: 'module',
      release_at: '2026-01-01T00:00:00Z', due_at: '2026-01-02T00:00:00Z',
    });
    expect(publish.error?.message).toMatch(/at least 10/);
    expect(assign.error?.message).toMatch(/published/);
  });

  it('cannot remove a question that was used in a quiz', async () =>
  {
    const used = must(await mentor.client.from('attempt_questions').select('question_id').limit(1));
    const { error } = await mentor.client.from('questions').delete().eq('id', used[0]!.question_id);
    expect(error?.code).toBe('23503');
  });

  it('can create, change and delete an unstarted assignment', async () =>
  {
    const created = must(await mentor.client.from('assignments').insert({
      mentor_id: mentor.id, student_id: student.id, module_id: released.id, kind: 'quiz_only',
      release_at: '2098-01-01T00:00:00Z', due_at: '2098-01-02T00:00:00Z',
    }).select('id').single());
    const changed = must(await mentor.client.from('assignments')
      .update({ due_at: '2098-01-03T00:00:00Z' }).eq('id', created.id).select());
    const removed = must(await mentor.client.from('assignments').delete().eq('id', created.id).select());
    expect(changed).toHaveLength(1);
    expect(removed).toHaveLength(1);
  });

  it('cannot change or delete a started assignment', async () =>
  {
    const changed = await mentor.client.from('assignments')
      .update({ due_at: '2099-01-01T00:00:00Z' }).eq('id', doneId).select();
    const removed = await mentor.client.from('assignments').delete().eq('id', doneId).select();
    expect(changed.data).toEqual([]);
    expect(removed.data).toEqual([]);
  });

  it('cannot write results, status or roles', async () =>
  {
    const results = await Promise.all([
      mentor.client.from('attempts').update({ score_pct: 100 }).eq('id', doneAttemptId),
      mentor.client.from('responses').update({ is_correct: true }).eq('attempt_id', doneAttemptId),
      mentor.client.from('assignments').update({ status: 'completed' }).eq('id', openId),
      mentor.client.from('profiles').update({ role: 'student' }).eq('id', mentor.id),
      mentor.client.from('mentorships').insert({ mentor_id: mentor.id, student_id: otherStudent.id }),
    ]);
    expect(results.map((result) => result.error?.code)).toEqual(Array(5).fill(DENIED));
  });
});

describe('an unlinked mentor', () =>
{
  it.each(['assignments', 'attempts', 'attempt_questions', 'responses', 'mentorships'] as const)(
    'sees nothing in %s',
    async (table) =>
    {
      expect(await count(otherMentor.client, table)).toBe(0);
    },
  );

  it('sees only their own profile', async () =>
  {
    const rows = must(await otherMentor.client.from('profiles').select('id'));
    expect(rows).toEqual([{ id: otherMentor.id }]);
  });

  it('cannot assign to, or change assignments of, the student', async () =>
  {
    const dates = { release_at: '2026-01-01T00:00:00Z', due_at: '2026-01-02T00:00:00Z' };
    const row = { student_id: student.id, module_id: released.id, kind: 'module', ...dates };
    const asSelf = await otherMentor.client.from('assignments').insert({ ...row, mentor_id: otherMentor.id });
    const asMentor = await otherMentor.client.from('assignments').insert({ ...row, mentor_id: mentor.id });
    const removed = await otherMentor.client.from('assignments').delete().eq('id', openId).select();
    expect(asSelf.error?.code).toBe(DENIED);
    expect(asMentor.error?.code).toBe(DENIED);
    expect(removed.data).toEqual([]);
  });
});
