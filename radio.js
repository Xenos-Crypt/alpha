// LISTENING TO MUSIC: the car radio, the Music app on your phone and the jukebox in the pub all use this one player.
//   * stations: the game writes their songs as it goes (music-maker.js), plus the game's own theme;
//   * My music: songs you pick from your own device. They play here and nowhere else: the files never leave your browser, are
//     not sent to other players, and are kept in this browser (IndexedDB) until you remove them.
// In a car, Y changes the station and the 📻 button opens the list. Getting out stops the car's radio; getting back in turns
// it on where you left it. Music from the phone walks with you; the jukebox fades as you walk away.
import { STATIONS, BARS, writeSong } from './music-maker.js';
const KEY = 'aw.radio', DB = 'aw-music', MAX_FILES = 40, MAX_SIZE = 25e6, NEAR = 16;
const THEME = { id: 'theme', name: 'Cedal World', icon: '🎵', about: 'The theme of the game' };
const PLAYERS = { id: 'players', name: 'Players FM', icon: '🎙️', about: 'Songs made by players. Send yours in at Orbit Media' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---- your own songs, kept in this browser ----
const store = { db: null,
  open() { return this.db ||= new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => { this.db = null; no(r.error); }; }); },
  async run(mode, f) { const db = await this.open(); return new Promise((ok, no) => { const t = db.transaction('songs', mode), q = f(t.objectStore('songs')); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error); }); },
  all() { return this.run('readonly', s => s.getAll()); }, add(x) { return this.run('readwrite', s => s.add(x)); }, remove(id) { return this.run('readwrite', s => s.delete(id)); } };

export function createRadio(ctx) {
  // ctx: { players: the players' songs (players-fm.js), toast, inCar: () => a road vehicle you are in, volume: () => 0..1, player: () => position, pause, resume }
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })(); st.car ??= null; st.seed ??= 1 + Math.floor(Math.random() * 1e6); st.level ??= .7;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  let mine = [], from = null, on = null, at = null, song = null, label = '', now = null, tuning = 0;   // from: 'car' | 'phone' | 'jukebox'; on: the station's id, or 'mine:<id>'
  const loaded = store.all().then(l => { mine = l || []; }).catch(() => {});

  // ---- sound ----
  let A = null, out = null, squash = null, air = null, timer = 0, next = 0, bar = 0, track = null, url = null;
  const freshOut = () => { out = A.createGain(); out.gain.value = 0; out.connect(squash); };
  function audio() {
    if (!A) { A = new (window.AudioContext || window.webkitAudioContext)(); squash = A.createDynamicsCompressor(); squash.connect(A.destination); freshOut();
      air = A.createBuffer(1, A.sampleRate, A.sampleRate); const d = air.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    if (A.state === 'suspended') A.resume().catch(() => {}); return A;
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function tone(t, f, len, vel, { type = 'sine', attack = .005, release = .12, cut = 0, hold = false, k = 1 }) {
    const o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.value = f * k; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vel, t + attack);
    if (hold) g.gain.setValueAtTime(vel, t + Math.max(attack, len - release)); g.gain.exponentialRampToValueAtTime(.0001, t + len + release);
    if (cut) { const l = A.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(Math.max(200, cut * .35), t + len + release); o.connect(l).connect(g); } else o.connect(g);
    g.connect(out); o.start(t); o.stop(t + len + release + .05);
  }
  function hiss(t, len, vel, type, f, q = 1) { const s = A.createBufferSource(), l = A.createBiquadFilter(), g = A.createGain(); s.buffer = air; l.type = type; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(l).connect(g).connect(out); s.start(t, Math.random() * .5, len + .05); }
  const PLAY = {
    kick(t, n) { const o = A.createOscillator(), g = A.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(n.vel * .8, t); g.gain.exponentialRampToValueAtTime(.0001, t + .32); o.connect(g).connect(out); o.start(t); o.stop(t + .35); },
    snare(t, n) { hiss(t, .16, n.vel * .4, 'bandpass', 1900, .7); tone(t, 190, .05, n.vel * .2, { type: 'triangle', release: .08 }); },
    hat(t, n) { hiss(t, .045, n.vel * .35, 'highpass', 7500); },
    bass(t, n, len) { tone(t, hz(n.midi), len, n.vel * .42, { type: 'sine', hold: true, release: .06 }); tone(t, hz(n.midi), len, n.vel * .16, { type: 'sawtooth', cut: 500, release: .06 }); },
    pluck(t, n) { tone(t, hz(n.midi), .12, n.vel * .22, { type: 'triangle', attack: .002, release: .4 }); tone(t, hz(n.midi), .03, n.vel * .07, { type: 'square', attack: .001, release: .12, k: 2, cut: 3000 }); },
    synth(t, n, len) { for (const k of [.996, 1.004]) tone(t, hz(n.midi), len, n.vel * .085, { type: 'sawtooth', attack: .02, hold: true, release: .2, cut: 2600, k }); },
    keys(t, n, len) { tone(t, hz(n.midi), len, n.vel * .17, { type: 'sine', attack: .006, release: .5 }); tone(t, hz(n.midi), .05, n.vel * .05, { type: 'sine', release: .3, k: 4 }); },
    pad(t, n, len) { for (const k of [.997, 1.003]) tone(t, hz(n.midi), len, n.vel * .06, { type: 'sawtooth', attack: .5, hold: true, release: .6, cut: 1100, k }); },
    piano(t, n, len) { [[1, .22, 1.4], [2, .08, .9], [3, .035, .5], [4, .015, .35]].forEach(([k, a, d]) => tone(t, hz(n.midi), len * .5, n.vel * a, { attack: .003, release: d, k: k * (1 + k * .0004) })); },
  };
  function feed() {   // a quarter of a second ahead, a bar at a time
    if (!song || !A) return; const step = 60 / song.bpm / 4;
    if (next < A.currentTime - .5) next = A.currentTime + .06;   // (the tab was asleep)
    while (next < A.currentTime + .9) {
      for (const n of song.bar(bar)) { const late = n.step % 2 ? song.swing * step * 2 : 0; PLAY[n.inst]?.(next + n.step * step + late + Math.random() * .006, n, n.len * step); }
      next += 16 * step; if (++bar >= BARS) { newSong(); next += step * 8; }
    }
  }
  function newSong() { st.seed = (st.seed + 1) % 1e6; save(); song = writeSong(on, st.seed); bar = 0; label = song.title; draw(); }
  function silence() { clearInterval(timer); timer = 0; song = null; if (out && A) { const old = out; old.gain.cancelScheduledValues(A.currentTime); old.gain.setTargetAtTime(0, A.currentTime, .05); setTimeout(() => old.disconnect(), 400); freshOut(); }
    if (track) { track.pause(); track.src = ''; track = null; } if (url) { URL.revokeObjectURL(url); url = null; } }
  // how loud right now: the game's volume, the radio's own, quieter under a voice, and further away from the jukebox
  function loud() { if (!on || document.hidden && from !== 'phone') return 0; let k = ctx.volume() * st.level; if (window.speechSynthesis?.speaking) k *= .25; if (from === 'jukebox' && at) { const p = ctx.player(); k *= Math.max(0, 1 - Math.hypot(p.x - at.x, p.z - at.z) / NEAR); } return k; }
  function level() { const v = loud(); if (track) track.volume = Math.max(0, Math.min(1, v)); else if (A) out.gain.setTargetAtTime(v * 1.1, A.currentTime, .08); }
  setInterval(() => { if (on) level(); }, 200);

  function play(id, where, spot = null) {
    const own = id.startsWith('mine:') ? mine.find(m => 'mine:' + m.id === id) : null; if (id.startsWith('mine:') && !own) return false;
    silence(); now = null; on = id; from = where; at = spot; if (where === 'car') { st.car = id; save(); }
    if (id === 'players') { label = 'Tuning in...'; const turn = ++tuning; ctx.players.next().then(x => {
      if (on !== 'players' || turn !== tuning) return; if (!x) { ctx.toast('🎙️ Nothing on Players FM yet. Yours could be the first: go to Orbit Media.'); return stop(); }
      now = x; label = `${x.title}, by ${x.artist}`; track = new Audio(x.url); track.volume = 0; track.onended = track.onerror = () => { if (on === 'players' && turn === tuning) setTimeout(() => on === 'players' && turn === tuning && play('players', from, at), 400); }; track.play().catch(() => {}); level(); draw(); });
    } else if (own || id === 'theme') {
      track = new Audio(own ? (url = URL.createObjectURL(own.file)) : './assets/audio/another-world-theme.m4a'); label = own ? own.name : 'Cedal World'; track.volume = 0;
      track.onended = () => { if (own) skip(); else { track.currentTime = 0; track.play().catch(() => {}); } }; track.onerror = () => { if (on === id && track?.src) { ctx.toast('📻 That file can\'t be played by this browser.'); stop(); } };
      track.play().catch(() => {});
    } else { audio(); song = writeSong(id, st.seed); label = song.title; bar = 0; next = A.currentTime + .1; timer = setInterval(feed, 120); feed(); }
    level(); draw(); return true;
  }
  function stop(keep) { silence(); if (from === 'car' && !keep) { st.car = null; save(); } on = from = at = null; draw(); }
  function skip() { if (!on) return; if (on.startsWith('mine:')) { const i = mine.findIndex(m => 'mine:' + m.id === on); play('mine:' + mine[(i + 1) % mine.length].id, from, at); } else if (on === 'players') play('players', from, at); else if (on !== 'theme') { newSong(); bar = 0; play(on, from, at); } }
  const places = () => [...STATIONS, ...(ctx.players?.open() ? [PLAYERS] : []), THEME], nameOf = id => id?.startsWith('mine:') ? 'My music' : places().find(s => s.id === id)?.name || '';
  function cycle() {   // the next station on the car radio, then your own music, then off
    const ids = [...places().map(s => s.id), ...(mine.length ? ['mine:' + mine[0].id] : [])], i = from === 'car' ? ids.indexOf(on?.startsWith('mine:') ? ids.at(-1) : on) : -1;
    if (i === ids.length - 1) { stop(); ctx.toast('📻 Radio off'); } else { play(ids[i + 1], 'car'); ctx.toast(`📻 ${nameOf(on)} · ${label}`); }
  }

  // ---- the panel ----
  const panel = document.createElement('section'); panel.id = 'radioPanel'; panel.hidden = true; panel.setAttribute('aria-label', 'Music');
  const css = document.createElement('style'); css.textContent = `#radioPanel{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#05101a99;font:15px system-ui;color:#eef3f7}#radioPanel[hidden]{display:none}#radioPanel .box{width:min(420px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;background:#0e1c2a;border:1px solid #ffffff22;border-radius:16px;padding:16px}#radioPanel h2{margin:0;font-size:18px}#radioPanel h3{margin:16px 0 6px;font-size:13px;color:#9fc0de;font-weight:600}#radioPanel .top,#radioPanel .now{display:flex;align-items:center;gap:8px;justify-content:space-between}#radioPanel .now{margin:10px 0 4px;padding:10px 12px;border-radius:10px;background:#15293b}#radioPanel button{font:inherit;color:#fff;background:#1d3650;border:0;border-radius:9px;min-height:40px;padding:8px 12px;cursor:pointer}#radioPanel .st{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin:0 0 6px}#radioPanel .st.on{background:#8fe3cf;color:#07111b}#radioPanel small{display:block;opacity:.75;font-size:12px}#radioPanel .mine{display:flex;gap:6px}#radioPanel .mine .st{flex:1;min-width:0}#radioPanel .mine span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#radioPanel input[type=range]{width:100%}#radioPanel p{margin:6px 0;font-size:12px;color:#a9bccd;line-height:1.45}`;
  document.head.append(css); document.body.append(panel); let where = 'phone', spotNow = null;
  const file = document.createElement('input'); file.type = 'file'; file.accept = 'audio/*'; file.multiple = true;
  function draw() {
    if (panel.hidden) return; const keep = panel.querySelector('.box')?.scrollTop || 0;
    panel.innerHTML = `<div class="box"><div class="top"><h2>${{ car: '📻 Car radio', phone: '🎧 Music', jukebox: '🎶 Jukebox' }[where]}</h2><button data-a="close">Close</button></div>
      <div class="now"><span>${on ? `<b>${esc(label)}</b><small>${esc(nameOf(on))}</small>` : 'Nothing playing'}</span>${on ? `<span>${on === 'theme' ? '' : '<button data-a="skip" aria-label="Next song">⏭</button> '}${now && !now.mine ? '<button data-a="report" title="Not their own song, or not OK">Report</button> ' : ''}<button data-a="stop">Off</button></span>` : ''}</div>
      <label><small>Music volume</small><input type="range" min="0" max="100" value="${Math.round(st.level * 100)}" aria-label="Music volume"></label>
      <h3>Stations</h3>${places().map(s => `<button class="st${on === s.id ? ' on' : ''}" data-p="${s.id}"><span>${s.icon}</span><span>${s.name}<small>${s.about}</small></span></button>`).join('')}
      <h3>My music</h3>${mine.map(m => `<div class="mine"><button class="st${on === 'mine:' + m.id ? ' on' : ''}" data-p="mine:${m.id}"><span>${esc(m.name)}</span></button><button data-x="${m.id}" aria-label="Remove ${esc(m.name)}">✕</button></div>`).join('')}
      <button data-a="add">+ Add songs from this device</button><p>Your songs stay in this browser. They are never uploaded, and nobody else can hear them.</p></div>`;
    panel.querySelector('.box').scrollTop = keep;
    panel.querySelector('input').oninput = e => { st.level = e.target.value / 100; save(); level(); };
  }
  function open(w, spot = null) { where = w; spotNow = spot; panel.hidden = false; ctx.pause(); loaded.then(draw); draw(); }
  function close() { if (panel.hidden) return; panel.hidden = true; ctx.resume(); }
  panel.addEventListener('click', e => {
    if (e.target === panel) return close(); const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.p) play(d.p, where, spotNow); else if (d.a === 'close') close(); else if (d.a === 'skip') skip(); else if (d.a === 'stop') stop(); else if (d.a === 'report' && now) { b.disabled = true; ctx.players.report(now).then(m => { ctx.toast(m); if (on === 'players') skip(); }); }   // (the next song only once this one is off air) else if (d.a === 'add') file.click();
    else if (d.x) { const id = +d.x; if (on === 'mine:' + id) stop(); if (st.car === 'mine:' + id) { st.car = null; save(); } mine = mine.filter(m => m.id !== id); store.remove(id).catch(() => {}); draw(); }
  });
  for (const k of ['keydown', 'keyup']) panel.addEventListener(k, e => { e.stopPropagation(); if (k === 'keydown' && e.code === 'Escape') close(); });
  addEventListener('keydown', e => { if (!panel.hidden && e.code === 'Escape') close(); });
  file.onchange = async () => {
    let added = 0, no = 0; for (const f of [...file.files]) { if (!/^audio\//.test(f.type) || f.size > MAX_SIZE || mine.length >= MAX_FILES) { no++; continue; } const x = { name: f.name.replace(/\.[^.]+$/, '').slice(0, 80), file: f }; try { x.id = await store.add(x); } catch { x.id = -Date.now() - added; } mine.push(x); added++; }   // (no room to keep it: it still plays until you close the game)
    file.value = ''; draw(); ctx.toast(no ? `🎧 ${added} added. ${no} left out: only sound files up to 25 MB, ${MAX_FILES} at most.` : `🎧 ${added} song${added === 1 ? '' : 's'} added.`);
  };

  let was = false;
  return {
    open, close, cycle, stop, get playing() { return !!on; }, get from() { return from; }, get station() { return on; }, get isOpen() { return !panel.hidden; }, loud,
    update() {
      const now = !!ctx.inCar();
      if (now && !was) { if (st.car && !on) { const id = st.car; loaded.then(() => { if (ctx.inCar() && !on && !play(id, 'car')) { st.car = null; save(); } }); } }
      if (!now && was && from === 'car') stop(true);   // (the radio stays in the car, and remembers)
      was = now;
      if (from === 'jukebox' && at) { const p = ctx.player(); if (Math.hypot(p.x - at.x, p.z - at.z) > NEAR * 1.5) stop(); }
    },
  };
}
