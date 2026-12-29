-- Tables for every phase of docs/SPEC.md. Permissions are in the next migration.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('mentor', 'student')),
  name text not null check (length(btrim(name)) between 1 and 100)
);

create table public.mentorships (
  mentor_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  primary key (mentor_id, student_id),
  check (mentor_id <> student_id)
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('Math', 'Reading and Writing')),
  domain text not null,
  name text not null,
  unique (section, domain, name)
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(btrim(title)) between 1 and 200),
  body text not null default '' check (length(body) <= 100000),
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now()
);

create table public.module_skills (
  module_id uuid not null references public.modules (id) on delete cascade,
  skill_id uuid not null references public.skills (id),
  primary key (module_id, skill_id)
);

create table public.resources (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules (id) on delete cascade,
  type text not null check (type in ('youtube', 'khan', 'link')),
  title text not null check (length(btrim(title)) between 1 and 200),
  url text not null check (url ~ '^https://' and length(url) <= 2000),
  position integer not null check (position >= 1)
);
create index on public.resources (module_id, position);

-- The composite key makes sure a question's skill is one of its module's skills.
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules (id) on delete cascade,
  skill_id uuid not null,
  prompt text not null check (length(btrim(prompt)) between 1 and 10000),
  choices jsonb not null
    check (jsonb_typeof(choices) = 'array' and jsonb_array_length(choices) = 4),
  created_at timestamptz not null default now(),
  foreign key (module_id, skill_id)
    references public.module_skills (module_id, skill_id)
);
create index on public.questions (module_id, skill_id);

create table public.answer_keys (
  question_id uuid primary key references public.questions (id) on delete cascade,
  answer text not null check (answer in ('A', 'B', 'C', 'D')),
  explanation text not null
    check (length(btrim(explanation)) between 1 and 10000)
);

create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null,
  student_id uuid not null,
  module_id uuid not null references public.modules (id),
  kind text not null check (kind in ('module', 'quiz_only')),
  release_at timestamptz not null,
  due_at timestamptz not null,
  status text not null default 'assigned'
    check (status in ('assigned', 'in_progress', 'completed')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (mentor_id, student_id)
    references public.mentorships (mentor_id, student_id),
  check (due_at > release_at),
  check ((status = 'completed') = (completed_at is not null))
);
create index on public.assignments (student_id, release_at);
create index on public.assignments (module_id);

-- One attempt per assignment: a retake is always a new assignment.
create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null unique references public.assignments (id),
  score_pct numeric(5, 2) check (score_pct between 0 and 100),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  check ((submitted_at is null) = (score_pct is null))
);

create table public.attempt_questions (
  attempt_id uuid not null references public.attempts (id),
  question_id uuid not null references public.questions (id),
  position integer not null check (position >= 1),
  primary key (attempt_id, question_id),
  unique (attempt_id, position)
);
create index on public.attempt_questions (question_id);

create table public.responses (
  attempt_id uuid not null,
  question_id uuid not null,
  answer text,
  is_correct boolean not null,
  primary key (attempt_id, question_id),
  foreign key (attempt_id, question_id)
    references public.attempt_questions (attempt_id, question_id)
);

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  module_id uuid not null references public.modules (id),
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
create index on public.ai_messages (student_id, module_id, created_at);

create table public.notification_outbox (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id),
  event_type text not null check (event_type in ('quiz_completed')),
  status text not null default 'pending'
    check (status in ('pending', 'sent', 'failed')),
  tries integer not null default 0,
  last_error text,
  created_at timestamptz not null default now(),
  unique (assignment_id, event_type)
);

-- Publishing needs enough questions for one quiz.
create function public.check_module_publishable()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and (
    select count(*)
    from public.questions q
    join public.answer_keys k on k.question_id = q.id
    where q.module_id = new.id
  ) < 10 then
    raise exception 'A module needs at least 10 questions to be published.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger modules_publishable
before insert or update of status on public.modules
for each row execute function public.check_module_publishable();

create function public.check_question_deletable()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select 1 from public.modules m
    where m.id = old.module_id and m.status = 'published'
  ) and (
    select count(*) from public.questions q where q.module_id = old.module_id
  ) <= 10 then
    raise exception 'A published module must keep at least 10 questions.'
      using errcode = 'P0001';
  end if;
  return old;
end;
$$;

create trigger questions_deletable
before delete on public.questions
for each row execute function public.check_question_deletable();

create function public.check_assignment_module()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.modules m
    where m.id = new.module_id and m.status = 'published'
  ) then
    raise exception 'Only published modules can be assigned.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger assignments_module_published
before insert or update of module_id on public.assignments
for each row execute function public.check_assignment_module();
