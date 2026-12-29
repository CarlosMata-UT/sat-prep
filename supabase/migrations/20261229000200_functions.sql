-- Content functions run as the caller, so grants and policies still apply.
-- They exist so that related rows are saved in one transaction.

create function public.save_module(
  p_module_id uuid,
  p_title text,
  p_body text,
  p_skill_ids uuid[]
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if p_module_id is null then
    insert into public.modules (title, body)
    values (p_title, p_body)
    returning id into v_id;
  else
    update public.modules set title = p_title, body = p_body
    where id = p_module_id
    returning id into v_id;
  end if;

  if v_id is null then
    raise exception 'Module not found.' using errcode = 'P0002';
  end if;

  if exists (
    select 1 from public.questions
    where module_id = v_id and skill_id <> all (p_skill_ids)
  ) then
    raise exception 'A skill that still has questions cannot be removed.'
      using errcode = 'P0001';
  end if;

  delete from public.module_skills
  where module_id = v_id and skill_id <> all (p_skill_ids);

  insert into public.module_skills (module_id, skill_id)
  select v_id, s from unnest(p_skill_ids) as s
  on conflict do nothing;

  return v_id;
end;
$$;

create function public.save_question(
  p_question_id uuid,
  p_module_id uuid,
  p_skill_id uuid,
  p_prompt text,
  p_choices jsonb,
  p_answer text,
  p_explanation text
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if p_question_id is null then
    insert into public.questions (module_id, skill_id, prompt, choices)
    values (p_module_id, p_skill_id, p_prompt, p_choices)
    returning id into v_id;
  else
    update public.questions
    set skill_id = p_skill_id, prompt = p_prompt, choices = p_choices
    where id = p_question_id and module_id = p_module_id
    returning id into v_id;
  end if;

  if v_id is null then
    raise exception 'Question not found.' using errcode = 'P0002';
  end if;

  insert into public.answer_keys (question_id, answer, explanation)
  values (v_id, p_answer, p_explanation)
  on conflict (question_id) do update
  set answer = excluded.answer, explanation = excluded.explanation;

  return v_id;
end;
$$;

-- Quiz functions are security definer: students cannot write quiz records or
-- read answer keys, so each function checks the caller itself.

create function public.start_quiz(p_assignment_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_assignment public.assignments;
  v_attempt_id uuid;
  v_count integer;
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
    -- Each skill's fair share of the 10 questions, which may be a fraction.
    select
      skill_id,
      count(*) filter (where last_seen is null) as unseen,
      count(*) * 10.0 / sum(count(*)) over () as share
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
        ) <= 10 - sum(floor(share)) over ()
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
  if v_count <> 10 then
    raise exception 'This module does not have enough questions for a quiz.'
      using errcode = 'P0001';
  end if;

  update public.assignments set status = 'in_progress'
  where id = v_assignment.id;

  return v_attempt_id;
end;
$$;

-- p_answers maps question id to the chosen letter, for example {"<id>": "B"}.
-- Returns the score. A repeated submit returns the first score and changes nothing.
create function public.submit_quiz(p_attempt_id uuid, p_answers jsonb)
returns numeric
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_attempt public.attempts;
  v_score numeric(5, 2);
begin
  -- The lock makes a simultaneous second submit wait, then see submitted_at.
  select t.* into v_attempt
  from public.attempts t
  join public.assignments a on a.id = t.assignment_id
  where t.id = p_attempt_id and a.student_id = auth.uid()
  for update of t;

  if not found then
    raise exception 'Quiz not found.' using errcode = 'P0002';
  end if;

  if v_attempt.submitted_at is not null then
    return v_attempt.score_pct;
  end if;

  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then
    raise exception 'Answers must be an object.' using errcode = '22023';
  end if;

  if exists (
    select 1 from jsonb_each(p_answers) as given
    where not exists (
      select 1 from public.attempt_questions aq
      where aq.attempt_id = v_attempt.id and aq.question_id::text = given.key
    )
    or given.value not in ('"A"', '"B"', '"C"', '"D"', 'null')
  ) then
    raise exception 'The answers do not match this quiz.' using errcode = '22023';
  end if;

  insert into public.responses (attempt_id, question_id, answer, is_correct)
  select
    aq.attempt_id,
    aq.question_id,
    p_answers ->> aq.question_id::text,
    coalesce(p_answers ->> aq.question_id::text = k.answer, false)
  from public.attempt_questions aq
  left join public.answer_keys k on k.question_id = aq.question_id
  where aq.attempt_id = v_attempt.id;

  select 100.0 * count(*) filter (where is_correct) / count(*) into v_score
  from public.responses where attempt_id = v_attempt.id;

  update public.attempts set score_pct = v_score, submitted_at = now()
  where id = v_attempt.id;

  update public.assignments set status = 'completed', completed_at = now()
  where id = v_attempt.assignment_id;

  insert into public.notification_outbox (assignment_id, event_type)
  values (v_attempt.assignment_id, 'quiz_completed')
  on conflict (assignment_id, event_type) do nothing;

  return v_score;
end;
$$;

create function public.get_quiz_results(p_attempt_id uuid)
returns table (
  question_position integer,
  question_id uuid,
  skill text,
  prompt text,
  choices jsonb,
  answer text,
  is_correct boolean,
  correct_answer text,
  explanation text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.attempts t
    join public.assignments a on a.id = t.assignment_id
    where t.id = p_attempt_id
      and a.student_id = auth.uid()
      and t.submitted_at is not null
  ) then
    raise exception 'Results not found.' using errcode = 'P0002';
  end if;

  return query
  select aq.position, q.id, s.name, q.prompt, q.choices,
    r.answer, r.is_correct, k.answer, k.explanation
  from public.attempt_questions aq
  join public.questions q on q.id = aq.question_id
  join public.skills s on s.id = q.skill_id
  join public.answer_keys k on k.question_id = q.id
  join public.responses r
    on r.attempt_id = aq.attempt_id and r.question_id = aq.question_id
  where aq.attempt_id = p_attempt_id
  order by aq.position;
end;
$$;

revoke all on function
  public.save_module(uuid, text, text, uuid[]),
  public.save_question(uuid, uuid, uuid, text, jsonb, text, text),
  public.start_quiz(uuid),
  public.submit_quiz(uuid, jsonb),
  public.get_quiz_results(uuid)
from public, anon;

grant execute on function
  public.save_module(uuid, text, text, uuid[]),
  public.save_question(uuid, uuid, uuid, text, jsonb, text, text),
  public.start_quiz(uuid),
  public.submit_quiz(uuid, jsonb),
  public.get_quiz_results(uuid)
to authenticated;
