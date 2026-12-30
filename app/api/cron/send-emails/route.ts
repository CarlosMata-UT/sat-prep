import { createHash, timingSafeEqual } from 'node:crypto';
import { resendSender } from '@/lib/email';
import { deliver, findWaiting } from '@/lib/notifications';
import { createAdminClient } from '@/lib/supabase/admin';

// 10 emails of at most 5 seconds each fit in one run. The rest wait for the next.
const BATCH = 10;
export const maxDuration = 60;

function matches(given: string, expected: string): boolean
{
  const hash = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(given), hash(expected));
}

// The schedule in vercel.json calls this. Vercel sends CRON_SECRET by itself.
export async function GET(request: Request): Promise<Response>
{
  const secret = process.env.CRON_SECRET;
  if (!secret || !matches(request.headers.get('authorization') ?? '', `Bearer ${secret}`))
  {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Checked before any email is claimed, so a missing setting uses up no tries.
  const { RESEND_API_KEY, EMAIL_FROM, SUPABASE_SECRET_KEY } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM || !SUPABASE_SECRET_KEY)
  {
    console.error('Set RESEND_API_KEY, EMAIL_FROM and SUPABASE_SECRET_KEY.');
    return Response.json({ error: 'Email is not set up.' }, { status: 500 });
  }

  const supabase = createAdminClient(SUPABASE_SECRET_KEY);
  const send = resendSender(RESEND_API_KEY, EMAIL_FROM);
  const counts = { sent: 0, failed: 0, skipped: 0 };
  for (const id of await findWaiting(supabase, BATCH))
  {
    counts[await deliver(supabase, send, id)] += 1;
  }
  return Response.json(counts);
}
