import { z } from 'zod';

// The rules are in the database (private.attempt_review). This file only says
// how to show, order and act on a recommendation.
export const RECOMMENDATIONS = [
  'work_together', 'redo_module', 'retake_quiz', 'review_skill', 'passed',
] as const;

export type Recommendation = typeof RECOMMENDATIONS[number];

export const recommendationSchema = z.enum(RECOMMENDATIONS);

const LABELS: Record<Recommendation, string> = {
  work_together: 'Work on it together',
  redo_module: 'Redo the module',
  retake_quiz: 'Retake the quiz',
  review_skill: 'Review a weak skill',
  passed: 'Passed',
};

export function describeRecommendation(recommendation: Recommendation): string
{
  return LABELS[recommendation];
}

// The rule behind each recommendation, in words.
const REASONS: Record<Recommendation, string> = {
  work_together: 'Still below 80% after three or more attempts.',
  redo_module: 'Below 60%, or still below 80% on the second attempt.',
  retake_quiz: 'Close to passing: between 60% and 80% on the first attempt.',
  review_skill: 'Scored 80% or higher, but missed at least half the questions on one skill.',
  passed: 'Scored 80% or higher with no weak skill.',
};

export function explainRecommendation(recommendation: Recommendation): string
{
  return REASONS[recommendation];
}

export function suggestedKind(recommendation: Recommendation): 'module' | 'quiz_only'
{
  return recommendation === 'retake_quiz' ? 'quiz_only' : 'module';
}

export const reviewSchema = z.object({
  student_id: z.uuid(),
  module_id: z.uuid(),
  score_pct: z.number(),
  attempt_count: z.number(),
  weak_skills: z.array(z.string()),
  recommendation: recommendationSchema,
});

export type Review = z.infer<typeof reviewSchema>;

// Most serious recommendation first, then the lowest score.
export function worstFirst(a: Review, b: Review): number
{
  return RECOMMENDATIONS.indexOf(a.recommendation) - RECOMMENDATIONS.indexOf(b.recommendation)
    || a.score_pct - b.score_pct;
}
