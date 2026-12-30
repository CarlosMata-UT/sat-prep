import 'server-only';
import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

// Bypasses RLS. Only the email worker uses it. Pages and actions use server.ts.
export function createAdminClient(secretKey: string)
{
  return createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
