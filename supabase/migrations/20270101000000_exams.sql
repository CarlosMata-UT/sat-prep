-- Unit exams: a module can draw 20 questions for its quiz instead of 10.

alter table public.modules
add column quiz_size integer not null default 10 check (quiz_size in (10, 20));

create or replace function public.check_module_publishable()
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
  ) < new.quiz_size then
    raise exception 'This module needs at least % questions to be published.', new.quiz_size
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger modules_publishable on public.modules;
create trigger modules_publishable
before insert or update of status, quiz_size on public.modules
for each row execute function public.check_module_publishable();

create or replace function public.check_question_deletable()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_size integer;
begin
  select quiz_size into v_size
  from public.modules where id = old.module_id and status = 'published';

  if found and (
    select count(*) from public.questions q where q.module_id = old.module_id
  ) <= v_size then
    raise exception 'This published module must keep at least % questions.', v_size
      using errcode = 'P0001';
  end if;
  return old;
end;
$$;

-- The same as before, except that the module sets the number of questions.
create or replace function public.start_quiz(p_assignment_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_assignment public.assignments;
  v_attempt_id uuid;
  v_count integer;
  v_size integer;
begin
  -- The lock makes two simultaneous starts run one after the other.
  select * into v_assignment
  from public.assignments
  where id = p_assignment_id
    and student_id = auth.uid()
    and release_at <= now()
  for update;

  if not found then
    raise exception 'Assignment not found.' using errcode = 'P0002';
  end if;

  select id into v_attempt_id
  from public.attempts where assignment_id = v_assignment.id;

  if found then
    return v_attempt_id;
  end if;

  select quiz_size into v_size from public.modules where id = v_assignment.module_id;

  insert into public.attempts (assignment_id)
  values (v_assignment.id)
  returning id into v_attempt_id;

  with pool as (
    select q.id, q.skill_id, (
      select max(t.started_at)
      from public.attempt_questions aq
      join public.attempts t on t.id = aq.attempt_id
      join public.assignments a on a.id = t.assignment_id
      where aq.question_id = q.id and a.student_id = v_assignment.student_id
    ) as last_seen
    from public.questions q
    join public.answer_keys k on k.question_id = q.id
    where q.module_id = v_assignment.module_id
  ),
  shares as (
    -- Each skill's fair share of the questions, which may be a fraction.
    select
      skill_id,
      count(*) filter (where last_seen is null) as unseen,
      count(*) * v_size::numeric / sum(count(*)) over () as share
    from pool
    group by skill_id
  ),
  quotas as (
    -- Round down, then give the places left over to the largest fractions.
    -- Ties go to the skill with more unseen questions.
    select
      skill_id,
      floor(share) + case
        when row_number() over (
          order by round(share - floor(share), 6) desc, unseen desc, skill_id
        ) <= v_size - sum(floor(share)) over ()
        then 1 else 0
      end as quota
    from shares
  ),
  ranked as (
    -- Unseen questions first, then the ones seen longest ago.
    select id, skill_id, row_number() over (
      partition by skill_id order by last_seen nulls first, random()
    ) as pick
    from pool
  )
  insert into public.attempt_questions (attempt_id, question_id, position)
  select v_attempt_id, r.id, row_number() over (order by random())
  from ranked r
  join quotas using (skill_id)
  where r.pick <= quotas.quota;

  get diagnostics v_count = row_count;
  if v_count <> v_size then
    raise exception 'This module does not have enough questions for a quiz.'
      using errcode = 'P0001';
  end if;

  update public.assignments set status = 'in_progress'
  where id = v_assignment.id;

  return v_attempt_id;
end;
$$;
