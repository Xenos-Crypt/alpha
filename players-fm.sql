-- PLAYERS FM: songs that players made themselves and put on the game's radio (players-fm.js).
-- A song goes: sending (a place is kept for the file) -> waiting (the admin has to listen) -> on (everybody hears it) or no.
-- Any player can report a song: it goes off air at once and waits for the admin again. The admin's answer stands against the same
-- person reporting it twice. Nobody can swap the file after it was approved: files can be added and removed, never changed.
-- The table is closed; everything goes through the functions below, which check who is asking.
create table if not exists public.player_songs (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users(id) on delete cascade,
  artist text not null, title text not null check (char_length(title) between 1 and 60),
  path text not null unique,
  status text not null default 'sending' check (status in ('sending', 'waiting', 'on', 'reported', 'no')),
  created_at timestamptz not null default now(), decided_at timestamptz
);
create index if not exists player_songs_owner on public.player_songs(owner);
create index if not exists player_songs_status on public.player_songs(status);
create table if not exists public.player_song_reports (
  song_id uuid not null references public.player_songs(id) on delete cascade,
  reporter uuid not null references auth.users(id) on delete cascade, at timestamptz not null default now(), primary key (song_id, reporter)
);
create index if not exists player_song_reports_reporter on public.player_song_reports(reporter);
alter table public.player_songs enable row level security;
alter table public.player_song_reports enable row level security;
revoke all on public.player_songs, public.player_song_reports from anon, authenticated;

-- the files: private, sound only, 8 MB at most
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('player-songs', 'player-songs', false, 8388608, array['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/ogg', 'audio/wav', 'audio/x-wav', 'audio/webm'])
on conflict (id) do nothing;

-- may this person put a file here / hear it / take it away? (used by the storage rules, which can't see the closed table)
create or replace function public.song_may(p_path text, p_what text) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.player_songs s where s.path = p_path and case p_what
    when 'add' then s.owner = auth.uid() and s.status = 'sending'
    when 'hear' then s.status = 'on' or s.owner = auth.uid() or public.is_admin()
    when 'remove' then s.owner = auth.uid() or public.is_admin() else false end);
$$;
drop policy if exists "player songs: add your own" on storage.objects;
create policy "player songs: add your own" on storage.objects for insert to authenticated with check (bucket_id = 'player-songs' and public.song_may(name, 'add'));
drop policy if exists "player songs: hear what is on air" on storage.objects;
create policy "player songs: hear what is on air" on storage.objects for select to authenticated using (bucket_id = 'player-songs' and public.song_may(name, 'hear'));
drop policy if exists "player songs: remove your own" on storage.objects;
create policy "player songs: remove your own" on storage.objects for delete to authenticated using (bucket_id = 'player-songs' and public.song_may(name, 'remove'));

-- how many songs somebody may have on the radio: one each. (Premium accounts will get more: this is the only place to change.)
create or replace function public.song_allowance() returns integer language sql stable security definer set search_path = '' as $$ select 1; $$;
-- "I made this": keeps a place for the file. 10 tries a day.
create or replace function public.song_offer(p_title text, p_ext text, p_made_it boolean) returns json language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); t text := btrim(regexp_replace(coalesce(p_title, ''), '[[:cntrl:]<>]', '', 'g')); who text; r public.player_songs;
begin
  if me is null then raise exception 'Sign in first.'; end if;
  if p_made_it is not true then raise exception 'Only songs you made yourself can go on the radio.'; end if;
  if char_length(t) not between 1 and 60 then raise exception 'Give it a title (60 letters at most).'; end if;
  if p_ext not in ('mp3', 'm4a', 'aac', 'ogg', 'wav', 'webm') then raise exception 'That kind of file can''t go on air.'; end if;
  perform pg_advisory_xact_lock(hashtextextended('player_songs:' || me::text, 0));
  delete from public.player_songs s where s.owner = me and s.status = 'sending' and not exists (select 1 from storage.objects o where o.bucket_id = 'player-songs' and o.name = s.path);
  if (select count(*) from public.player_songs s where s.owner = me and s.status <> 'no') >= public.song_allowance() then raise exception 'You already have a song on the radio. Take it down first to send another.'; end if;
  if (select count(*) from public.player_songs s where s.owner = me and s.created_at > now() - interval '1 day') >= 10 then raise exception 'That is enough for today. Try again tomorrow.'; end if;
  select u.username into who from public.usernames u where u.user_id = me limit 1;
  if who is null then raise exception 'Choose a username first.'; end if;
  insert into public.player_songs (owner, artist, title, path) values (me, who, t, me::text || '/' || gen_random_uuid()::text || '.' || p_ext) returning * into r;
  return json_build_object('id', r.id, 'path', r.path);
end $$;
-- the file has arrived: it waits for the admin
create or replace function public.song_sent(p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.player_songs s set status = 'waiting' where s.id = p_id and s.owner = auth.uid() and s.status = 'sending'
    and exists (select 1 from storage.objects o where o.bucket_id = 'player-songs' and o.name = s.path);
  if not found then raise exception 'The song did not arrive. Try again.'; end if;
end $$;
create or replace function public.songs_on_air() returns table (id uuid, title text, artist text, path text, mine boolean) language sql stable security definer set search_path = '' as $$
  select s.id, s.title, s.artist, s.path, s.owner = auth.uid() from public.player_songs s where s.status = 'on' and auth.uid() is not null order by s.decided_at desc limit 200;
$$;
create or replace function public.my_songs() returns table (id uuid, title text, status text, path text) language sql stable security definer set search_path = '' as $$
  select s.id, s.title, s.status, s.path from public.player_songs s where s.owner = auth.uid() order by s.created_at desc limit 20;
$$;
create or replace function public.song_remove(p_id uuid) returns void language sql security definer set search_path = '' as $$
  delete from public.player_songs s where s.id = p_id and s.owner = auth.uid();
$$;
-- somebody says it isn't theirs (or worse): off air at once, until the admin has listened
create or replace function public.song_report(p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Sign in first.'; end if;
  if (select count(*) from public.player_song_reports r where r.reporter = me and r.at > now() - interval '1 day') >= 5 then raise exception 'You have reported 5 songs today. The rest can wait.'; end if;
  if not exists (select 1 from public.player_songs s where s.id = p_id and s.status = 'on' and s.owner <> me) then return; end if;
  insert into public.player_song_reports (song_id, reporter) values (p_id, me) on conflict do nothing;
  if found then update public.player_songs s set status = 'reported' where s.id = p_id and s.status = 'on'; end if;
end $$;
-- the admin's desk
create or replace function public.songs_to_check() returns table (id uuid, title text, artist text, path text, status text, reports bigint) language sql stable security definer set search_path = '' as $$
  select s.id, s.title, s.artist, s.path, s.status, (select count(*) from public.player_song_reports r where r.song_id = s.id) from public.player_songs s
  where public.is_admin() and s.status in ('waiting', 'reported') order by s.created_at limit 100;
$$;
create or replace function public.song_decide(p_id uuid, p_yes boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Only the admin decides what goes on air.'; end if;
  update public.player_songs s set status = case when p_yes then 'on' else 'no' end, decided_at = now() where s.id = p_id and s.status in ('waiting', 'reported', 'on');
end $$;
do $$ declare f text; begin
  foreach f in array array['song_may(text, text)', 'song_allowance()', 'song_offer(text, text, boolean)', 'song_sent(uuid)', 'songs_on_air()', 'my_songs()', 'song_remove(uuid)', 'song_report(uuid)', 'songs_to_check()', 'song_decide(uuid, boolean)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon'; execute 'grant execute on function public.' || f || ' to authenticated';
  end loop; end $$;
