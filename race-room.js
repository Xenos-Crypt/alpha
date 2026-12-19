// RACING WITH FRIENDS: the room behind a four-digit code. Whoever creates the race gets the code and gives it to people;
// they type it in at the raceway. No drawing and no game in here: race-gate.js shows the room, race.js drives the race.
//   * the creator picks the track and laps, and starts it when everybody is there;
//   * every game builds the track, says it is ready, and the lights start for all of them together;
//   * each player sends where they are on the track a few times a second, and their own finishing time.
// It travels over the live channel the create worlds already use (cworld:...), so the database needs nothing new.
export const MAX = 8, MAX_LAPS = 8, SEND_EVERY = .2;
export const newCode = (rnd = Math.random) => String(1000 + Math.floor(rnd() * 9000));
export const cleanCode = t => { const d = String(t ?? '').replace(/\D/g, ''); return d.length === 4 ? d : null; };
export const cleanName = t => String(t ?? '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 18) || 'Player';   // (other people's names end up on your screen)
// the race as the creator set it, with anything odd from the network put right
export const cleanEvent = (ev, tracks) => ({ mode: 'race', track: tracks.includes(ev?.track) ? ev.track : tracks[0], laps: Math.min(MAX_LAPS, Math.max(1, Math.round(+ev?.laps || 3))), opp: 0, diff: 'pro' });

// ctx: { client, tracks: [ids], me(): {name, car, colour}, on: { change(), start(ev, order), go(), pos(id, p), fin(id, time), left(id), closed(why) }, wait: { look, find, ready } (ms, shorter in the tests) }
export function createRaceRoom(ctx) {
  const id = Math.random().toString(36).slice(2, 10), wait = { look: 1200, find: 5000, ready: 15000, ...ctx.wait }, on = ctx.on || {};
  let ch = null, code = null, host = false, ev = null, busy = false, epoch = 0, live = false, order = [], ready = new Set(), goTimer = 0, gone = false, sendT = 0;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const players = () => { const st = ch?.presenceState?.() || {}; return Object.entries(st).map(([k, l]) => { const p = l?.[l.length - 1] || {}; return { id: k, me: k === id, name: cleanName(p.name), host: !!p.host, car: String(p.car || 'gt'), colour: Number.isInteger(p.colour) ? p.colour : 0, busy: !!p.busy, at: +p.at || 0, ev: p.ev || null }; }).sort((a, b) => b.host - a.host || a.at - b.at || (a.id < b.id ? -1 : 1)); };
  const hostOf = () => players().find(p => p.host);
  const track = () => ch?.track({ ...ctx.me(), host, busy, at, ...(host ? { ev } : {}) })?.catch?.(() => { });
  const send = (event, data = {}) => { if (live) ch?.send({ type: 'broadcast', event, payload: { ...data, from: id } })?.catch?.(() => { }); };
  let at = 0;
  async function open(c, asHost) {
    await leave(); const mine = ++epoch; code = c; host = asHost; at = Date.now(); gone = false;
    try { await ctx.client.realtime?.setAuth?.(); } catch { }
    if (mine !== epoch) return false;
    const was = new Set();
    ch = ctx.client.channel('cworld:race-' + c, { config: { private: true, presence: { key: id }, broadcast: { self: false } } });
    const hear = (event, fn) => ch.on('broadcast', { event }, ({ payload: p }) => { if (mine === epoch && p?.from && p.from !== id) fn(p); });
    hear('start', p => { if (p.from === hostOf()?.id && Array.isArray(p.order) && p.order.includes(id)) begin(cleanEvent(p.ev, ctx.tracks), p.order.slice(0, MAX).map(String)); });
    hear('ready', p => { if (host) { ready.add(p.from); check(); } });
    hear('go', p => { if (p.from === order[0]) go(); });
    hear('pos', p => { if ([p.p, p.o, p.s].every(Number.isFinite)) on.pos?.(p.from, { p: p.p, o: Math.max(-15, Math.min(15, p.o)), s: Math.max(-20, Math.min(120, p.s)) }); });
    hear('out', p => on.left?.(p.from));
    hear('fin', p => { if (Number.isFinite(p.t) && p.t > 0) on.fin?.(p.from, p.t); });
    ch.on('presence', { event: 'sync' }, () => {
      if (mine !== epoch) return; const now = new Set(players().map(p => p.id));
      for (const k of was) if (!now.has(k)) { on.left?.(k); if (host) check(); } was.clear(); for (const k of now) was.add(k);
      if (!asHost && live && joined && !hostOf()) { gone = true; } else gone = false;
      on.change?.();
    });
    const ok = await new Promise(done => { const t = setTimeout(() => done(false), 10000); ch.subscribe(s => { if (s === 'SUBSCRIBED') { clearTimeout(t); done(true); } else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT') { clearTimeout(t); done(false); } }); });
    if (mine !== epoch) return false; live = ok; return ok;
  }
  let joined = false;
  async function create(want) {
    for (let i = 0; i < 6; i++) {
      if (!await open(newCode(), false)) { await leave(); return { error: 'Could not connect. Check your internet and try again.' }; }
      await sleep(wait.look); if (!ch) return { error: 'Cancelled.' };
      if (players().some(p => !p.me)) continue;   // (somebody already has that code)
      host = true; joined = true; ev = cleanEvent(want, ctx.tracks); await track(); on.change?.(); return { code };
    }
    await leave(); return { error: 'No free code just now. Try again.' };
  }
  async function join(text) {
    const c = cleanCode(text); if (!c) return { error: 'The code is four numbers.' };
    if (!await open(c, false)) { await leave(); return { error: 'Could not connect. Check your internet and try again.' }; }
    const until = Date.now() + wait.find, mine = epoch; while (mine === epoch && !hostOf() && Date.now() < until) await sleep(50);
    if (mine !== epoch) return { error: 'Cancelled.' };
    if (!hostOf()) { await leave(); return { error: `Nobody has a race with the code ${c}.` }; }
    if (players().filter(p => !p.me).length >= MAX) { await leave(); return { error: 'That race is full.' }; }
    joined = true; await track(); on.change?.(); return { code };
  }
  async function leave() { epoch++; live = joined = host = busy = gone = false; clearTimeout(goTimer); order = []; ready.clear(); ev = null; code = null; const c = ch; ch = null; if (c) try { await ctx.client.removeChannel(c); } catch { } }
  // ---- the race ----
  let started = false;
  function begin(e, list) { order = list; ready = new Set(); started = false; busy = true; track(); clearTimeout(goTimer); goTimer = setTimeout(go, wait.ready + (host ? 0 : 5000)); on.start?.(e, list); }   // (nobody waits for ever for someone whose game is stuck)
  function go() { if (started || !busy) return; started = true; clearTimeout(goTimer); if (host) send('go'); on.go?.(); }
  function check() { if (!host || !busy || started) return; const here = new Set(players().map(p => p.id)); if (order.every(k => ready.has(k) || !here.has(k))) go(); }
  const canStart = () => { const p = players(); return host && live && !busy && p.length > 1 && !p.some(x => x.busy); };
  return {
    id, create, join, leave, players, canStart,
    get code() { return code; }, get host() { return host; }, get inside() { return joined; }, get busy() { return busy; }, get hostGone() { return gone; },
    get event() { return host ? ev : hostOf()?.ev ? cleanEvent(hostOf().ev, ctx.tracks) : null; },
    set(change) { if (host) { ev = cleanEvent({ ...ev, ...change }, ctx.tracks); track(); on.change?.(); } }, refresh: track,
    start() { if (!canStart()) return false; const list = [id, ...players().filter(p => !p.me).map(p => p.id)].slice(0, MAX); send('start', { ev, order: list }); begin(ev, list); return true; },
    loaded() { if (!busy) return; if (host) { ready.add(id); check(); } else send('ready'); },
    tell(dt, p) { if ((sendT += dt) < SEND_EVERY) return; sendT = 0; send('pos', { p: +p.p.toFixed(1), o: +p.o.toFixed(2), s: +p.s.toFixed(1) }); },
    out() { send('out'); }, finished(t) { send('fin', { t: +t.toFixed(3) }); }, idle() { if (busy) { busy = false; track(); on.change?.(); } },
  };
}
