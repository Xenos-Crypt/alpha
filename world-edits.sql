-- The admin's Edit power (admin-edit.js) changes the world for every player, the way a merged change does.
-- One row holds every edit: everyone can read it, and only an admin (app_admins, story-admin.sql) can change it.
create table if not exists public.world_edits (
  id text primary key default 'world',
  data jsonb not null default '{"v":1,"seq":1,"ops":[]}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid
);
alter table public.world_edits enable row level security;
drop policy if exists "everyone sees the world's edits" on public.world_edits;
create policy "everyone sees the world's edits" on public.world_edits for select to anon, authenticated using (true);
revoke insert, update, delete on public.world_edits from anon, authenticated;
grant select on public.world_edits to anon, authenticated;

create or replace function public.world_edits_save(p_data jsonb)
returns timestamptz language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if jsonb_typeof(p_data->'ops') is distinct from 'array' then raise exception 'bad edits'; end if;
  if pg_column_size(p_data) > 2000000 then raise exception 'too many edits'; end if;
  insert into public.world_edits (id, data, updated_at, updated_by) values ('world', p_data, now(), auth.uid())
  on conflict (id) do update set data = excluded.data, updated_at = now(), updated_by = auth.uid();
  return now();
end; $$;
revoke all on function public.world_edits_save(jsonb) from public;
grant execute on function public.world_edits_save(jsonb) to authenticated;
