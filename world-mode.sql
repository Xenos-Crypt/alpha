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
