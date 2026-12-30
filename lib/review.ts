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
