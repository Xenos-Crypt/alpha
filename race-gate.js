// THE RACEWAY GATE: Ashford Raceway is fenced, with one way in from the boulevard. Coming in, you are asked what you came for:
//   * watch from the stand with the crowd, while computer drivers race the oval in front of you;
//   * race now against computer drivers (race.js);
//   * create a race for your friends and give them its four-digit code, or join one with a code (race-room.js).
// Or close it and walk about, or take your own car round the oval.
import * as THREE from 'three';
import { TRACKS, CARS, COLOURS } from './race-tracks.js';
import { createRaceRoom, cleanCode, MAX, MAX_LAPS } from './race-room.js';

export const FENCE = { x0: -470, x1: -90, z0: -970, z1: -785, gate: [-368, -352] };   // clear of the boulevard, the snack bar and the chargers
export const within = (p, m = 0) => p.x > FENCE.x0 - m && p.x < FENCE.x1 + m && p.z > FENCE.z0 - m && p.z < FENCE.z1 + m;
// the oval's centre line: s metres on from the start of the home straight, off metres out from the middle of the road
export function oval(RW, s, off = 0) {
  const { x, z, straight: S, r } = RW, R = r + off, arc = Math.PI * r, L = 2 * (S + arc); s = ((s % L) + L) % L;
  if (s < S) return { x: x + S / 2 - s, z: z + R, yaw: -Math.PI / 2, bend: false };
  if ((s -= S) < arc) { const a = s / r; return { x: x - S / 2 - Math.sin(a) * R, z: z + Math.cos(a) * R, yaw: Math.atan2(-Math.cos(a), -Math.sin(a)), bend: true }; }
  if ((s -= arc) < S) return { x: x - S / 2 + s, z: z - R, yaw: Math.PI / 2, bend: false };
  const a = (s - S) / r; return { x: x + S / 2 + Math.sin(a) * R, z: z - Math.cos(a) * R, yaw: Math.atan2(Math.cos(a), Math.sin(a)), bend: true };
}
export const ovalLength = RW => 2 * (RW.straight + Math.PI * RW.r);
const SHOW_LAPS = 3, NAMES = ['Vex', 'Marlowe', 'Kato', 'Ruiz', 'Okafor', 'Sato'];

export function createRaceGate(ctx) {
  // ctx: { scene, venues, race, client, name, fence, makeVehicle, removeVehicle, interactables, seats, sit(seat), stand(), sitting() (the seat, or null), inCar(), leaveCar(), player, groundY, makeTex, colliders, toast, pause, resume, destinations }
  const RW = ctx.venues.raceway, race = ctx.race, GX = (FENCE.gate[0] + FENCE.gate[1]) / 2, mats = {}, mat = c => mats[c] ||= new THREE.MeshStandardMaterial({ color: c, roughness: .8 });
  // ---- the fence, the gate, the desk ----
  ctx.fence(FENCE.x0, FENCE.x1, FENCE.z0, FENCE.z1, { h: 3, postSpacing: 5, gate: { side: 'z1', from: FENCE.gate[0], to: FENCE.gate[1] } });
  const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; ctx.scene.add(b); return b; };
  for (const x of FENCE.gate) box(.7, 7, .7, x + Math.sign(x - GX) * .5, 3.5, FENCE.z1, mat(0x1d1d1d));
  box(18.4, 1.9, .5, GX, 6.6, FENCE.z1, mat(0x111111));
  const sign = ctx.makeTex(1024, 96, g => { g.fillStyle = '#111'; g.fillRect(0, 0, 1024, 96); g.fillStyle = '#ffd23f'; g.font = 'italic 900 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ASHFORD RACEWAY', 512, 50); });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 1.65), new THREE.MeshBasicMaterial({ map: sign })); p.position.set(GX, 6.6, FENCE.z1 + s * .27); if (s < 0) p.rotation.y = Math.PI; ctx.scene.add(p); }
  const DESK = new THREE.Vector3(FENCE.gate[1] + 4, .2, FENCE.z1 - 5); box(3.2, 1.1, 1, DESK.x, .55, DESK.z, mat(0xd0281f)); box(3.6, .12, 2, DESK.x, 2.9, DESK.z, mat(0x1d1d1d)); for (const s of [-1.6, 1.6]) box(.12, 2.9, .12, DESK.x + s, 1.45, DESK.z, mat(0x1d1d1d));
  ctx.colliders?.push({ minX: DESK.x - 1.6, maxX: DESK.x + 1.6, minZ: DESK.z - .5, maxZ: DESK.z + .5 });
  ctx.interactables.push({ pos: DESK, r: 3.2, label: 'Raceway desk: watch, race, or race your friends', action: () => open() });
  const dest = ctx.destinations?.find(d => d.name === 'Ashford Raceway'); if (dest) { dest.x = GX; dest.z = FENCE.z1 + 6; }

  // ---- the crowd ----
  const spots = []; for (let k = 0; k < 6; k++) for (let i = 0; i < 46; i++) { const x = RW.x - 57 + i * 2.53, free = k === 2 && Math.abs((x - RW.x) / 10 - Math.round((x - RW.x) / 10)) < .16; const n = Math.sin(k * 91.7 + i * 47.3) * 43758.5, f = n - Math.floor(n); if (!free && f < .62) spots.push([x, .75 + k * .6, RW.z + RW.r + RW.w / 2 + 6 + k * 1.4, f]); }
  spots.sort((a, b) => (a[3] * 97 % 1) - (b[3] * 97 % 1));
  const bodies = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.24, .55, 3, 8), new THREE.MeshStandardMaterial({ roughness: .9 }), spots.length), heads = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 10, 8), new THREE.MeshStandardMaterial({ roughness: .9 }), spots.length);
  const SHIRT = [0xc0392b, 0x2f6f8f, 0xf1c40f, 0xecf0f1, 0x27ae60, 0x34495e, 0xe67e22], SKIN = [0x8d5a3b, 0xc68642, 0xe0ac69, 0x5c3a24], m4 = new THREE.Matrix4(), col = new THREE.Color();
  const pose = (i, up) => { const [x, y, z] = spots[i]; bodies.setMatrixAt(i, m4.makeTranslation(x, y + .4 + up, z)); heads.setMatrixAt(i, m4.makeTranslation(x, y + 1.02 + up, z - .03)); };
  spots.forEach((s, i) => { pose(i, 0); bodies.setColorAt(i, col.setHex(SHIRT[Math.floor(s[3] * 1000) % SHIRT.length])); heads.setColorAt(i, col.setHex(SKIN[Math.floor(s[3] * 777) % SKIN.length])); });
  for (const m of [bodies, heads]) { m.userData.noCull = true; m.frustumCulled = false; m.count = Math.round(spots.length * .25); ctx.scene.add(m); }
  // ---- the race they came to see: computer drivers on the oval, only while you are watching ----
  let show = null, bobT = 0, watching = false; const L = ovalLength(RW), LINE = RW.straight / 2 + 40;   // (the start line is 40 m past the middle of the home straight)
  // the commentator: his own line at the top of the screen (a toast nobody asked for goes to the Info Hub instead)
  const voice = document.createElement('div'); voice.setAttribute('role', 'status'); voice.hidden = true; voice.style.cssText = 'position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);z-index:29;max-width:min(88vw,460px);background:#12151de6;color:#fff;border-left:4px solid #ffd23f;border-radius:8px;padding:9px 14px;font:600 16px system-ui;pointer-events:none'; document.body.append(voice);
  let voiceT = 0; const call = t => { voice.textContent = t; voice.hidden = false; voiceT = 5; };
  function startShow() {
    endShow(); bodies.count = heads.count = spots.length;
    show = { t: -4, over: 0, cars: NAMES.map((name, i) => { const c = CARS[i % CARS.length], v = ctx.makeVehicle('car', COLOURS[i % COLOURS.length], c.style); v.ai = null; v.taskDriven = true; v.noSteal = true; return { name, v, s: LINE - 6 - i * 7, off: [1, 4.6][i % 2], speed: 0, top: 33 + Math.random() * 4, lap: -1, pace: 1 }; }) };
    for (const c of show.cars) put(c); call('The cars are on the grid. Three laps.');
  }
  function endShow() { if (!show) return; for (const c of show.cars) ctx.removeVehicle(c.v); show = null; voice.hidden = true; bodies.count = heads.count = Math.round(spots.length * .25); }
  function put(c) { const a = oval(RW, c.s, c.off); c.v.group.position.set(a.x, .14, a.z); c.v.group.rotation.set(0, a.yaw, 0); c.v.speed = c.speed; return a; }
  function runShow(dt) {
    if (voiceT > 0 && (voiceT -= dt) <= 0) voice.hidden = true;
    show.t += dt; if (show.t < 0) return;
    if (!show.go) { show.go = true; call('They are away!'); }
    const p = ctx.player();
    for (const c of show.cars) {
      const a = oval(RW, c.s, c.off); if (Math.random() < dt * .3) c.pace = .93 + Math.random() * .12;
      let want = c.top * c.pace * (a.bend ? .8 : 1) * (c.done ? .45 : 1);
      const dx = p.x - a.x, dz = p.z - a.z, ahead = dx * Math.sin(a.yaw) + dz * Math.cos(a.yaw), side = Math.abs(dx * Math.cos(a.yaw) - dz * Math.sin(a.yaw)); if (ahead > 0 && ahead < 16 && side < 2.4) want = 0;   // (somebody is standing on the track)
      const front = show.cars.find(o => o !== c && Math.abs(o.off - c.off) < 2 && o.s > c.s && o.s - c.s < 9); if (front) { const other = c.off < 3 ? 4.6 : 1; if (!show.cars.some(o => o !== c && Math.abs(o.s - c.s) < 9 && Math.abs(o.off - other) < 2)) c.to = other; else want = Math.min(want, front.speed); }
      c.speed += Math.max(-30 * dt, Math.min(11 * dt, want - c.speed)); c.s += c.speed * dt; if (c.to != null) { c.off += Math.sign(c.to - c.off) * Math.min(Math.abs(c.to - c.off), 3 * dt); if (c.off === c.to) c.to = null; } put(c);
      const lap = Math.floor((c.s - LINE) / L); if (lap > c.lap) { c.lap = lap;
        if (lap > 0 && lap < SHOW_LAPS && !show.cars.some(o => o !== c && o.lap >= lap)) call(lap === SHOW_LAPS - 1 ? `${c.name} leads into the last lap!` : `${c.name} leads after ${lap} lap${lap > 1 ? 's' : ''}.`);
        if (lap >= SHOW_LAPS && !c.done) { c.done = true; if (!show.won) { show.won = c.name; call(`🏁 ${c.name} wins! The stand is on its feet.`); } } }
    }
    if (show.won && (show.over += dt) > 14) startShow();
  }

  // ---- the panel ----
  const root = document.createElement('section'); root.id = 'raceGate'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Ashford Raceway');
  root.innerHTML = `<style>
  #raceGate{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(6,8,12,.62);color:#fff;font-family:system-ui,sans-serif}#raceGate[hidden]{display:none}
  #raceGate .card{width:min(100%,460px);max-height:calc(100dvh - 32px);overflow:auto;background:#12151d;border-top:4px solid #ffd23f;border-radius:14px;padding:18px}
  #raceGate h2{margin:0 0 4px;font-size:24px;font-style:italic;font-weight:900}#raceGate p{margin:6px 0 12px;color:#c3cad6;font-size:15px;line-height:1.4}
  #raceGate button,#raceGate select,#raceGate input{font:inherit;color:#fff;min-height:46px;border-radius:10px;border:1px solid #ffffff2e;background:#1d2230;padding:9px 14px}
  #raceGate button{cursor:pointer;font-weight:700}#raceGate button:disabled{opacity:.45;cursor:default}#raceGate button:focus-visible,#raceGate select:focus-visible,#raceGate input:focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}
  #raceGate .pick{display:block;width:100%;text-align:left;margin:0 0 9px}#raceGate .pick span{display:block;font-weight:400;font-size:13.5px;color:#b5bdcb;margin-top:2px}
  #raceGate .main{background:#ffd23f;color:#14161c;border-color:#ffd23f}#raceGate .row{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin:0 0 12px}#raceGate .row>*{flex:1 1 130px}#raceGate label{font-size:14px;color:#c3cad6}#raceGate label>*{display:block;width:100%;margin-top:4px}
  #raceGate .code{font-size:52px;font-weight:900;letter-spacing:.2em;text-align:center;color:#ffd23f;margin:6px 0;font-variant-numeric:tabular-nums}#raceGate input.digits{font-size:30px;letter-spacing:.3em;text-align:center;width:100%;box-sizing:border-box}
  #raceGate ul{list-style:none;margin:0 0 12px;padding:0}#raceGate li{display:flex;justify-content:space-between;gap:10px;padding:8px 2px;border-bottom:1px solid #ffffff1a}#raceGate li i{font-style:normal;color:#b5bdcb;font-size:14px}#raceGate .err{color:#ff9d9d;min-height:1.3em;margin:0 0 8px}
  </style><div class="card"></div>`;
  document.body.append(root); const card = root.querySelector('.card');
  for (const e of ['keydown', 'keyup', 'pointerdown', 'mousedown', 'touchstart', 'wheel', 'click']) root.addEventListener(e, x => { x.stopPropagation(); if (e === 'keydown' && x.key === 'Escape') close(); });
  addEventListener('keydown', e => { if (!root.hidden && e.key === 'Escape') { e.stopImmediatePropagation(); close(); } }, true);
  const el = (tag, o = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(o)) k === 'class' ? e.className = v : k in e ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(k => k != null)); return e; };
  let view = 'home', error = '', waiting = false;
  function open(v) { view = v || (room.inside ? 'room' : 'home'); error = ''; if (root.hidden) { root.hidden = false; ctx.pause(); } draw(); card.querySelector('input,button')?.focus(); }
  function close(resume = true) { if (root.hidden) return; root.hidden = true; if (resume) ctx.resume(); }
  const pick = (title, text, onclick) => el('button', { type: 'button', class: 'pick', onclick }, title, el('span', {}, text));
  const options = (list, val, set, label) => { const s = el('select', { onchange: () => set(s.value) }, ...list.map(([v, t]) => el('option', { value: String(v) }, t))); s.value = String(val); return el('label', {}, label, s); };
  const trackName = id => TRACKS.find(t => t.id === id)?.name || '';
  const want = { track: TRACKS[0].id, laps: 3 };
  function draw() {
    if (root.hidden) return; const back = t => el('button', { type: 'button', onclick: () => { error = ''; view = 'home'; draw(); } }, t);
    const err = el('p', { class: 'err', role: 'status' }, waiting ? 'One moment...' : error);
    if (view === 'home') return card.replaceChildren(el('h2', {}, 'Ashford Raceway'), el('p', {}, 'What did you come for?'),
      pick('👀 Watch with the crowd', 'Take a seat in the stand. A race starts in front of you.', watch),
      pick('🏁 Race now', 'You against computer drivers. Pick a track and a car.', () => { close(false); race.open('home'); }),
      pick('➕ Create a race', 'You get a 4-digit code. Give it to your friends.', () => { view = 'create'; draw(); }),
      pick('🔢 Join a race', 'Type the code a friend gave you.', () => { view = 'join'; draw(); card.querySelector('input').focus(); }),
      el('button', { type: 'button', class: 'pick', onclick: () => close() }, 'Just look around', el('span', {}, 'You can also drive your own car round the oval. The line starts a timed lap.')));
    if (view === 'create') return card.replaceChildren(el('h2', {}, 'Create a race'), el('p', {}, `Up to ${MAX} players. It is free, and there is no prize money.`),
      el('div', { class: 'row' }, options(TRACKS.map(t => [t.id, t.name]), want.track, v => { want.track = v; }, 'Track'), options(Array.from({ length: MAX_LAPS }, (_, i) => [i + 1, String(i + 1)]), want.laps, v => { want.laps = +v; }, 'Laps')), err,
      el('div', { class: 'row' }, back('Back'), el('button', { type: 'button', class: 'main', disabled: waiting, onclick: () => enter(() => room.create(want)) }, 'Get a code')));
    if (view === 'join') { const i = el('input', { class: 'digits', maxLength: 4, inputMode: 'numeric', autocomplete: 'off', placeholder: '0000', 'aria-label': 'Four-digit race code' }), go = () => enter(() => room.join(i.value)); i.oninput = () => { i.value = i.value.replace(/\D/g, ''); }; i.onkeydown = e => { if (e.key === 'Enter' && cleanCode(i.value)) go(); };
      return card.replaceChildren(el('h2', {}, 'Join a race'), el('p', {}, 'Type the 4-digit code.'), i, err, el('div', { class: 'row' }, back('Back'), el('button', { type: 'button', class: 'main', disabled: waiting, onclick: go }, 'Join'))); }
    const ps = room.players(), ev = room.event, cars = CARS.filter(c => race.save.owned.includes(c.id)), busy = ps.some(p => p.busy);
    card.replaceChildren(el('h2', {}, room.host ? 'Your race' : 'Race'), el('p', {}, room.host ? 'Give this code to your friends. They type it in here at the raceway.' : 'You are in. It starts when the one who made it starts it.'), el('div', { class: 'code' }, room.code || ''),
      el('ul', {}, ...ps.map(p => el('li', {}, p.name + (p.me ? ' (you)' : ''), el('i', {}, p.busy ? 'racing' : p.host ? 'made this race' : CARS.find(c => c.id === p.car)?.name || '')))),
      el('div', { class: 'row' }, ...(room.host && ev ? [options(TRACKS.map(t => [t.id, t.name]), ev.track, v => room.set({ track: v }), 'Track'), options(Array.from({ length: MAX_LAPS }, (_, i) => [i + 1, String(i + 1)]), ev.laps, v => room.set({ laps: +v }), 'Laps')] : [el('p', {}, ev ? `${trackName(ev.track)}, ${ev.laps} lap${ev.laps > 1 ? 's' : ''}` : '')]),
        options(cars.map(c => [c.id, c.name]), race.save.car, v => { race.sel.car = race.save.car = v; room.refresh(); }, 'Your car')),
      el('p', { class: 'err', role: 'status' }, room.hostGone ? 'The one who made this race has left.' : busy ? 'Waiting for everybody to finish.' : room.host && ps.length < 2 ? 'Waiting for somebody to join.' : ''),
      el('div', { class: 'row' }, el('button', { type: 'button', onclick: async () => { await room.leave(); view = 'home'; draw(); } }, 'Leave race'), el('button', { type: 'button', onclick: () => { close(); ctx.toast(`Still in race ${room.code}. Stay at the raceway, or come back to the desk.`); } }, 'Look around'), room.host ? el('button', { type: 'button', class: 'main', disabled: !room.canStart(), onclick: () => room.start() }, 'Start') : null));
  }
  async function enter(fn) { if (waiting) return; waiting = true; error = ''; draw(); const r = await fn(); waiting = false; if (r.error) error = r.error; else view = 'room'; draw(); }
  function watch() {
    close(); if (ctx.inCar()) ctx.leaveCar(); if (ctx.sitting()) ctx.stand();
    const p = ctx.player(), seat = ctx.seats.filter(s => s.label === 'Watch the race' && !s.taken).sort((a, b) => Math.abs(a.x - RW.x) - Math.abs(b.x - RW.x))[0];
    if (seat) { p.set(seat.x, ctx.groundY(seat.x, seat.z - 4.6), seat.z - 4.6); ctx.sit(seat); } watching = true; startShow();
  }

  // ---- the room, and the race in it ----
  const room = createRaceRoom({ client: ctx.client, tracks: TRACKS.map(t => t.id), me: () => ({ name: ctx.name(), car: race.save.car, colour: race.sel.colour }), on: {
    change: () => { if (view === 'room') { const a = document.activeElement; if (a?.tagName === 'SELECT' && card.contains(a)) return setTimeout(draw, 600); draw(); } },
    start: (ev, order) => { const who = new Map(room.players().map(p => [p.id, p])); watching = false; endShow(); close(false); race.openRoom(ev, order.map(k => ({ id: k, me: k === room.id, name: who.get(k)?.name || 'Player', car: who.get(k)?.car, colour: who.get(k)?.colour })), room); },
    go: () => race.roomGo(), pos: (id, p) => race.roomPos(id, p), fin: (id, t) => race.roomFin(id, t), left: id => race.roomLeft(id),
  } });
  race.onRoomOver = () => setTimeout(() => { if (room.inside && !room.busy) open('room'); }, 900);

  let inside = null;
  return {
    room, open, close, get isOpen() { return !root.hidden; }, get show() { return show; }, get watching() { return watching; },
    update(dt) {
      const p = ctx.player(); if (race.inWorld) { if (show) { endShow(); watching = false; } return; }
      const now = within(p, inside ? 3 : -1);
      if (now !== inside) { const first = inside === null; inside = now; if (now && !first && root.hidden && !race.menuOpen) open(); }   // (first: a saved game that continues in here is not stopped by a panel)
      if (!within(p, 60)) { if (room.inside && !room.busy) { room.leave(); ctx.toast('You left the raceway, so you are out of the race.'); } }
      if (!watching && ctx.sitting()?.label === 'Watch the race') { watching = true; startShow(); }
      if (watching && (!now || ctx.inCar())) { watching = false; endShow(); }
      if (show) { runShow(dt); bobT += dt; const loud = show.won ? .28 : .05; for (let i = 0; i < bodies.count; i++) pose(i, Math.abs(Math.sin(bobT * 5 + spots[i][3] * 40)) * loud * (spots[i][3] > .2 ? 1 : .3)); bodies.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true; }
    },
  };
}
