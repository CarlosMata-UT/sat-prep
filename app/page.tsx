import { redirect } from 'next/navigation';
import { signOut } from './actions';
import { getProfile } from '@/lib/auth';

export default async function HomePage()
{
  const profile = await getProfile();
  if (profile?.role === 'mentor')
  {
    redirect('/mentor');
  }
  if (profile?.role === 'student')
  {
    redirect('/student');
  }

  return (
    <main className="narrow card">
      <h1>Your account is not set up yet</h1>
      <p>It has no role. Run the seed script, then sign in again.</p>
      <form action={signOut}>
        <button type="submit">Sign out</button>
      </form>
    </main>
  );
}
