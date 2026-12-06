-- Relevo · actualización v3: solo la madre y el padre pueden modificar la familia.
-- El resto (abuelos, tíos, canguros…) solo ve, y edita su propio perfil: nombre, horario, compromisos y foto.
-- Pega todo en Supabase → SQL Editor → New query y pulsa Run. Se puede ejecutar más de una vez.

-- ¿La familia aún no tiene a nadie? (solo quien la crea entra con acceso completo)
create or replace function public.family_is_empty(fid text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.members where family_id = fid)
$$;

-- Entrar en una familia: quien la crea es «parent»; quien se une con el código entra como «family»
drop policy if exists members_insert on public.members;
create policy members_insert on public.members for insert with check (
  user_id = auth.uid() and (role = 'family' or public.family_is_empty(family_id)));

-- Cambiar el acceso: cada uno puede bajar el suyo; solo la madre o el padre dan acceso completo
drop policy if exists members_update on public.members;
create policy members_update on public.members for update
  using (family_id = public.my_family() and (user_id = auth.uid() or public.my_role() = 'parent'))
  with check (family_id = public.my_family() and (role = 'family' or public.my_role() = 'parent'));

-- Documentos: los familiares ya no escriben peticiones; solo su propio perfil
drop policy if exists docs_insert on public.docs;
create policy docs_insert on public.docs for insert with check (
  family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%')));

drop policy if exists docs_update on public.docs;
create policy docs_update on public.docs for update
  using (family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%')))
  with check (family_id = public.my_family() and (
    path = 'people/' || auth.uid()::text
    or (path = 'private/' || auth.uid()::text and public.my_role() = 'parent')
    or (public.my_role() = 'parent' and path not like 'people/%' and path not like 'private/%')));

-- Para revisar quién tiene acceso completo en tu familia:
-- select m.user_id, m.role, d.data->>'name' as nombre from public.members m
--   left join public.docs d on d.family_id = m.family_id and d.path = 'people/' || m.user_id::text;
