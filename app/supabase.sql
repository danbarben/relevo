-- Pega todo esto en Supabase → SQL Editor → New query, y pulsa Run. Solo una vez.

-- Quién pertenece a qué familia
create table if not exists public.members (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  family_id text not null,
  created_at timestamptz not null default now()
);

-- Los datos de la familia: un documento por fila
-- family/config · schools/<id> · people/<usuario>
create table if not exists public.docs (
  family_id text not null,
  path text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (family_id, path)
);

alter table public.members enable row level security;
alter table public.docs enable row level security;

-- La familia de quien está conectado
create or replace function public.my_family() returns text
language sql stable security definer set search_path = public as $$
  select family_id from public.members where user_id = auth.uid()
$$;

-- members: cada uno se apunta a sí mismo y ve a los de su familia
drop policy if exists members_select on public.members;
create policy members_select on public.members for select using (user_id = auth.uid() or family_id = public.my_family());
drop policy if exists members_insert on public.members;
create policy members_insert on public.members for insert with check (user_id = auth.uid());
drop policy if exists members_delete on public.members;
create policy members_delete on public.members for delete using (user_id = auth.uid());

-- docs: solo la familia lee y escribe; cada uno solo cambia su propia ficha (people/<su id>)
drop policy if exists docs_select on public.docs;
create policy docs_select on public.docs for select using (family_id = public.my_family());
drop policy if exists docs_insert on public.docs;
create policy docs_insert on public.docs for insert with check (
  family_id = public.my_family() and (path not like 'people/%' or path = 'people/' || auth.uid()::text));
drop policy if exists docs_update on public.docs;
create policy docs_update on public.docs for update
  using (family_id = public.my_family() and (path not like 'people/%' or path = 'people/' || auth.uid()::text))
  with check (family_id = public.my_family() and (path not like 'people/%' or path = 'people/' || auth.uid()::text));
drop policy if exists docs_delete on public.docs;
create policy docs_delete on public.docs for delete using (family_id = public.my_family() and path not like 'people/%');

-- Cambios en tiempo real entre los dos móviles
alter table public.docs replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;
