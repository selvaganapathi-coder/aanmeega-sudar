-- RLS and grant tests. Run after migrations + seed.
-- Uses a transaction and rolls back extra fixtures. Requires the local auth shim.
-- Failures raise an exception so psql -v ON_ERROR_STOP=1 exits non-zero.

begin;

-- Fixtures --------------------------------------------------------------------
insert into auth.users (id, email)
values
  ('00000000-0000-0000-0000-000000000001', 'test.admin@aanmeega.test'),
  ('00000000-0000-0000-0000-000000000002', 'test.user@aanmeega.test')
on conflict (id) do nothing;

insert into private.admins (user_id)
values ('00000000-0000-0000-0000-000000000001')
on conflict (user_id) do nothing;

create or replace function pg_temp.as_anon()
returns void
language plpgsql
as $$
begin
  perform set_config('request.jwt.claims', '{}', true);
  execute 'set local role anon';
end;
$$;

create or replace function pg_temp.as_user(p_uid uuid)
returns void
language plpgsql
as $$
begin
  perform set_config(
    'request.jwt.claims',
    jsonb_build_object('sub', p_uid::text, 'role', 'authenticated')::text,
    true
  );
  execute 'set local role authenticated';
end;
$$;

create or replace function pg_temp.as_postgres()
returns void
language plpgsql
as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claims', '{}', true);
end;
$$;

-- 1. anon sees only published rows -------------------------------------------
select pg_temp.as_anon();

do $$
declare
  palan_pub int;
  palan_draft int;
  pan_pub int;
  pan_draft int;
  posts_pub int;
  posts_draft int;
  trans_pub int;
  trans_draft int;
  videos_pub int;
  videos_draft int;
  consult_pub int;
  consult_draft int;
  settings_n int;
  catalog_n int;
begin
  select count(*) into palan_pub from public.rasi_palan where published;
  select count(*) into palan_draft from public.rasi_palan where not published;
  select count(*) into pan_pub from public.panchangam where published;
  select count(*) into pan_draft from public.panchangam where not published;
  select count(*) into posts_pub from public.posts where published_at is not null and published_at <= now();
  select count(*) into posts_draft from public.posts where published_at is null;
  select count(*) into trans_pub from public.post_translations t
    join public.posts p on p.id = t.post_id
    where t.published and p.published_at is not null and p.published_at <= now();
  select count(*) into trans_draft from public.post_translations t
    join public.posts p on p.id = t.post_id
    where not t.published or p.published_at is null;
  select count(*) into videos_pub from public.videos where published;
  select count(*) into videos_draft from public.videos where not published;
  select count(*) into consult_pub from public.consultations where published;
  select count(*) into consult_draft from public.consultations where not published;
  select count(*) into settings_n from public.site_settings;
  select count(*) into catalog_n from public.rasi_catalog;

  if palan_pub < 36 then
    raise exception 'anon should see 36 published palan rows, got %', palan_pub;
  end if;
  if palan_draft <> 0 then
    raise exception 'anon must not see draft palan, got %', palan_draft;
  end if;
  -- Legacy overview-only rows keep categories NULL and chandrashtamam false.
  if exists (
    select 1 from public.rasi_palan
    where published and categories is null and chandrashtamam is distinct from false
  ) then
    raise exception 'legacy published palan rows must keep chandrashtamam default false';
  end if;
  if pan_pub < 1 then
    raise exception 'anon should see published panchangam, got %', pan_pub;
  end if;
  if pan_draft <> 0 then
    raise exception 'anon must not see draft panchangam, got %', pan_draft;
  end if;
  if posts_pub < 3 then
    raise exception 'anon should see 3 published posts, got %', posts_pub;
  end if;
  if posts_draft <> 0 then
    raise exception 'anon must not see draft posts, got %', posts_draft;
  end if;
  if trans_pub < 3 then
    raise exception 'anon should see published Tamil translations, got %', trans_pub;
  end if;
  if trans_draft <> 0 then
    raise exception 'anon must not see draft translations, got %', trans_draft;
  end if;
  if videos_pub < 3 then
    raise exception 'anon should see published videos, got %', videos_pub;
  end if;
  if videos_draft <> 0 then
    raise exception 'anon must not see draft videos, got %', videos_draft;
  end if;
  if consult_pub < 3 then
    raise exception 'anon should see published consultations, got %', consult_pub;
  end if;
  if consult_draft <> 0 then
    raise exception 'anon must not see draft consultations, got %', consult_draft;
  end if;
  if settings_n <> 1 then
    raise exception 'anon should see the single site_settings row, got %', settings_n;
  end if;
  if catalog_n <> 12 then
    raise exception 'anon should see 12 rasi_catalog rows, got %', catalog_n;
  end if;
end;
$$;

-- 2. anon cannot write --------------------------------------------------------
do $$
begin
  begin
    insert into public.rasi_palan (rasi, period, start_date, end_date, text_ta, published)
    values ('meenam', 'daily', '2099-01-01', '2099-01-01', 'should fail', true);
    raise exception 'anon insert into rasi_palan should have failed';
  exception
    when insufficient_privilege or check_violation then
      null;
    when others then
      if sqlstate in ('42501', '42500') then
        null;
      elsif sqlerrm like 'anon insert%' then
        raise;
      else
        -- RLS typically raises insufficient_privilege (42501) or fails silently
        -- with 0 rows only on UPDATE. INSERT should error.
        if sqlerrm like 'should fail%' then
          raise exception 'anon insert into rasi_palan should have failed';
        end if;
        -- Accept any permission / policy error.
        if sqlstate not like '42%' and sqlstate not like 'P0001' and sqlstate <> '42501' then
          raise exception 'anon insert unexpected error % %', sqlstate, sqlerrm;
        end if;
      end if;
  end;

  begin
    update public.site_settings set tagline = 'hacked' where id = true;
    if found then
      raise exception 'anon update of site_settings should not change a row';
    end if;
  exception
    when insufficient_privilege then
      null;
  end;

  begin
    delete from public.posts where slug = 'sample-article-one';
    if found then
      raise exception 'anon delete of posts should not delete a row';
    end if;
  exception
    when insufficient_privilege then
      null;
  end;
end;
$$;

-- 3. authenticated non-admin cannot write or see drafts ----------------------
select pg_temp.as_postgres();
select pg_temp.as_user('00000000-0000-0000-0000-000000000002');

do $$
declare
  drafts int;
  am_admin boolean;
begin
  select public.is_admin() into am_admin;
  if am_admin then
    raise exception 'non-admin is_admin() should be false';
  end if;

  select count(*) into drafts from public.posts where published_at is null;
  if drafts <> 0 then
    raise exception 'non-admin must not see draft posts, got %', drafts;
  end if;

  begin
    insert into public.posts (title_ta, slug, body)
    values ('nope', 'nope-non-admin', 'nope');
    raise exception 'non-admin insert into posts should have failed';
  exception
    when insufficient_privilege then
      null;
    when others then
      if sqlerrm like 'non-admin insert%' then
        raise;
      end if;
      if sqlstate <> '42501' then
        -- policy violation
        if sqlstate not in ('42501', '42500') and sqlerrm not ilike '%policy%' and sqlerrm not ilike '%permission%' and sqlerrm not ilike '%new row%' then
          raise exception 'non-admin insert unexpected error % %', sqlstate, sqlerrm;
        end if;
      end if;
  end;
end;
$$;

-- 4. admin can see drafts and write ------------------------------------------
select pg_temp.as_postgres();
select pg_temp.as_user('00000000-0000-0000-0000-000000000001');

do $$
declare
  drafts int;
  am_admin boolean;
  new_id uuid;
begin
  select public.is_admin() into am_admin;
  if not am_admin then
    raise exception 'admin is_admin() should be true';
  end if;

  select count(*) into drafts from public.posts where published_at is null;
  if drafts < 1 then
    raise exception 'admin should see draft posts, got %', drafts;
  end if;

  insert into public.rasi_palan (rasi, period, start_date, end_date, text_ta, published)
  values ('meenam', 'daily', '2099-01-02', '2099-01-02', '[மாதிரி / SAMPLE] admin write test', false)
  returning id into new_id;

  if new_id is null then
    raise exception 'admin insert into rasi_palan returned no id';
  end if;

  update public.rasi_palan
  set published = true
  where id = new_id;

  if not found then
    raise exception 'admin update of rasi_palan affected 0 rows';
  end if;

  delete from public.rasi_palan where id = new_id;
  if not found then
    raise exception 'admin delete of rasi_palan affected 0 rows';
  end if;

  update public.site_settings
  set tagline = '[மாதிரி / SAMPLE] admin tagline'
  where id = true;
  if not found then
    raise exception 'admin update of site_settings affected 0 rows';
  end if;
end;
$$;

-- 5. YouTube URL check -------------------------------------------------------
select pg_temp.as_postgres();
select pg_temp.as_user('00000000-0000-0000-0000-000000000001');

do $$
begin
  begin
    insert into public.videos (youtube_url, title, published, sort_order)
    values ('https://example.com/watch?v=nope', '[மாதிரி / SAMPLE] bad url', false, 0);
    raise exception 'invalid youtube_url should have been rejected';
  exception
    when check_violation then
      null;
    when others then
      if sqlerrm like 'invalid youtube_url%' then
        raise;
      end if;
      if sqlstate <> '23514' then
        raise exception 'invalid youtube_url unexpected error % %', sqlstate, sqlerrm;
      end if;
  end;
end;
$$;

-- 6. storage: anon cannot write; admin can -----------------------------------
select pg_temp.as_postgres();
select pg_temp.as_anon();

do $$
begin
  begin
    insert into storage.objects (bucket_id, name)
    values ('images', 'anon-hack.webp');
    raise exception 'anon insert into storage.objects should have failed';
  exception
    when insufficient_privilege then
      null;
    when others then
      if sqlerrm like 'anon insert into storage%' then
        raise;
      end if;
      if sqlstate not in ('42501', '42500') and sqlerrm not ilike '%policy%' and sqlerrm not ilike '%permission%' and sqlerrm not ilike '%new row%' then
        raise exception 'anon storage insert unexpected error % %', sqlstate, sqlerrm;
      end if;
  end;
end;
$$;

select pg_temp.as_postgres();
select pg_temp.as_user('00000000-0000-0000-0000-000000000001');

do $$
declare
  obj_id uuid;
begin
  insert into storage.objects (bucket_id, name)
  values ('images', 'posts/admin-test/cover.webp')
  returning id into obj_id;
  if obj_id is null then
    raise exception 'admin storage insert returned no id';
  end if;
  delete from storage.objects where id = obj_id;
end;
$$;

select pg_temp.as_postgres();

rollback;

do $$
begin
  raise notice 'aanmeega-sudar RLS tests passed';
end;
$$;
