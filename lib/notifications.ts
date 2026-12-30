import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Email, SendEmail } from './email';
import { unwrap } from './errors';
import { describeRecommendation, recommendationSchema } from './review';
import type { Database } from './supabase/database.types';

type Client = SupabaseClient<Database>;
type Notification = Database['public']['Functions']['claim_notification']['Returns'][number];

export async function findWaiting(supabase: Client, limit: number): Promise<string[]>
{
  const rows = unwrap(await supabase.from('notification_outbox')
    .select('id')
    .eq('status', 'pending')
    .order('created_at')
    .limit(limit));
  return rows.map((row) => row.id);
}

export function buildEmail(notification: Notification): Email
{
  const { recipient, student_name, module_title, score_pct, weak_skills } = notification;
  const recommendation = recommendationSchema.parse(notification.recommendation);
  return {
    to: recipient,
    subject: `${student_name} scored ${score_pct}% on ${module_title}`.replace(/\s+/g, ' '),
    text: [
      `${student_name} finished the quiz for "${module_title}".`,
      '',
      `Score: ${score_pct}%`,
      `Recommendation: ${describeRecommendation(recommendation)}`,
      `Weak skills: ${weak_skills.length > 0 ? weak_skills.join(', ') : 'none'}`,
    ].join('\n'),
  };
}

// A network error says only "fetch failed". The reason is in its cause.
function describeProblem(error: unknown): string
{
  if (!(error instanceof Error))
  {
    return 'Unknown error';
  }
  return error.cause instanceof Error ? `${error.message}: ${error.cause.message}` : error.message;
}

// Tries to send one email. "skipped" means another worker has it, or it is
// already finished. A failed try stays in the outbox for the next run.
export async function deliver(
  supabase: Client,
  send: SendEmail,
  id: string,
): Promise<'sent' | 'failed' | 'skipped'>
{
  const [notification] = unwrap(await supabase.rpc('claim_notification', { p_id: id }));
  if (!notification)
  {
    return 'skipped';
  }

  let problem: string | undefined;
  try
  {
    await send(buildEmail(notification), id);
  }
  catch (error)
  {
    problem = describeProblem(error);
    console.error('Email not sent', id, problem);
  }

  const { error } = await supabase.rpc('finish_notification', {
    p_id: id,
    p_tries: notification.tries,
    p_error: problem,
  });
  if (error)
  {
    throw new Error(error.message);
  }
  return problem === undefined ? 'sent' : 'failed';
}
