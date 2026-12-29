import { signIn } from '@/app/actions';
import { ActionForm } from '@/components/action-form';

export default function LoginPage()
{
  return (
    <main className="narrow">
      <h1>SAT Prep</h1>
      <ActionForm action={signIn} submitLabel="Sign in">
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
      </ActionForm>
    </main>
  );
}
