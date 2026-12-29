-- Grants decide which operations a role may attempt; policies decide which rows.
-- Start from nothing, then grant only what the app needs.

revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to service_role;

alter table public.profiles enable row level security;
alter table public.mentorships enable row level security;
alter table public.skills enable row level security;
alter table public.modules enable row level security;
alter table public.module_skills enable row level security;
alter table public.resources enable row level security;
alter table public.questions enable row level security;
alter table public.answer_keys enable row level security;
alter table public.assignments enable row level security;
alter table public.attempts enable row level security;
alter table public.attempt_questions enable row level security;
alter table public.responses enable row level security;
alter table public.ai_messages enable row level security;
alter table public.notification_outbox enable row level security;

-- Helpers used by the policies. They are security definer so that a policy can
-- look at another table without triggering that table's own policies. The
-- private schema is not exposed through the API.
create schema private;
grant usage on schema private to authenticated;

create function private.my_role()
returns text
language sql stable security definer
set search_path = ''
as $$
  select role from public.profiles where id = auth.uid();
$$;

create function private.is_mentor()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select coalesce(private.my_role() = 'mentor', false);
$$;

create function private.is_mentor_of(p_student_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select private.is_mentor() and exists (
    select 1 from public.mentorships
    where mentor_id = auth.uid() and student_id = p_student_id
  );
$$;

-- True when the module was assigned to the caller and is already released.
create function private.is_released_to_me(p_module_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.assignments
    where module_id = p_module_id
      and student_id = auth.uid()
      and release_at <= now()
  );
$$;

create function private.can_read_attempt(p_attempt_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.attempts t
    join public.assignments a on a.id = t.assignment_id
    where t.id = p_attempt_id
      and (a.student_id = auth.uid() or private.is_mentor_of(a.student_id))
  );
$$;

create function private.is_in_my_attempts(p_question_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.attempt_questions aq
    join public.attempts t on t.id = aq.attempt_id
    join public.assignments a on a.id = t.assignment_id
    where aq.question_id = p_question_id and a.student_id = auth.uid()
  );
$$;

revoke all on all functions in schema private from public;
grant execute on all functions in schema private to authenticated;

-- Profiles, mentorships and skills: read only. The seed script writes them.
grant select on public.profiles, public.mentorships, public.skills to authenticated;

create policy "read own and linked profiles" on public.profiles
for select to authenticated
using (id = (select auth.uid()) or private.is_mentor_of(id));

create policy "read own mentorships" on public.mentorships
for select to authenticated
using ((select auth.uid()) in (mentor_id, student_id));

create policy "app users read skills" on public.skills
for select to authenticated
using ((select private.my_role()) is not null);

-- Module content: the mentor writes it, the student reads released modules.
grant select, insert, update on public.modules to authenticated;
grant select, insert, delete on public.module_skills to authenticated;
grant select, insert, update, delete on public.resources to authenticated;
grant select, insert, update, delete on public.questions to authenticated;
grant select, insert, update on public.answer_keys to authenticated;

create policy "mentor manages modules" on public.modules
for all to authenticated
using ((select private.is_mentor())) with check ((select private.is_mentor()));

create policy "student reads released modules" on public.modules
for select to authenticated
using (private.is_released_to_me(id));

create policy "mentor manages module skills" on public.module_skills
for all to authenticated
using ((select private.is_mentor())) with check ((select private.is_mentor()));

create policy "student reads released module skills" on public.module_skills
for select to authenticated
using (private.is_released_to_me(module_id));

create policy "mentor manages resources" on public.resources
for all to authenticated
using ((select private.is_mentor())) with check ((select private.is_mentor()));

create policy "student reads released resources" on public.resources
for select to authenticated
using (private.is_released_to_me(module_id));

create policy "mentor manages questions" on public.questions
for all to authenticated
using ((select private.is_mentor())) with check ((select private.is_mentor()));

create policy "student reads questions in own attempts" on public.questions
for select to authenticated
using (private.is_in_my_attempts(id));

-- No student policy: students get answers only from get_quiz_results.
create policy "mentor manages answer keys" on public.answer_keys
for all to authenticated
using ((select private.is_mentor())) with check ((select private.is_mentor()));

-- Assignments. status and completed_at are not granted to anyone: only the quiz
-- functions change them. A started assignment can no longer be edited.
grant select, delete on public.assignments to authenticated;
grant insert (mentor_id, student_id, module_id, kind, release_at, due_at)
  on public.assignments to authenticated;
grant update (kind, release_at, due_at) on public.assignments to authenticated;

create policy "mentor reads linked assignments" on public.assignments
for select to authenticated
using (private.is_mentor_of(student_id));

create policy "student reads own released assignments" on public.assignments
for select to authenticated
using (student_id = (select auth.uid()) and release_at <= now());

create policy "mentor assigns to linked students" on public.assignments
for insert to authenticated
with check (mentor_id = (select auth.uid()) and private.is_mentor_of(student_id));

create policy "mentor edits unstarted assignments" on public.assignments
for update to authenticated
using (
  mentor_id = (select auth.uid())
  and private.is_mentor_of(student_id)
  and status = 'assigned'
)
with check (mentor_id = (select auth.uid()) and private.is_mentor_of(student_id));

create policy "mentor deletes unstarted assignments" on public.assignments
for delete to authenticated
using (
  mentor_id = (select auth.uid())
  and private.is_mentor_of(student_id)
  and status = 'assigned'
);

-- Quiz records: read only. The quiz functions write them.
grant select on public.attempts, public.attempt_questions, public.responses
  to authenticated;

create policy "read own or linked attempts" on public.attempts
for select to authenticated
using (private.can_read_attempt(id));

create policy "read own or linked attempt questions" on public.attempt_questions
for select to authenticated
using (private.can_read_attempt(attempt_id));

create policy "read own or linked responses" on public.responses
for select to authenticated
using (private.can_read_attempt(attempt_id));

-- ai_messages (Phase 3) and notification_outbox (Phase 2) have RLS on, no
-- policies and no grants, so only the server's secret key can reach them.
