'use client';

import { startTransition, useActionState, type FormEvent, type ReactNode } from 'react';
import type { FormState } from '@/lib/validation';

interface Props
{
  action: (state: FormState, data: FormData) => Promise<FormState>;
  submitLabel: string;
  children?: ReactNode;
  confirmText?: string;
  variant?: 'primary' | 'secondary' | 'danger';
}

export function ActionForm({
  action, submitLabel, children, confirmText, variant = 'primary',
}: Props)
{
  const [state, dispatch, pending] = useActionState(action, {});

  // React clears a form after its action runs. Submitting by hand keeps what was
  // typed when the server finds a mistake.
  function handleSubmit(event: FormEvent<HTMLFormElement>)
  {
    event.preventDefault();
    if (confirmText && !window.confirm(confirmText))
    {
      return;
    }
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  }

  // method="post" keeps typed values out of the URL if JavaScript has not loaded yet.
  return (
    <form onSubmit={handleSubmit} method="post">
      {children}
      {state.error && <p role="alert" className="error">{state.error}</p>}
      <button type="submit" className={variant} disabled={pending}>
        {pending ? 'Please wait…' : submitLabel}
      </button>
    </form>
  );
}
