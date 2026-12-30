-- Phase 2: recommendations and the email worker.

-- One row per submitted attempt. This is the only place the rules are written:
-- module_review shows the latest attempt, and emails use the attempt they are about.
create view private.attempt_review
with (security_invoker = true)
as
with submitted as (
  select
    t.id as attempt_id,
    t.assignment_id,
    a.student_id,
    a.module_id,
    t.score_pct,
    t.submitted_at,
    row_number() over (
      partition by a.student_id, a.module_id
      order by t.submitted_at, t.id
    )::integer as attempt_number
  from public.attempts t
  join public.assignments a on a.id = t.assignment_id
  where t.submitted_at is not null
),
-- A skill is weak when at least 2 of its questions, and at least half, were missed.
weak as (
  select missed.attempt_id, array_agg(s.name order by s.name) as skills
  from (
    select r.attempt_id, q.skill_id
    from public.responses r
    join public.questions q on q.id = r.question_id
    group by r.attempt_id, q.skill_id
    having count(*) filter (where not r.is_correct) >= 2
      and count(*) filter (where not r.is_correct) * 2 >= count(*)
  ) as missed
  join public.skills s on s.id = missed.skill_id
  group by missed.attempt_id
)
select
  submitted.*,
  coalesce(weak.skills, '{}') as weak_skills,
  case
    when score_pct >= 80 and weak.skills is null then 'passed'
    when score_pct >= 80 then 'review_skill'
    when attempt_number >= 3 then 'work_together'
    when score_pct < 60 or attempt_number = 2 then 'redo_module'
    else 'retake_quiz'
  end as recommendation
from submitted
left join weak on weak.attempt_id = submitted.attempt_id;

-- The latest submitted attempt per student and module. It runs with the
-- caller's permissions, so RLS decides which rows they see.
create view public.module_review
with (security_invoker = true)
as
select distinct on (student_id, module_id)
  student_id,
  module_id,
  attempt_id,
  score_pct,
  submitted_at,
  attempt_number as attempt_count,
  weak_skills,
  recommendation
from private.attempt_review
order by student_id, module_id, attempt_number desc;

revoke all on private.attempt_review, public.module_review from public, anon, authenticated;
grant select on private.attempt_review, public.module_review to authenticated;

-- When a worker last took the email. A worker that crashed keeps it for 5 minutes.
alter table public.notification_outbox add column claimed_at timestamptz;
create index on public.notification_outbox (created_at) where status = 'pending';

-- Takes one waiting email for sending and returns what it should say. Returns
-- nothing when another worker has it, or when it is no longer waiting.
-- 6 tries are the first one plus 5 retries.
create function public.claim_notification(p_id uuid)
returns table (
  tries integer,
  recipient text,
  student_name text,
  module_title text,
  score_pct numeric,
  recommendation text,
  weak_skills text[]
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row public.notification_outbox;
begin
  select o.* into v_row
  from public.notification_outbox o
  where o.id = p_id
    and o.status = 'pending'
    and (o.claimed_at is null or o.claimed_at < now() - interval '5 minutes')
  for update skip locked;

  if not found then
    return;
  end if;

  -- Only reached when the worker crashed during the last try.
  if v_row.tries >= 6 then
    update public.notification_outbox o
    set status = 'failed', last_error = coalesce(o.last_error, 'The worker stopped during the last try.')
    where o.id = p_id;
    return;
  end if;

  update public.notification_outbox o
  set tries = o.tries + 1, claimed_at = now()
  where o.id = p_id;

  return query
  select v_row.tries + 1, u.email::text, p.name, m.title,
    r.score_pct, r.recommendation, r.weak_skills
  from public.assignments a
  join private.attempt_review r on r.assignment_id = a.id
  join auth.users u on u.id = a.mentor_id
  join public.profiles p on p.id = a.student_id
  join public.modules m on m.id = a.module_id
  where a.id = v_row.assignment_id;
end;
$$;

-- Records how a try ended: p_error is null when the email was sent. p_tries is
-- the number from claim_notification, so a worker that was too slow cannot
-- overwrite a later try.
create function public.finish_notification(p_id uuid, p_tries integer, p_error text default null)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.notification_outbox
  set
    status = case
      when p_error is null then 'sent'
      when tries >= 6 then 'failed'
      else 'pending'
    end,
    last_error = left(p_error, 500),
    claimed_at = null
  where id = p_id and status = 'pending' and tries = p_tries;
$$;

-- Only the server's secret key can run the worker functions.
revoke all on function
  public.claim_notification(uuid),
  public.finish_notification(uuid, integer, text)
from public, anon, authenticated;

grant execute on function
  public.claim_notification(uuid),
  public.finish_notification(uuid, integer, text)
to service_role;
