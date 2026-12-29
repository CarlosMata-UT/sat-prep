'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { firstError, loginSchema, type FormState } from '@/lib/validation';

export async function signIn(_state: FormState, data: FormData): Promise<FormState>
{
  const input = loginSchema.safeParse(Object.fromEntries(data));
  if (!input.success)
  {
    return { error: firstError(input.error) };
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(input.data);
  if (error)
  {
    const wrong = error.code === 'invalid_credentials';
    return { error: wrong ? 'The email or password is incorrect.' : 'Could not sign in. Please try again later.' };
  }
  redirect('/');
}

export async function signOut(): Promise<void>
{
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: 'local' });
  redirect('/login');
}
