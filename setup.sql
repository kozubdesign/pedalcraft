-- Выполнить в Supabase SQL Editor один раз. Скрипт не заменяет опубликованные данные.
create table if not exists public.pc_admins (id uuid primary key references auth.users(id) on delete cascade);
alter table public.pc_admins enable row level security;
revoke all on public.pc_admins from anon, authenticated;

create or replace function public.pc_is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.pc_admins where id = auth.uid());
$$;
revoke all on function public.pc_is_admin() from public;
grant execute on function public.pc_is_admin() to authenticated;

create table if not exists public.pc_catalog (
 id integer primary key check (id=1),
 data jsonb not null check (jsonb_typeof(data->'products')='array' and jsonb_typeof(data->'faq')='array'),
 revision bigint not null default 0
);
alter table public.pc_catalog enable row level security;
revoke all on public.pc_catalog from anon, authenticated;
grant select, insert, update on public.pc_catalog to authenticated;
drop policy if exists pc_catalog_admin on public.pc_catalog;
create policy pc_catalog_admin on public.pc_catalog for all to authenticated
 using ((select public.pc_is_admin())) with check ((select public.pc_is_admin()));

create or replace function public.pc_public_catalog() returns jsonb
language sql stable security definer set search_path = '' as $$
 select jsonb_build_object('products', coalesce((select jsonb_agg(p order by i)
 from jsonb_array_elements(c.data->'products') with ordinality as t(p,i)
 where p->'active' = 'true'::jsonb), '[]'::jsonb), 'faq', c.data->'faq')
 from public.pc_catalog c where c.id=1;
$$;
revoke all on function public.pc_public_catalog() from public;
grant execute on function public.pc_public_catalog() to anon, authenticated;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('pedalcraft-media','pedalcraft-media',true,10485760, array['image/jpeg','image/png','image/webp','image/avif','application/pdf','text/csv','text/plain','application/zip'])
on conflict (id) do nothing;
drop policy if exists pc_media_insert on storage.objects;
create policy pc_media_insert on storage.objects for insert to authenticated
 with check (bucket_id='pedalcraft-media' and (select public.pc_is_admin()));

-- Отдельно выполните после создания пользователя, указав его UUID:
-- insert into public.pc_admins(id) values ('UUID-ПОЛЬЗОВАТЕЛЯ') on conflict do nothing;
