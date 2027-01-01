import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  admin, buildAnswers, Fixture, must, startQuiz, type TestModule, type TestUser,
} from './helpers';

const fixture = new Fixture();
let mentor: TestUser;
let student: TestUser;
let quizModule: TestModule;

beforeAll(async () =>
{
  [mentor, student] = await Promise.all([fixture.user('mentor'), fixture.user('student')]);
  await fixture.link(mentor, student);
  quizModule = await fixture.module([8, 6, 6]);
});

afterAll(() => fixture.cleanUp());

async function newQuiz(target: TestModule = quizModule)
{
  const assignmentId = await fixture.assignment(mentor, student, target);
  return { assignmentId, ...await startQuiz(student, assignmentId) };
}

function submit(attemptId: string, answers: Record<string, string | null>)
{
  return student.client.rpc('submit_quiz', { p_attempt_id: attemptId, p_answers: answers });
}

// Everything a submission writes, so two moments can be compared.
async function savedState(assignmentId: string, attemptId: string)
{
  return {
    assignment: must(await admin.from('assignments').select('*').eq('id', assignmentId)),
    attempt: must(await admin.from('attempts').select('*').eq('assignment_id', assignmentId)),
    responses: must(await admin.from('responses').select('*').eq('attempt_id', attemptId).order('question_id')),
    outbox: must(await admin.from('notification_outbox').select('*').eq('assignment_id', assignmentId)),
  };
}

describe('drawing questions', () =>
{
  it('draws unseen questions with the same skill mix, then the least recently seen', async () =>
  {
    const student2 = await fixture.user('student');
    await fixture.link(mentor, student2);
    const draws: string[][] = [];
    for (let round = 0; round < 3; round += 1)
    {
      const quiz = await startQuiz(student2, await fixture.assignment(mentor, student2, quizModule));
      draws.push(quiz.questionIds);
    }
    for (const draw of draws)
    {
      const mix = quizModule.skillIds.map((skillId) => quizModule.questions
        .filter((question) => question.skillId === skillId && draw.includes(question.id)).length);
      expect(mix).toEqual([4, 3, 3]);
    }
    expect(new Set([...draws[0]!, ...draws[1]!]).size).toBe(20);
    expect([...draws[2]!].sort()).toEqual([...draws[0]!].sort());
  });

  it('keeps the first two draws unseen when skills do not divide evenly', async () =>
  {
    const uneven = await fixture.module([5, 5, 5, 5]);
    const first = await newQuiz(uneven);
    const second = await newQuiz(uneven);
    expect(first.questionIds).toHaveLength(10);
    expect(new Set([...first.questionIds, ...second.questionIds]).size).toBe(20);
  });

  it('draws 20 questions for a unit exam, and 20 different ones for a retake', async () =>
  {
    const exam = await fixture.module([14, 13, 13], true, 20);
    const first = await newQuiz(exam);
    const second = await newQuiz(exam);
    expect(first.questionIds).toHaveLength(20);
    expect(new Set([...first.questionIds, ...second.questionIds]).size).toBe(40);
    expect(must(await submit(first.attemptId, buildAnswers(exam, first.questionIds, 15)))).toBe(75);
  });

  it('keeps the same quiz when it is started again, even at the same moment', async () =>
  {
    const assignmentId = await fixture.assignment(mentor, student, quizModule);
    const starts = await Promise.all([1, 2, 3].map(() => startQuiz(student, assignmentId)));
    const again = await startQuiz(student, assignmentId);
    for (const start of starts)
    {
      expect(start).toEqual(again);
    }
    const row = must(await admin.from('assignments').select('status').eq('id', assignmentId).single());
    expect(row.status).toBe('in_progress');
  });
});

describe('grading', () =>
{
  it.each([[10, 100], [8, 80], [6, 60], [0, 0]])('%i right answers score %i%%', async (right, score) =>
  {
    const { assignmentId, attemptId, questionIds } = await newQuiz();
    const answers = buildAnswers(quizModule, questionIds, right);
    expect(must(await submit(attemptId, answers))).toBe(score);

    const saved = await savedState(assignmentId, attemptId);
    expect(saved.attempt[0]).toMatchObject({ score_pct: score });
    expect(saved.attempt[0]!.submitted_at).not.toBeNull();
    expect(saved.assignment[0]).toMatchObject({ status: 'completed' });
    expect(saved.assignment[0]!.completed_at).not.toBeNull();
    expect(saved.outbox).toMatchObject([{ event_type: 'quiz_completed', status: 'pending', tries: 0 }]);
    for (const response of saved.responses)
    {
      expect(response.answer).toBe(answers[response.question_id]);
      expect(response.is_correct).toBe(questionIds.indexOf(response.question_id) < right);
    }
  });

  it('saves unanswered questions as incorrect', async () =>
  {
    const { assignmentId, attemptId, questionIds } = await newQuiz();
    const all = buildAnswers(quizModule, questionIds, 10);
    const answers: Record<string, string | null> = Object.fromEntries(
      questionIds.slice(0, 3).map((id) => [id, all[id]!]),
    );
    answers[questionIds[3]!] = null;
    expect(must(await submit(attemptId, answers))).toBe(30);
    const { responses } = await savedState(assignmentId, attemptId);
    expect(responses).toHaveLength(10);
    expect(responses.filter((row) => row.answer === null && !row.is_correct)).toHaveLength(7);
  });

  it('rejects answers that do not fit the quiz, and saves nothing', async () =>
  {
    const { assignmentId, attemptId, questionIds } = await newQuiz();
    const outside = quizModule.questions.find((question) => !questionIds.includes(question.id))!;
    const before = await savedState(assignmentId, attemptId);
    for (const bad of [{ [outside.id]: 'A' }, { [questionIds[0]!]: 'E' }, { nonsense: 'A' }])
    {
      expect((await submit(attemptId, bad)).error?.code).toBe('22023');
    }
    expect(await savedState(assignmentId, attemptId)).toEqual(before);
  });
});

describe('results', () =>
{
  it('shows answers and explanations only after submission', async () =>
  {
    const { attemptId, questionIds } = await newQuiz();
    const early = await student.client.rpc('get_quiz_results', { p_attempt_id: attemptId });
    expect(early.error?.code).toBe('P0002');

    must(await submit(attemptId, buildAnswers(quizModule, questionIds, 4)));
    const rows = must(await student.client.rpc('get_quiz_results', { p_attempt_id: attemptId }));
    expect(rows.map((row) => row.question_id)).toEqual(questionIds);
    expect(rows.filter((row) => row.is_correct)).toHaveLength(4);
    expect(rows.every((row) => 'ABCD'.includes(row.correct_answer) && row.explanation === 'Because.')).toBe(true);
  });
});

describe('double submission', () =>
{
  it('ignores a second submit with better answers', async () =>
  {
    const { assignmentId, attemptId, questionIds } = await newQuiz();
    must(await submit(attemptId, buildAnswers(quizModule, questionIds, 5)));
    const before = await savedState(assignmentId, attemptId);
    expect(must(await submit(attemptId, buildAnswers(quizModule, questionIds, 10)))).toBe(50);
    expect(await savedState(assignmentId, attemptId)).toEqual(before);
  });

  it('counts only one of several submits sent at the same moment', async () =>
  {
    const { assignmentId, attemptId, questionIds } = await newQuiz();
    const results = await Promise.all([2, 4, 6, 8].map((right) =>
      submit(attemptId, buildAnswers(quizModule, questionIds, right))));
    const scores = results.map((result) => must(result));
    expect(new Set(scores).size).toBe(1);

    const saved = await savedState(assignmentId, attemptId);
    expect(saved.attempt).toHaveLength(1);
    expect(saved.attempt[0]!.score_pct).toBe(scores[0]);
    expect(saved.responses).toHaveLength(10);
    expect(saved.responses.filter((row) => row.is_correct)).toHaveLength(scores[0]! / 10);
    expect(saved.outbox).toHaveLength(1);
  });

  it('does not reopen a completed quiz when it is started again', async () =>
  {
    const { assignmentId, attemptId, questionIds } = await newQuiz();
    must(await submit(attemptId, buildAnswers(quizModule, questionIds, 9)));
    const before = await savedState(assignmentId, attemptId);
    expect((await startQuiz(student, assignmentId)).attemptId).toBe(attemptId);
    expect(await savedState(assignmentId, attemptId)).toEqual(before);
  });
});
