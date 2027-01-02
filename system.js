// THE SYSTEM (Story Mode). This file is only the engine. Everything the System says, the story scenes
// and the quests it hands out live in a locked Supabase table (story_nodes) that the game reads one
// piece at a time through the story_get() function, so the story itself is not in this repo.
// Pieces already fetched are cached on the device, so Story Mode keeps working offline afterwards.
//
// Rules the engine enforces:
// - Up to level 5 the System sets three daily quests; after that the quests get harder.
// - Quests are measured, never ticked by hand: distance run on foot, exercise reps, meals eaten.
// - Death: wait 24 real hours. Then you come back as a new player: the opening plays again, you're level 1
//   with nothing, and nobody remembers you. The server records every death and every new life (story-rebirth.sql).
// - Some numbers are hidden from the player (tracked, never shown).
// - The opening is the same for everyone: work out, then beat the Cinder Row bully. Only then do the daily
//   quests begin. The world is open, so a step the player has already done (the bully already beaten) counts
//   at once. The quests' own words can come from the story table (node ch1.opening); these are only the defaults.
import * as THREE from 'three';

export const DEATH_WAIT_MS = 24 * 60 * 60 * 1000;
export const START_KEY = 'ch1.start';

// The local calendar day, so daily quests change at the player's own midnight.
export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Picks `n` quests from a pool, the same picks all day (seeded by the day), never the same quest twice.
export function pickDaily(pool, day, n = 3) {
  let h = 2166136261;
  for (const c of day) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
  const left = pool.slice(), out = [];
  while (out.length < n && left.length) out.push(left.splice(Math.floor(rnd() * left.length), 1)[0]);
  return out;
}

// What a death costs. Level drop only above level 10; the floor is level 1 until we decide otherwise.
export function levelAfterDeath(level) { return level > 10 ? Math.max(1, level - 2) : level; }

// Chance that NPCs have looted what you left where you died, after `hours` away.
export function lootChance(hours) { return Math.min(0.97, 1 - Math.exp(-Math.max(0, hours) / 10)); }

// A page of the film, cut into subtitles: whole sentences, never more than `max` letters unless one sentence is longer,
// never across a paragraph. The System's own "[ ... ]" lines stay together. Nothing is left out.
export function subtitles(text, max = 170) {
  const out = [];
  for (const para of String(text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)) {
    if (para.startsWith('[')) { out.push(para); continue; }
    let line = '';
    for (const s of para.match(/[^.!?…]+[.!?…]*[”’"')]*\s*|[.!?…]+\s*/g) || [para]) { if (line && (line + s).trim().length > max) { out.push(line.trim()); line = ''; } line += s; }
    if (line.trim()) out.push(line.trim());
  }
  return out.length ? out : [''];
}
const wordsIn = t => String(t).split(/\s+/).filter(Boolean).length;

export function createSystem(ctx) {
  const KEY = () => 'system:' + ctx.userId();
  const CACHE = 'storyNodes';
  let st = fresh();   // loaded for the signed-in player in resume()
  let open = false, lastPos = null, lastHunger = null, repBusy = 0;

  function fresh() {
    return { on: false, day: null, quests: [], log: [], level5: false, deadUntil: 0, dropped: [], seen: [], life: 1, reborn: false,
      opening: null, openingFirst: false, flags: {},   // the opening's step ('workout', 'bully', 'done'), and things the player has done
      // hidden: never shown to the player
      hidden: { bloodPower: 100, bloodMemory: 100, loyalty: 0, protagonistPoints: 0 } };
  }
  function load() { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY()) || 'null') }; } catch { return fresh(); } }
  function save() { try { localStorage.setItem(KEY(), JSON.stringify(st)); } catch {} }

  // ---- story pieces: cache first, then the locked table ----
  function cache() { try { return JSON.parse(localStorage.getItem(CACHE) || '{}'); } catch { return {}; } }
  async function nodes(keys) {
    const c = cache(), want = keys.filter(k => !c[k]);
    if (want.length && navigator.onLine) {
      try { const got = await ctx.fetchNodes(want); Object.assign(c, got || {}); localStorage.setItem(CACHE, JSON.stringify(c)); } catch {}
    }
    return keys.map(k => c[k] || null);
  }
  async function node(k) { return (await nodes([k]))[0]; }

  // ---- the page: scenes and System windows ----
  const css = document.createElement('style');
  css.textContent = `#sysPage{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:#000c;padding:16px}
#sysPage[hidden]{display:none}#sysPage .box{width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:12px;padding:22px 24px;font:16px/1.65 Georgia,serif;background:#f3eee4;color:#1c1915}
#sysPage .box.sys{font:15px/1.6 ui-monospace,Menlo,monospace;background:#0b1422;color:#d6e6ff;border:1px solid #4d7fd1;box-shadow:0 0 40px #2a5fbf66}
#sysPage h2{font:700 15px system-ui;letter-spacing:.08em;text-transform:uppercase;margin:0 0 14px}#sysPage p{white-space:pre-wrap;margin:0 0 12px}
#sysPage .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}#sysPage button{font:14px system-ui;padding:10px 16px;min-height:44px;border:0;border-radius:8px;background:#2b2b2b;color:#fff;cursor:pointer}
#sysPage .sys button{background:#24467f}#sysPage .q{border-top:1px solid #4d7fd155;padding:10px 0}#sysPage .q.done{opacity:.55}#sysPage .q .d{opacity:.8;margin:4px 0}
#sysPage .bar{height:6px;background:#ffffff1f;border-radius:3px;overflow:hidden;margin-top:6px}#sysPage .bar i{display:block;height:100%;background:#6fa8ff}
#sysBtn{position:fixed;right:16px;top:96px;z-index:12;color:#d6e6ff;font:12px system-ui;background:#0b1422cc;border:1px solid #4d7fd1;border-radius:10px;padding:7px 12px;cursor:pointer}
#sysBtn[hidden]{display:none}
#sysPage.cine{background:none;align-items:center;padding:0 16px calc(11vh + 12px);cursor:pointer;flex-direction:column;justify-content:flex-end}
#sysPage.cine .hint{position:fixed;right:18px;bottom:calc(5.5vh - 8px);z-index:1;font:12px system-ui;color:#fff9;letter-spacing:.04em}
#sysPage.cine::before,#sysPage.cine::after{content:'';position:fixed;left:0;right:0;height:11vh;background:#000}#sysPage.cine::before{top:0}#sysPage.cine::after{bottom:0}
#sysPage.cine .sub{position:relative;z-index:1;width:min(760px,100%);text-align:center;color:#fff;font:18px/1.6 Georgia,serif;text-shadow:0 2px 6px #000,0 0 2px #000}
#sysPage.cine .sub.sys{font:15px/1.6 ui-monospace,Menlo,monospace;color:#d6e6ff;background:#0b1422e6;border:1px solid #4d7fd1;border-radius:12px;padding:16px 20px;text-shadow:none;box-shadow:0 0 40px #2a5fbf66;margin-bottom:1vh}
#sysPage.cine .sub.acted:not(.sys) p{display:inline;background:#0008;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:3px 9px;border-radius:5px}
@media (min-aspect-ratio:6/5){#sysPage.cine .sub.acted.sys{position:absolute;width:1px;height:1px;padding:0;margin:0;border:0;overflow:hidden;clip-path:inset(50%)}}   /* (the window in the scene says it; on a tall screen that one is too small to read) */
#sysPage.cine .sub h2{font:700 13px system-ui;letter-spacing:.08em;margin:0 0 8px}#sysPage.cine p{margin:0}
body.cinema #hud,body.cinema #hotbar,body.cinema #inventoryBtn,body.cinema #nyCountdown,body.cinema #toast,body.cinema #callout,body.cinema #minimap,body.cinema #settingsBtn,body.cinema #sysBtn,body.cinema #crosshair,body.cinema #mouseHint,body.cinema #prompt{visibility:hidden}`;
  document.head.append(css);
  const page = document.createElement('section'); page.id = 'sysPage'; page.hidden = true; document.body.append(page);
  const btn = document.createElement('button'); btn.id = 'sysBtn'; btn.type = 'button'; btn.textContent = '◆ System'; btn.hidden = true;
  btn.onclick = () => showWindow(); document.body.append(btn);

  function show({ title, text, system, buttons }) {
    page.innerHTML = ''; page.className = '';
    const box = document.createElement('div'); box.className = 'box' + (system ? ' sys' : '');
    if (title) { const h = document.createElement('h2'); h.textContent = title; box.append(h); }
    for (const t of [].concat(text || [])) { const p = document.createElement('p'); p.textContent = t; box.append(p); }
    const row = document.createElement('div'); row.className = 'row';
    for (const b of buttons || []) { const e = document.createElement('button'); e.type = 'button'; e.textContent = b.label; e.onclick = b.go; row.append(e); }
    box.append(row); page.append(box); page.hidden = false;
    if (!open) { open = true; ctx.pause(); }
    return box;
  }
  function close() { page.hidden = true; if (open) { open = false; ctx.resume(); } }

  // Plays a chain of pieces: scenes (pages of text), System messages, choices.
  // The opening plays like a film: no buttons, the camera moves through the home (ctx.cinema), text appears as
  // subtitles and moves on by itself. Which camera mark each page uses; a node can also set its own `shots`.
  const SHOTS = { 'ch1.start': ['ceiling', 'ceiling'], 'ch1.room': ['bedroom', 'cupboard', 'window'], 'ch1.phone': ['phone', 'phone'], 'ch1.mirror': ['mirror', 'mirror'], 'ch1.system': ['mirror', 'mirror'] };
  const readMs = t => 2600 + String(t).split(/\s+/).length * 330;   // about three words a second, plus a beat
  function subtitle(title, text, system, acted) {
    page.innerHTML = ''; page.className = 'cine';
    const box = document.createElement('div'); box.className = 'sub' + (system ? ' sys' : '') + (acted ? ' acted' : '');
    if (title && system) { const h = document.createElement('h2'); h.textContent = title; box.append(h); }
    const p = document.createElement('p'); p.textContent = text; box.append(p);
    const hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Click or tap to continue';
    page.append(box, hint); page.hidden = false;
    if (!open) { open = true; ctx.pause(); }
  }
  // Only the System speaks: its lines use the System's voice (system-voice.js). The narration is silent: you read it.
  function speak(text, system) {
    // the System's own words are the bracketed lines, e.g. "[ ... ]"; everything else on the page is narration
    const said = (String(text).match(/\[[^\]]+\]/g) || []).join(' ');
    if (!said) return Promise.resolve(false);
    text = said;
    if (ctx.systemVoice) return ctx.systemVoice.speak(text);
    return new Promise(done => {
      const tts = window.speechSynthesis;
      if (!tts || typeof SpeechSynthesisUtterance === 'undefined') return done(false);
      tts.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim());
      const voices = tts.getVoices(), en = voices.filter(v => /^en(-|_|$)/i.test(v.lang));
      u.voice = (system ? en.find(v => /google uk english male|daniel|male/i.test(v.name)) : en.find(v => /google uk english|serena|samantha|natural/i.test(v.name))) || en[0] || null;
      u.rate = system ? 1.0 : 0.95; u.pitch = system ? 0.7 : 1;
      let over = false, began = false; const end = ok => { if (!over) { over = true; done(ok); } };
      u.onstart = () => { began = true; }; u.onend = () => end(true); u.onerror = () => end(false);
      setTimeout(() => { if (!began) { tts.cancel(); end(false); } }, 2500);   // no voice on this device: fall back to reading time
      setTimeout(() => end(false), 60000);
      tts.speak(u);
    });
  }
  // Waits for a line to be finished: the voice has read it and the camera has stopped walking, or the player
  // clicks (or taps, or presses Space/Enter) to move on to the next part.
  // `ms`: how long the words stay when nobody speaks them (an acted page shares its time out between its subtitles)
  function lineDone(text, system, ms) {
    return new Promise(res => {
      let skipped = false, spoke = null;
      const go = () => { if (skipped) return; skipped = true; window.speechSynthesis?.cancel(); ctx.systemVoice?.stop(); ctx.cinema.finish(); cleanup(); res(); };
      const key = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); go(); } };
      const cleanup = () => { page.removeEventListener('pointerdown', go); removeEventListener('keydown', key, true); };
      page.addEventListener('pointerdown', go); addEventListener('keydown', key, true);
      const started = Date.now(), minMs = ms ?? readMs(text) * (system ? 1.1 : 1);
      speak(text, system).then(ok => { spoke = ok; });
      const wait = () => {
        if (skipped) return;
        const voiceDone = spoke !== null && (spoke ? true : Date.now() - started > minMs);
        if (voiceDone && !ctx.cinema.busy() && Date.now() - started > 1200) { skipped = true; cleanup(); setTimeout(res, ms ? 120 : 500); return; }
        setTimeout(wait, 150);
      };
      wait();
    });
  }
  async function film(key) {
    try { window.speechSynthesis?.getVoices(); } catch {}   // voices load in the background on some browsers
    // the film opens on the first page's camera mark
    const [first] = await Promise.all([node(key), ctx.cinema.prepare?.()]);   // (the actors take their places while the first page arrives)
    ctx.cinema.start((first?.shots || SHOTS[key] || [])[0]);
    let k = key;
    while (k) {
      const n = await node(k);
      if (!n) { ctx.cinema.end(); page.className = ''; return offlineNotice(); }
      if (!st.seen.includes(k)) st.seen.push(k);
      const pages = n.pages || [n.text || ''], shots = n.shots || SHOTS[k] || [];
      for (let i = 0; i < pages.length; i++) {
        const system = n.type === 'system', seconds = ctx.cinema.act?.(k, i, { text: pages[i], seconds: readMs(pages[i]) / 1000 * (system ? 1.1 : 1) }) || 0;
        if (!seconds) {   // a page nobody acts: the camera's marks, and the whole page at once
          if (shots[i]) ctx.cinema.shot(shots[i]);
          subtitle(n.title, pages[i], system);
          await lineDone(pages[i], system);
          continue;
        }
        // an acted page: a sentence or two at a time, so you can see what they describe; the scene keeps step with them
        const lines = subtitles(pages[i]), all = lines.reduce((a, l) => a + wordsIn(l), 0) || 1; let read = 0;
        for (const line of lines) {
          const from = read / all; read += wordsIn(line); ctx.cinema.beat(from, read / all);
          subtitle(n.title, line, line.startsWith('['), true);
          await lineDone(line, system, (read / all - from) * seconds * 1000);
        }
      }
      if (n.enable === 'system') switchOn();
      // a film has no choices: it follows the first path
      k = n.choices ? n.choices[0].next : n.next;
    }
    save();
    page.className = ''; ctx.cinema.end(); close();
    if (st.on) { startOpening(); refreshDay(); }
  }

  // the System comes on, and the player's power wakes with it
  function switchOn() { st.on = true; btn.hidden = false; ctx.awaken?.(); }

  async function play(key) {
    let n = await node(key);
    if (!n) return offlineNotice();
    if (!st.seen.includes(key)) st.seen.push(key);
    const pages = n.pages || [n.text || ''];
    for (let i = 0; i < pages.length; i++) {
      const last = i === pages.length - 1;
      const choice = await new Promise(res => {
        const buttons = last && n.choices ? n.choices.map(c => ({ label: c.label, go: () => res(c) })) : [{ label: last && !n.next ? 'Close' : 'Next', go: () => res(null) }];
        show({ title: n.title, text: pages[i], system: n.type === 'system', buttons });
      });
      if (choice) { st.log.push({ t: Date.now(), kind: 'choice', detail: (n.title || key) + ': ' + choice.label }); if (choice.flag) st.hidden[choice.flag] = (st.hidden[choice.flag] || 0) + (choice.by || 1); save(); return play(choice.next); }
    }
    if (n.enable === 'system') { switchOn(); startOpening(); refreshDay(); }
    save();
    if (n.next) return play(n.next);
    close();
  }
  // One scene outside the chain of pieces, for an event in the world (shield-job.js): the story table's own words if it
  // has them, else the plain ones given. Resolves with the number of the button pressed on its last page.
  async function tell(key, plain, buttons) {
    const n = await node(key), title = n?.title || plain.title, pages = n?.pages || plain.pages; let pressed = 0;
    for (let i = 0; i < pages.length; i++) {
      const labels = i === pages.length - 1 ? buttons || ['Close'] : ['Next'];
      pressed = await new Promise(res => show({ title, text: pages[i], system: n?.type === 'system', buttons: labels.map((label, k) => ({ label, go: () => res(k) })) }));
    }
    close();
    return pressed;
  }
  function offlineNotice() {
    show({ title: 'Story Mode', text: navigator.onLine ? 'The story could not be loaded just now. Try again in a moment.' : 'Connect to the internet once so the story can download. After that it works offline.', buttons: [{ label: 'Close', go: close }] });
  }

  // ---- quests ----
  // The Quest Director (an AI on the server, reading the private story bible) decides the quests from what
  // the player has actually been doing. The fixed pools in the table are only the fallback when the
  // Director can't be reached (offline, or the server is down).
  const KINDS = ['run', 'reps', 'eat', 'kill', 'visit', 'gold', 'open'];
  const EXERCISES = ['push-up', 'sit-up', 'squat'];
  function note(kind, detail) {
    if (!st.on) return;
    st.log.push({ t: Date.now(), kind, detail: String(detail || '').slice(0, 120) });
    if (st.log.length > 40) st.log.splice(0, st.log.length - 40);
    if (kind === 'kill') bump('kill', 1);
    if (['quest', 'death', 'level', 'dungeon', 'choice'].includes(kind)) askSoon();
    save();
  }
  let askTimer = 0, lastAsk = 0;
  function askSoon() { clearTimeout(askTimer); askTimer = setTimeout(() => ask('event'), Math.max(4000, lastAsk + 180000 - Date.now())); }
  async function ask(reason) {
    if (!navigator.onLine || !ctx.director) return null;
    lastAsk = Date.now();
    try {
      const snap = ctx.snapshot();
      const out = await ctx.director({ reason, day: dayKey(), level: ctx.level(), ...snap, scenes: st.seen.slice(-12), log: st.log.slice(-25),
        quests: st.quests.map(q => ({ id: q.id, title: q.title, kind: q.kind, detail: q.detail || '', progress: Math.floor(q.progress), target: q.target, done: q.done, failed: !!q.failed, daily: !!q.daily })) });
      if (!out) return null;
      for (const r of out.resolve || []) {
        const q = st.quests.find(x => x.id === r.id && !x.done && !x.failed);
        if (!q || q.kind === 'event') continue;   // (an event in the world decides its own outcome)
        if (r.outcome === 'done') { q.progress = q.target; complete(q, r.note); } else if (r.outcome === 'failed') fail(q, r.note);
      }
      const fresh = cleanQuests(out.quests || [], reason === 'daily');
      if (fresh.length) {
        st.quests.push(...fresh);
        ctx.toast(reason === 'daily' ? '◆ [SYSTEM] New daily quests have arrived.' : `◆ [SYSTEM] New quest: ${fresh[0].title}`);
      }
      save(); if (open && page.dataset.view === 'window') showWindow();
      return fresh;
    } catch { return null; }
  }
  // Never trust a quest blindly: only kinds the game can measure, sane numbers, no duplicates.
  function cleanQuests(list, daily) {
    const ids = new Set(st.quests.map(q => q.id)), places = ctx.places();
    return list.filter(q => q && KINDS.includes(q.kind)).slice(0, daily ? 3 : 2).map(q => {
      const c = { id: String(q.id || Math.random().toString(36).slice(2, 8)).slice(0, 40), title: String(q.title || 'Quest').slice(0, 80), kind: q.kind,
        detail: String(q.detail || '').slice(0, 400), xp: Math.max(10, Math.min(500, Math.round(+q.xp || 30))), progress: 0, done: false, daily };
      if (c.kind === 'reps') c.exercise = EXERCISES.includes(q.exercise) ? q.exercise : 'push-up';
      if (c.kind === 'visit') { const pl = places.find(p => p.name === q.place); if (!pl) return null; c.place = pl.name; c.at = { x: pl.x, z: pl.z }; }
      const max = { run: 20000, reps: 300, eat: 5, kill: 50, visit: 1, gold: 100000, open: 1 }[c.kind];
      c.target = c.kind === 'visit' || c.kind === 'open' ? 1 : Math.max(1, Math.min(max, Math.round(+q.target || 1)));
      while (ids.has(c.id)) c.id += '_'; ids.add(c.id);
      return c;
    }).filter(Boolean);
  }
  // ---- the opening: the same two quests for everyone, in order ----
  const OPENING = {
    workout: { id: 'open.workout', title: 'Work out', detail: 'Twenty push-ups. Open the System and do them, one at a time.', kind: 'reps', exercise: 'push-up', target: 20, xp: 40 },
    bully: { id: 'open.bully', title: 'Beat the bully', detail: 'A man on the main lane of Cinder Row pushes people around. Stand up to him and put him on the ground.', kind: 'beat', target: 1, xp: 120 },
  };
  async function openingQuest(step) {
    const words = (await node('ch1.opening'))?.quests?.find(q => q.id === OPENING[step].id);   // the story table may word them its own way
    const q = { ...OPENING[step], progress: 0, done: false, daily: false, opening: true };
    if (words?.title) q.title = String(words.title).slice(0, 80);
    if (words?.detail) q.detail = String(words.detail).slice(0, 400);
    return q;
  }
  let openingBusy = false;
  async function startOpening() {
    if (!st.on || openingBusy || st.opening === 'done') return;
    openingBusy = true;
    try {
      st.opening ||= 'workout';
      const step = st.opening, want = OPENING[step];
      if (!st.quests.some(q => q.id === want.id)) {
        const q = await openingQuest(step);
        st.quests.unshift(q);
        ctx.toast(`◆ [SYSTEM] New quest: ${q.title}`);
        if (step === 'bully' && !st.flags.bully) { const at = ctx.bullySpot?.(); if (at) ctx.setWaypoint?.({ name: 'The bully, Cinder Row main lane', x: at.x, z: at.z }); }
        save();
      }
      // already done before the quest asked for it: it counts at once
      const q = st.quests.find(x => x.id === want.id);
      if (q && !q.done && step === 'bully' && st.flags.bully) { q.progress = q.target; complete(q, 'already beaten'); }
    } finally { openingBusy = false; }
  }
  function openingStepDone(q) {
    if (q.id === OPENING.workout.id) { st.opening = 'bully'; save(); setTimeout(startOpening, 1500); }
    else if (q.id === OPENING.bully.id) { st.opening = 'done'; save(); setTimeout(refreshDay, 2500); }
  }
  // something the player did that a quest may ask for later (kept even before any quest asks)
  function mark(flag) {
    if (st.flags[flag]) return;
    st.flags[flag] = Date.now(); save();
    if (flag === 'bully') bump('beat', 1);
  }

  async function refreshDay() {
    const today = dayKey();
    if (st.day === today) return;
    if (st.openingFirst && st.opening !== 'done') return;   // a new game: the dailies wait until the opening is done
    st.day = today;
    st.quests = st.quests.filter(q => !q.daily && !q.done && !q.failed);   // story quests carry over, dailies don't
    save();
    if ((await ask('daily'))?.length) return;
    const pool = await node(ctx.level() >= 5 ? 'ch1.daily.hard' : 'ch1.daily');
    if (!pool) { st.day = null; return; }
    st.quests.push(...pickDaily(pool.quests, today, pool.perDay || 3).map(q => ({ ...q, progress: 0, done: false, daily: true })));
    save();
    ctx.toast('◆ [SYSTEM] New daily quests have arrived.');
  }
  function bump(kind, amount, exercise) {
    if (!st.on || st.deadUntil > Date.now()) return;
    let changed = false;
    for (const q of st.quests) {
      if (q.done || q.failed || q.kind !== kind || (q.exercise && q.exercise !== exercise)) continue;
      q.progress = Math.min(q.target, q.progress + amount); changed = true;
      if (q.progress >= q.target) complete(q);
    }
    if (changed) { save(); if (open && page.dataset.view === 'window') showWindow(); }
  }
  // A failed quest costs what it was worth: the System takes that much XP back (never below the start of your level)
  function fail(q, why) {
    q.failed = true; ctx.mood?.('sad', 3);
    const lost = q.xp ? (ctx.loseXp?.(q.xp) || 0) : 0;
    ctx.toast(`◆ [SYSTEM] Quest failed: ${q.title}.${why ? ' ' + why : ''}${lost ? `   Penalty: −${lost} XP` : ''}`);
    save(); return lost;
  }
  function complete(q, why) {
    q.done = true; ctx.mood?.('delighted', 4);
    ctx.toast(`◆ [SYSTEM] Quest complete: ${q.title}   +${q.xp} XP`);
    const before = ctx.level();
    ctx.gainXp(q.xp);
    st.log.push({ t: Date.now(), kind: 'quest', detail: 'completed: ' + q.title + (why ? ' (' + why + ')' : '') });
    const dailies = st.quests.filter(x => x.daily);
    if (q.daily && dailies.every(x => x.done)) ctx.toast('◆ [SYSTEM] All daily quests complete.');
    if (ctx.level() > before) st.log.push({ t: Date.now(), kind: 'level', detail: 'reached level ' + ctx.level() });
    if (q.opening) openingStepDone(q);
    if (before < 5 && ctx.level() >= 5 && !st.level5) { st.level5 = true; node('ch1.level5').then(n => n && setTimeout(() => play('ch1.level5'), 1200)); }
    save(); askSoon();
  }

  // The System window: level, XP and the quests, with buttons for exercises.
  function showWindow() {
    if (!st.on) return;
    ctx.onOpen?.();   // the orb comes round in front of you and talks
    const lines = [`Level ${ctx.level()}   ·   XP ${ctx.xp()} / ${ctx.xpNext()}   ·   Unspent points ${ctx.points()}`];
    const box = show({ title: '[ SYSTEM ]', text: lines, system: true, buttons: [{ label: 'Close', go: close }] });
    page.dataset.view = 'window';
    const list = document.createElement('div');
    const shown = st.quests.filter(q => !q.failed);
    for (const q of shown) {
      const d = document.createElement('div'); d.className = 'q' + (q.done ? ' done' : '');
      const unit = q.kind === 'run' ? ' m' : q.kind === 'gold' ? ' gold' : '';
      const measured = q.kind !== 'open' && q.kind !== 'visit' && q.kind !== 'beat' && q.kind !== 'event';
      d.innerHTML = `<b></b><div class="d"></div><div class="m"></div>` + (measured ? `<div class="bar"><i style="width:${Math.round(q.progress / q.target * 100)}%"></i></div>` : '');
      d.querySelector('b').textContent = (q.done ? '✓ ' : '') + q.title + (q.daily ? '' : '   [ quest ]');
      d.querySelector('.d').textContent = q.detail || '';
      d.querySelector('.m').textContent = (measured ? `${Math.floor(q.progress)}${unit} / ${q.target}${unit}   ·   ` : q.kind === 'visit' ? `Go to: ${q.place}   ·   ` : q.kind === 'event' ? `${q.place}   ·   ` : q.kind === 'beat' ? 'Cinder Row, the main lane   ·   ' : '') + `+${q.xp} XP`;
      if (q.kind === 'reps' && !q.done) {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Do one ' + q.exercise; b.style.marginTop = '8px';
        b.onclick = () => rep(q.exercise, b); d.append(b);
      }
      list.append(d);
    }
    if (!shown.length) { const p = document.createElement('p'); p.textContent = 'No quests right now.'; list.append(p); }
    box.insertBefore(list, box.querySelector('.row'));
    if (ctx.admin?.on()) {   // admin tools: only for accounts the server lists as admins
      const row = box.querySelector('.row');
      const add = (label, go) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = go; row.append(b); };
      add(ctx.admin.god?.() ? 'Admin: god mode ON' : 'Admin: god mode OFF', () => { ctx.admin.toggleGod?.(); showWindow(); });
      add('Admin: +1 level', () => { ctx.admin.levelUp(); showWindow(); });
      add('Admin: go to my mansion', () => { close(); ctx.admin.goHome?.(); });
      if (ctx.admin.edit) add('Admin: Edit power (B)', () => { close(); setTimeout(() => ctx.admin.edit(), 0); });
      if (ctx.admin.tools) add('Admin: tools (`)', () => { close(); setTimeout(() => ctx.admin.tools(), 0); });
      add('Admin: new quests now', async () => { st.day = null; await refreshDay(); showWindow(); });
      add('Admin: AI questions', () => adminQuestions());
    }
  }
  // One rep takes a moment and a little energy, so it can't be spammed.
  function rep(exercise, b) {
    const now = performance.now();
    if (now < repBusy) return;
    if (ctx.energy() < 2) return ctx.toast('You are too exhausted. Eat or sleep first.');
    repBusy = now + 900; b.disabled = true; ctx.spendEnergy(0.6);
    setTimeout(() => { b.disabled = false; bump('reps', 1, exercise); }, 900);
  }

  // ---- death ----
  function died(where) {
    if (!st.on) return false;
    if (st.reborn) return true;   // already dead
    const lvl = ctx.level();
    ctx.takeBelongings();   // this life is over: what you carried is gone
    st.deadUntil = Date.now() + DEATH_WAIT_MS; st.reborn = true;
    st.log.push({ t: Date.now(), kind: 'death', detail: `life ${st.life} ended at level ${lvl}` });
    save(); deathScreen();
    // the server records the death and sets its own 24-hour wait; trust whichever ends later
    ctx.server?.died(lvl).then(r => { const t = r?.dead_until ? Date.parse(r.dead_until) : 0; if (t > st.deadUntil) { st.deadUntil = t; save(); } }).catch(() => {});
    return true;
  }
  async function adminQuestions() {
    let qs = [];
    try { qs = await ctx.admin.questions(); } catch (e) { return show({ title: 'AI questions', text: 'Could not load: ' + (e.message || e), system: true, buttons: [{ label: 'Back', go: showWindow }] }); }
    const text = qs.length ? qs.map((q, i) => `${i + 1}. [${q.type}] ${q.missing}\n   Why: ${q.why || '-'}\n   Decision needed: ${q.decision || '-'}`) : ['The Quest Director has no open questions.'];
    show({ title: 'Questions from the Quest Director', text, system: true, buttons: [{ label: 'Back', go: showWindow }] });
  }
  function deathScreen() {
    const tick = () => {
      const left = st.deadUntil - Date.now();
      if (left <= 0) { clearInterval(t); startOver(); return; }
      const hh = Math.floor(left / 3600000), mm = Math.floor(left / 60000) % 60, ss = Math.floor(left / 1000) % 60;
      show({ title: 'You died', text: [`You can play again in ${hh}h ${String(mm).padStart(2, '0')}m ${String(ss).padStart(2, '0')}s.`, 'When you come back you start again as someone new. You will have nothing, and nobody will remember you.'],
        buttons: ctx.admin?.on() ? [{ label: 'Admin: end the wait', go: async () => { try { await ctx.admin.revive(); } catch {} st.deadUntil = Date.now(); save(); tick(); } }] : [] });
    };
    const t = setInterval(tick, 1000); tick();
  }

  // The wait is over: the server opens a new life, then the game wipes the old one and plays the opening.
  let rebirthing = false;
  async function startOver() {
    if (rebirthing) return; rebirthing = true;
    show({ title: 'A new life', text: ['24 hours have passed.', 'You start again as someone new. Nobody in Anthos remembers you.'], buttons: [] });
    let run = null;
    try { run = await ctx.server?.reborn(); }
    catch (e) {   // the server says the wait isn't over (its clock wins): keep waiting
      if (/not over/i.test(e?.message || '')) { rebirthing = false; st.deadUntil = Math.max(st.deadUntil, Date.now() + 60e3); save(); return deathScreen(); }
    }
    ctx.startOver(run?.life || st.life + 1);
  }

  // Belongings left where you died: walk back to them and see what's left.
  const markers = [];
  function placeDropped() {
    for (const m of markers.splice(0)) { const i = ctx.interactables.indexOf(m); if (i >= 0) ctx.interactables.splice(i, 1); }
    st.dropped.forEach((d, idx) => {
      const m = { pos: new THREE.Vector3(d.x, d.y + 0.2, d.z), r: 2.2, label: 'Your belongings (where you died)', action: () => recover(idx) };
      markers.push(m); ctx.interactables.push(m);
    });
  }
  function recover(idx) {
    const d = st.dropped[idx]; if (!d) return;
    st.dropped.splice(idx, 1);
    const hours = (Date.now() - d.at) / 3600000;
    if (Math.random() < lootChance(hours)) ctx.toast('Nothing left. Someone got here first.');
    else { ctx.giveBelongings(d); ctx.toast('You got your things back.'); }
    save(); placeDropped();
  }

  return {
    get open() { return open; },
    active: () => st.on,
    // how badly your face is still marked from the opening's fight: 1 just after, down to 0 two game days later
    injury: () => { const d = ctx.gameDays?.(); return st.injuredAt == null || d == null ? 0 : Math.max(0, Math.min(1, 1 - (d - st.injuredAt) / 2)); },
    dead: () => st.deadUntil > Date.now(),
    // a brand-new Story Mode game: wipe the System and play the opening
    // (a new life starts beaten up from the fight that got you expelled: barely alive, and the marks on your face fade
    // over two game days)
    // (a new game fetches the story fresh, so changes to the scenes reach players who have played before)
    async begin(life = 1) { if (navigator.onLine) try { localStorage.removeItem(CACHE); } catch {} st = fresh(); st.life = life; st.openingFirst = true; st.injuredAt = ctx.gameDays?.() ?? null; ctx.injured?.(); save(); btn.hidden = true; ctx.server?.start().catch(() => {}); if (ctx.cinema) await film(START_KEY); else await play(START_KEY); },
    // continuing: restore the button, the markers, and the death wait if it isn't over
    // `run` is the server's record: if it exists the System stays on even when this device lost its save,
    // and its death wait counts even if the browser's was wiped
    resume(run) {
      st = load();
      if (run) {
        st.on = true;
        if (run.needs_rebirth && st.life > (run.life || 1)) ctx.server?.reborn().catch(() => {});   // this device already started the new life offline: tell the server
        else if (run.needs_rebirth) { st.reborn = true; const t = run.dead_until ? Date.parse(run.dead_until) : 0; st.deadUntil = Math.max(st.deadUntil, t || 1); }
        else if (run.life > st.life && !st.reborn) st.life = run.life;
        save();
      }
      st.flags ||= {};
      // saves from before the opening existed: a new-ish player still gets it, anyone further on has outgrown it
      if (st.on && !st.opening) { st.opening = ctx.level() < 5 ? 'workout' : 'done'; save(); }
      btn.hidden = !st.on; placeDropped();
      if (st.on && !st.reborn) ctx.awaken?.();   // (a game from before the power came with the System)
      if (st.reborn) { if (st.deadUntil > Date.now()) deathScreen(); else startOver(); }   // died last time: wait, then start again as someone new
      else if (st.on) { startOpening(); refreshDay(); } },
    died,
    note,
    mark,
    // the bully's quest is open: he'll take it up when you come close
    bullyWanted: () => st.on && st.opening === 'bully' && !st.flags.bully,
    // ---- events in the world (shield-job.js): what happened is kept here, so it saves and ends with this life ----
    ready: () => st.on && st.opening === 'done' && !st.reborn && !st.deadUntil,
    event: id => ((st.events ||= {})[id] ||= {}),
    saveEvents: save,
    tell, words: node,
    addEvent(q) { if (st.quests.some(x => x.id === q.id)) return; st.quests.unshift({ ...q, kind: 'event', target: 1, progress: 0, done: false, daily: false }); ctx.toast(`◆ [SYSTEM] New quest: ${q.title}`); save(); },
    // change what a quest says while it is on (how a job is going)
    noteEvent(id, detail) { const q = st.quests.find(x => x.id === id && !x.done && !x.failed); if (!q || q.detail === detail) return; q.detail = detail; save(); },
    endEvent(id, ok, why) { const q = st.quests.find(x => x.id === id && !x.done && !x.failed); if (!q) return; if (ok) { q.progress = 1; complete(q); } else fail(q, why); },
    quests: () => st.quests.filter(q => !q.failed),
    toggle() { if (open && page.dataset.view === 'window') close(); else showWindow(); },
    show() { if (!(open && page.dataset.view === 'window')) showWindow(); },
    update(dt) {
      if (!st.on || open) { lastPos = null; return; }
      if (st.day !== dayKey()) refreshDay();
      const p = ctx.playerPos();
      if (ctx.onFoot()) {
        if (lastPos) { const step = Math.hypot(p.x - lastPos.x, p.z - lastPos.z); if (step < 12 * dt + 0.05) bump('run', step); }
        lastPos = { x: p.x, z: p.z };
      } else lastPos = null;
      for (const q of st.quests) {
        if (q.done || q.failed) continue;
        if (q.kind === 'gold' && ctx.gold() >= q.target) { q.progress = q.target; complete(q); }
        if (q.kind === 'visit' && q.at && Math.hypot(p.x - q.at.x, p.z - q.at.z) < 25) { q.progress = 1; complete(q); }
      }
      const hunger = ctx.hunger();
      if (lastHunger != null && hunger - lastHunger >= 10) bump('eat', 1);
      lastHunger = hunger;
    },
  };
}
