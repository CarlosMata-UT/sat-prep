# SAT Prep

A mentor assigns modules. The student reads the lesson, takes a quiz and sees her
results. The full spec is in [docs/SPEC.md](docs/SPEC.md).

## Run it on your computer

You need Node.js 22.18 or later, and Docker running.

1. Install the packages and start a local Supabase:

   ```bash
   npm install
   ```

   ```bash
   npx supabase start
   ```

2. Copy `.env.example` to `.env.local`. Fill in the publishable key and the secret
   key that `supabase start` printed.
3. Open Supabase Studio at <http://127.0.0.1:54323>. Under **Authentication > Users**,
   add one user for the mentor and one for the student. Turn on **Auto Confirm User**.
4. Put both email addresses and names in `.env.local`, then load the roles and modules:

   ```bash
   npm run seed
   ```

   Run it again after an update to add new modules. It never changes questions, answers or results,
   and it replaces a lesson only if nobody has edited it.

5. Start the app and open <http://127.0.0.1:3000>:

   ```bash
   npm run dev
   ```

## Checks

```bash
npm run lint
```

```bash
npm run typecheck
```

```bash
npm test
```

The tests need the local Supabase to be running. They create their own data and remove
it afterwards. They refuse to run against a hosted project.

## Put it online

1. Create a Supabase project. Link it and apply the migrations:

   ```bash
   npx supabase link
   ```

   ```bash
   npx supabase db push
   ```

2. In the Supabase dashboard, **turn off new user sign-ups** in the Authentication
   settings. The setting in `supabase/config.jsonc` only covers your own computer.
3. Add the two users in the dashboard, point `.env.local` at the hosted project, and
   run `npm run seed`.
4. Import the repository in Vercel. Set every variable from `.env.example` there except
   the four account names and emails. See [Emails](#emails) for the last three.

## Emails

You get an email after every finished quiz, passed or not. It goes to the address you
sign in with. `vercel.json` runs the worker every 15 minutes on the production site.

- `CRON_SECRET`: a long random value. Vercel sends it with each scheduled run, and the
  worker refuses requests without it.
- `RESEND_API_KEY`: from [Resend](https://resend.com).
- `EMAIL_FROM`: the sender. `onboarding@resend.dev` only delivers to the address of your
  own Resend account. To send to any other address, verify a domain in Resend.

A failed email is retried up to 5 times, once per run. After that its row in
`notification_outbox` has the status `failed` and the last error.

There is no schedule on your own computer. Run the worker by hand while the app runs:

```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" http://127.0.0.1:3000/api/cron/send-emails
```
