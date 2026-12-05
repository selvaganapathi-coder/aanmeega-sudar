-- Public-read, admin-write images bucket.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'images',
  'images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public buckets serve file URLs without RLS. A SELECT policy is still required
-- for the Storage API to list or fetch metadata. Upsert needs INSERT+SELECT+UPDATE.

create policy images_public_select
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'images');

create policy images_admin_insert
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'images' and (select private.is_admin()));

create policy images_admin_update
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'images' and (select private.is_admin()))
  with check (bucket_id = 'images' and (select private.is_admin()));

create policy images_admin_delete
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'images' and (select private.is_admin()));
