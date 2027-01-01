# SAT Prep App: Specification

Build an SAT prep web app for two users: me (mentor) and my sister (student).
I assign modules, she completes them and takes a quiz after each one, and the
app shows me which quizzes or modules she needs to retake.

## How to work

- First, save this spec to docs/SPEC.md. Create a short CLAUDE.md with the
  commands, conventions and security rules below.
- Then show me a plan for Phase 1 only and wait for my approval.
- Build one phase at a time. After each, run lint, type check and tests, tell
  me how to try it by hand, and stop.
- Ask me if something is ambiguous. Don't add features not listed here.

## Stack

- Next.js (App Router) with TypeScript in strict mode, deployed on Vercel
- Supabase: Postgres, Auth, row-level security (RLS), SQL migrations in the repo
- Resend for email, Anthropic API for the AI helper (model name in an env var)
- Check current docs for these libraries before using them.

## Code style

- Opening braces on their own line where the syntax allows it. Watch for
  JavaScript's automatic semicolon insertion: keep the brace on the same line
  after `return`.
- Always use braced blocks. No single-line if statements.
- Configure lint/formatting so it does not undo this style.

## Roles

- student: sees only her own released assignments and her own results
- mentor: writes content, and sees data only for students linked to them
- No public sign-up. I create both accounts, and a seed script sets the roles.
- Users can never change their own role.

## Data model

- profiles: id, role, name
- mentorships: mentor_id, student_id
- skills: section, domain, name
- modules: title, body (markdown), status (draft/published)
- module_skills: module_id, skill_id
- resources: module_id, type (youtube/khan/link), title, url, position
- questions: module_id, skill_id, prompt, choices
- answer_keys: question_id, answer, explanation
- assignments: mentor_id, student_id, module_id, kind (module/quiz_only),
  release_at, due_at, status (assigned/in_progress/completed), completed_at
- attempts: assignment_id, score_pct, started_at, submitted_at
- attempt_questions: attempt_id, question_id, position
- responses: attempt_id, question_id, answer (nullable), is_correct
- ai_messages: student_id, module_id, role, content, created_at
- notification_outbox: assignment_id, event_type, status, tries, last_error,
  unique on (assignment_id, event_type)

## Quiz rules

- Each quiz draws 10 questions from the module's pool (target pool size: 20).
  Prefer unseen questions and keep a similar skill mix in every draw.
- Save the drawn questions in attempt_questions so a refresh keeps the quiz.
- Grade on the server. Unanswered questions are saved as incorrect.
- Submitting saves the responses, score, assignment completion and outbox row
  in one database transaction. Submitting twice must have no extra effect.
- Show correct answers and explanations only after submission.
- A retake is always a new assignment. Never overwrite old attempts.

## Retake recommendations

Compute these in a Postgres view called module_review (security_invoker = true)
from the latest submitted attempt per student and module. A skill is weak if
she missed at least 2 of its questions and at least half of them.
Use the first rule that matches:

1. 80% or higher, no weak skill: passed
2. 80% or higher, with a weak skill: review_skill
3. Below 80% on the third or later attempt: work_together
4. Below 60%, or below 80% on the second attempt: redo_module
5. Otherwise: retake_quiz

The app only recommends. I decide what gets assigned.

## Security rules

- Enable RLS on every table and enforce permissions there, not only in the UI.
- Students can never read answer_keys directly, or write scores, is_correct
  or assignment status directly.
- Students can read quiz questions only through their own attempts.
- API keys and the Supabase service role key stay on the server.
- Sanitize rendered markdown and validate all input on the server.

## Phase 1: Core loop

- Login, roles, schema, RLS policies and seed data (2 modules, 20 original
  questions each, tagged by skill)
- Mentor: create and edit modules, resources and questions; assign a module
  with release and due dates; view assignments on a timeline
- Student: list of released modules, module page with lesson and resources,
  quiz, and results page
- Tests: RLS for both roles, grading, and double submission

## Phase 2: Retakes and notifications

- module_review view and a "Needs attention" page, worst first, showing score,
  attempt count, weak skills and an Assign button
- Module detail page with all attempts and the questions she missed
- Scheduled worker that sends outbox emails with the score, recommendation and
  weak skills, retries failures up to 5 times, and is protected by a secret
- Tests: every recommendation rule, including scores of exactly 60 and 80

## Phase 3: AI helper

- Chat on the module page. The server sends the module text and recent chat.
- Give hints before full answers and stay on the module's topic.
- The server refuses requests while she has a quiz in progress.
- Daily message limit, set by an env var
- I can read the chats, and the chat page tells her so.

## Phase 4: Skill overview

- Mentor page with accuracy per skill across modules and its trend over time

## Decisions made after the original spec

- Phase 1 questions are multiple choice only, with 4 options. Typed-in math
  answers are wanted at a later stage, not yet assigned to a phase.
- Math is shown in proper notation, using KaTeX.
- Her selected answers are kept in her browser until she submits the quiz.
- The mentor can change or delete an assignment until the quiz is started.
- All submitted quizzes on a module count as attempts, including quiz-only retakes.
- The mentor gets an email for every finished quiz, also when she passes. A delay of
  15 to 30 minutes is fine.
- An email is tried once and then retried up to 5 times, so 6 tries in total.
- A module stays on "Needs attention" after a retake is assigned. It then shows
  "Retake assigned" and the due date in place of the Assign button.
- The course has 8 numbered units. Each lesson teaches one skill and has its own pool
  of 20 questions. Mixed reviews close most units. All lesson and question text is
  original: Khan Academy is linked as a resource, never copied.
- Each unit ends with an exam on all of its lessons. An exam is a module that draws 20
  questions from its own pool of 40. Grading and recommendations work as for a quiz.
