import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { suggestedKind, worstFirst, type Review } from '@/lib/review';
import {
  anonymousClient, buildAnswers, Fixture, must, startQuiz, type TestModule, type TestUser,
} from './helpers';

const fixture = new Fixture();
let mentor: TestUser;
let student: TestUser;
let otherMentor: TestUser;
let otherStudent: TestUser;

beforeAll(async () =>
{
  [mentor, student, otherMentor, otherStudent] = await Promise.all([
    fixture.user('mentor'), fixture.user('student'), fixture.user('mentor'), fixture.user('student'),
  ]);
  await fixture.link(mentor, student);
});

afterAll(() => fixture.cleanUp());

// misses [2, 1] answers 2 questions of the first skill and 1 of the second wrong.
async function takeQuiz(target: TestModule, misses: number[]): Promise<void>
{
  const { attemptId, questionIds } = await startQuiz(student, await fixture.assignment(mentor, student, target));
  const wrong = target.skillIds.flatMap((skillId, index) => target.questions
    .filter((question) => question.skillId === skillId && questionIds.includes(question.id))
    .slice(0, misses[index])
    .map((question) => question.id));
  must(await student.client.rpc('submit_quiz', {
    p_attempt_id: attemptId,
    p_answers: {
      ...buildAnswers(target, questionIds, questionIds.length),
      ...buildAnswers(target, wrong, 0),
    },
  }));
}

async function review(user: TestUser, target: TestModule)
{
  return must(await user.client.from('module_review').select('*').eq('module_id', target.id));
}

interface Case
{
  name: string;
  skills?: number[];
  attempts: number[][];
  score: number;
  weak: number[];
  expected: Review['recommendation'];
}

// Modules have exactly 10 questions, so every quiz draws all of them.
const CASES: Case[] = [
  { name: '100%', attempts: [[0, 0, 0]], score: 100, weak: [], expected: 'passed' },
  { name: 'exactly 80%, no weak skill', attempts: [[1, 1, 0]], score: 80, weak: [], expected: 'passed' },
  { name: 'exactly 80%, half of a skill missed', attempts: [[2, 0, 0]], score: 80, weak: [0], expected: 'review_skill' },
  { name: '2 missed but less than half', skills: [5, 5], attempts: [[2, 0]], score: 80, weak: [], expected: 'passed' },
  { name: 'all of a skill missed but only 1 question', skills: [9, 1], attempts: [[0, 1]], score: 90, weak: [], expected: 'passed' },
  { name: '70% on the first attempt', attempts: [[1, 1, 1]], score: 70, weak: [], expected: 'retake_quiz' },
  { name: 'exactly 60% on the first attempt', attempts: [[2, 1, 1]], score: 60, weak: [0], expected: 'retake_quiz' },
  { name: '50% on the first attempt', attempts: [[2, 2, 1]], score: 50, weak: [0, 1], expected: 'redo_module' },
  { name: '70% on the second attempt', attempts: [[4, 3, 3], [1, 1, 1]], score: 70, weak: [], expected: 'redo_module' },
  { name: '60% on the second attempt', attempts: [[1, 1, 1], [2, 1, 1]], score: 60, weak: [0], expected: 'redo_module' },
  { name: '80% on the second attempt', attempts: [[4, 3, 3], [1, 1, 0]], score: 80, weak: [], expected: 'passed' },
  { name: '70% on the third attempt', attempts: [[4, 3, 3], [4, 3, 3], [1, 1, 1]], score: 70, weak: [], expected: 'work_together' },
  { name: '50% on the third attempt', attempts: [[0, 0, 0], [0, 0, 0], [2, 2, 1]], score: 50, weak: [0, 1], expected: 'work_together' },
  { name: '80% with a weak skill on the third attempt', attempts: [[4, 3, 3], [4, 3, 3], [0, 2, 0]], score: 80, weak: [1], expected: 'review_skill' },
  { name: '80% on the third attempt', attempts: [[4, 3, 3], [4, 3, 3], [0, 1, 1]], score: 80, weak: [], expected: 'passed' },
  { name: '70% on the fourth attempt', attempts: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [1, 1, 1]], score: 70, weak: [], expected: 'work_together' },
  { name: 'a lower score after a pass', attempts: [[0, 0, 0], [1, 1, 1]], score: 70, weak: [], expected: 'redo_module' },
];

describe('recommendations', () =>
{
  it.each(CASES)('$name: $expected', async ({ skills = [4, 3, 3], attempts, score, weak, expected }) =>
  {
    const target = await fixture.module(skills);
    for (const misses of attempts)
    {
      await takeQuiz(target, misses);
    }
    const rows = await review(mentor, target);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      student_id: student.id,
      score_pct: score,
      attempt_count: attempts.length,
      recommendation: expected,
    });
    const names = must(await mentor.client.from('skills')
      .select('name')
      .in('id', weak.map((index) => target.skillIds[index]!)));
    expect([...rows[0]!.weak_skills].sort()).toEqual(names.map((row) => row.name).sort());
  });

  it('ignores a quiz that is not submitted yet', async () =>
  {
    const target = await fixture.module([4, 3, 3]);
    await startQuiz(student, await fixture.assignment(mentor, student, target));
    expect(await review(mentor, target)).toEqual([]);

    await takeQuiz(target, [1, 1, 1]);
    const before = await review(mentor, target);
    await startQuiz(student, await fixture.assignment(mentor, student, target));
    expect(await review(mentor, target)).toEqual(before);
    expect(before[0]).toMatchObject({ attempt_count: 1, recommendation: 'retake_quiz' });
  });
});

describe('who can read module_review', () =>
{
  it('shows rows only to the student and their mentor', async () =>
  {
    const target = await fixture.module([4, 3, 3]);
    await takeQuiz(target, [2, 2, 2]);
    expect(await review(mentor, target)).toHaveLength(1);
    expect(await review(student, target)).toHaveLength(1);
    expect(await review(otherMentor, target)).toEqual([]);
    expect(await review(otherStudent, target)).toEqual([]);
    const { error } = await anonymousClient().from('module_review').select('*');
    expect(error?.code).toBe('42501');
  });
});

describe('order and suggested assignment', () =>
{
  it('puts the most serious recommendation first, then the lowest score', () =>
  {
    const row = (recommendation: Review['recommendation'], score_pct: number): Review => ({
      student_id: '', module_id: '', attempt_count: 1, weak_skills: [], recommendation, score_pct,
    });
    const sorted = [
      row('review_skill', 80), row('retake_quiz', 70), row('redo_module', 50),
      row('retake_quiz', 60), row('work_together', 70), row('redo_module', 20),
    ].sort(worstFirst);
    expect(sorted.map((item) => [item.recommendation, item.score_pct])).toEqual([
      ['work_together', 70], ['redo_module', 20], ['redo_module', 50],
      ['retake_quiz', 60], ['retake_quiz', 70], ['review_skill', 80],
    ]);
  });

  it('suggests only the quiz for retake_quiz, and the lesson too for the rest', () =>
  {
    expect(suggestedKind('retake_quiz')).toBe('quiz_only');
    for (const other of ['work_together', 'redo_module', 'review_skill'] as const)
    {
      expect(suggestedKind(other)).toBe('module');
    }
  });
});
