-- AI ஜோதிடர் (/ai-jothidar): accounts, one-time orders, subscription plans with daily question limits,
-- questions/answers and the Jathagam-PDF allowance. All money/credit changes happen in SECURITY DEFINER
-- functions below; clients can only read their own rows and insert pending orders.
-- Daily limits reset at 00:00 Asia/Kolkata. Unused daily questions do not carry over. One-time credits stack on top.

-- ---------------------------------------------------------------- config (plans)
create table public.aj_config (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
comment on table public.aj_config is 'AI Jothidar config. key=plans holds the subscription plans (edited in /admin/ai-jothidar).';
create trigger aj_config_set_updated_at before update on public.aj_config for each row execute function private.set_updated_at();

-- Owner's final plans (16 Dec 2026): monthly (30 days).
insert into public.aj_config (key, value) values ('plans', $json$
{
  "globalDailyAiCap": 300,
  "fairUseCap": 30,
  "plans": [
    {"id":"m99","nameTa":"தினம் 1 கேள்வி","nameEn":"1 question a day","price":99,"periodDays":30,"dailyQuestions":1,"monthlyCredits":0,"gates":[],"features":["தினமும் 1 AI கேள்வி"],"active":true},
    {"id":"m199","nameTa":"தினம் 3 கேள்விகள்","nameEn":"3 questions a day","price":199,"periodDays":30,"dailyQuestions":3,"monthlyCredits":0,"gates":[],"features":["தினமும் 3 AI கேள்விகள்"],"active":true},
    {"id":"m500","nameTa":"தினம் 8 கேள்விகள் + ஜாதக PDF","nameEn":"8 questions a day + Jathagam PDF","price":500,"periodDays":30,"dailyQuestions":8,"monthlyCredits":0,"pdfPerMonth":1,"popular":true,"gates":[],"features":["தினமும் 8 AI கேள்விகள்","மாதம் 1 ஜாதக PDF"],"active":true},
    {"id":"m1000","nameTa":"வரம்பற்ற கேள்விகள் + ஜாதக PDF","nameEn":"Unlimited questions + Jathagam PDF","price":1000,"periodDays":30,"dailyQuestions":30,"unlimited":true,"monthlyCredits":0,"pdfPerMonth":1,"gates":[],"features":["வரம்பற்ற AI கேள்விகள்","மாதம் 1 ஜாதக PDF"],"active":true}
  ]
}
$json$::jsonb) on conflict (key) do nothing;

-- One-time menu: prices + grants, mirrored from src/features/ai-jothidar/catalog.ts.
create table public.aj_prices (
  item_id text primary key,
  price integer not null check (price > 0),
  credits integer not null default 0,
  unlocks text[] not null default '{}',
  unlimited_days integer not null default 0,
  family integer not null default 0
);
insert into public.aj_prices (item_id, price, credits, unlocks, unlimited_days, family) values
  ('q1', 100, 1, '{}', 0, 0),
  ('jathagam', 200, 1, '{jathagam}', 0, 0),
  ('palan2027', 300, 2, '{palan2027}', 0, 0),
  ('couple', 300, 1, '{couple}', 0, 0),
  ('porutham', 400, 2, '{porutham}', 0, 0),
  ('combo', 450, 2, '{jathagam,palan2027}', 0, 0),
  ('call10', 800, 3, '{jathagam,call}', 0, 0),
  ('call45', 1000, 0, '{jathagam,palan2027,couple,porutham,call}', 30, 0),
  ('family3', 1500, 0, '{jathagam,palan2027}', 0, 3),
  ('family4', 1700, 0, '{jathagam,palan2027}', 0, 4),
  ('family_extra', 200, 0, '{}', 0, 1)
on conflict (item_id) do nothing;

-- ---------------------------------------------------------------- per-user tables
create table public.aj_accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  credits integer not null default 0 check (credits >= 0),
  unlocks jsonb not null default '{}'::jsonb,
  unlimited_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger aj_accounts_set_updated_at before update on public.aj_accounts for each row execute function private.set_updated_at();

create table public.aj_subscriptions (
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null,
  email text,
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  last_credit_at timestamptz not null default now(),
  primary key (user_id, plan)
);
create index aj_subscriptions_expires_idx on public.aj_subscriptions (expires_at);

create table public.aj_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  email text,
  item_id text not null,
  item_title text,
  amount integer not null check (amount > 0),
  utr text not null check (utr ~ '^[A-Za-z0-9-]{6,40}$'),
  phone text not null check (char_length(phone) between 10 and 20),
  note text check (char_length(note) <= 500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reject_reason text,
  delivered boolean not null default false,
  approved_by uuid,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index aj_orders_utr_uniq on public.aj_orders (lower(utr)) where status <> 'rejected';
create index aj_orders_status_idx on public.aj_orders (status, created_at desc);
create index aj_orders_user_idx on public.aj_orders (user_id, created_at desc);

create table public.aj_questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  profile_name text not null check (char_length(profile_name) <= 60),
  question text not null check (char_length(question) between 3 and 600),
  lang text not null default 'ta' check (lang in ('ta', 'en')),
  topic text,
  source text not null check (source in ('daily', 'credit', 'unlimited')),
  ai_allowed boolean not null default false,
  ai_used boolean not null default false,
  status text not null default 'asked' check (status in ('asked', 'answered')),
  answer_text text,
  answer jsonb,
  engine text,
  created_at timestamptz not null default now()
);
create index aj_questions_user_idx on public.aj_questions (user_id, created_at);
create index aj_questions_created_idx on public.aj_questions (created_at desc);

create table public.aj_answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid references public.aj_questions (id) on delete set null,
  user_id uuid references auth.users (id) on delete set null,
  engine text,
  answer_text text,
  log jsonb,
  created_at timestamptz not null default now()
);

create table public.aj_pdf_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index aj_pdf_usage_user_idx on public.aj_pdf_usage (user_id, created_at);

-- ---------------------------------------------------------------- helpers
create or replace function private.aj_ist_day_start(p_at timestamptz default now())
returns timestamptz language sql stable set search_path = '' as $$
  select (date_trunc('day', p_at at time zone 'Asia/Kolkata')) at time zone 'Asia/Kolkata';
$$;

create or replace function private.aj_plans()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((select value from public.aj_config where key = 'plans'), '{"plans":[],"globalDailyAiCap":0,"fairUseCap":30}'::jsonb);
$$;

-- Active plans of a user, with their effective daily limit (unlimited → fair-use cap) and PDF allowance.
create or replace function private.aj_active_plans(p_uid uuid)
returns table (plan text, daily integer, unlimited boolean, pdf integer, monthly_credits integer, started_at timestamptz, expires_at timestamptz, last_credit_at timestamptz)
language sql stable security definer set search_path = '' as $$
  with cfg as (select private.aj_plans() as v)
  select s.plan,
         case when coalesce((p->>'unlimited')::boolean, false) then coalesce((cfg.v->>'fairUseCap')::int, 30) else coalesce((p->>'dailyQuestions')::int, 0) end,
         coalesce((p->>'unlimited')::boolean, false),
         coalesce((p->>'pdfPerMonth')::int, 0),
         coalesce((p->>'monthlyCredits')::int, 0),
         s.started_at, s.expires_at, s.last_credit_at
  from public.aj_subscriptions s
  cross join cfg
  cross join lateral jsonb_array_elements(cfg.v->'plans') p
  where s.user_id = p_uid and s.expires_at > now() and p->>'id' = s.plan;
$$;

revoke all on function private.aj_ist_day_start(timestamptz) from public, anon, authenticated;
revoke all on function private.aj_plans() from public, anon, authenticated;
revoke all on function private.aj_active_plans(uuid) from public, anon, authenticated;

-- Price check: a customer can only create a pending order at the server price.
create or replace function private.aj_orders_before_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_price integer; v_plan jsonb;
begin
  if private.is_admin() then return new; end if;
  new.user_id := auth.uid();
  new.status := 'pending'; new.delivered := false; new.approved_by := null; new.approved_at := null; new.reject_reason := null;
  if new.item_id like 'plan:%' then
    select p into v_plan from jsonb_array_elements(private.aj_plans()->'plans') p
      where p->>'id' = substr(new.item_id, 6) and coalesce((p->>'active')::boolean, true);
    if v_plan is null then raise exception 'unknown plan %', new.item_id; end if;
    v_price := (v_plan->>'price')::int;
  else
    select price into v_price from public.aj_prices where item_id = new.item_id;
    if v_price is null then raise exception 'unknown item %', new.item_id; end if;
  end if;
  new.amount := v_price;
  if (select count(*) from public.aj_orders o where o.user_id = new.user_id and o.status = 'pending') >= 5 then
    raise exception 'too many pending orders';
  end if;
  return new;
end;
$$;
revoke all on function private.aj_orders_before_insert() from public, anon, authenticated;
create trigger aj_orders_before_insert before insert on public.aj_orders for each row execute function private.aj_orders_before_insert();

-- ---------------------------------------------------------------- RPCs (customer)
create or replace function public.aj_ensure_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.aj_accounts (user_id, email) values (auth.uid(), (select u.email from auth.users u where u.id = auth.uid()))
  on conflict (user_id) do update set email = coalesce(excluded.email, public.aj_accounts.email);
end;
$$;

create or replace function public.aj_usage_today()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); v_acc public.aj_accounts; v_limit int; v_unl_plan boolean; v_used int; v_pdf int; v_pdf_start timestamptz; v_pdf_used int;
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
    'pdf_left', greatest(0, v_pdf - v_pdf_used));
end;
$$;

-- Reserve one question: daily plan allowance first, then one-time credits. Also decides whether the AI may be
-- used (site-wide daily AI cap); the Edge Function only answers reserved questions with ai_allowed.
create or replace function public.aj_reserve_question(p_profile_name text, p_question text, p_lang text, p_topic text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); v_acc public.aj_accounts; v_limit int; v_used int; v_src text; v_cfg jsonb := private.aj_plans();
  v_ai_today int; v_ai boolean; v_qid uuid; v_fair int := coalesce((v_cfg->>'fairUseCap')::int, 30);
begin
  if v_uid is null then raise exception 'not signed in'; end if;
  select * into v_acc from public.aj_accounts where user_id = v_uid for update;
  if not found then raise exception 'no account'; end if;
  select coalesce(max(daily), 0) into v_limit from private.aj_active_plans(v_uid);
  select count(*) into v_used from public.aj_questions where user_id = v_uid and source = 'daily' and created_at >= private.aj_ist_day_start();
  if v_acc.unlimited_until > now() and (select count(*) from public.aj_questions where user_id = v_uid and source = 'unlimited' and created_at >= private.aj_ist_day_start()) < v_fair then
    v_src := 'unlimited';
  elsif v_used < v_limit then
    v_src := 'daily';
  elsif v_acc.credits > 0 then
    update public.aj_accounts set credits = credits - 1 where user_id = v_uid;
    v_src := 'credit';
  else
    raise exception 'limit: no questions left today' using errcode = 'P0001';
  end if;
  select count(*) into v_ai_today from public.aj_questions where ai_allowed and created_at >= private.aj_ist_day_start();
  v_ai := v_ai_today < coalesce((v_cfg->>'globalDailyAiCap')::int, 0);
  insert into public.aj_questions (user_id, profile_name, question, lang, topic, source, ai_allowed)
  values (v_uid, left(p_profile_name, 60), p_question, case when p_lang = 'en' then 'en' else 'ta' end, left(p_topic, 30), v_src, v_ai)
  returning id into v_qid;
  return jsonb_build_object('qid', v_qid, 'source', v_src, 'ai_allowed', v_ai);
end;
$$;

create or replace function public.aj_save_answer(p_question_id uuid, p_answer_text text, p_answer jsonb, p_engine text, p_log jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.aj_questions set answer_text = left(p_answer_text, 20000), answer = p_answer, engine = left(p_engine, 20), status = 'answered'
   where id = p_question_id and user_id = auth.uid() and status = 'asked';
  if not found then raise exception 'question not found or already answered'; end if;
  insert into public.aj_answers (question_id, user_id, engine, answer_text, log) values (p_question_id, auth.uid(), left(p_engine, 20), left(p_answer_text, 20000), p_log);
end;
$$;

-- Monthly credits for plans that carry them (none of the current plans do; kept for admin-defined plans).
create or replace function public.aj_claim_monthly_credits()
returns integer language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); r record; v_add int := 0; v_n int;
begin
  if v_uid is null then return 0; end if;
  for r in select * from private.aj_active_plans(v_uid) where monthly_credits > 0 and last_credit_at + interval '30 days' <= now() loop
    v_n := floor(extract(epoch from now() - r.last_credit_at) / (30 * 86400));
    update public.aj_subscriptions set last_credit_at = last_credit_at + v_n * interval '30 days' where user_id = v_uid and plan = r.plan;
    v_add := v_add + v_n * r.monthly_credits;
  end loop;
  if v_add > 0 then update public.aj_accounts set credits = credits + v_add where user_id = v_uid; end if;
  return v_add;
end;
$$;

-- Jathagam PDF: free with a one-time Jathagam unlock; otherwise uses the plan's monthly allowance (per 30-day cycle).
create or replace function public.aj_use_pdf()
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_allow int; v_start timestamptz; v_used int;
begin
  if v_uid is null then return false; end if;
  if exists (select 1 from public.aj_accounts where user_id = v_uid and coalesce((unlocks->>'jathagam')::boolean, false)) then return true; end if;
  perform 1 from public.aj_accounts where user_id = v_uid for update;
  select pdf, started_at + floor(extract(epoch from now() - started_at) / (30 * 86400)) * interval '30 days'
    into v_allow, v_start from private.aj_active_plans(v_uid) where pdf > 0 order by expires_at desc limit 1;
  if coalesce(v_allow, 0) = 0 then return false; end if;
  select count(*) into v_used from public.aj_pdf_usage where user_id = v_uid and created_at >= v_start;
  if v_used >= v_allow then return false; end if;
  insert into public.aj_pdf_usage (user_id) values (v_uid);
  return true;
end;
$$;

-- ---------------------------------------------------------------- RPCs (admin)
create or replace function public.aj_approve_order(p_order_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare o public.aj_orders; v_plan jsonb; v_days int; p public.aj_prices; v_unl jsonb;
begin
  if not private.is_admin() then raise exception 'admin only'; end if;
  select * into o from public.aj_orders where id = p_order_id for update;
  if not found or o.status <> 'pending' then raise exception 'order not pending'; end if;
  insert into public.aj_accounts (user_id, email) values (o.user_id, o.email) on conflict (user_id) do nothing;
  if o.item_id like 'plan:%' then
    select x into v_plan from jsonb_array_elements(private.aj_plans()->'plans') x where x->>'id' = substr(o.item_id, 6);
    if v_plan is null then raise exception 'plan no longer exists'; end if;
    v_days := (v_plan->>'periodDays')::int;
    insert into public.aj_subscriptions as s (user_id, plan, email, started_at, expires_at, last_credit_at)
    values (o.user_id, v_plan->>'id', o.email, now(), now() + make_interval(days => v_days), now())
    on conflict (user_id, plan) do update set
      email = coalesce(excluded.email, s.email),
      started_at = case when s.expires_at > now() then s.started_at else now() end,
      last_credit_at = case when s.expires_at > now() then s.last_credit_at else now() end,
      expires_at = greatest(s.expires_at, now()) + make_interval(days => v_days);
    if coalesce((v_plan->>'monthlyCredits')::int, 0) > 0 then
      update public.aj_accounts set credits = credits + (v_plan->>'monthlyCredits')::int where user_id = o.user_id;
    end if;
  else
    select * into p from public.aj_prices where item_id = o.item_id;
    if not found then raise exception 'unknown item'; end if;
    select coalesce(jsonb_object_agg(u, true), '{}'::jsonb) into v_unl from unnest(p.unlocks) u;
    update public.aj_accounts a set
      credits = a.credits + p.credits,
      unlocks = a.unlocks || v_unl || case when p.family > 0 then jsonb_build_object('family', coalesce((a.unlocks->>'family')::int, 0) + p.family) else '{}'::jsonb end,
      unlimited_until = case when p.unlimited_days > 0 then greatest(coalesce(a.unlimited_until, now()), now()) + make_interval(days => p.unlimited_days) else a.unlimited_until end
    where a.user_id = o.user_id;
  end if;
  update public.aj_orders set status = 'approved', approved_by = auth.uid(), approved_at = now() where id = o.id;
end;
$$;

-- ---------------------------------------------------------------- RLS + grants
alter table public.aj_config enable row level security;
alter table public.aj_prices enable row level security;
alter table public.aj_accounts enable row level security;
alter table public.aj_subscriptions enable row level security;
alter table public.aj_orders enable row level security;
alter table public.aj_questions enable row level security;
alter table public.aj_answers enable row level security;
alter table public.aj_pdf_usage enable row level security;

revoke all on public.aj_config, public.aj_prices, public.aj_accounts, public.aj_subscriptions, public.aj_orders, public.aj_questions, public.aj_answers, public.aj_pdf_usage from public, anon, authenticated;

grant select on public.aj_config, public.aj_prices to anon, authenticated;
create policy aj_config_read on public.aj_config for select to anon, authenticated using (key = 'plans');
create policy aj_prices_read on public.aj_prices for select to anon, authenticated using (true);
grant insert, update on public.aj_config to authenticated;
create policy aj_config_admin_ins on public.aj_config for insert to authenticated with check ((select private.is_admin()));
create policy aj_config_admin_upd on public.aj_config for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

grant select on public.aj_accounts, public.aj_subscriptions, public.aj_questions to authenticated;
create policy aj_accounts_read on public.aj_accounts for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy aj_subs_read on public.aj_subscriptions for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy aj_questions_read on public.aj_questions for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
grant update (answer_text, engine, status) on public.aj_questions to authenticated;
create policy aj_questions_admin_upd on public.aj_questions for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

grant select, insert on public.aj_orders to authenticated;
grant update (status, reject_reason, delivered) on public.aj_orders to authenticated;
create policy aj_orders_read on public.aj_orders for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy aj_orders_insert on public.aj_orders for insert to authenticated with check (user_id = (select auth.uid()) and status = 'pending');
-- admins may reject / mark delivered directly; approval (which grants things) only via aj_approve_order.
create policy aj_orders_admin_upd on public.aj_orders for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

grant select on public.aj_answers to authenticated;
create policy aj_answers_admin_read on public.aj_answers for select to authenticated using ((select private.is_admin()));

revoke all on function public.aj_ensure_account(), public.aj_usage_today(), public.aj_reserve_question(text, text, text, text),
  public.aj_save_answer(uuid, text, jsonb, text, jsonb), public.aj_claim_monthly_credits(), public.aj_use_pdf(), public.aj_approve_order(uuid) from public, anon;
grant execute on function public.aj_ensure_account(), public.aj_usage_today(), public.aj_reserve_question(text, text, text, text),
  public.aj_save_answer(uuid, text, jsonb, text, jsonb), public.aj_claim_monthly_credits(), public.aj_use_pdf(), public.aj_approve_order(uuid) to authenticated;
