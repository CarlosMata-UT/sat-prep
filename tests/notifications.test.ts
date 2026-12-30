import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { GET } from '@/app/api/cron/send-emails/route';
import { resendSender, type Email, type SendEmail } from '@/lib/email';
import { deliver, findWaiting } from '@/lib/notifications';
import {
  admin, buildAnswers, Fixture, must, startQuiz, type TestModule, type TestUser,
} from './helpers';

// These tests deliver only their own emails, by id. Running the whole worker here
// would also take emails that are waiting in your local database.
const fixture = new Fixture();
let mentor: TestUser;
let student: TestUser;
let target: TestModule;

beforeAll(async () =>
{
  [mentor, student] = await Promise.all([fixture.user('mentor'), fixture.user('student')]);
  await fixture.link(mentor, student);
  target = await fixture.module([4, 3, 3]);
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterAll(() => fixture.cleanUp());

afterEach(() =>
{
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

async function finishQuiz(quizModule = target, correct = 5): Promise<string>
{
  const assignmentId = await fixture.assignment(mentor, student, quizModule);
  const { attemptId, questionIds } = await startQuiz(student, assignmentId);
  must(await student.client.rpc('submit_quiz', {
    p_attempt_id: attemptId,
    p_answers: buildAnswers(quizModule, questionIds, correct),
  }));
  const row = must(await admin.from('notification_outbox')
    .select('id')
    .eq('assignment_id', assignmentId)
    .single());
  return row.id;
}

async function outbox(id: string)
{
  return must(await admin.from('notification_outbox')
    .select('status, tries, last_error, claimed_at')
    .eq('id', id)
    .single());
}

function recorder()
{
  const sent: { email: Email; key: string }[] = [];
  const send: SendEmail = async (email, key) =>
  {
    sent.push({ email, key });
  };
  return { sent, send };
}

const broken: SendEmail = async () =>
{
  throw new Error('Resend is down');
};

describe('sending', () =>
{
  it('sends the score, recommendation and weak skills to the mentor, once', async () =>
  {
    const quizModule = await fixture.module([10]);
    const id = await finishQuiz(quizModule, 5);
    expect(await findWaiting(admin, 1000)).toContain(id);

    const { sent, send } = recorder();
    expect(await deliver(admin, send, id)).toBe('sent');
    expect(await deliver(admin, send, id)).toBe('skipped');

    const user = await admin.auth.admin.getUserById(mentor.id);
    const skill = must(await admin.from('skills').select('name').eq('id', quizModule.skillIds[0]!).single());
    expect(sent).toHaveLength(1);
    expect(sent[0]!.key).toBe(id);
    expect(sent[0]!.email.to).toBe(user.data.user?.email);
    expect(sent[0]!.email.subject).toContain('scored 50%');
    expect(sent[0]!.email.text).toContain('Score: 50%');
    expect(sent[0]!.email.text).toContain('Recommendation: Redo the module');
    expect(sent[0]!.email.text).toContain(`Weak skills: ${skill.name}`);
    expect(await outbox(id)).toEqual({ status: 'sent', tries: 1, last_error: null, claimed_at: null });
    expect(await findWaiting(admin, 1000)).not.toContain(id);
  });

  it('also sends an email when she passes', async () =>
  {
    const id = await finishQuiz(await fixture.module([10]), 10);
    const { sent, send } = recorder();
    expect(await deliver(admin, send, id)).toBe('sent');
    expect(sent[0]!.email.text).toContain('Recommendation: Passed\nWeak skills: none');
  });

  it('describes the quiz it is about, even after a newer one', async () =>
  {
    const quizModule = await fixture.module([10]);
    const first = await finishQuiz(quizModule, 7);
    await finishQuiz(quizModule, 10);
    const { sent, send } = recorder();
    await deliver(admin, send, first);
    expect(sent[0]!.email.text).toContain('Score: 70%');
  });

  it('sends once when two workers run at the same moment', async () =>
  {
    const id = await finishQuiz();
    const { sent, send } = recorder();
    const results = await Promise.all([1, 2, 3, 4].map(() => deliver(admin, send, id)));
    expect(results.sort()).toEqual(['sent', 'skipped', 'skipped', 'skipped']);
    expect(sent).toHaveLength(1);
  });
});

describe('failures', () =>
{
  it('retries 5 times, then gives up and keeps the last error', async () =>
  {
    const id = await finishQuiz();
    for (let tries = 1; tries <= 6; tries += 1)
    {
      expect(await deliver(admin, broken, id)).toBe('failed');
      expect(await outbox(id)).toEqual({
        status: tries === 6 ? 'failed' : 'pending', tries, last_error: 'Resend is down', claimed_at: null,
      });
    }
    const { sent, send } = recorder();
    expect(await deliver(admin, send, id)).toBe('skipped');
    expect(sent).toEqual([]);
  });

  it('keeps the reason for a network error', async () =>
  {
    const id = await finishQuiz();
    await deliver(admin, async () =>
    {
      throw new Error('fetch failed', { cause: new Error('no route') });
    }, id);
    expect((await outbox(id)).last_error).toBe('fetch failed: no route');
  });

  it('can still succeed on the last retry', async () =>
  {
    const id = await finishQuiz();
    must(await admin.from('notification_outbox').update({ tries: 5, last_error: 'x' }).eq('id', id).select());
    expect(await deliver(admin, recorder().send, id)).toBe('sent');
    expect(await outbox(id)).toMatchObject({ status: 'sent', tries: 6, last_error: null });
  });

  it('picks an email up again after a worker crashed', async () =>
  {
    const id = await finishQuiz();
    must(await admin.rpc('claim_notification', { p_id: id }));
    const { send } = recorder();
    expect(await deliver(admin, send, id)).toBe('skipped');

    const claimed_at = new Date(Date.now() - 6 * 60_000).toISOString();
    must(await admin.from('notification_outbox').update({ claimed_at }).eq('id', id).select());
    expect(await deliver(admin, send, id)).toBe('sent');

    const last = await finishQuiz();
    must(await admin.from('notification_outbox').update({ claimed_at, tries: 6 }).eq('id', last).select());
    expect(await deliver(admin, send, last)).toBe('skipped');
    expect((await outbox(last)).status).toBe('failed');
  });

  it('ignores a slow worker that reports after a newer try', async () =>
  {
    const id = await finishQuiz();
    must(await admin.rpc('claim_notification', { p_id: id }));
    must(await admin.from('notification_outbox').update({ tries: 2 }).eq('id', id).select());
    await admin.rpc('finish_notification', { p_id: id, p_tries: 1, p_error: 'late' });
    expect(await outbox(id)).toMatchObject({ status: 'pending', tries: 2, last_error: null });
  });
});

describe('Resend request', () =>
{
  const email = { to: 'mentor@example.com', subject: 'Hi', text: 'Text' };

  it('sends the key, the email and an idempotency key', async () =>
  {
    const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(
      async () => Response.json({ id: '1' }),
    );
    vi.stubGlobal('fetch', fetchMock);
    await resendSender('re_test', 'App <a@example.com>')(email, 'key-1');
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    expect(init.headers).toMatchObject({ 'Authorization': 'Bearer re_test', 'Idempotency-Key': 'key-1' });
    expect(JSON.parse(init.body as string)).toEqual({ from: 'App <a@example.com>', ...email });
  });

  it('reports a refusal', async () =>
  {
    vi.stubGlobal('fetch', async () => new Response('bad key', { status: 401 }));
    await expect(resendSender('re_test', 'a@example.com')(email, 'k')).rejects.toThrow('401: bad key');
  });
});

describe('protection', () =>
{
  const call = (authorization?: string) => GET(new Request('http://localhost/api/cron/send-emails', {
    headers: authorization === undefined ? {} : { authorization },
  }));

  it('refuses a missing or wrong secret', async () =>
  {
    vi.stubEnv('CRON_SECRET', 'right');
    for (const header of [undefined, '', 'Bearer', 'Bearer wrong', 'right', 'Bearer undefined'])
    {
      expect((await call(header)).status).toBe(401);
    }
  });

  it('refuses everyone when no secret is set', async () =>
  {
    vi.stubEnv('CRON_SECRET', '');
    for (const header of [undefined, 'Bearer ', 'Bearer undefined'])
    {
      expect((await call(header)).status).toBe(401);
    }
  });

  it('stops before claiming anything when email is not set up', async () =>
  {
    vi.stubEnv('CRON_SECRET', 'right');
    vi.stubEnv('RESEND_API_KEY', '');
    const id = await finishQuiz();
    expect((await call('Bearer right')).status).toBe(500);
    expect(await outbox(id)).toMatchObject({ status: 'pending', tries: 0 });
  });

  it('does not let signed-in users run the worker functions', async () =>
  {
    const id = await finishQuiz();
    for (const user of [mentor, student])
    {
      expect((await user.client.rpc('claim_notification', { p_id: id })).error?.code).toBe('42501');
      expect((await user.client.rpc('finish_notification', { p_id: id, p_tries: 0 })).error?.code).toBe('42501');
    }
  });
});
