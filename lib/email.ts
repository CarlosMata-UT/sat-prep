import 'server-only';

export interface Email
{
  to: string;
  subject: string;
  text: string;
}

// Resend ignores a repeat of the same key and email within 24 hours.
export type SendEmail = (email: Email, idempotencyKey: string) => Promise<void>;

const TIMEOUT_MS = 5000;

export function resendSender(apiKey: string, from: string): SendEmail
{
  return async (email, idempotencyKey) =>
  {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({ from, ...email }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok)
    {
      throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
    }
  };
}
