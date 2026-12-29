# SAT Prep

SAT prep web app for one mentor and one student. Next.js (App Router),
strict TypeScript, Supabase, Vercel. Full spec: docs/SPEC.md.

## Workflow

- Work on one phase at a time. Plan it, wait for approval, build it, then stop.
- After a phase: run lint, type check and tests, and explain how to try it by hand.
- Ask when something is ambiguous. Don't add features that are not in the spec.
- Check current library docs before using an API.

## Commands

- `npm run dev`: start the app
- `npm run lint`: ESLint, including brace style
- `npm run typecheck`: TypeScript, no output
- `npm test`: tests (needs local Supabase running)
- `npm run db:types`: regenerate database types after a migration
- `npm run seed`: set roles, link mentor and student, load skills and modules
- `npx supabase start` / `npx supabase db reset`: run / rebuild the local database

## Code style

- Opening braces go on their own line where the syntax allows it.
- Exception: after `return` (and `throw`), keep the brace on the same line.
  Automatic semicolon insertion would otherwise end the statement.
- Always use braced blocks. No single-line if statements.
- ESLint enforces this. Do not add Prettier: it cannot keep this brace style.

## Security rules

- Enable RLS on every table. Enforce permissions there, not only in the UI.
- Students never read `answer_keys` directly, and never directly write scores,
  `is_correct` or assignment status.
- Students read quiz questions only through their own attempts.
- Show correct answers and explanations only after submission.
- Users can never change their own role. There is no public sign-up.
- API keys and the Supabase service role (secret) key stay on the server.
- Sanitize rendered markdown. Validate all input on the server.

## Data rules

- Change the schema only through SQL migrations in `supabase/migrations`.
- Quiz submission is one database transaction, and repeating it has no effect.
- A retake is a new assignment. Never overwrite old attempts.
