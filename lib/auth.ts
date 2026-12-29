import 'server-only';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { createClient } from './supabase/server';

export type Role = 'mentor' | 'student';

// The signed-in user's profile, or null when the account has no role yet.
export const getProfile = cache(async () =>
{
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims)
  {
    redirect('/login');
  }
  const { data, error } = await supabase.from('profiles')
    .select('id, name, role')
    .eq('id', auth.claims.sub)
    .maybeSingle();
  if (error)
  {
    throw new Error(error.message);
  }
  return data;
});

// Call this at the start of every page and server action.
export async function requireRole(role: Role)
{
  const profile = await getProfile();
  if (profile?.role !== role)
  {
    redirect('/');
  }
  return { profile, supabase: await createClient() };
}
