-- Relevo · actualización v2: papeles en la familia, datos privados de los padres y fotos de perfil.
-- Pega todo en Supabase → SQL Editor → New query y pulsa Run. Se puede ejecutar más de una vez.

-- 1) Papel de cada miembro: 'parent' (padre/madre) o 'family' (abuelos, tíos, canguro…)
alter table public.members add column if not exists role text not null default 'parent';
alter table public.members drop constraint if exists members_role_chk;
alter table public.members add constraint members_role_chk check (role in ('parent','family'));

create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.members where user_id = auth.uid()
$$;

-- cada uno puede cambiar su propio papel
drop policy if exists members_update on public.members;
create policy members_update on public.members for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 2) Documentos:
--    · private/<id> (nómina): solo lo leen los padres
--    · people/<id>: cada uno el suyo
--    · requests/*: también los familiares, para responder «puedo / no puedo»
--    · todo lo demás (escuelas, agenda, contactos, enlace de calendario): solo padres
drop policy if exists docs_select on public.docs;
create policy docs_select on public.docs for select using (
  family_id = public.my_family() and (path not like 'private/%' or public.my_role() = 'parent'));

drop policy if exists docs_insert on public.docs;
create policy docs_insert on public.docs for insert with check (
  family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or path like 'requests/%'
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%')));

drop policy if exists docs_update on public.docs;
create policy docs_update on public.docs for update
  using (family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or path like 'requests/%'
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%')))
  with check (family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or path like 'requests/%'
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%')));

drop policy if exists docs_delete on public.docs;
create policy docs_delete on public.docs for delete using (
  family_id = public.my_family() and public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%');

-- 3) Fotos de perfil: carpeta privada por familia; cada uno sube solo la suya
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', false) on conflict (id) do nothing;

drop policy if exists avatars_read on storage.objects;
create policy avatars_read on storage.objects for select using (
  bucket_id = 'avatars' and (storage.foldername(name))[1] = public.my_family());

drop policy if exists avatars_insert on storage.objects;
create policy avatars_insert on storage.objects for insert with check (
  bucket_id = 'avatars' and name = public.my_family() || '/' || auth.uid()::text || '.webp');

drop policy if exists avatars_update on storage.objects;
create policy avatars_update on storage.objects for update
  using (bucket_id = 'avatars' and name = public.my_family() || '/' || auth.uid()::text || '.webp')
  with check (bucket_id = 'avatars' and name = public.my_family() || '/' || auth.uid()::text || '.webp');
