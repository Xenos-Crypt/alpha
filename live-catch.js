// CAUGHT ALIVE (Story Mode, after the hunter's two jobs): somebody is paying for a monster that still breathes. You go out at
// night, bring one down without killing it, tie it on a sled and drag it to the hunter's cart outside the gate. The cart already
// has others on it, and one cage with nobody in it. Then nothing on screen asks you to choose; you just do something:
//   * give it to him: you are paid;
//   * untie it, or open the cages: no money, and you don't work for him any more;
//   * tell the soldier on the gate: he has been paid too. The hunter hears of it.
// Who is buying is NOT decided here: nobody in this file knows, and the hunter says so. Kept in system.event('catch').
import * as THREE from 'three';
import { nightTalk, cartTalk, guardTalk } from './story-talk.js';

export const PAY = 250, WAIT_DAYS = 1, DOWN_AT = .3, TYPE = 'snowStalker', TAKEN = 2;
export const payFor = cut => Math.round(PAY * (cut || .5) / 5) * 5;
// How much of a blow lands on something that must not die: it stops at the health it goes down at.
export const softened = (hp, dmg, maxHp) => Math.max(0, Math.min(dmg, hp - maxHp * DOWN_AT));
const CAGES = [['frostWolf', 'A frost wolf with its legs tied. It watches you and makes no sound.'], ['snowStalker', 'A snow stalker, too big for the cage. It has been in there for days.'], ['frostWolf', 'This one is asleep, or something like asleep.'], [null, 'Nobody in this one. Straw, and a coat with a 2 chalked on the back.']];
const PLAIN = {
  call: 'Bigger job. Tonight. Same place.', again: 'Last time I ask. Same place.',
  title: ['Still breathing'], detail: ['The hunter wants a monster brought back alive. Go out of the South Gate after dark, beat one down without killing it, tie it up and bring it to his cart outside the gate.'],
  freed: 'A lot of money ran off into the snow tonight. Stay away from my street.', told: 'A soldier told me a funny story about you. We are finished.',
};

export function createLiveCatch(ctx) {
  // ctx: { DOME, system, story, hunter (hunter-knows' event), makePerson, animate, makeMonster, monsterModel, removeEnemy, drop, scene, groundY, player, hp, setHp,
  //        gold, days, night, toast, message, setWaypoint, interactables, makeTex, colliders, converse }
  const D = ctx.DOME, Z = D.z + D.r, ev = () => ctx.system()?.event('catch') || null, save = () => ctx.system()?.saveEvents(), words = () => ctx.system().words('ch1.catch');
  const v = (x, z) => new THREE.Vector3(x, ctx.groundY(x, z), z), OUT = v(D.x, Z + 70), CART = v(D.x + 14, Z + 78), GUARD = v(D.x - 6, Z + 72), LAIR = { x: D.x + 25, z: Z + 190 };
  const steel = new THREE.MeshStandardMaterial({ color: 0x3b4046, metalness: .6, roughness: .5 }), wood = new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: .9 }), ropeMat = new THREE.LineBasicMaterial({ color: 0xb59a6a });
  let set = null, target = null, body = null, sled = null, busy = false, again = 0, half = false, leaving = [];
  const live = () => ['hunt', 'carry'].includes(ev()?.stage), idle = () => !busy && !!set && live();
  async function during(fn) { if (busy) return; busy = true; try { await fn(); } finally { busy = false; save(); } }
  const box = (w, h, d, m, x, y, z, to) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); to.add(b); return b; };

  // ---- the cart, the cages, the two men ----
  function build() {
    const g = new THREE.Group(); g.position.copy(CART); ctx.scene.add(g);
    box(10.4, .16, 2.2, wood, 3.3, .72, 0, g); box(2.6, .12, .12, wood, -3.1, .72, 0, g);
    for (const x of [0, 6.6]) for (const z of [-1.2, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, .12, 16), wood); w.rotation.x = Math.PI / 2; w.position.set(x, .68, z); g.add(w); }
    const held = [];
    CAGES.forEach(([type], i) => {
      const x = i * 2.4 - .3; for (const y of [.84, 2.7]) box(2.1, .08, 2, steel, x, y, 0, g);
      for (let k = 0; k <= 6; k++) for (const z of [-.98, .98]) box(.05, 1.86, .05, steel, x - 1.02 + k * .34, 1.77, z, g);
      for (let k = 1; k < 6; k++) for (const s of [-1.02, 1.02]) box(.05, 1.86, .05, steel, x + s, 1.77, -.98 + k * .33, g);
      if (type) { const h = ctx.monsterModel(type); h.root.position.set(CART.x + x + .9, CART.y + .95, CART.z); h.root.rotation.y = Math.PI / 2; lie(h, i === 1 ? .8 : 1); ctx.scene.add(h.root); held.push(h); }
      else {   // straw, and the coat
        box(1.7, .1, 1.5, new THREE.MeshStandardMaterial({ color: 0xb79a55, roughness: 1 }), x, .93, 0, g);
        const coat = box(.75, .1, .95, new THREE.MeshStandardMaterial({ color: 0x53585e, roughness: 1 }), x - .2, 1.03, .15, g); coat.rotation.set(.35, .3, 0);
        const n = new THREE.Mesh(new THREE.PlaneGeometry(.44, .44), new THREE.MeshBasicMaterial({ transparent: true, map: ctx.makeTex(64, 64, c => { c.clearRect(0, 0, 64, 64); c.fillStyle = '#f4f4ef'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(TAKEN), 32, 34); }) }));
        n.rotation.x = -Math.PI / 2; n.position.y = .06; coat.add(n);
      }
    });
    const man = (look, at, ry) => { const h = ctx.makePerson(look); h.root.position.copy(at); h.root.rotation.y = ry; if (!h.root.parent) ctx.scene.add(h.root); return h; };
    set = { g, held, boss: man({ outfit: 0x3d4a3a, hair: 0x2a2520, pants: 0x2c332b }, HUNTER.pos, 0), guard: man({ outfit: 0x5b6470, hair: 0x20242a, pants: 0x3b4149 }, GUARD, 0) };
    if (ev().freed) emptied();
    ctx.colliders.push(set.wall = { minX: CART.x - 1.8, maxX: CART.x + 8.5, minZ: CART.z - 1.15, maxZ: CART.z + 1.15 });
    ctx.story().escorted = true;   // (no other beasts come: this night has its own)
  }
  function lie(h, scale = 1) { h.root.scale.setScalar(scale); h.rig.rotation.x = -Math.PI / 2; h.rig.position.y = .3; }
  function emptied() { for (const h of set.held) ctx.drop(h.root); set.held = []; }
  function clear() {
    if (set) { const w = ctx.colliders.indexOf(set.wall); if (w >= 0) ctx.colliders.splice(w, 1); emptied(); ctx.drop(set.g); ctx.drop(set.boss.root); ctx.drop(set.guard.root); set = null; ctx.story().escorted = false; }
    if (target) ctx.removeEnemy(target); target = null; dropBody(); for (const l of leaving) ctx.drop(l.h.root); leaving = [];
  }
  function dropBody() { if (body) ctx.drop(body.root); if (sled) { ctx.drop(sled.g); ctx.drop(sled.rope); } body = sled = null; }
  function spawn() { target = ctx.makeMonster(TYPE, 1, new THREE.Vector3(LAIR.x, 0, LAIR.z)); if (!target) return; target.maxHp = target.hp = 120; target.noGold = true; target.down = false; }
  function tie(x, z) {   // on the sled behind you
    const g = new THREE.Group(); for (const s of [-.5, .5]) box(.1, .12, 2.9, wood, s, .1, 0, g); for (let i = -2; i < 3; i++) box(1.2, .06, .3, wood, 0, .2, i * .6, g);
    for (const [y, z] of [[.68, -.3], [.5, .55]]) box(1.05, .05, .08, new THREE.MeshStandardMaterial({ color: 0xb59a6a }), 0, y, z, g);
    g.position.copy(v(x, z)); ctx.scene.add(g);
    if (!body) body = ctx.monsterModel(TYPE); ctx.scene.remove(body.root); lie(body, .85); body.root.position.set(0, .12, 1.1); body.root.rotation.set(0, 0, 0); g.add(body.root);
    const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([g.position, g.position]), ropeMat); rope.frustumCulled = false; ctx.scene.add(rope); sled = { g, rope };
  }
  function run(h, from) { h.rig.rotation.x = 0; h.rig.position.y = 0; h.root.scale.setScalar(1); h.root.position.y = ctx.groundY(h.root.position.x, h.root.position.z); leaving.push({ h, t: 9, a: Math.atan2(h.root.position.x - from.x, Math.abs(h.root.position.z - from.z) + 6) }); }

  // ---- how it ends ----
  function finish(outcome, note) {
    const e = ev(); Object.assign(e, { stage: 'done', outcome, doneDay: ctx.days() }); ctx.system().endEvent('catch.go', outcome === 'delivered'); ctx.system().note('choice', 'the monster caught alive: ' + note);
    if (outcome !== 'refused') ctx.setWaypoint({ name: 'The South Gate', x: OUT.x, z: OUT.z }); save();
  }
  function letGo(all) {
    if (all) { for (const h of set.held) run(h, ctx.player()); set.held = []; }
    if (sled) { const h = body, q = sled.g.position; sled.g.remove(h.root); ctx.scene.add(h.root); h.root.position.copy(q); body = null; dropBody(); run(h, ctx.player()); }
    if (target) { ctx.removeEnemy(target); target = null; if (body) { run(body, ctx.player()); body = null; } }
    ev().freed = !!all; finish('freed', all ? 'opened every cage' : 'let it go');
    ctx.toast(all ? 'The locks are only pins. One by one they drop into the snow, stand up, and go. Behind you the hunter is shouting.' : 'It lies there after the rope comes off. Then it gets up, looks at you, and goes.');
  }

  // ---- things you can walk up to ----
  const spot = (pos, r, label, on, action) => { const it = { pos, get r() { return on() ? r : 0; }, get label() { return typeof label === 'function' ? label() : label; }, action: () => { if (on()) action(); } }; ctx.interactables.push(it); return it; };
  const HUNTER = { pos: v(CART.x - 4.6, CART.z + 1.2) };
  spot(new THREE.Vector3(D.x - 8, .2, Z - 24), 4, 'Go out (the guard looks the other way)', () => !busy && ['ready', 'hunt', 'carry'].includes(ev()?.stage) && !ctx.story().T.outside, () => {
    const e = ev(); ctx.night(); if (e.stage === 'ready') e.stage = 'hunt'; save();
    ctx.story().goOut(new THREE.Vector3(OUT.x + 3, OUT.y, OUT.z + 6), 'The guard is suddenly very busy with his boots. Outside, the hunter stands beside a cart.');
    if (e.stage === 'hunt') ctx.setWaypoint({ name: 'Fresh tracks', x: LAIR.x, z: LAIR.z }); });
  spot(HUNTER.pos, 3, 'Talk to the hunter', idle, () => during(async () => {
    const w = await words(), t = cartTalk({ carrying: ev().stage === 'carry', say: w?.cart }); if (await ctx.converse('The hunter', t.reply, t.open) !== 'deliver') return;
    const e = ev(); if (body) { set.held.push(body); sled.g.remove(body.root); ctx.scene.add(body.root); body.root.position.set(CART.x - 3.2, CART.y + .85, CART.z); body.root.rotation.y = Math.PI / 2; body = null; } dropBody();
    ctx.gold(e.pay); finish('delivered', 'handed it over' + (e.coat ? ', after seeing the empty cage' : '')); ctx.toast(`${e.pay} gold.`); }));
  spot(GUARD, 3, 'Talk to the soldier', idle, () => during(async () => {
    const w = await words(), t = guardTalk({ say: w?.guard }), had = !!sled; if (await ctx.converse('The soldier', t.reply, t.open) !== 'told') return;
    dropBody(); if (target) ctx.removeEnemy(target); target = null; finish('told', 'told the soldier on the gate, who was paid too'); ctx.toast(had ? 'The hunter takes the rope out of your hand. "You could have been useful."' : 'The hunter looks at you across the snow. "You could have been useful."'); }));
  CAGES.forEach(([type, text], i) => spot(v(CART.x + i * 2.4 - .3, CART.z + 1.9), 1.5, 'Look in the cage', () => idle(), () => { ctx.toast(text); if (!type) { ev().coat = true; save(); } }));
  spot(v(CART.x + 3.2, CART.z - 2), 2.2, 'Pull the pins out of the cages', idle, () => letGo(true));
  const DOWN = spot(new THREE.Vector3(), 3, 'Tie it up', () => !busy && ev()?.stage === 'hunt' && !!body, () => { const p = body.root.position; tie(p.x, p.z); ev().stage = 'carry'; half = false; save(); ctx.toast('It is heavier than it looked. The rope bites into your hands.'); ctx.setWaypoint({ name: 'The hunter\'s cart', x: CART.x, z: CART.z }); });
  const SLED = spot(new THREE.Vector3(), 2.8, 'Untie it and let it go', () => !busy && ev()?.stage === 'carry' && !!sled && Math.hypot(sled.g.position.x - HUNTER.pos.x, sled.g.position.z - HUNTER.pos.z) > 5, () => letGo(false));

  return {
    get stage() { return ev()?.stage || null; }, get target() { return target; },
    get away() { const e = ev(); return !!e && (live() || ['freed', 'told'].includes(e.outcome)); },   // not on his street: he is at the cart, or finished with you
    // the hunter on his street, with nothing else to say: true if this is what he wants to talk about
    meet() {
      const s = ev()?.stage; if (!['call', 'again'].includes(s)) return false;
      during(async () => {
        const e = ev(), w = await words(), t = nightTalk({ pay: payFor(ctx.hunter()?.cut), again: s === 'again', say: w?.say }), end = await ctx.converse('The hunter', t.reply, t.open) || 'later';
        if (end === 'works') { e.stage = 'ready'; e.pay = t.pay; ctx.system().endEvent('catch.meet', true); ctx.system().addEvent({ id: 'catch.go', title: w?.title || PLAIN.title[0], detail: w?.detail || PLAIN.detail[0], place: 'outside the dome', xp: 200 }); ctx.setWaypoint({ name: 'The South Gate', x: D.x - 8, z: Z - 24 }); }
        else if (end === 'refused' || s === 'again') { ctx.system().endEvent('catch.meet', true); finish('refused', 'said no'); }
        else { e.stage = 'thinking'; e.day = ctx.days(); }
      });
      return true;
    },
    // a blow on the one that has to live: it goes down instead of dying
    soften(x, dmg) { if (!target || x !== target) return dmg; const d = softened(x.hp, dmg, x.maxHp); if (x.hp - d <= x.maxHp * DOWN_AT + .01) x.down = true; return d; },
    // its last blow on you: it leaves you in the snow (like the escort job, this never costs a life)
    spare(dmg) { if (!target?.alive || ev()?.stage !== 'hunt' || ctx.hp() - dmg > 1) return false; ctx.setHp(8); target.gone = true; ctx.toast('You come round with snow in your mouth. It has gone back to where you found it.'); return true; },
    update(dt) {
      const sys = ctx.system(); if (!sys?.ready?.()) { if (set) clear(); return; }
      for (const l of [...leaving]) { const q = l.h.root.position; q.x += Math.sin(l.a) * 6 * dt; q.z += Math.cos(l.a) * 6 * dt; q.y = ctx.groundY(q.x, q.z); l.h.root.rotation.y = l.a; ctx.animate(l.h, true, true, dt); if ((l.t -= dt) <= 0) { ctx.drop(l.h.root); leaving.splice(leaving.indexOf(l), 1); } }
      if (busy) return;
      const e = ev(), hunter = ctx.hunter(), today = ctx.days(), p = ctx.player(), T = ctx.story().T;
      if (hunter?.stage !== 'done' && !e.stage) return;
      const call = stage => during(async () => { const w = await words(); e.stage = stage; ctx.message(w?.[stage] || PLAIN[stage]); if (stage === 'call') sys.addEvent({ id: 'catch.meet', title: w?.meetTitle || 'A bigger job', detail: w?.meetDetail || 'The hunter is waiting on your street in Cinder Row.', place: 'Cinder Row', xp: 30 }); });
      if (!e.stage) { hunter.doneDay ??= today; if (today - hunter.doneDay >= WAIT_DAYS) call('call'); return; }
      if (e.stage === 'thinking') { if (today - e.day >= WAIT_DAYS) call('again'); return; }
      const out = Math.hypot(p.x - D.x, p.z - D.z) > D.r + 20 && Math.hypot(p.x - OUT.x, p.z - OUT.z) < 1500;
      if (e.stage === 'done') {
        if (set && (!out || !T.outside)) clear();
        if (!set && !e.heard && ['freed', 'told'].includes(e.outcome) && today - e.doneDay >= .2) during(async () => { const w = await words(); e.heard = true; ctx.message(w?.[e.outcome] || PLAIN[e.outcome]); });
        return;
      }
      if (!live()) return;
      if (!set) { if (out) { T.outside = true; build(); if (e.stage === 'carry') tie(p.x, p.z + 2); } return; }   // (also how a saved game picks it up again)
      if (!out || !T.outside) return clear();   // back inside: it waits for you where it was
      if (e.stage === 'hunt') {
        if (target?.gone) { ctx.removeEnemy(target); target = null; again = 6; }
        else if (target?.down && target.alive) { const q = target.root.position, ry = target.root.rotation.y; body = ctx.monsterModel(TYPE); body.root.position.copy(v(q.x, q.z)); body.root.rotation.y = ry; lie(body, 1); ctx.scene.add(body.root); DOWN.pos.copy(body.root.position); ctx.removeEnemy(target); target = null; ctx.toast('It goes down and stays down. It is still breathing.'); }
        else if (target && !target.alive) { ctx.removeEnemy(target); target = null; again = 6; ctx.toast('That one is dead. He wants one that breathes. There will be another.'); }
        else if (!target && !body && (again -= dt) <= 0) spawn();
      } else if (sled) {
        const q = sled.g.position, dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz); if (d > 60) q.copy(v(p.x, p.z + 3)); else if (d > 3.2) { q.x += dx / d * (d - 3.2); q.z += dz / d * (d - 3.2); sled.g.rotation.y = Math.atan2(dx, dz); } q.y = ctx.groundY(q.x, q.z);
        const r = sled.rope.geometry.attributes.position; r.setXYZ(0, p.x, p.y + .9, p.z); r.setXYZ(1, q.x + Math.sin(sled.g.rotation.y) * 1.4, q.y + .2, q.z + Math.cos(sled.g.rotation.y) * 1.4); r.needsUpdate = true; SLED.pos.copy(q);
        if (!half && Math.hypot(p.x - CART.x, p.z - CART.z) < 60) { half = true; ctx.toast('Behind you it has stopped pulling at the rope. It is only looking at you.'); }
      }
      ctx.animate(set.boss, false, false, dt); ctx.animate(set.guard, false, false, dt);
    },
  };
}
