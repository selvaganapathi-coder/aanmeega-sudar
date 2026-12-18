-- AI ஜோதிடர்: 2 free trial questions per account + automatic monthly Razorpay subscriptions.
-- Additive: new columns/tables/functions; aj_usage_today and aj_reserve_question are replaced with
-- compatible versions (same arguments, extra fields).

-- ---------------------------------------------------------------- settings
create table if not exists private.aj_settings (key text primary key, value text not null);
insert into private.aj_settings (key, value) values ('net_salt', encode(extensions.gen_random_bytes(24), 'hex')) on conflict (key) do nothing;
revoke all on private.aj_settings from public, anon, authenticated;

-- Trial settings (server-only; may be overridden by aj_config key 'trial': {"freeQuestions":2,"perNetworkDaily":6}).
create or replace function private.aj_trial_cfg()
returns jsonb language sql stable security definer set search_path = '' as $$
  select '{"freeQuestions":2,"perNetworkDaily":6}'::jsonb || coalesce((select value from public.aj_config where key = 'trial'), '{}'::jsonb);
$$;
revoke all on function private.aj_trial_cfg() from public, anon, authenticated;

-- Hashed caller network (never stored in clear). Used only to stop farming free questions by clearing the browser.
create or replace function private.aj_net_hash()
returns text language plpgsql stable security definer set search_path = '' as $$
declare v_h json; v_ip text;
begin
  begin v_h := nullif(current_setting('request.headers', true), '')::json; exception when others then v_h := null; end;
  if v_h is null then return null; end if;
  v_ip := nullif(trim(split_part(coalesce(v_h->>'cf-connecting-ip', v_h->>'x-real-ip', v_h->>'x-forwarded-for', ''), ',', 1)), '');
  if v_ip is null then return null; end if;
  return encode(extensions.digest(v_ip || (select value from private.aj_settings where key = 'net_salt'), 'sha256'), 'hex');
end;
$$;
revoke all on function private.aj_net_hash() from public, anon, authenticated;

-- ---------------------------------------------------------------- free trial columns
alter table public.aj_accounts add column if not exists free_used integer not null default 0 check (free_used >= 0);
alter table public.aj_questions add column if not exists net_hash text;
alter table public.aj_questions drop constraint if exists aj_questions_source_check;
alter table public.aj_questions add constraint aj_questions_source_check check (source in ('daily', 'credit', 'unlimited', 'trial'));
create index if not exists aj_questions_trial_net_idx on public.aj_questions (net_hash, created_at) where source = 'trial';

-- ---------------------------------------------------------------- usage + reserve (with trial)
create or replace function public.aj_usage_today()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); v_acc public.aj_accounts; v_limit int; v_unl_plan boolean; v_used int; v_pdf int; v_pdf_start timestamptz; v_pdf_used int;
  v_free int := coalesce((private.aj_trial_cfg()->>'freeQuestions')::int, 2);
begin
  if v_uid is null then raise exception 'not signed in'; end if;
  select * into v_acc from public.aj_accounts where user_id = v_uid;
  select coalesce(max(daily), 0), coalesce(bool_or(unlimited), false), coalesce(max(pdf), 0) into v_limit, v_unl_plan, v_pdf from private.aj_active_plans(v_uid);
  select count(*) into v_used from public.aj_questions where user_id = v_uid and source = 'daily' and created_at >= private.aj_ist_day_start();
  select started_at + floor(extract(epoch from now() - started_at) / (30 * 86400)) * interval '30 days' into v_pdf_start
    from private.aj_active_plans(v_uid) where pdf > 0 order by expires_at desc limit 1;
  select count(*) into v_pdf_used from public.aj_pdf_usage where user_id = v_uid and created_at >= coalesce(v_pdf_start, now());
  return jsonb_build_object(
    'daily_limit', v_limit, 'used_today', v_used, 'credits', coalesce(v_acc.credits, 0),
    'unlimited', coalesce(v_acc.unlimited_until > now(), false), 'unlimited_plan', v_unl_plan,
    'pdf_left', greatest(0, v_pdf - v_pdf_used),
    'free_total', v_free, 'free_left', greatest(0, v_free - coalesce(v_acc.free_used, 0)));
end;
$$;

-- Order: unlimited one-time pack → plan's daily allowance → free trial (2 per account, in total) → one-time credits.
create or replace function public.aj_reserve_question(p_profile_name text, p_question text, p_lang text, p_topic text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); v_acc public.aj_accounts; v_limit int; v_used int; v_src text; v_cfg jsonb := private.aj_plans();
  v_ai_today int; v_ai boolean; v_qid uuid; v_fair int := coalesce((v_cfg->>'fairUseCap')::int, 30);
  v_trial jsonb := private.aj_trial_cfg(); v_free int; v_per_net int; v_net text := private.aj_net_hash(); v_trial_ok boolean := false; v_net_full boolean := false;
begin
  if v_uid is null then raise exception 'not signed in'; end if;
  select * into v_acc from public.aj_accounts where user_id = v_uid for update;
  if not found then raise exception 'no account'; end if;
  v_free := coalesce((v_trial->>'freeQuestions')::int, 2); v_per_net := coalesce((v_trial->>'perNetworkDaily')::int, 6);
  select coalesce(max(daily), 0) into v_limit from private.aj_active_plans(v_uid);
  select count(*) into v_used from public.aj_questions where user_id = v_uid and source = 'daily' and created_at >= private.aj_ist_day_start();
  if v_acc.free_used < v_free then
    if v_net is not null and (select count(*) from public.aj_questions where source = 'trial' and net_hash = v_net and created_at >= private.aj_ist_day_start()) >= v_per_net then
      v_net_full := true;
    else
      v_trial_ok := true;
    end if;
  end if;
  if v_acc.unlimited_until > now() and (select count(*) from public.aj_questions where user_id = v_uid and source = 'unlimited' and created_at >= private.aj_ist_day_start()) < v_fair then
    v_src := 'unlimited';
  elsif v_used < v_limit then
    v_src := 'daily';
  elsif v_trial_ok then
    update public.aj_accounts set free_used = free_used + 1 where user_id = v_uid;
    v_src := 'trial';
  elsif v_acc.credits > 0 then
    update public.aj_accounts set credits = credits - 1 where user_id = v_uid;
    v_src := 'credit';
  elsif v_net_full then
    raise exception 'limit: free questions used on this network today' using errcode = 'P0001';
  else
    raise exception 'limit: no questions left today' using errcode = 'P0001';
  end if;
  select count(*) into v_ai_today from public.aj_questions where ai_allowed and created_at >= private.aj_ist_day_start();
  v_ai := v_ai_today < coalesce((v_cfg->>'globalDailyAiCap')::int, 0);
  insert into public.aj_questions (user_id, profile_name, question, lang, topic, source, ai_allowed, net_hash)
  values (v_uid, left(p_profile_name, 60), p_question, case when p_lang = 'en' then 'en' else 'ta' end, left(p_topic, 30), v_src, v_ai, case when v_src = 'trial' then v_net end)
  returning id into v_qid;
  return jsonb_build_object('qid', v_qid, 'source', v_src, 'ai_allowed', v_ai);
end;
$$;

-- ---------------------------------------------------------------- Razorpay automatic subscriptions
-- Rows are written only by the Edge Functions (service role). Customers may read their own.
create table if not exists public.aj_rzp_subscriptions (
  id text primary key check (id ~ '^sub_[A-Za-z0-9]{6,40}$'),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null,
  rzp_plan_id text not null,
  status text not null default 'created',
  paid_count integer not null default 0,
  current_end timestamptz,
  charge_at timestamptz,
  cancel_at_cycle_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists aj_rzp_subscriptions_user_idx on public.aj_rzp_subscriptions (user_id, created_at desc);
drop trigger if exists aj_rzp_subscriptions_set_updated_at on public.aj_rzp_subscriptions;
create trigger aj_rzp_subscriptions_set_updated_at before update on public.aj_rzp_subscriptions for each row execute function private.set_updated_at();

create table if not exists public.aj_rzp_payments (
  payment_id text primary key,
  subscription_id text not null references public.aj_rzp_subscriptions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null,
  amount integer not null,
  source text not null check (source in ('checkout', 'webhook')),
  expires_after timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.aj_rzp_events (
  event_id text primary key,
  event text not null,
  subscription_id text,
  payload jsonb,
  created_at timestamptz not null default now()
);

alter table public.aj_rzp_subscriptions enable row level security;
alter table public.aj_rzp_payments enable row level security;
alter table public.aj_rzp_events enable row level security;
revoke all on public.aj_rzp_subscriptions, public.aj_rzp_payments, public.aj_rzp_events from public, anon, authenticated;
grant select on public.aj_rzp_subscriptions to authenticated;
drop policy if exists aj_rzp_subs_read on public.aj_rzp_subscriptions;
create policy aj_rzp_subs_read on public.aj_rzp_subscriptions for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
grant select on public.aj_rzp_payments to authenticated;
drop policy if exists aj_rzp_payments_admin_read on public.aj_rzp_payments;
create policy aj_rzp_payments_admin_read on public.aj_rzp_payments for select to authenticated using ((select private.is_admin()));

-- Apply one successful Razorpay subscription payment exactly once (checkout verification or webhook, whichever
-- comes first): extends the site plan by its period (at least to Razorpay's current cycle end).
create or replace function public.aj_rzp_apply_payment(p_payment_id text, p_subscription_id text, p_amount integer, p_current_end timestamptz, p_source text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare r public.aj_rzp_subscriptions; v_plan jsonb; v_days int; v_exp timestamptz; v_email text;
begin
  select * into r from public.aj_rzp_subscriptions where id = p_subscription_id for update;
  if not found then raise exception 'unknown subscription'; end if;
  if exists (select 1 from public.aj_rzp_payments where payment_id = p_payment_id) then
    return jsonb_build_object('applied', false, 'reason', 'already_applied');
  end if;
  select x into v_plan from jsonb_array_elements(private.aj_plans()->'plans') x where x->>'id' = r.plan;
  if v_plan is null then raise exception 'plan no longer exists'; end if;
  v_days := coalesce((v_plan->>'periodDays')::int, 30);
  select email into v_email from auth.users where id = r.user_id;
  insert into public.aj_accounts (user_id, email) values (r.user_id, v_email) on conflict (user_id) do nothing;
  insert into public.aj_subscriptions as s (user_id, plan, email, started_at, expires_at, last_credit_at)
  values (r.user_id, r.plan, v_email, now(), greatest(now() + make_interval(days => v_days), coalesce(p_current_end, now())), now())
  on conflict (user_id, plan) do update set
    email = coalesce(excluded.email, s.email),
    started_at = case when s.expires_at > now() then s.started_at else now() end,
    last_credit_at = case when s.expires_at > now() then s.last_credit_at else now() end,
    expires_at = greatest(greatest(s.expires_at, now()) + make_interval(days => v_days), coalesce(p_current_end, now()))
  returning expires_at into v_exp;
  if coalesce((v_plan->>'monthlyCredits')::int, 0) > 0 then
    update public.aj_accounts set credits = credits + (v_plan->>'monthlyCredits')::int where user_id = r.user_id;
  end if;
  insert into public.aj_rzp_payments (payment_id, subscription_id, user_id, plan, amount, source, expires_after)
  values (p_payment_id, r.id, r.user_id, r.plan, p_amount, p_source, v_exp);
  update public.aj_rzp_subscriptions set paid_count = paid_count + 1, status = case when status in ('created', 'authenticated', 'pending', 'halted') then 'active' else status end,
    current_end = coalesce(p_current_end, current_end) where id = r.id;
  return jsonb_build_object('applied', true, 'expires_at', v_exp, 'plan', r.plan, 'user_id', r.user_id);
end;
$$;
revoke all on function public.aj_rzp_apply_payment(text, text, integer, timestamptz, text) from public, anon, authenticated;
grant execute on function public.aj_rzp_apply_payment(text, text, integer, timestamptz, text) to service_role;
