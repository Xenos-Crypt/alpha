// CREATE MODE: playing in the world you built.
//
//   - you walk about in first person: in and out of the buildings (the doors swing open as you come up to them),
//     up their stairs, onto crates; walls, furniture and everything else you placed are solid. Space jumps.
//   - cars: walk up to one and press E to get in, drive with WASD (Space brakes), E again to get out. Cars crash
//     into walls and each other, knock people over, and enough shots set them on fire.
//   - people do their job: a shopkeeper goes to the nearest shop and stands at the till, a doctor to the hospital,
//     a resident home, a jogger runs round, a builder walks from building to building, police patrol. Police and
//     soldiers fight the hostile ones (gangsters, raiders, blaster troopers), who fight them and you. Everyone
//     else runs from gunfire. A doctor patches you up if you ask (E).
//   - weapons: walk over a weapon's stand and press E to pick it up. Click (or the fire button) to shoot, 1-6 or Q
//     to switch, R to reload. Guns hit at once; blasters, plasma and rockets are bolts you can see fly, and plasma
//     and rockets blow up.
//   - you have health; you get it back slowly out of a fight, and if you die you start again where you began.
// Nothing you do while playing changes the world you built: stop, and it's as you left it.
import * as THREE from 'three';
import { toLocal, toWorld, STOREY } from './create-building.js';
import { CARS, WEAPONS, JOBS, weaponMesh, carMesh } from './create-things.js';
import { personKind, setPerson, ROLES } from './create-people.js';
import { mindPrompt, readThought } from './create-ai.js';
import { loadPeopleKit, buildBody, play as playClip } from './people.js';
import { makeLook, atAge } from './looks.js';
import { createScripts } from './create-code.js';

const PR = .3, EYE = 1.62, GRAV = 22;

// someone's real body, in place of the blocky stand-in: the same person every time (their looks come from their number)
export function dressPerson(kit, p) {
  if (p.obj.userData.body) return p.obj.userData.body;
  const { J, gun } = personKind(p.item, p.def.job), seed = [...String(p.item.seed)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 233280;
  const r = (() => { let s = (seed * 9301 + 49297) % 233280; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); })(); r(); r();
  const colour = (h, d) => (/^#[0-9a-f]{6}$/i.test(h) ? parseInt(h.slice(1), 16) : d);
  const look = atAge(makeLook(r), 22 + Math.floor(r() * 30)), b = buildBody(kit, look, { outfit: colour(p.item.shirt, J.outfit[0]), pants: colour(p.item.trousers, J.outfit[1]) });
  for (const c of p.obj.children) c.visible = false;   // the stand-in's parts
  b.holder.traverse(o => { o.userData.item = p.item; }); p.obj.add(b.holder); p.obj.userData.body = b;
  if (gun) { const g = weaponMesh(gun), hand = b.bones.hand_r || b.bones.Hand_R || b.bones.RightHand; if (hand) { p.obj.updateMatrixWorld(true); const s = new THREE.Vector3(); hand.getWorldScale(s); g.scale.setScalar(1.1).divide(s).multiplyScalar(1.1); g.rotation.set(0, -Math.PI / 2, -Math.PI / 2); hand.add(g); } }
  playClip(kit, b, 'Idle_Loop', 0); b.mixer.update(r() * 3);
  return b;
}

export function createPlay(ctx) {
  const { scene, camera, placed, keys } = ctx;
  let on = false, me = null, npcs = [], cars = [], pickups = [], bolts = [], fx = [], driving = null, kit = null, t = 0;
  const ui = ctx.ui;   // { hud, health, weapon, prompt, crosshair, flash }

  // ───────────────────────── what's solid, what you stand on ─────────────────────────
  // things placed inside (furniture, stairs, lifts...) stand on a storey, and a script may have moved them
  const posOf = p => p.live || (p.live0 ||= { x: p.item.x, y: ctx.baseY(p.item), z: p.item.z, turn: -p.item.r * Math.PI / 2 });
  const localOf = (P, x, z) => { const c = Math.cos(-P.turn), s = Math.sin(-P.turn), dx = x - P.x, dz = z - P.z; return { x: dx * c + dz * s, z: -dx * s + dz * c }; };
  const solidsOf = d => d.solids || (d.h > 0 ? [[-d.w / 2, d.w / 2, -d.d / 2, d.d / 2]] : []);
  const extras = [];   // blocks made by world code: { h, mesh, x0, x1, z0, z1, y0, y1, solid }
  const near = (p, x, z, r) => { const R = ctx.rectOf(p.def, p.item.x, p.item.z, p.item.r); return x > R.x0 - r && x < R.x1 + r && z > R.z0 - r && z < R.z1 + r; };
  // can a body of radius r with its feet at `feet` (and `tall` metres high) be at x, z?
  function blocked(x, z, feet, r = PR, tall = 1.7, skipCar = null) {
    for (const p of placed) {
      const parts = p.obj.userData.parts;
      if (parts) {
        if (!near(p, x, z, r + .5)) continue;
        const L = toLocal(p.item, x, z);
        for (const s of parts.solids) if (feet + .35 < s.y1 && feet + tall > s.y0 && L.x > s.x0 - r && L.x < s.x1 + r && L.z > s.z0 - r && L.z < s.z1 + r) return true;
        continue;
      }
      const d = p.def;
      if (d.layer === 'inside') {
        const P = posOf(p); if (Math.abs(x - P.x) > d.w + d.d + 1 || Math.abs(z - P.z) > d.w + d.d + 1) continue;
        const L = localOf(P, x, z);
        for (const [x0, x1, z0, z1] of solidsOf(d)) if (feet + .35 < P.y + d.h && feet + tall > P.y && L.x > x0 - r && L.x < x1 + r && L.z > z0 - r && L.z < z1 + r) return true;
        // the body of a staircase: you can walk onto it from its foot, but not into its side or under it
        if (d.climb && !d.moves) { const c = d.climb(L.x, L.z, d.w); if (c != null && P.y + c > feet + .55 && feet < P.y + c - .3 && feet + tall > P.y) return true; }
        continue;
      }
      if (d.layer !== 'object' || d.person || d.pickup || d.vehicle) { if (d.pond && near(p, x, z, -.6)) return true; continue; }
      const h = d.h ?? 3, pad = d.tree ? -.6 : -.05 + r;
      if (feet + .35 < h && near(p, x, z, pad)) {
        if (!d.solids) return true;   // (a gate is only solid at its posts and its open leaves)
        const L = toLocal(p.item, x, z); for (const [x0, x1, z0, z1] of d.solids) if (L.x > x0 - r && L.x < x1 + r && L.z > z0 - r && L.z < z1 + r) return true;
      }
    }
    for (const c of cars) if (c !== skipCar && !c.dead && carHits(c, x, z, r) && feet < 1.4) return true;
    for (const e of extras) if (e.solid && feet + .35 < e.y1 && feet + tall > e.y0 && x > e.x0 - r && x < e.x1 + r && z > e.z0 - r && z < e.z1 + r) return true;
    return false;
  }
  function carHits(c, x, z, r) { const dx = x - c.x, dz = z - c.z, s = Math.sin(c.yaw), co = Math.cos(c.yaw); const lx = dx * co - dz * s, lz = dx * s + dz * co; return Math.abs(lx) < c.def.wid / 2 + r && Math.abs(lz) < c.def.len / 2 + r; }
  // the highest thing under x, z that you could be standing on from `feet` (you can step up half a metre)
  let standing = null;   // the inside thing the last floorAt found you on (a lift, a platform...)
  function floorAt(x, z, feet) {
    let best = 0; standing = null;
    for (const p of placed) {
      const parts = p.obj.userData.parts, d = p.def;
      if (parts) {
        if (!near(p, x, z, .1)) continue;
        const L = toLocal(p.item, x, z);
        for (const f of parts.floors) {
          if (L.x < f.x0 || L.x > f.x1 || L.z < f.z0 || L.z > f.z1) continue;
          const y = f.ramp ? f.ramp.y0 + (f.ramp.y1 - f.ramp.y0) * THREE.MathUtils.clamp((L.x - f.ramp.from) / (f.ramp.to - f.ramp.from), 0, 1) : f.y;
          if (y <= feet + .5 && y > best) best = y;
        }
      } else if (d.layer === 'ground' && !d.road && !d.pond && near(p, x, z, 0)) best = Math.max(best, .12);
      else if (d.layer === 'object' && d.standOn && near(p, x, z, -.1)) { const h = d.h ?? 1; if (h <= feet + .5 && h > best) best = h; }
      else if (d.layer === 'inside' && (d.standOn || d.climb)) {
        const P = posOf(p); if (Math.abs(x - P.x) > d.w + d.d || Math.abs(z - P.z) > d.w + d.d) continue;
        const L = localOf(P, x, z);
        let y = null;
        if (d.climb) { const c = d.climb(L.x, L.z, d.w); if (c != null) y = P.y + c; }
        else if (Math.abs(L.x) < d.w / 2 && Math.abs(L.z) < d.d / 2) y = P.y + d.h;
        if (y != null && y <= feet + .5 && y > best) { best = y; standing = p; }
      }
    }
    for (const e of extras) if (e.solid && x > e.x0 && x < e.x1 && z > e.z0 && z < e.z1 && e.y1 <= feet + .5 && e.y1 > best) { best = e.y1; standing = null; }
    return best;
  }

  // ───────────────────────── you ─────────────────────────
  function spawn() { me = { x: ctx.start.x, z: ctx.start.z, feet: 0, vy: 0, yaw: ctx.start.yaw, pitch: 0, hp: 100, hurtAt: -99, dead: 0, guns: {}, gun: null, ammo: {}, reloading: 0, cool: 0 }; me.feet = floorAt(me.x, me.z, 50); }
  let view = null;   // the gun in your hands
  function hold(key) {
    if (view) camera.remove(view);
    me.gun = key; view = key ? weaponMesh(key) : null;
    if (view) { view.scale.setScalar(key === 'rocket' ? .8 : .75); view.position.set(.2, -.19, -.45); view.rotation.y = Math.PI; view.traverse(o => { o.castShadow = false; }); camera.add(view); }
    hud();
  }
  function hud() {
    if (!ui) return;
    ui.health.style.width = Math.max(0, me.hp) + '%';
    ui.health.style.background = me.hp > 50 ? '#3fd17a' : me.hp > 25 ? '#f4a261' : '#e63946';
    const w = me.gun && WEAPONS[me.gun];
    ui.weapon.textContent = w ? `${w.icon} ${w.name} · ${me.reloading > 0 ? 'reloading…' : me.ammo[me.gun] + ' / ' + w.mag}` : 'No weapon: walk to one and press E';
  }

  // ───────────────────────── people ─────────────────────────
  const rand = (() => { let s = 12345; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  function buildingsOf(kinds) { return placed.filter(p => p.obj.userData.parts && kinds.includes(p.obj.userData.parts.kind)); }
  function nearestBuilding(x, z, kinds) { let best = null, bd = 1e9; for (const p of buildingsOf(kinds)) { const d = Math.hypot(p.item.x - x, p.item.z - z); if (d < bd) { bd = d; best = p; } } return best; }
  // a route into a building: to the outside of its door, through it, to a spot inside on the ground floor
  function routeInto(p, which) {
    const parts = p.obj.userData.parts, door = parts.doors[Math.floor(rand() * parts.doors.length)] || { x: 0, z: parts.d / 2 };
    const spots = parts.spots[which].filter(s => s.y < 1); const s = spots.length ? spots[Math.floor(rand() * spots.length)] : { x: 0, z: 0 };
    return [toWorld(p.item, door.x, door.z + 1.6), toWorld(p.item, door.x, door.z - 1.2), toWorld(p.item, s.x, s.z)];
  }
  function routeOut(p) { const parts = p.obj.userData.parts, door = parts.doors[0] || { x: 0, z: parts.d / 2 }; return [toWorld(p.item, door.x, door.z - 1.2), toWorld(p.item, door.x, door.z + 2)]; }
  // what code can have someone do (me.act)
  const ACTS = { idle: 'Idle_Loop', talk: 'Idle_Talking_Loop', phone: 'Idle_TalkingPhone_Loop', arms: 'Idle_FoldArms_Loop', sit: 'Sitting_Idle_Loop', 'sit-talk': 'Sitting_Talking_Loop', push: 'Push_Loop', carry: 'Walk_Carry_Loop' };
  function spawnNpc(p, coded = false) {
    const job = JOBS[p.def.job] ? p.def.job : 'resident', { J, R, gun } = personKind(p.item, job);
    const n = { p, job, J, R, x: p.item.x, z: p.item.z, feet: 0, yaw: -p.item.r * Math.PI / 2, hp: 100, dead: 0, path: [], plan: 'start', wait: rand() * 2, anim: '', cool: 1 + rand(), target: null, scared: 0, home: { x: p.item.x, z: p.item.z }, gun, inside: null };
    n.feet = floorAt(n.x, n.z, 50);
    // a hitbox for bullets (people's bodies are skinned, so they're too slow to hit-test exactly)
    n.hit = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.8, .45), new THREE.MeshBasicMaterial({ visible: false })); n.hit.userData.npc = n; scene.add(n.hit);
    n.sid = p.item.seed; n.label = p.item.name || p.def.name.toLowerCase(); if (coded || p.item.code) n.script = { mode: 'idle', act: 'Idle_Loop' };   // (someone with code does what the code says, not their job's round)
    npcs.push(n); return n;
  }
  // the words over someone's head
  function bubble(n, text) {
    if (n.bub) { n.p.obj.remove(n.bub); n.bub.material.map.dispose(); n.bub.material.dispose(); n.bub = null; }
    if (!text) return;
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 512; g.font = '600 30px system-ui, sans-serif';
    const lines = ['']; for (const w of String(text).split(/\s+/)) { const t = lines.at(-1) ? lines.at(-1) + ' ' + w : w; if (g.measureText(t).width > 470 && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = t; } lines.length = Math.min(lines.length, 5);
    c.height = lines.length * 38 + 24; g.font = '600 30px system-ui, sans-serif'; const w = Math.min(512, Math.max(...lines.map(l => g.measureText(l).width)) + 40);
    g.fillStyle = '#fffffff0'; g.beginPath(); g.roundRect((512 - w) / 2, 0, w, c.height, 16); g.fill(); g.fillStyle = '#14202e'; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, i) => g.fillText(l, 256, 12 + 38 * i + 19));
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); s.material.map.colorSpace = THREE.SRGBColorSpace;
    n.bubH = 2.2 * c.height / 512; s.scale.set(2.2, n.bubH, 1); s.position.y = 1.92 + n.bubH / 2; n.p.obj.add(s); n.bub = s; n.bubT = 2.5 + text.length * .05;
  }
  // ───────────────────────── people who think (your own AI key, create-ai.js) ─────────────────────────
  // One at a time, never more than one every few seconds, and a set number each time you press Play: it's your money.
  const THOUGHTS = 60; let thoughts = 0, thinking = false, mindClock = 0, mindOver = false;
  const canThink = n => !!(n.p.item.think && ctx.mind?.ready());
  const whoIs = x => (x === 'you' ? 'the player' : x.label);
  function remember(n, what) { (n.memory ||= []).push(what); if (n.memory.length > 8) n.memory.shift(); }
  function situation(n) {
    const near = [{ name: 'the player', x: me.x, z: me.z, hp: me.hp, side: 'law', dead: me.dead }, ...npcs.filter(o => o !== n).map(o => ({ name: o.label, x: o.x, z: o.z, hp: o.hp, side: o.J.side, dead: o.dead }))]
      .map(o => ({ ...o, d: Math.hypot(o.x - n.x, o.z - n.z) })).filter(o => o.d < 70).sort((a, b) => a.d - b.d).slice(0, 8);
    return { name: n.label, job: n.J.name, side: n.J.side, role: n.p.item.role || null, character: n.p.item.character || '', hp: Math.round(n.hp), x: Math.round(n.x), z: Math.round(n.z), near, fighting: n.target ? whoIs(n.target) : null, memory: n.memory || [], coded: !!n.p.item.code };
  }
  async function think(n, said = null) {
    if (thinking && said == null) return null;
    if (thoughts >= THOUGHTS) { if (!mindOver) { mindOver = true; ctx.hint(`Your people have had ${THOUGHTS} AI thoughts this time. They carry on without it; press Play again for more.`); } return null; }
    thoughts++; thinking = true; n.mindAt = t;
    if (said != null) remember(n, `The player said to you: "${said}"`);
    try {
      const play = round, T = readThought(await ctx.mind.ask(mindPrompt(situation(n), said), said != null ? 'They spoke to you. Answer them.' : 'What do you do now?'));
      if (!on || n.dead || play !== round) return null;
      if (T.say) { bubble(n, T.say); remember(n, `You said: "${T.say}"`); }
      if (!n.p.item.code) {   // (someone with code: the code decides what they do; the AI only speaks for them)
        if (T.role) n.R = n.J.side === 'civ' ? null : ROLES[T.role];
        const run = { run: true };
        if (T.do === 'goTo') npcCmd({ id: n.handle || n.sid, cmd: 'go', x: T.x, z: T.z, run: T.run });
        else if (T.do === 'follow') npcCmd({ id: n.handle || n.sid, cmd: 'follow', who: T.who, ...run });
        else if (T.do === 'stay') npcCmd({ id: n.handle || n.sid, cmd: 'stop' });
        else if (T.do === 'work') npcCmd({ id: n.handle || n.sid, cmd: 'work' });
        else if (T.do === 'retreat') { const f = n.target ? (n.target === 'you' ? me : n.target) : me, d = Math.hypot(n.x - f.x, n.z - f.z) || 1; npcCmd({ id: n.handle || n.sid, cmd: 'go', x: n.x + (n.x - f.x) / d * 18, z: n.z + (n.z - f.z) / d * 18, run: true }); n.ordered = true; }
        if (T.do && T.do !== 'stay') remember(n, 'You decided to: ' + T.do);
      }
      return T.say || null;
    } catch (e) { ctx.hint('🧠 ' + e.message); thoughts = Math.max(thoughts, /key|limit|credit/i.test(e.message) ? THOUGHTS : thoughts); return null; }
    finally { thinking = false; }
  }
  let round = 0;
  function minds(dt) {
    if ((mindClock -= dt) > 0 || thinking) return; mindClock = 3;
    // whoever near you has something new to think about, then whoever has waited longest
    const c = npcs.filter(n => !n.dead && canThink(n) && Math.hypot(n.x - me.x, n.z - me.z) < 45 && t - (n.mindAt ?? -99) > (n.news ? 6 : 14)).sort((a, b) => (b.news ? 1 : 0) - (a.news ? 1 : 0) || (a.mindAt ?? -99) - (b.mindAt ?? -99))[0];
    if (c) { c.news = false; think(c); }
  }
  const npcOf = id => npcs.find(n => n.sid === id || n.handle === id), named = who => (who === 'player' ? (me.dead ? null : { x: me.x, z: me.z }) : npcs.find(n => !n.dead && n.label === who) || null);
  function npcCmd(c) {
    const n = npcOf(c.id); if (!n || n.dead) return;
    const S = n.script ||= { mode: 'idle', act: 'Idle_Loop' };
    if (c.cmd === 'go') Object.assign(S, { mode: 'go', x: c.x, z: c.z, run: c.run });
    else if (c.cmd === 'follow') Object.assign(S, { mode: 'follow', who: c.who, run: c.run });
    else if (c.cmd === 'stop') Object.assign(S, { mode: 'idle', act: 'Idle_Loop' });
    else if (c.cmd === 'act') Object.assign(S, { mode: 'idle', act: Object.hasOwn(ACTS, c.act) ? ACTS[c.act] : 'Idle_Loop' });
    else if (c.cmd === 'face') { const to = named(c.who); if (to) n.yaw = Math.atan2(to.x - n.x, to.z - n.z); }
    else if (c.cmd === 'say') bubble(n, c.text);
    else if (c.cmd === 'put') { n.x = c.x; n.z = c.z; n.feet = floorAt(n.x, n.z, n.feet + .5); }
    else if (c.cmd === 'work') { n.script = null; n.plan = 'start'; n.wait = 0; }
  }
  function followCode(n, dt) {
    const S = n.script;
    if (S.mode === 'go') {
      const there = stepTo(n, S, S.run ? 4.6 : 1.5, dt); anim(n, S.run ? 'Jog_Fwd_Loop' : 'Walk_Loop');
      if (there) { const got = Math.hypot(S.x - n.x, S.z - n.z) < .6; S.mode = 'idle'; S.act = 'Idle_Loop'; scripts.event(n.handle || n.sid, got ? 'arrive' : 'stuck'); }
    } else if (S.mode === 'follow') {
      const to = named(S.who), d = to ? Math.hypot(to.x - n.x, to.z - n.z) : 0;
      if (to && d > 2) { const run = S.run && d > 4; stepTo(n, to, run ? 5.2 : 2, dt); anim(n, run ? 'Jog_Fwd_Loop' : 'Walk_Loop'); } else anim(n, 'Idle_Loop');
    } else anim(n, S.act);
    place(n);
  }
  const enemiesOf = side => side === 'law' ? ['hostile'] : side === 'hostile' ? ['law', 'you'] : [];
  // who can see whom: nothing solid in the way (walls, objects, cars)
  const rc = new THREE.Raycaster(), tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function solidMeshes() { const out = []; for (const p of placed) if (!p.def.person && !p.def.pickup && !(p.def.layer === 'ground' && !p.def.pond)) out.push(p.obj); return out; }
  let solidCache = null;
  function clearLine(a, b) {
    tmpA.copy(a); tmpB.copy(b).sub(a); const d = tmpB.length(); if (d < .01) return true; tmpB.divideScalar(d);
    rc.set(tmpA, tmpB); rc.far = d - .3; rc.near = .2;
    return !rc.intersectObjects(solidCache, true).some(h => !h.object.userData.npc && h.object.visible);
  }
  function npcHead(n) { return new THREE.Vector3(n.x, n.feet + 1.5, n.z); }
  function meHead() { return new THREE.Vector3(me.x, me.feet + EYE, me.z); }
  function findEnemy(n) {
    const kinds = enemiesOf(n.J.side); if (!kinds.length) return null;
    let best = null, bd = n.R?.see || 38;
    if (kinds.includes('you') && !me.dead && !driving) { const d = Math.hypot(me.x - n.x, me.z - n.z); if (d < bd && clearLine(npcHead(n), meHead())) { best = 'you'; bd = d; } }
    if (kinds.includes('you') && driving && !me.dead) { const d = Math.hypot(driving.x - n.x, driving.z - n.z); if (d < bd) { best = 'you'; bd = d; } }
    for (const o of npcs) if (o !== n && !o.dead && kinds.includes(o.J.side)) { const d = Math.hypot(o.x - n.x, o.z - n.z); if (d < bd && clearLine(npcHead(n), npcHead(o))) { best = o; bd = d; } }
    return best;
  }
  function planNext(n) {
    const J = n.J;
    if (J.live || J.where.length) {
      const b = nearestBuilding(n.x, n.z, J.where);
      if (b && n.inside !== b) { n.path = routeInto(b, J.live ? 'home' : 'work'); n.inside = b; n.plan = 'go'; return; }
      if (b && n.inside === b) {   // at work / at home: stay a while, then (residents) go out for a walk and come back
        if (J.live && rand() < .5) { n.path = [...routeOut(b), { x: n.home.x + (rand() - .5) * 20, z: n.home.z + (rand() - .5) * 20 }]; n.inside = null; n.plan = 'go'; return; }
        n.plan = 'stay'; n.wait = 8 + rand() * 14; return;
      }
    }
    if (J.jogs || J.roams || J.patrols) {   // somewhere else: another building's front, or a lap round
      const bs = placed.filter(p => p.obj.userData.parts); const b = bs.length ? bs[Math.floor(rand() * bs.length)] : null;
      const to = b ? toWorld(b.item, 0, b.obj.userData.parts.d / 2 + 4) : { x: n.home.x + (rand() - .5) * 40, z: n.home.z + (rand() - .5) * 40 };
      if (n.inside) n.path = [...routeOut(n.inside), to]; else n.path = [to];
      n.inside = null; n.plan = 'go'; return;
    }
    // guards (soldiers, gangsters...) and anyone with nowhere to be: hang about near where they were put
    n.path = [{ x: n.home.x + (rand() - .5) * 8, z: n.home.z + (rand() - .5) * 8 }]; n.plan = 'go'; n.wait = 2 + rand() * 5;
  }
  function stepTo(n, to, speed, dt) {
    const dx = to.x - n.x, dz = to.z - n.z, d = Math.hypot(dx, dz);
    if (d < .35) return true;
    n.yaw = Math.atan2(dx, dz);
    const sx = dx / d * speed * dt, sz = dz / d * speed * dt;
    let moved = false;
    if (!blocked(n.x + sx, n.z, n.feet)) { n.x += sx; moved = true; }
    if (!blocked(n.x, n.z + sz, n.feet)) { n.z += sz; moved = true; }
    if (!moved) { n.stuck = (n.stuck || 0) + dt; if (n.stuck > 1.5) { n.stuck = 0; return true; } } else n.stuck = 0;
    const f = floorAt(n.x, n.z, n.feet); n.feet = f;
    return false;
  }
  function anim(n, name, speed = 1) { if (!n.body) return; if (n.anim !== name) { playClip(kit, n.body, name, .25, speed); n.anim = name; } }
  function updateNpc(n, dt) {
    if (n.bub && (n.bubT -= dt) <= 0) bubble(n, null);
    if (n.bub) { const k = THREE.MathUtils.clamp(Math.hypot(n.x - camera.position.x, n.z - camera.position.z) / 5, .3, 3); n.bub.scale.set(2.2 * k, n.bubH * k, 1); n.bub.position.y = 1.92 + n.bubH * k / 2; }   // (about the same size to read near or far)
    if (n.dead) { n.deadT += dt; if (n.body && n.deadT < 1) { n.body.holder.rotation.x = -Math.min(1, n.deadT * 2.2) * Math.PI / 2; } return; }
    n.cool -= dt; n.scared = Math.max(0, n.scared - dt);
    const J = n.J;
    // fighters: look for someone to fight
    if (J.side !== 'civ' && (n.look = (n.look || 0) - dt) <= 0) { n.look = .4; n.target = findEnemy(n); }
    if (n.target && (n.target === 'you' ? me.dead : n.target.dead)) n.target = null;
    // a medic goes to whoever's hurt on their side first
    if (n.R?.heals && !n.ordered && healSomeone(n, dt)) { place(n); return; }
    if (n.ordered) { followCode(n, dt); if (n.script?.mode === 'idle') n.ordered = false; return; }   // (told to get away: does that before fighting)
    if (n.target) {
      const tp = n.target === 'you' ? (driving ? { x: driving.x, z: driving.z } : me) : n.target, d = Math.hypot(tp.x - n.x, tp.z - n.z);
      n.yaw = Math.atan2(tp.x - n.x, tp.z - n.z);
      const R = n.R || ROLES.fighter, atPost = !R.leash || Math.hypot(tp.x - n.home.x, tp.z - n.home.z) < R.leash + R.near;
      const away = R.far && d < R.far ? { x: n.x - (tp.x - n.x) / d * 6, z: n.z - (tp.z - n.z) / d * 6 } : null;   // (a sniper who's been got close to backs off)
      if (away && !blocked(n.x + (away.x - n.x) * .2, n.z + (away.z - n.z) * .2, n.feet)) { stepTo(n, away, 4.6, dt); anim(n, 'Jog_Fwd_Loop'); }
      else if (d > R.near && atPost) { stepTo(n, tp, R.speed || 3.2, dt); anim(n, 'Jog_Fwd_Loop'); }
      else { anim(n, aimClip()); if (n.cool <= 0) { npcFire(n, tp, d); n.cool = (R.rest || (WEAPONS[n.gun]?.rate || .5) * (J.side === 'hostile' ? 2.6 : 2.2)) + rand() * .5; } }
      place(n); return;
    }
    if (n.script) { followCode(n, dt); return; }   // told what to do by code
    // everyone else: run from trouble
    if (n.scared > 0 && n.fleeFrom) { const a = Math.atan2(n.x - n.fleeFrom.x, n.z - n.fleeFrom.z); stepTo(n, { x: n.x + Math.sin(a) * 5, z: n.z + Math.cos(a) * 5 }, 5.5, dt); anim(n, 'Sprint_Loop'); place(n); return; }
    if (n.plan === 'stay' || n.plan === 'start') { n.wait -= dt; anim(n, J.side === 'civ' && n.inside ? 'Idle_Talking_Loop' : 'Idle_Loop'); if (n.wait <= 0) planNext(n); place(n); return; }
    if (n.plan === 'go') {
      const to = n.path[0];
      if (!to) { n.plan = 'stay'; n.wait = J.guards ? 3 + rand() * 6 : 6 + rand() * 10; place(n); return; }
      const run = J.jogs, sp = run ? 3.4 : 1.35;
      if (stepTo(n, to, sp, dt)) n.path.shift();
      anim(n, run ? 'Jog_Fwd_Loop' : 'Walk_Loop', run ? 1 : .95);
    }
    place(n);
  }
  let aimName = null;
  function aimClip() { if (aimName === null) { aimName = 'Idle_Loop'; for (const k of kit?.clips.keys() || []) if (/pistol|rifle|gun|aim|shoot/i.test(k) && /idle|aim|loop/i.test(k)) { aimName = k; break; } } return aimName; }
  function place(n) {
    const o = n.p.obj; o.position.set(n.x, n.feet, n.z); o.rotation.y = n.yaw;
    n.hit.position.set(n.x, n.feet + .9, n.z); n.hit.rotation.y = n.yaw;
  }
  function dressNpc(n) {
    if (!kit || n.body) return;
    n.body = dressPerson(kit, n.p);   // (already dressed while you were building, usually)
  }

  // ───────────────────────── shooting ─────────────────────────
  const shotRay = new THREE.Raycaster();
  function targets() { return [...solidCache, ...npcs.filter(n => !n.dead).map(n => n.hit), ...cars.filter(c => !c.dead).map(c => c.hitbox)]; }
  function hitWhat(o) { let x = o; while (x) { if (x.userData.npc) return { npc: x.userData.npc }; if (x.userData.carRef) return { car: x.userData.carRef }; x = x.parent; } return {}; }
  function tracer(a, b, colour = 0xffe08a) {
    const geo = new THREE.BufferGeometry().setFromPoints([a.clone(), b.clone()]);
    const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: colour, transparent: true, opacity: .9 })); scene.add(l); fx.push({ o: l, t: .07 });
  }
  function puff(p, colour = 0xbbbbbb, size = .25) { const m = new THREE.Mesh(new THREE.SphereGeometry(size, 8, 6), new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: .8 })); m.position.copy(p); scene.add(m); fx.push({ o: m, t: .25, grow: 3 }); }
  function boom(p, r) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r * .6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffa23a, transparent: true, opacity: .85 })); m.position.copy(p); scene.add(m); fx.push({ o: m, t: .45, grow: 1.8 });
    const l = new THREE.PointLight(0xffa23a, 40, r * 5); l.position.copy(p); scene.add(l); fx.push({ o: l, t: .3 });
  }
  function hurt(who, dmg, from) {
    if (who === 'you') { if (me.dead) return; me.hp -= dmg; me.hurtAt = t; if (ui?.flash) { ui.flash.style.opacity = .5; } if (me.hp <= 0) die(); hud(); return; }
    if (who.npc) { const n = who.npc; if (n.dead) return; n.hp -= dmg; if (from && n.p.item.think && !n.news) { n.news = true; remember(n, `${from.isYou ? 'The player' : from.npc?.label || 'Someone'} hurt you`); } if (n.J.side === 'civ') { n.scared = 6; n.fleeFrom = from; } else if (!n.target && from) n.target = from.isYou ? 'you' : from.npc || n.target; if (n.hp <= 0) kill(n); return; }
    if (who.car) { const c = who.car; if (c.dead) return; c.hp -= dmg; if (c.hp <= 0) wreck(c); }
  }
  function kill(n) {
    n.dead = true; n.deadT = 0; n.hit.visible = false; scene.remove(n.hit);
    let clip = null; for (const k of kit?.clips.keys() || []) if (/death|dead|die/i.test(k)) { clip = k; break; }
    if (clip && n.body) { playClip(kit, n.body, clip, .1); n.body.current.setLoop(THREE.LoopOnce); n.body.current.clampWhenFinished = true; n.deadT = 9; }
    else if (!n.body) n.p.obj.rotation.x = -Math.PI / 2;
  }
  function splash(p, r, dmg, from) {
    boom(p, r);
    const d2 = (x, y, z) => Math.hypot(x - p.x, y - p.y, z - p.z);
    { const d = d2(me.x, me.feet + 1, me.z); if (d < r && !driving) hurt('you', dmg * (1 - d / r), from); }
    for (const n of npcs) { const d = d2(n.x, n.feet + 1, n.z); if (d < r) hurt({ npc: n }, dmg * (1 - d / r), from); }
    for (const c of cars) { const d = d2(c.x, .8, c.z); if (d < r + 1) hurt({ car: c }, dmg * (1 - d / (r + 1)), from); }
  }
  // fire one shot (or a shotgun's pellets) from `from` along `dir`
  function shoot(key, from, dir, by) {
    const W = WEAPONS[key];
    if (W.bolt) {
      const m = new THREE.Mesh(W.bolt.rocket ? new THREE.CylinderGeometry(.06, .06, .5, 8) : new THREE.SphereGeometry(W.bolt.size, 10, 8), new THREE.MeshBasicMaterial({ color: W.bolt.colour }));
      if (W.bolt.rocket) m.geometry.rotateX(Math.PI / 2);
      const glow = new THREE.PointLight(W.bolt.colour, 6, 6); m.add(glow);
      m.position.copy(from); m.lookAt(from.clone().add(dir)); scene.add(m);
      bolts.push({ m, dir: dir.clone(), speed: W.bolt.speed, left: W.range, W, by });
      return;
    }
    for (let i = 0; i < (W.pellets || 1); i++) {
      const d = dir.clone().add(new THREE.Vector3((Math.random() - .5) * 2 * W.spread, (Math.random() - .5) * 2 * W.spread, (Math.random() - .5) * 2 * W.spread)).normalize();
      shotRay.set(from, d); shotRay.far = W.range; shotRay.near = .4;
      const hits = shotRay.intersectObjects(targets(), true).filter(h => h.object.visible || h.object.userData.npc || h.object.userData.carRef);
      const h = hits.find(h => { const w = hitWhat(h.object); return !(by.npc && w.npc === by.npc); });
      const end = h ? h.point : from.clone().addScaledVector(d, W.range);
      tracer(from.clone().addScaledVector(d, .6), end);
      if (h) { const w = hitWhat(h.object); if (w.npc || w.car) hurt(w, by.dmg || W.dmg, by); else puff(h.point); }
    }
  }
  function npcFire(n, tp, d) {
    const W = WEAPONS[n.gun] || WEAPONS.pistol, from = new THREE.Vector3(n.x + Math.sin(n.yaw) * .4, n.feet + 1.35, n.z + Math.cos(n.yaw) * .4);
    const aimAt = tp === me || n.target === 'you' ? new THREE.Vector3(tp.x, (driving ? .9 : me.feet + 1.2), tp.z) : new THREE.Vector3(tp.x, (tp.feet || 0) + 1.1, tp.z);
    // they miss more the further away you are (and hostile ones miss a bit more than trained police)
    const aim = n.R?.aim ?? 1, miss = ((n.J.side === 'hostile' ? .055 : .04) + d * .0025) * aim * (aim < 1 ? Math.min(1, 30 / d) : 1), dmg = n.R?.dmg || W.dmg;
    const dir = aimAt.clone().sub(from).normalize().add(new THREE.Vector3((Math.random() - .5) * miss * 2, (Math.random() - .5) * miss * 2, (Math.random() - .5) * miss * 2)).normalize();
    if (W.bolt) { shoot(n.gun, from, dir, { npc: n }); return; }
    if (n.target === 'you') {   // against you: an instant bullet that hits if it would pass close enough to you
      const toMe = aimAt.clone().sub(from), along = toMe.dot(dir), closest = from.clone().addScaledVector(dir, along).distanceTo(aimAt);
      const blockedShot = !clearLine(from, aimAt);
      const end = blockedShot ? from.clone().addScaledVector(dir, Math.min(along, 6)) : from.clone().addScaledVector(dir, along + 3);
      tracer(from, end, 0xffd0a0);
      if (!blockedShot && closest < .55) hurt(driving ? { car: driving } : 'you', dmg * (driving ? 1 : .55), { npc: n });
      return;
    }
    shoot(n.gun, from, dir, { npc: n, dmg: W.pellets ? null : n.R?.dmg });
  }
  // a medic: walks to the nearest hurt one on their side (you too, if they're on yours) and patches them up
  function healSomeone(n, dt) {
    let best = null, bd = 30;
    if (n.J.side === 'law' && !me.dead && !driving && me.hp < 70) { const d = Math.hypot(me.x - n.x, me.z - n.z); if (d < bd) { best = 'you'; bd = d; } }
    for (const o of npcs) if (o !== n && !o.dead && o.J.side === n.J.side && o.hp < 70) { const d = Math.hypot(o.x - n.x, o.z - n.z); if (d < bd) { best = o; bd = d; } }
    if (!best) return false;
    const to = best === 'you' ? me : best; n.yaw = Math.atan2(to.x - n.x, to.z - n.z);
    if (bd > 1.8) { stepTo(n, to, 4.8, dt); anim(n, 'Jog_Fwd_Loop'); return true; }
    anim(n, 'Push_Loop'); if (best === 'you') { me.hp = Math.min(100, me.hp + 22 * dt); hud(); } else best.hp = Math.min(100, best.hp + 22 * dt);
    return true;
  }
  function yourShot() {
    if (!me.gun || me.dead || driving) return;
    const W = WEAPONS[me.gun];
    if (me.cool > 0 || me.reloading > 0) return;
    if (me.ammo[me.gun] <= 0) { reload(); return; }
    me.ammo[me.gun]--; me.cool = W.rate;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const from = camera.position.clone();
    shoot(me.gun, W.bolt ? from.clone().addScaledVector(dir, .7).add(new THREE.Vector3(0, -.12, 0)) : from, dir, { isYou: true, x: me.x, z: me.z });
    if (view) { view.position.z = -.38; view.rotation.x = .12; }
    // gunfire scares people nearby
    for (const n of npcs) if (n.J.side === 'civ' && Math.hypot(n.x - me.x, n.z - me.z) < 30) { n.scared = 5; n.fleeFrom = { x: me.x, z: me.z }; }
    if (me.ammo[me.gun] <= 0) reload();
    hud();
  }
  function reload() { if (!me.gun || me.reloading > 0) return; me.reloading = WEAPONS[me.gun].reload; hud(); }

  // ───────────────────────── cars ─────────────────────────
  function spawnCar(p) {
    const def = CARS[p.def.car] || CARS.hatch;
    const c = { p, def, x: p.item.x, z: p.item.z, yaw: -p.item.r * Math.PI / 2, speed: 0, steer: 0, hp: 140, dead: false };
    c.hitbox = new THREE.Mesh(new THREE.BoxGeometry(def.wid, def.h, def.len), new THREE.MeshBasicMaterial({ visible: false })); c.hitbox.userData.carRef = c; p.obj.userData.carRef = c; scene.add(c.hitbox);
    cars.push(c); placeCar(c);
  }
  function placeCar(c) { c.p.obj.position.set(c.x, 0, c.z); c.p.obj.rotation.y = c.yaw; c.hitbox.position.set(c.x, c.def.h / 2 + .3, c.z); c.hitbox.rotation.y = c.yaw; }
  function wreck(c) {
    c.dead = true; c.speed = 0; boom(new THREE.Vector3(c.x, 1, c.z), 4); splash(new THREE.Vector3(c.x, 1, c.z), 4, 60, null);
    c.p.obj.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiplyScalar(.18); o.material.emissive?.setHex(0); } });
    const fire = new THREE.PointLight(0xff6a1a, 25, 9); fire.position.set(0, 1.6, 0); c.p.obj.add(fire);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.9, 2.2, 10), new THREE.MeshBasicMaterial({ color: 0xff7a1f, transparent: true, opacity: .75 })); flame.position.set(0, 2, 0); c.p.obj.add(flame); c.flame = flame;
    if (driving === c) leaveCar();
  }
  function driveStep(c, dt) {
    const f = (keys.KeyW || keys.ArrowUp || keys.up ? 1 : 0) - (keys.KeyS || keys.ArrowDown || keys.down ? 1 : 0), st = (keys.KeyA || keys.ArrowLeft || keys.left ? 1 : 0) - (keys.KeyD || keys.ArrowRight || keys.right ? 1 : 0);
    const top = c.def.top;
    if (keys.Space) c.speed *= Math.pow(.05, dt);
    else if (f > 0) c.speed += (c.speed < 0 ? 18 : 9) * dt;
    else if (f < 0) c.speed -= (c.speed > 0 ? 18 : 6) * dt;
    else c.speed *= Math.pow(.6, dt);
    c.speed = THREE.MathUtils.clamp(c.speed, -10, top);
    c.steer = THREE.MathUtils.lerp(c.steer, st * .55, Math.min(1, dt * 6));
    moveCar(c, dt);
  }
  function moveCar(c, dt) {
    if (Math.abs(c.speed) < .01) return;
    const yaw = c.yaw + c.steer * c.speed / c.def.len * dt * 1.1;
    const nx = c.x + Math.sin(yaw) * c.speed * dt, nz = c.z + Math.cos(yaw) * c.speed * dt;
    // the corners and the middle of the bumpers: if any would be in something, it's a crash
    const s = Math.sin(yaw), co = Math.cos(yaw), hw = c.def.wid / 2, hl = c.def.len / 2;
    let hit = false;
    for (const [lx, lz] of [[-hw, hl], [hw, hl], [0, hl + .1], [-hw, -hl], [hw, -hl], [0, -hl - .1], [-hw, 0], [hw, 0]]) { const wx = nx + lx * co + lz * s, wz = nz - lx * s + lz * co; if (blocked(wx, wz, .25, .05, 1.2, c)) { hit = true; break; } }
    if (hit) { if (Math.abs(c.speed) > 8) hurt({ car: c }, Math.abs(c.speed) * 1.5, null); c.speed *= -.25; return; }
    c.x = nx; c.z = nz; c.yaw = yaw;
    // people in the way get knocked down
    for (const n of npcs) if (!n.dead && carHits(c, n.x, n.z, .35)) { if (Math.abs(c.speed) > 4) hurt({ npc: n }, Math.abs(c.speed) * 6, driving === c ? { isYou: true, x: c.x, z: c.z } : null); else c.speed = 0; }
    placeCar(c);
  }
  function enterCar(c) { driving = c; ui?.crosshair && (ui.crosshair.style.display = 'none'); if (view) view.visible = false; ctx.hint('Driving · W/S to go and reverse, A/D to steer, Space to brake · E to get out'); }
  function leaveCar() {
    const c = driving; driving = null; if (view) view.visible = true; ui?.crosshair && (ui.crosshair.style.display = '');
    // out of the driver's side (or the other side, or behind, if that's blocked)
    for (const [lx, lz] of [[-(c.def.wid / 2 + .7), .3], [c.def.wid / 2 + .7, .3], [0, -(c.def.len / 2 + .8)], [0, c.def.len / 2 + .8]]) {
      const s = Math.sin(c.yaw), co = Math.cos(c.yaw), x = c.x + lx * co + lz * s, z = c.z - lx * s + lz * co;
      if (!blocked(x, z, floorAt(x, z, 5))) { me.x = x; me.z = z; me.feet = floorAt(x, z, 5); me.yaw = c.yaw + Math.PI; break; }
    }
    ctx.hint(playHint);
  }

  // ───────────────────────── E: the nearest thing to use ─────────────────────────
  function nearestUse() {
    if (driving) return { label: 'Get out of the car', act: leaveCar };
    let best = null, bd = 2.6;
    for (const c of cars) if (!c.dead) { const d = Math.hypot(c.x - me.x, c.z - me.z) - c.def.len * .35; if (d < bd) { bd = d; best = { label: `Get in the ${c.def.name.toLowerCase()}`, act: () => enterCar(c) }; } }
    for (const k of pickups) if (!k.taken) { const d = Math.hypot(k.x - me.x, k.z - me.z); if (d < Math.min(bd, 2)) { bd = d; best = { label: `Pick up the ${WEAPONS[k.key].name.toLowerCase()}`, act: () => take(k) }; } }
    for (const p of placed) if (!p.def.person && (usable.has(p.item.seed) || p.def.usable)) { const P = posOf(p); const d = Math.hypot(P.x - me.x, P.z - me.z) - Math.max(p.def.w, p.def.d) * .4; if (d < Math.min(bd, 2) && Math.abs(P.y - me.feet) < 2.5) { bd = d; best = usable.has(p.item.seed) ? { label: `Use the ${p.def.name.toLowerCase()}`, act: () => scripts.event(p.item.seed, 'use') } : { label: 'Use the phone', act: () => ctx.hint('☎️ You pick up the phone. The dial tone hums. (Phones can do more with code: give it a script with on(\'use\', ...))') }; } }
    for (const n of npcs) if (!n.dead && n.J.side !== 'hostile' && canThink(n)) { const d = Math.hypot(n.x - me.x, n.z - me.z); if (d < bd && Math.abs(n.feet - me.feet) < 2) { bd = d; best = { label: `Talk to ${n.label}`, act: () => { n.yaw = Math.atan2(me.x - n.x, me.z - n.z); if (usable.has(n.handle || n.sid)) scripts.event(n.handle || n.sid, 'use'); ctx.talk?.({ name: n.label, say: text => think(n, text) }); } }; } }
    for (const n of npcs) if (!n.dead && !canThink(n) && usable.has(n.handle || n.sid)) { const d = Math.hypot(n.x - me.x, n.z - me.z); if (d < bd && Math.abs(n.feet - me.feet) < 2) { bd = d; best = { label: `Talk to ${n.label}`, act: () => scripts.event(n.handle || n.sid, 'use') }; } }
    for (const n of npcs) if (!n.dead && n.J.heals && !n.script) { const d = Math.hypot(n.x - me.x, n.z - me.z); if (d < Math.min(bd, 2.2) && me.hp < 100) { bd = d; best = { label: 'Ask the doctor to patch you up', act: () => { me.hp = 100; hud(); ctx.hint('The doctor patches you up. Full health.'); } }; } }
    return best;
  }
  function take(k) { k.taken = true; k.p.obj.visible = false; me.guns[k.key] = true; if (me.ammo[k.key] == null) me.ammo[k.key] = WEAPONS[k.key].mag; hold(k.key); }
  function cycle(dir = 1) { const own = Object.keys(WEAPONS).filter(k => me.guns[k]); if (!own.length) return; const i = own.indexOf(me.gun); hold(own[(i + dir + own.length) % own.length]); }
  function die() {
    me.dead = 2.5; me.hp = 0; if (driving) leaveCar(); ctx.hint('You were killed. Starting again where you began…');
  }

  // ───────────────────────── code: things that move by their scripts, and world code ─────────────────────────
  const usable = new Set();
  const bySeed = new Map();
  const scripts = createScripts({
    onError: er => ctx.codeError?.(er),
    onFrame: m => {
      if (!on) return;
      if (m.uses) for (const id of m.uses) usable.add(id);
      for (const mv of m.moves || []) {
        const p = bySeed.get(mv.id); if (!p) continue;
        const P = posOf(p), was = { ...P };
        p.live = { x: mv.x, y: mv.y, z: mv.z, turn: mv.turn };
        p.obj.position.set(mv.x, mv.y, mv.z); p.obj.rotation.y = mv.turn;
        // carry you along if you're standing on it
        if (rideOn === p && !driving) { me.x += mv.x - was.x; me.z += mv.z - was.z; me.feet += mv.y - was.y; if (mv.y > was.y) me.vy = 0; }
      }
      for (const t of m.says || []) ctx.say?.(t);
      for (const b of m.builds || []) codeBuild(b);
      for (const c of m.npc || []) npcCmd(c);
    },
  });
  let rideOn = null;
  function codeBuild(b) {
    if (b.op === 'box') {
      const o = b.o, w = +o.w || 1, h = +o.h || 1, d = +o.d || 1, x = +o.x || 0, y = o.y != null ? +o.y : h / 2, z = +o.z || 0;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: new THREE.Color(o.colour || o.color || '#cccccc'), roughness: .7 }));
      mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh);
      extras.push({ h: b.h, mesh, w, hh: h, d, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0: y - h / 2, y1: y + h / 2, solid: o.solid !== false });
      solidCache?.push(mesh);
    } else if (b.op === 'move') {
      const e = extras.find(e => e.h === b.h); if (!e) { const p = temps.get(b.h); if (p) { const P = posOf(p); p.live = { ...P, ...pick(b.o) }; p.obj.position.set(p.live.x, p.live.y, p.live.z); p.obj.rotation.y = p.live.turn; } return; }
      const o = b.o, m = e.mesh; if (o.x != null) m.position.x = +o.x; if (o.y != null) m.position.y = +o.y; if (o.z != null) m.position.z = +o.z;
      Object.assign(e, { x0: m.position.x - e.w / 2, x1: m.position.x + e.w / 2, z0: m.position.z - e.d / 2, z1: m.position.z + e.d / 2, y0: m.position.y - e.hh / 2, y1: m.position.y + e.hh / 2 });
    } else if (b.op === 'remove') {
      const i = extras.findIndex(e => e.h === b.h); if (i >= 0) { scene.remove(extras[i].mesh); extras.splice(i, 1); return; }
      const p = temps.get(b.h); if (p) { ctx.unplaceTemp(p); temps.delete(b.h); }
    } else if (b.op === 'place') {
      const p = ctx.placeTemp?.(b.id, b.o); if (p) { temps.set(b.h, p); if (p.def.person) { setPerson(p.item, b.o); const n = spawnNpc(p, !!b.coded); n.handle = b.h; n.label = String(b.o.name || p.def.name).slice(0, 40); } else if (p.def.vehicle) spawnCar(p); else if (p.def.pickup) pickups.push({ p, key: p.def.weapon, x: p.item.x, z: p.item.z, taken: false }); }
    }
  }
  const pick = o => { const r = {}; for (const k of ['x', 'y', 'z', 'turn']) if (o[k] != null) r[k] = +o[k]; return r; };
  const temps = new Map();
  function loadScripts() {
    usable.clear(); bySeed.clear();
    const units = [];
    for (const p of placed) {
      const code = p.item.code ?? p.def.script; if (!code) continue;
      bySeed.set(p.item.seed, p);
      const P = posOf(p), b = ctx.buildingAt?.(P.x, P.z);
      units.push({ id: p.item.seed, code, person: !!p.def.person, me: { x: P.x, y: P.y, z: P.z, turn: P.turn, name: p.item.name || `${p.def.name} ${p.item.seed}`, base: P.y, top: b ? Math.max(P.y, (b.storeys - 1) * STOREY + .05) : P.y + 6 } });
    }
    const wc = ctx.worldCode?.(); if (wc && wc.trim()) units.push({ id: 'world', code: wc, world: true, me: { x: 0, y: 0, z: 0, turn: 0, name: 'world' } });
    if (units.length) scripts.load(units, playerState());
  }
  const peopleState = () => { const o = {}; for (const n of npcs) if (n.handle || n.p.item.code) o[n.handle || n.sid] = [n.x, n.feet, n.z, n.yaw, n.dead ? 0 : n.hp]; return o; };
  const playerState = () => ({ x: me.x, y: me.feet, z: me.z, health: me.hp });

  // ───────────────────────── start, stop, each frame ─────────────────────────
  const playHint = 'Playing · WASD to move, drag to look, Space to jump · E to use (cars, weapons, doctors) · click to shoot, Q or 1-6 to switch weapon, R to reload · Esc to stop';
  function start() {
    on = true; t = 0; round++; thoughts = 0; mindClock = 2; mindOver = false; npcs = []; cars = []; pickups = []; bolts = []; fx = []; driving = null; aimName = null;
    spawn(); solidCache = solidMeshes();
    for (const p of placed) {
      if (p.def.person) spawnNpc(p);
      else if (p.def.vehicle) spawnCar(p);
      else if (p.def.pickup) pickups.push({ p, key: p.def.weapon, x: p.item.x, z: p.item.z, taken: false });
    }
    hold(null); hud(); ctx.hint(playHint);
    if (ui) ui.hud.hidden = false;
    extras.length = 0; temps.clear(); rideOn = null; loadScripts();
    loadPeopleKit().then(k => { kit = k; if (on) for (const n of npcs) dressNpc(n); }).catch(() => { });
  }
  function stop() {
    on = false; if (view) { camera.remove(view); view = null; }
    for (const n of npcs) scene.remove(n.hit); for (const c of cars) scene.remove(c.hitbox); for (const b of bolts) scene.remove(b.m); for (const f of fx) scene.remove(f.o);
    for (const e of extras) scene.remove(e.mesh); extras.length = 0; scripts.stop(); for (const p of temps.values()) ctx.unplaceTemp?.(p); temps.clear();
    for (const p of placed) { p.live = null; p.live0 = null; }
    npcs = []; cars = []; bolts = []; fx = []; driving = null;
    if (ui) { ui.hud.hidden = true; ui.prompt.textContent = ''; }
  }
  let firing = false, touched = null;
  function update(dt) {
    if (!on) return; t += dt;
    scripts.tick(dt, playerState(), peopleState());
    if (me.dead) { me.dead -= dt; if (me.dead <= 0) { const keep = { guns: me.guns, ammo: me.ammo }; spawn(); me.guns = keep.guns; me.ammo = keep.ammo; hold(Object.keys(me.guns)[0] || null); ctx.hint(playHint); } }
    me.cool -= dt;
    if (me.reloading > 0) { me.reloading -= dt; if (me.reloading <= 0) { me.ammo[me.gun] = WEAPONS[me.gun].mag; } hud(); }
    if (!me.dead && t - me.hurtAt > 5 && me.hp < 100) { me.hp = Math.min(100, me.hp + dt * 6); hud(); }
    if (ui?.flash) ui.flash.style.opacity = Math.max(0, (+ui.flash.style.opacity || 0) - dt * 1.5);
    if (firing && me.gun && WEAPONS[me.gun].auto) yourShot();
    // you
    if (driving) {
      driveStep(driving, dt);
      const c = driving, back = new THREE.Vector3(c.x - Math.sin(c.yaw) * 8, 3.4, c.z - Math.cos(c.yaw) * 8);
      camera.position.lerp(back, Math.min(1, dt * 5)); camera.lookAt(c.x + Math.sin(c.yaw) * 4, 1.2, c.z + Math.cos(c.yaw) * 4);
      me.x = c.x; me.z = c.z;
    } else if (!me.dead) {
      const f = (keys.KeyW || keys.ArrowUp || keys.up ? 1 : 0) - (keys.KeyS || keys.ArrowDown || keys.down ? 1 : 0), s = (keys.KeyD || keys.right ? 1 : 0) - (keys.KeyA || keys.left ? 1 : 0);
      if (keys.ArrowLeft) me.yaw += dt * 1.8; if (keys.ArrowRight) me.yaw -= dt * 1.8;
      const sp = (keys.ShiftLeft || keys.ShiftRight ? 7 : 4.2) * dt;
      const dx = (-Math.sin(me.yaw) * f + Math.cos(me.yaw) * s) * sp, dz = (-Math.cos(me.yaw) * f - Math.sin(me.yaw) * s) * sp;
      if (!blocked(me.x + dx, me.z, me.feet)) me.x += dx;
      if (!blocked(me.x, me.z + dz, me.feet)) me.z += dz;
      const fl = floorAt(me.x, me.z, me.feet);
      if ((keys.Space || keys.jump) && me.feet <= fl + .02) me.vy = 6.5;
      me.vy -= GRAV * dt; me.feet += me.vy * dt;
      if (me.feet <= fl) { me.feet = fl; me.vy = 0; }
      rideOn = me.feet <= fl + .05 ? standing : null;
      if (rideOn && rideOn !== touched) { touched = rideOn; if (bySeed.has(rideOn.item.seed)) scripts.event(rideOn.item.seed, 'touch'); } else if (!rideOn) touched = null;
      // an escalator carries you up
      if (rideOn?.def.push) { const P = posOf(rideOn), dx = Math.sin(P.turn + Math.PI) * rideOn.def.push * dt, dz = Math.cos(P.turn + Math.PI) * rideOn.def.push * dt; if (!blocked(me.x + dx, me.z + dz, me.feet)) { me.x += dx; me.z += dz; } }
      // don't jump your head through a ceiling
      if (me.vy > 0 && blocked(me.x, me.z, me.feet + .3, PR, 1.7)) me.vy = 0;
      camera.position.set(me.x, me.feet + EYE, me.z); camera.rotation.set(me.pitch, me.yaw, 0, 'YXZ');
      if (view) { view.position.z += (-.45 - view.position.z) * Math.min(1, dt * 12); view.rotation.x *= Math.pow(.001, dt); }
    }
    minds(dt);
    // doors open for anyone who comes up to them
    const bodies = [{ x: me.x, z: me.z }, ...npcs.filter(n => !n.dead)];
    for (const p of placed) { const parts = p.obj.userData.parts; if (!parts) continue; for (const d of parts.doors) { const w = toWorld(p.item, d.x, d.z); const open = bodies.some(b => Math.hypot(b.x - w.x, b.z - w.z) < 2.4); d.open += ((open ? 1 : 0) - d.open) * Math.min(1, dt * 5); for (const pv of d.pivots || [d.pivot]) pv.rotation.y = -(pv.userData.side ?? -1) * -d.open * 1.45; } }
    for (const p of placed) { const dd = p.obj.userData.door; if (!dd) continue; const P = posOf(p); const open = bodies.some(b => Math.hypot(b.x - P.x, b.z - P.z) < 1.9) && Math.abs(P.y - me.feet) < 2.5; dd.open = (dd.open || 0) + ((open ? 1 : 0) - (dd.open || 0)) * Math.min(1, dt * 5); for (const pv of dd.pivots) { if (dd.sliding) pv.position.x = pv.userData.side * dd.width / 2 + pv.userData.side * dd.open * dd.width * .95; else pv.rotation.y = -pv.userData.side * dd.open * 1.45; } }
    // people
    for (const n of npcs) { updateNpc(n, dt); if (n.body) n.body.mixer.update(dt); }
    if (kit) for (const n of npcs) if (!n.body) dressNpc(n);
    // cars nobody's driving roll to a stop
    for (const c of cars) if (c !== driving && !c.dead && Math.abs(c.speed) > .05) { c.speed *= Math.pow(.3, dt); moveCar(c, dt); }
    for (const c of cars) if (c.flame) { c.flame.scale.y = 1 + Math.sin(t * 14 + c.x) * .15; }
    // bolts in flight
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i], step = b.speed * dt;
      shotRay.set(b.m.position, b.dir); shotRay.far = step; shotRay.near = 0;
      const h = shotRay.intersectObjects(targets(), true).find(h => { const w = hitWhat(h.object); return !(b.by.npc && w.npc === b.by.npc) && (h.object.visible || w.npc || w.car); });
      // a bolt fired by someone else can hit you too
      let hitYou = false;
      if (!b.by.isYou && !driving && !me.dead) { const p = new THREE.Vector3(me.x, me.feet + 1, me.z), along = p.clone().sub(b.m.position).dot(b.dir); if (along > 0 && along < step && b.m.position.clone().addScaledVector(b.dir, along).distanceTo(p) < .55) hitYou = true; }
      if (h || hitYou || (b.left -= step) <= 0) {
        const at = h ? h.point : b.m.position.clone().addScaledVector(b.dir, step);
        if (b.W.splash) { if (h) { const w = hitWhat(h.object); if (w.npc || w.car) hurt(w, b.W.dmg * .6, b.by); } splash(at, b.W.splash, b.W.dmg, b.by); }   // a direct hit, and the blast round it
        else if (hitYou) hurt('you', b.W.dmg * .55, b.by);
        else if (h) { const w = hitWhat(h.object); if (w.npc || w.car) hurt(w, b.W.dmg, b.by); else puff(at, b.W.bolt.colour, .15); }
        scene.remove(b.m); bolts.splice(i, 1); continue;
      }
      b.m.position.addScaledVector(b.dir, step);
    }
    for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.t -= dt; if (f.grow) f.o.scale.multiplyScalar(1 + dt * f.grow); if (f.o.material) f.o.material.opacity = Math.max(0, f.t * 3); if (f.t <= 0) { scene.remove(f.o); fx.splice(i, 1); } }
    // pickups turn slowly so you notice them
    for (const k of pickups) if (!k.taken) k.p.obj.children[1] && (k.p.obj.children[1].rotation.y += dt);
    // the E prompt
    const u = me.dead ? null : nearestUse();
    if (ui) ui.prompt.textContent = u ? `E: ${u.label}` : '';
    if (ui?.ammoBar) ui.ammoBar.hidden = !me.gun;
  }
  function key(code) {
    if (!on) return false;
    if (code === 'KeyE') { const u = nearestUse(); if (u) u.act(); return true; }
    if (code === 'KeyQ') { cycle(1); return true; }
    if (code === 'KeyR') { reload(); return true; }
    const n = /^Digit([1-6])$/.exec(code); if (n) { const k = Object.keys(WEAPONS)[+n[1] - 1]; if (me.guns[k]) hold(k); return true; }
    return false;
  }
  function fireDown() { firing = true; yourShot(); }
  function fireUp() { firing = false; }
  function look(dx, dy) { if (driving || !me) return; me.yaw -= dx * .005; me.pitch = THREE.MathUtils.clamp(me.pitch - dy * .005, -1.3, 1.3); }
  return { get riding() { return rideOn?.def.id || null; }, los: (a, b) => clearLine(a, b), start, stop, update, key, fireDown, fireUp, look, use: () => key('KeyE'), cycle, get on() { return on; }, get me() { return me; }, get npcs() { return npcs; }, get cars() { return cars; }, get driving() { return driving; }, blocked, floorAt, get kit() { return kit; }, hurt };
}
void STOREY; void carMesh;
