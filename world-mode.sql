-- WORLD MODE and CREATE MODE. Apply this once in the Supabase SQL editor (it is also at the end of
-- supabase-setup.sql). Safe to run again.

-- World Mode: there are no rooms to host or join. Every signed-in player is in the same world.
-- 'roomchat:world' carries world chat, voice signalling and game events; player positions go through area
-- channels ('worldarea:<x>_<z>', one per 500 m square) so you only receive the players near you, however
-- many people are in the world.
drop policy if exists "World Mode players receive" on realtime.messages;
create policy "World Mode players receive" on realtime.messages for select to authenticated
using (extension in ('broadcast','presence') and (realtime.topic() = 'roomchat:world' or split_part(realtime.topic(),':',1) = 'worldarea'));
drop policy if exists "World Mode players send" on realtime.messages;
create policy "World Mode players send" on realtime.messages for insert to authenticated
with check (extension in ('broadcast','presence') and (realtime.topic() = 'roomchat:world' or split_part(realtime.topic(),':',1) = 'worldarea'));

-- Create Mode: each player's own worlds, saved to their account (kept on the device too).
create table if not exists public.creations (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 60),
  data jsonb not null default '{}'::jsonb,
  shared boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.creations enable row level security;
drop policy if exists "Owners manage their creations" on public.creations;
create policy "Owners manage their creations" on public.creations for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
drop policy if exists "Shared creations are readable" on public.creations;
create policy "Shared creations are readable" on public.creations for select using (shared);
-- the rules above only say WHICH rows; these let the site touch the table at all (without them nothing saves or shares)
grant select, insert, update, delete on public.creations to authenticated;
-- Sharing is by a 4-digit code. Shared worlds are NOT readable by everyone: only through open_shared_world(code).
drop policy if exists "Shared creations are readable" on public.creations;
alter table public.creations add column if not exists share_code text check (share_code ~ '^[0-9]{4}$');
create unique index if not exists creations_share_code on public.creations (share_code) where share_code is not null;
create table if not exists public.creation_code_tries (user_id uuid not null, at timestamptz not null default now());
create index if not exists creation_code_tries_user on public.creation_code_tries (user_id, at);
alter table public.creation_code_tries enable row level security;
revoke all on public.creation_code_tries from anon, authenticated;
-- the owner turns sharing on (gets a fresh 4-digit code) or off (the code stops working)
create or replace function public.share_creation(p_id uuid, p_on boolean)
returns text language plpgsql security definer set search_path = public as $$
declare c text; n int := 0;
begin
  if auth.uid() is null or not exists (select 1 from public.creations where id = p_id and owner = auth.uid()) then raise exception 'Save the world to your account first.'; end if;
  if not p_on then update public.creations set shared = false, share_code = null where id = p_id; return null; end if;
  loop
    c := lpad((floor(random() * 10000))::int::text, 4, '0'); n := n + 1;
    begin update public.creations set shared = true, share_code = c where id = p_id; return c;
    exception when unique_violation then if n > 60 then raise exception 'No free codes right now: try again.'; end if; end;
  end loop;
end $$;
-- open a world by its code: signed-in players only, and only a few wrong guesses an hour
create or replace function public.open_shared_world(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare r public.creations; tries int;
begin
  if auth.uid() is null then raise exception 'Sign in to join a world with a code.'; end if;
  select count(*) into tries from public.creation_code_tries where user_id = auth.uid() and at > now() - interval '1 hour';
  if tries >= 15 then raise exception 'Too many wrong codes. Try again in an hour.'; end if;
  select * into r from public.creations where shared and share_code = p_code;
  if r.id is null then insert into public.creation_code_tries (user_id) values (auth.uid()); return null; end if;   -- not an error, so the wrong guess is kept and counted
  return json_build_object('id', r.id, 'owner', r.owner, 'name', r.name, 'data', r.data, 'shared', r.shared, 'updated_at', r.updated_at);
end $$;
revoke all on function public.share_creation(uuid, boolean), public.open_shared_world(text) from public, anon;
grant execute on function public.share_creation(uuid, boolean), public.open_shared_world(text) to authenticated;

-- ── Create Mode together (like Minecraft): every world saved to an account has a 4-digit code.
-- Anyone can join with the code, guests too, if the world is public. If it's private, only the creator and their admins can.
-- The creator chooses who builds: admins (signed-in players they pick), or everyone signed in who joins.
-- Changes are merged here thing by thing (by each thing's seed), so several builders never overwrite each other.
alter table public.creations add column if not exists admins uuid[] not null default '{}';
alter table public.creations add column if not exists everyone_builds boolean not null default false;
alter table public.creation_code_tries alter column user_id drop not null;

create or replace function public.creation_give_code(p_id uuid)
returns text language plpgsql security definer set search_path = public as $$
declare c text; n int := 0;
begin
  loop
    c := lpad((floor(random() * 10000))::int::text, 4, '0'); n := n + 1;
    begin update public.creations set share_code = c where id = p_id; return c;
    exception when unique_violation then if n > 80 then raise exception 'No free codes right now: try again.'; end if; end;
  end loop;
end $$;
revoke all on function public.creation_give_code(uuid) from public, anon, authenticated;

-- what you are in a world: creator, admin, builder or visitor (null: not allowed in)
create or replace function public.creation_role_of(r public.creations)
returns text language sql stable security definer set search_path = public as $$
  select case
    when auth.uid() is not null and r.owner = auth.uid() then 'creator'
    when auth.uid() is not null and auth.uid() = any(r.admins) then 'admin'
    when not r.shared then null
    when r.everyone_builds then 'builder'   -- guests build too: their changes are saved when the creator or an admin presses Save
    else 'visitor' end;
$$;
revoke all on function public.creation_role_of(public.creations) from public, anon, authenticated;

create or replace function public.creation_view(r public.creations, p_with_data boolean)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object('id', r.id, 'owner', r.owner, 'name', r.name, 'data', case when p_with_data then r.data else null end,
    'updated_at', r.updated_at, 'role', public.creation_role_of(r), 'code', r.share_code, 'public', r.shared,
    'everyone_builds', r.everyone_builds,
    'admins', case when r.owner = auth.uid() then to_json(r.admins) else null end);
$$;
revoke all on function public.creation_view(public.creations, boolean) from public, anon, authenticated;

-- join with a code (guests too). Wrong codes are counted: 15 an hour for a player, and guests share a limit.
create or replace function public.open_shared_world(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare r public.creations; tries int;
begin
  if auth.uid() is null then select count(*) into tries from public.creation_code_tries where user_id is null and at > now() - interval '10 minutes';
    if tries >= 300 then raise exception 'Too many wrong codes from guests just now. Try again in a few minutes, or sign in.'; end if;
  else select count(*) into tries from public.creation_code_tries where user_id = auth.uid() and at > now() - interval '1 hour';
    if tries >= 15 then raise exception 'Too many wrong codes. Try again in an hour.'; end if; end if;
  select * into r from public.creations where share_code = p_code;
  if r.id is null then insert into public.creation_code_tries (user_id) values (auth.uid()); return null; end if;
  if public.creation_role_of(r) is null then return json_build_object('private', true); end if;
  return public.creation_view(r, true);
end $$;

-- your role and the world's settings, without the world itself (after the creator changes something)
create or replace function public.creation_status(p_id uuid)
returns json language plpgsql security definer set search_path = public as $$
declare r public.creations;
begin
  select * into r from public.creations where id = p_id;
  if r.id is null then return null; end if;
  if r.owner = auth.uid() and r.share_code is null then perform public.creation_give_code(p_id); select * into r from public.creations where id = p_id; end if;
  if public.creation_role_of(r) is null then return json_build_object('private', true); end if;
  return public.creation_view(r, false);
end $$;

-- save changes: the creator, admins, and (if allowed) everyone signed in. A new world is made by its creator.
-- the log: every saved change, kept against the building it happened in (bseed: the building's seed; null = outside)
create table if not exists public.creation_log (
  id bigserial primary key, world_id uuid not null references public.creations(id) on delete cascade,
  bseed bigint, what text not null, by_name text not null, by_uid uuid, saved_by uuid, at timestamptz not null default now());
create index if not exists creation_log_world on public.creation_log (world_id, bseed, at desc);
alter table public.creation_log enable row level security;
revoke all on public.creation_log from anon, authenticated;
create or replace function public.creation_log_read(p_id uuid, p_bseed bigint)
returns json language plpgsql stable security definer set search_path = public as $$
declare r public.creations;
begin
  select * into r from public.creations where id = p_id;
  if r.id is null or public.creation_role_of(r) not in ('creator', 'admin') then raise exception 'Only the creator and admins can see the log.'; end if;
  return coalesce((select json_agg(json_build_object('what', what, 'by', by_name, 'guest', by_uid is null, 'at', at) order by at desc)
    from (select * from public.creation_log where world_id = p_id and (p_bseed is null or bseed = p_bseed) order by at desc limit 200) l), '[]'::json);
end $$;
drop function if exists public.creation_apply(uuid, text, jsonb, jsonb, jsonb);
create or replace function public.creation_apply(p_id uuid, p_name text, p_put jsonb, p_del jsonb, p_meta jsonb, p_log jsonb default '[]')
returns json language plpgsql security definer set search_path = public as $$
declare r public.creations; role text; seeds bigint[]; items jsonb;
begin
  if auth.uid() is null then raise exception 'Sign in to build in a shared world.'; end if;
  select * into r from public.creations where id = p_id for update;
  if r.id is null then
    insert into public.creations (id, owner, name, data, shared) values (p_id, auth.uid(), left(coalesce(nullif(trim(p_name), ''), 'My world'), 60), jsonb_build_object('items', '[]'::jsonb, 'next', 1), true) returning * into r;
    perform public.creation_give_code(p_id); select * into r from public.creations where id = p_id;
  end if;
  role := public.creation_role_of(r);
  if role is null or role = 'visitor' then raise exception 'You can look round this world, but not build in it.'; end if;
  -- changes made by guests are saved by the creator or an admin (the log keeps the guest's name)
  if exists (select 1 from jsonb_array_elements(coalesce(p_log, '[]')) x where coalesce((x->>'guest')::boolean, false)) and role not in ('creator', 'admin') then
    raise exception 'Only the creator or an admin can save guests'' changes.'; end if;
  if jsonb_typeof(coalesce(p_put, '[]')) <> 'array' or jsonb_typeof(coalesce(p_del, '[]')) <> 'array' then raise exception 'bad change'; end if;
  select coalesce(array_agg((x->>'seed')::bigint), '{}') into seeds from jsonb_array_elements(coalesce(p_put, '[]')) x;
  seeds := seeds || coalesce((select array_agg(x::text::bigint) from jsonb_array_elements(coalesce(p_del, '[]')) x), '{}');
  select coalesce(jsonb_agg(i), '[]') into items from jsonb_array_elements(coalesce(r.data->'items', '[]')) i where not ((i->>'seed')::bigint = any(seeds));
  items := items || coalesce(p_put, '[]');
  if jsonb_array_length(items) > 20000 then raise exception 'That world is full (20,000 things).'; end if;
  update public.creations set
    data = coalesce(r.data, '{}'::jsonb) || jsonb_build_object('items', items)
      || coalesce((select jsonb_object_agg(k, v) from jsonb_each(coalesce(p_meta, '{}'::jsonb)) e(k, v) where k in ('start', 'code', 'designs', 'next') or (k = 'author' and role = 'creator')), '{}'::jsonb),
    name = case when role = 'creator' then left(coalesce(nullif(trim(p_name), ''), r.name), 60) else r.name end,
    updated_at = now()
  where id = p_id returning * into r;
  insert into public.creation_log (world_id, bseed, what, by_name, by_uid, saved_by)
    select p_id, nullif(x->>'bseed', '')::bigint, left(coalesce(x->>'what', 'changed something'), 120), left(coalesce(nullif(x->>'by', ''), 'Player'), 30),
      case when coalesce((x->>'guest')::boolean, false) then null else auth.uid() end, auth.uid()
    from (select x from jsonb_array_elements(coalesce(p_log, '[]')) x limit 500) l;
  return json_build_object('code', r.share_code, 'updated_at', r.updated_at, 'role', role);
end $$;

-- the creator's settings
create or replace function public.creation_settings(p_id uuid, p_public boolean, p_everyone_builds boolean)
returns json language plpgsql security definer set search_path = public as $$
declare r public.creations;
begin
  update public.creations set shared = coalesce(p_public, shared), everyone_builds = coalesce(p_everyone_builds, everyone_builds) where id = p_id and owner = auth.uid() returning * into r;
  if r.id is null then raise exception 'Only the creator can change this.'; end if;
  return public.creation_view(r, false);
end $$;
create or replace function public.creation_new_code(p_id uuid)
returns text language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.creations where id = p_id and owner = auth.uid()) then raise exception 'Only the creator can change this.'; end if;
  return public.creation_give_code(p_id);
end $$;
create or replace function public.creation_set_admin(p_id uuid, p_user uuid, p_on boolean)
returns json language plpgsql security definer set search_path = public as $$
declare r public.creations;
begin
  update public.creations set admins = case when p_on then array(select distinct unnest(admins || p_user)) else array_remove(admins, p_user) end
  where id = p_id and owner = auth.uid() and p_user <> owner returning * into r;
  if r.id is null then raise exception 'Only the creator can change this.'; end if;
  return public.creation_view(r, false);
end $$;

revoke all on function public.open_shared_world(text), public.creation_status(uuid), public.creation_apply(uuid, text, jsonb, jsonb, jsonb, jsonb), public.creation_log_read(uuid, bigint),
  public.creation_settings(uuid, boolean, boolean), public.creation_new_code(uuid), public.creation_set_admin(uuid, uuid, boolean) from public;
grant execute on function public.open_shared_world(text), public.creation_status(uuid) to anon, authenticated;
grant execute on function public.creation_apply(uuid, text, jsonb, jsonb, jsonb, jsonb), public.creation_log_read(uuid, bigint), public.creation_settings(uuid, boolean, boolean),
  public.creation_new_code(uuid), public.creation_set_admin(uuid, uuid, boolean) to authenticated;

-- live play together: everyone in a world (guests too) shares its channel, cworld:<world id>.
-- The id is only handed out to people who got in with the code; saving still goes through creation_apply.
drop policy if exists "Create worlds live receive" on realtime.messages;
create policy "Create worlds live receive" on realtime.messages for select to anon, authenticated using (
  extension in ('broadcast', 'presence') and split_part(realtime.topic(), ':', 1) = 'cworld');
drop policy if exists "Create worlds live send" on realtime.messages;
create policy "Create worlds live send" on realtime.messages for insert to anon, authenticated with check (
  extension in ('broadcast', 'presence') and split_part(realtime.topic(), ':', 1) = 'cworld');

