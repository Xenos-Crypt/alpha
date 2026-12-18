-- Run this once in the Supabase SQL Editor for this project.
create table if not exists profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  roll int not null,
  family text not null,
  backstory text not null,
  stats jsonb not null,
  perk text not null,
  points int not null default 0,
  wealth_tier text,
  housing text,
  starting_gold int default 100,
  max_health int default 100,
  current_gold int,
  weapon text,
  created_at timestamptz not null default now()
);

-- Already have the table from before? Run just this part to add the new columns:
-- alter table profiles add column if not exists wealth_tier text;
-- alter table profiles add column if not exists housing text;
-- alter table profiles add column if not exists starting_gold int default 100;
-- alter table profiles add column if not exists max_health int default 100;
-- alter table profiles add column if not exists current_gold int;
-- alter table profiles add column if not exists weapon text;

alter table profiles enable row level security;

create policy "Users can read own profile" on profiles
  for select using (auth.uid() = user_id);

create policy "Users can insert own profile" on profiles
  for insert with check (auth.uid() = user_id);

create policy "Users can update own profile" on profiles
  for update using (auth.uid() = user_id);

-- Run this too: one row per login, so you can count total visits and visits per player.
-- Query total logins: select count(*) from logins;
-- Query logins per player over time: select user_id, count(*) from logins group by user_id;
create table if not exists logins (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table logins enable row level security;

create policy "Users can insert own login" on logins
  for insert with check (auth.uid() = user_id);

create policy "Users can read own logins" on logins
  for select using (auth.uid() = user_id);
-- Hosted rooms: apply this section in the Supabase SQL Editor.
create table if not exists public.game_rooms (
 code text primary key check (code ~ '^[0-9]{5}$'),
 host_id uuid not null references auth.users(id) on delete cascade,
 city text not null check(city in ('Ashford','Riverside','Capital')),
 visibility text not null check(visibility in ('public','private')),
 capacity integer check(capacity is null or capacity between 1 and 10000),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
create unique index if not exists one_active_room_per_host on public.game_rooms(host_id) where active;
create table if not exists public.game_room_members (
 room_code text references public.game_rooms(code) on delete cascade,
 user_id uuid references auth.users(id) on delete cascade,
 joined_at timestamptz not null default now(),
 primary key(room_code,user_id)
);
alter table public.game_rooms enable row level security;
alter table public.game_room_members enable row level security;
-- All access goes through authenticated RPCs. Private codes are not listed.
create or replace function public.host_game_room(p_city text,p_visibility text,p_capacity integer default null)
returns jsonb language plpgsql security definer set search_path=public as $$
declare r game_rooms; candidate text; attempts integer:=0;
begin
 if auth.uid() is null then raise exception 'Sign in to host a game'; end if;
 perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
 select * into r from game_rooms where host_id=auth.uid() and active;
 if found then return to_jsonb(r); end if;
 loop
  attempts:=attempts+1;if attempts>100000 then raise exception 'No room codes available';end if;
  candidate:=lpad(floor(random()*100000)::int::text,5,'0');
  begin
   insert into game_rooms(code,host_id,city,visibility,capacity) values(candidate,auth.uid(),p_city,p_visibility,p_capacity) returning * into r;
   exit;
  exception when unique_violation then null;
  end;
 end loop;
 insert into game_room_members values(r.code,auth.uid(),now());return to_jsonb(r);
end $$;
create or replace function public.join_game_room(p_code text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare r game_rooms;
begin
 if auth.uid() is null then raise exception 'Sign in to join a game';end if;
 select * into r from game_rooms where code=p_code and active for update;
 if not found then raise exception 'Room not found or hosting stopped';end if;
 if exists(select 1 from game_room_members where room_code=p_code and user_id=auth.uid()) then return to_jsonb(r);end if;
 if r.capacity is not null and (select count(*) from game_room_members where room_code=p_code)>=r.capacity then raise exception 'This room is full';end if;
 insert into game_room_members values(p_code,auth.uid(),now());return to_jsonb(r);
end $$;
create or replace function public.stop_game_room(p_code text)
returns void language plpgsql security definer set search_path=public as $$
begin
 if auth.uid() is null then raise exception 'Sign in first';end if;
 update game_rooms set active=false where code=p_code and host_id=auth.uid();
 if not found then raise exception 'Only the host can stop this room';end if;
 delete from game_room_members where room_code=p_code;
end $$;
create or replace function public.leave_game_room(p_code text)
returns void language sql security definer set search_path=public as $$
 delete from game_room_members where room_code=p_code and user_id=auth.uid();
$$;
create or replace function public.list_public_game_rooms()
returns jsonb language sql security definer set search_path=public as $$
 select coalesce(jsonb_agg(jsonb_build_object('code',r.code,'city',r.city,'capacity',r.capacity,'players',(select count(*) from game_room_members m where m.room_code=r.code))),'[]'::jsonb) from game_rooms r where r.active and r.visibility='public' and auth.uid() is not null;
$$;
revoke all on function public.host_game_room(text,text,integer),public.join_game_room(text),public.stop_game_room(text),public.leave_game_room(text),public.list_public_game_rooms() from public,anon;
grant execute on function public.host_game_room(text,text,integer),public.join_game_room(text),public.stop_game_room(text),public.leave_game_room(text),public.list_public_game_rooms() to authenticated;

-- Usernames: lets people log in with a username instead of their email, and
-- guarantees no two accounts can share one. Apply this section too.
create table if not exists public.usernames (
  username_lower text primary key check (char_length(username_lower) between 1 and 24),
  username text not null,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.usernames enable row level security;
-- No direct policies: reads go through email_for_username() below (so anon
-- can resolve a username to an email to log in with, without being able to
-- list/scrape every username), writes happen only via the trigger.

-- Fires on every new signup; claims the username they typed (from signUp's
-- options.data.username) atomically with account creation. If someone else
-- already has it, this insert's unique-constraint violation rolls back the
-- whole signup, and the client sees a clear "username already taken" error.
create or replace function public.handle_new_user_username()
returns trigger language plpgsql security definer set search_path=public as $$
declare chosen text := trim(new.raw_user_meta_data->>'username');
begin
  if chosen is not null and length(chosen) > 0 then
    insert into public.usernames(username_lower, username, user_id) values (lower(chosen), chosen, new.id);
  end if;
  return new;
end $$;
drop trigger if exists on_auth_user_created_username on auth.users;
create trigger on_auth_user_created_username
  after insert on auth.users
  for each row execute function public.handle_new_user_username();

-- Called pre-login (no session yet) to turn "username" into the email
-- signInWithPassword actually needs. Returns null if there's no match —
-- never raises, so it can't be used to brute-force-confirm an email exists
-- any faster than just trying to log in with it would.
create or replace function public.email_for_username(p_username text)
returns text language sql security definer set search_path=public as $$
  select u.email from public.usernames un join auth.users u on u.id = un.user_id where un.username_lower = lower(trim(p_username));
$$;
revoke all on function public.email_for_username(text) from public,authenticated;
grant execute on function public.email_for_username(text) to anon,authenticated;
-- Private room communication: apply this section for text and voice chat.
create or replace function public.can_communicate_in_room(p_code text)
returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from game_rooms r join game_room_members m on m.room_code=r.code where r.code=p_code and r.active and m.user_id=auth.uid());
$$;
revoke all on function public.can_communicate_in_room(text) from public,anon;
grant execute on function public.can_communicate_in_room(text) to authenticated;
drop policy if exists "Room members receive communication" on realtime.messages;
create policy "Room members receive communication" on realtime.messages for select to authenticated
using (extension in ('broadcast','presence') and public.can_communicate_in_room(split_part(realtime.topic(),':',2)) and split_part(realtime.topic(),':',1)='roomchat');
drop policy if exists "Room members send communication" on realtime.messages;
create policy "Room members send communication" on realtime.messages for insert to authenticated
with check (extension in ('broadcast','presence') and public.can_communicate_in_room(split_part(realtime.topic(),':',2)) and split_part(realtime.topic(),':',1)='roomchat');
-- Existing accounts must claim a unique username before online play.
create or replace function public.get_my_username()
returns text language sql stable security definer set search_path=public as $$
 select username from usernames where user_id=auth.uid();
$$;
create or replace function public.claim_username(p_username text)
returns text language plpgsql security definer set search_path=public as $$
declare chosen text:=trim(p_username);existing text;
begin
 if auth.uid() is null then raise exception 'Sign in first';end if;
 perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
 select username into existing from usernames where user_id=auth.uid();
 if found then return existing;end if;
 if chosen !~ '^[A-Za-z0-9_]{3,24}$' or chosen is null then raise exception 'Use 3 to 24 letters, numbers or underscores';end if;
 begin
 insert into usernames(username_lower,username,user_id) values(lower(chosen),chosen,auth.uid());
 exception when unique_violation then raise exception 'Username already taken';end;
 update auth.users set raw_user_meta_data=coalesce(raw_user_meta_data,'{}'::jsonb)||jsonb_build_object('username',chosen) where id=auth.uid();
 return chosen;
end $$;
revoke all on function public.get_my_username(),public.claim_username(text) from public,anon;
grant execute on function public.get_my_username(),public.claim_username(text) to authenticated;
-- Permanent online classes and progress. Apply this section in Supabase.
create table if not exists public.online_player_accounts (
 user_id uuid primary key references auth.users(id) on delete cascade,
 class_index integer not null check(class_index between 0 and 3),
 progress jsonb not null default '{}'::jsonb check(jsonb_typeof(progress)='object'),
 progress_version bigint not null default 0,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
alter table public.online_player_accounts enable row level security;
create or replace function public.keep_online_class_permanent()
returns trigger language plpgsql set search_path=public as $$
begin
 if new.class_index<>old.class_index or new.user_id<>old.user_id then raise exception 'Your online class is permanent';end if;
 return new;
end $$;
drop trigger if exists permanent_online_class on public.online_player_accounts;
create trigger permanent_online_class before update on public.online_player_accounts for each row execute function public.keep_online_class_permanent();
create or replace function public.get_online_player_account()
returns jsonb language sql stable security definer set search_path=public as $$
 select to_jsonb(a) from online_player_accounts a where a.user_id=auth.uid();
$$;
create or replace function public.claim_online_class(p_class_index integer)
returns jsonb language plpgsql security definer set search_path=public as $$
declare account online_player_accounts;
begin
 if auth.uid() is null then raise exception 'Sign in to choose your online class';end if;
 if p_class_index not between 0 and 3 or p_class_index is null then raise exception 'Choose a playable class';end if;
 insert into online_player_accounts(user_id,class_index) values(auth.uid(),p_class_index) on conflict(user_id) do nothing;
 select * into account from online_player_accounts where user_id=auth.uid();
 return to_jsonb(account);
end $$;
create or replace function public.save_online_player_progress(p_progress jsonb,p_expected_version bigint)
returns jsonb language plpgsql security definer set search_path=public as $$
declare account online_player_accounts;
begin
 if auth.uid() is null then raise exception 'Sign in to save online progress';end if;
 if p_progress is null or jsonb_typeof(p_progress)<>'object' or octet_length(p_progress::text)>100000 then raise exception 'Invalid online progress';end if;
 -- Class is a separate immutable column; progress cannot replace it.
 update online_player_accounts set progress=p_progress-'class_index'-'charIdx'-'unlockedCharIndices',progress_version=progress_version+1,updated_at=now()
 where user_id=auth.uid() and progress_version=p_expected_version returning * into account;
 if not found then raise exception 'Online progress changed on another device. Rejoin before saving again';end if;
 return to_jsonb(account);
end $$;
revoke all on function public.get_online_player_account(),public.claim_online_class(integer),public.save_online_player_progress(jsonb,bigint) from public,anon;
grant execute on function public.get_online_player_account(),public.claim_online_class(integer),public.save_online_player_progress(jsonb,bigint) to authenticated;

-- WORLD REGISTRY (world-registry.js): the back-end record of every thing's ID, what happens to it, and the
-- bugs the overlap audit finds. Signed-in players' games write to it; anyone may read it (it holds no
-- personal data), so the daily Lawgiver run can query it with the public key. Run this section once.
create table if not exists public.world_entities (
  id text primary key check (id ~ '^[A-Z]{3}-[A-Z]{3}-[A-Z]{3}(\.[A-Z]{3}){0,2}-[A-Z]{3}-[0-9A-Z]{6}$'),
  cls text not null, kind text not null, mat text, owner text, name text, maker text,
  x int, z int, aliases text[], seen_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
create table if not exists public.world_events (
  id bigint generated always as identity primary key,
  entity_id text not null, what text not null, x int, z int,
  happened_at timestamptz not null default now(), seen_by uuid references auth.users(id) on delete set null
);
create index if not exists world_events_entity on public.world_events (entity_id, happened_at desc);
create table if not exists public.world_bugs (
  key text primary key, cat text not null, ids text[] not null, x int, z int, words text, count int default 1,
  fixed boolean not null default false, seen_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
alter table public.world_entities enable row level security;
alter table public.world_events enable row level security;
alter table public.world_bugs enable row level security;
create policy "World registry is readable" on public.world_entities for select using (true);
create policy "World events are readable" on public.world_events for select using (true);
create policy "World bugs are readable" on public.world_bugs for select using (true);
-- (a policy alone doesn't let anyone read: the table must be granted too, or the Lawgiver, who reads with the public key,
-- sees no reports at all. Everything except who reported it.)
grant select (key, cat, ids, x, z, words, count, fixed, updated_at) on public.world_bugs to anon, authenticated;
create policy "Players record entities" on public.world_entities for insert to authenticated with check (seen_by = auth.uid());
create policy "Players update entities" on public.world_entities for update to authenticated using (true) with check (seen_by = auth.uid());
create policy "Players record events" on public.world_events for insert to authenticated with check (seen_by = auth.uid());
create policy "Players record bugs" on public.world_bugs for insert to authenticated with check (seen_by = auth.uid());
create policy "Players update bugs" on public.world_bugs for update to authenticated using (true) with check (seen_by = auth.uid());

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


-- PETITIONS TO THE LAWGIVER: residents' and players' reports (world-watch.js), kept in world_bugs so the Lawgiver's
-- run always finds them (the server log only lasts an hour). Anyone playing may add or update a report, guests too,
-- but only through this function, which keeps every field short and tidy. Safe to run again.
-- A player's report can carry up to 3 pictures (the phone's Report: "Take a picture" / "From your photos"), small
-- JPEGs as data URLs, in world_bugs.photos. To look at one: select key, words, photos[1] from world_bugs where
-- photos <> '{}'; then decode the part after "base64," to a .jpg.
alter table public.world_bugs add column if not exists photos text[] not null default '{}';
grant select (photos) on public.world_bugs to anon, authenticated;   -- (so the Lawgiver can see the pictures)
create or replace function public.world_petition_add(p jsonb)
returns int language plpgsql security definer set search_path = public as $$
declare r jsonb; n int := 0;
begin
  if jsonb_typeof(p) <> 'array' then return 0; end if;
  for r in select * from jsonb_array_elements(p) limit 20 loop
    if coalesce(r->>'key', '') = '' or coalesce(r->>'cat', '') = '' then continue; end if;
    insert into public.world_bugs as b (key, cat, ids, x, z, words, count, fixed, seen_by, updated_at, photos)
    values (
      left('petition:' || (r->>'key'), 300), left(r->>'cat', 30),
      coalesce((select array_agg(left(v, 40)) from (select jsonb_array_elements_text(case when jsonb_typeof(r->'ids') = 'array' then r->'ids' else '[]'::jsonb end) v limit 6) q), '{}'),
      greatest(-100000, least(100000, coalesce((r->>'x')::numeric, 0)))::int, greatest(-100000, least(100000, coalesce((r->>'z')::numeric, 0)))::int,
      left(coalesce(r->>'title', r->>'cat') || ': ' || coalesce(r->>'words', '') || coalesce(' (seen by ' || nullif(r->>'who', '') || ')', '') || coalesce(' [' || nullif(r->>'status', '') || ']', ''), 700),
      greatest(1, least(1000000, coalesce((r->>'count')::numeric, 1)))::int, false, auth.uid(), now(),
      coalesce((select array_agg(v) from (select jsonb_array_elements_text(case when jsonb_typeof(r->'photos') = 'array' then r->'photos' else '[]'::jsonb end) v limit 3) q
        where length(v) <= 200000 and v ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$'), '{}'))
    on conflict (key) do update set count = greatest(b.count, excluded.count), words = excluded.words, ids = excluded.ids, updated_at = now(),
      photos = case when excluded.photos <> '{}' then excluded.photos else b.photos end;
    n := n + 1;
  end loop;
  return n;
end $$;
revoke all on function public.world_petition_add(jsonb) from public;
grant execute on function public.world_petition_add(jsonb) to anon, authenticated;
