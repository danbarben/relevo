-- Relevo · actualización v4. Incluye todo lo de v3: no pasa nada si v3 ya se ejecutó.
-- Pega todo en Supabase → SQL Editor → New query y pulsa Run. Se puede ejecutar más de una vez.
--
-- 1) Acceso completo solo para madre y padre, y como mucho 2 por familia.
-- 2) Los padres pueden quitar a alguien de la familia.
-- 3) Los familiares responden «puedo / no puedo» a las peticiones dirigidas a ellos.
-- 4) Tabla de avisos push (tokens del móvil).

-- ---------- 1) papeles ----------
create or replace function public.family_is_empty(fid text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.members where family_id = fid)
$$;

create or replace function public.family_parents(fid text) returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.members where family_id = fid and role = 'parent'
$$;

-- quien crea la familia entra con acceso completo; quien se une con el código, con solo ver
drop policy if exists members_insert on public.members;
create policy members_insert on public.members for insert with check (
  user_id = auth.uid() and (role = 'family' or public.family_is_empty(family_id)));

-- dar acceso completo: solo un padre, y sin pasar de 2
drop policy if exists members_update on public.members;
create policy members_update on public.members for update
  using (family_id = public.my_family() and (user_id = auth.uid() or public.my_role() = 'parent'))
  with check (family_id = public.my_family() and (role = 'family' or (public.my_role() = 'parent' and public.family_parents(family_id) < 2)));

-- red de seguridad: nunca más de 2 padres en una familia (también ante peticiones simultáneas)
create or replace function public.members_max_two_parents() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role = 'parent' and (select count(*) from public.members where family_id = new.family_id and role = 'parent' and user_id <> new.user_id) >= 2 then
    raise exception 'Esta familia ya tiene dos personas con acceso completo';
  end if;
  return new;
end $$;
drop trigger if exists members_max_two_parents on public.members;
create trigger members_max_two_parents before insert or update on public.members
  for each row execute function public.members_max_two_parents();

-- ---------- 2) salir o quitar a alguien de la familia ----------
drop policy if exists members_delete on public.members;
create policy members_delete on public.members for delete using (
  user_id = auth.uid() or (family_id = public.my_family() and public.my_role() = 'parent' and role = 'family'));

-- ---------- 3) documentos ----------
-- cada uno escribe su perfil; los padres, todo lo de la familia; los familiares, sus respuestas (answers/<petición>__<su id>)
drop policy if exists docs_insert on public.docs;
create policy docs_insert on public.docs for insert with check (
  family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path like 'answers/%' and path like '%\_\_' || auth.uid()::text)
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%' and path not like 'answers/%')));

drop policy if exists docs_update on public.docs;
create policy docs_update on public.docs for update
  using (family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path like 'answers/%' and path like '%\_\_' || auth.uid()::text)
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%' and path not like 'answers/%')))
  with check (family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path like 'answers/%' and path like '%\_\_' || auth.uid()::text)
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%' and path not like 'answers/%')));

-- ---------- 4) avisos push ----------
create table if not exists public.push_tokens (
  user_id uuid primary key references auth.users on delete cascade,
  family_id text not null,
  token text not null,
  updated_at timestamptz not null default now()
);
alter table public.push_tokens enable row level security;
drop policy if exists push_tokens_own on public.push_tokens;
create policy push_tokens_own on public.push_tokens for all using (user_id = auth.uid()) with check (user_id = auth.uid() and family_id = public.my_family());

-- ---------- para revisar quién tiene acceso completo ----------
-- select m.user_id, m.role, d.data->>'name' as nombre, d.data->>'role' as papel from public.members m
--   left join public.docs d on d.family_id = m.family_id and d.path = 'people/' || m.user_id::text
--   where m.family_id = '<tu código de familia>';
