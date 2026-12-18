-- AI Jothidar: plans, daily limits (IST), credits stacking, fair-use cap, PDF allowance, approvals, RLS.
begin;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'aj.admin@aanmeega.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'aj.user1@aanmeega.test'),
  ('00000000-0000-0000-0000-0000000000b2', 'aj.user2@aanmeega.test')
on conflict (id) do nothing;
insert into private.admins (user_id) values ('00000000-0000-0000-0000-0000000000a1') on conflict do nothing;

create or replace function pg_temp.as_user(p_uid uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', jsonb_build_object('sub', p_uid::text, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
end; $$;
create or replace function pg_temp.as_postgres() returns void language plpgsql as $$
begin execute 'reset role'; perform set_config('request.jwt.claims', '{}', true); end; $$;
create or replace function pg_temp.ok(c boolean, msg text) returns void language plpgsql as $$
begin if not coalesce(c, false) then raise exception 'FAIL: %', msg; end if; end; $$;
grant execute on function pg_temp.as_user(uuid), pg_temp.as_postgres(), pg_temp.ok(boolean, text) to authenticated, anon;

-- seeded plans
select pg_temp.ok(jsonb_array_length(value->'plans') = 4, 'four plans seeded') from public.aj_config where key = 'plans';
select pg_temp.ok((select string_agg(p->>'price', ',') from jsonb_array_elements(value->'plans') p) = '99,199,500,1000', 'plan prices') from public.aj_config where key = 'plans';

-- user1: no plan, no credits → limit
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select public.aj_ensure_account();
do $$ begin
  perform public.aj_reserve_question('R', 'திருமணம் எப்போது?', 'ta', 'marriage');
  raise exception 'FAIL: reserved without plan';
exception when others then
  if sqlerrm not like 'limit%' then raise; end if;
end $$;

-- price tampering is overwritten by the trigger
insert into public.aj_orders (item_id, amount, utr, phone) values ('plan:m199', 1, 'UTR199AAA1', '9876543210');
insert into public.aj_orders (item_id, amount, utr, phone) values ('q1', 5, 'UTRQ1AAAA1', '9876543210');
select pg_temp.ok((select amount from public.aj_orders where utr = 'UTR199AAA1') = 199, 'server price for plan');
select pg_temp.ok((select amount from public.aj_orders where utr = 'UTRQ1AAAA1') = 100, 'server price for q1');
-- customer cannot approve
do $$ begin
  perform public.aj_approve_order((select id from public.aj_orders where utr = 'UTR199AAA1'));
  raise exception 'FAIL: customer approved';
exception when others then if sqlerrm <> 'admin only' then raise; end if; end $$;
-- customer cannot write plans
do $$ begin
  update public.aj_config set value = '{}' where key = 'plans';
  if found then raise exception 'FAIL: customer edited plans'; end if;
end $$;

-- admin approves both
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select public.aj_approve_order(id) from public.aj_orders where utr in ('UTR199AAA1', 'UTRQ1AAAA1');

select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select pg_temp.ok((public.aj_usage_today()->>'daily_limit')::int = 3 and (public.aj_usage_today()->>'credits')::int = 1, 'usage after approve: 3/day + 1 credit');
select pg_temp.ok((public.aj_reserve_question('R', 'qq1', 'ta', 'career')->>'source') = 'daily', 'q1 daily');
select pg_temp.ok((public.aj_reserve_question('R', 'qq2', 'ta', 'career')->>'source') = 'daily', 'q2 daily');
select pg_temp.ok((public.aj_reserve_question('R', 'qq3', 'ta', 'career')->>'source') = 'daily', 'q3 daily');
select pg_temp.ok((public.aj_reserve_question('R', 'qq4', 'ta', 'career')->>'source') = 'credit', 'q4 uses stacked credit');
do $$ begin
  perform public.aj_reserve_question('R', 'qq5', 'ta', 'career');
  raise exception 'FAIL: 5th question allowed';
exception when others then if sqlerrm not like 'limit%' then raise; end if; end $$;
select pg_temp.ok((public.aj_usage_today()->>'used_today')::int = 3 and (public.aj_usage_today()->>'credits')::int = 0, 'used 3/3, credits 0');
select pg_temp.ok(public.aj_use_pdf() = false, 'm199 has no pdf');

-- answer save (own question only once)
select public.aj_save_answer((select id from public.aj_questions where question = 'qq1'), 'ans', '{}'::jsonb, 'rules', '{}'::jsonb);
do $$ begin
  perform public.aj_save_answer((select id from public.aj_questions where question = 'qq1'), 'again', '{}'::jsonb, 'rules', '{}'::jsonb);
  raise exception 'FAIL: double save';
exception when others then if sqlerrm not like 'question not found%' then raise; end if; end $$;

-- yesterday (IST) questions do not count today
select pg_temp.as_postgres();
update public.aj_questions set created_at = private.aj_ist_day_start() - interval '1 minute' where user_id = '00000000-0000-0000-0000-0000000000b1';
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select pg_temp.ok((public.aj_usage_today()->>'used_today')::int = 0, 'daily reset at IST midnight');

-- user2: ₹1000 unlimited plan → fair-use cap (30) + 1 PDF / month
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b2');
select public.aj_ensure_account();
insert into public.aj_orders (item_id, amount, utr, phone) values ('plan:m1000', 1000, 'UTR1000AA1', '9876500000');
-- duplicate UTR rejected
do $$ begin
  insert into public.aj_orders (item_id, amount, utr, phone) values ('plan:m99', 99, 'utr1000aa1', '9876500000');
  raise exception 'FAIL: duplicate utr';
exception when unique_violation then null; end $$;
-- user2 cannot see user1 orders
select pg_temp.ok((select count(*) from public.aj_orders where user_id <> auth.uid()) = 0, 'RLS orders');
select pg_temp.ok((select count(*) from public.aj_questions where user_id <> auth.uid()) = 0, 'RLS questions');
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select public.aj_approve_order(id) from public.aj_orders where utr = 'UTR1000AA1';
update public.aj_config set value = jsonb_set(value, '{fairUseCap}', '5') where key = 'plans';
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b2');
select pg_temp.ok((public.aj_usage_today()->>'unlimited_plan')::boolean and (public.aj_usage_today()->>'daily_limit')::int = 5, 'unlimited plan uses fair-use cap');
select pg_temp.ok((public.aj_usage_today()->>'pdf_left')::int = 1, 'pdf left 1');
select public.aj_reserve_question('U', 'xx' || g, 'en', 'general') from generate_series(1, 5) g;
do $$ begin
  perform public.aj_reserve_question('U', 'xx6', 'en', 'general');
  raise exception 'FAIL: fair-use cap not applied';
exception when others then if sqlerrm not like 'limit%' then raise; end if; end $$;
select pg_temp.ok(public.aj_use_pdf() = true, 'first pdf ok');
select pg_temp.ok(public.aj_use_pdf() = false, 'second pdf blocked');

-- renew extends expiry by 30 days
select pg_temp.as_postgres();
select pg_temp.ok((select expires_at from public.aj_subscriptions where user_id = '00000000-0000-0000-0000-0000000000b2') between now() + interval '29 days' and now() + interval '31 days', '30-day period');

-- global AI cap
update public.aj_config set value = jsonb_set(value, '{globalDailyAiCap}', to_jsonb((select count(*) from public.aj_questions where ai_allowed and created_at >= private.aj_ist_day_start())::int)) where key = 'plans';
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select pg_temp.ok((public.aj_reserve_question('R', 'cap', 'ta', 'career')->>'ai_allowed')::boolean = false, 'global AI cap → rules');

-- anon can read plans but nothing else
select pg_temp.as_postgres();
set local role anon;
select pg_temp.ok((select count(*) from public.aj_config) = 1, 'anon reads plans');
do $$ begin
  perform count(*) from public.aj_orders;
  raise exception 'FAIL: anon read orders';
exception when insufficient_privilege then null; end $$;
reset role;

rollback;
do $$ begin raise notice 'AI Jothidar SQL tests passed'; end $$;
