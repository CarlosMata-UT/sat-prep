import { signIn } from '@/app/actions';
import { ActionForm } from '@/components/action-form';
import { AnswerSheet } from '@/components/answer-sheet';

export default function LoginPage()
{
  return (
    <main className="login">
      <div className="login-art">
        <h1>SAT Prep</h1>
        <AnswerSheet />
      </div>
      <div className="login-form">
        <h2>Sign in</h2>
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
      </div>
    </main>
  );
}
