// THE ESCORT JOB (Story Mode, after the opening): a paid walk outside the dome with a hunting party. You sign on at
// the South Gate, walk out with a crew, wolves hit the column and the hunters leave. Who lives, and who saw what you can do, comes
// from what you do, not from a menu:
//   * stay and fight the wolves off the one beside you (number eight): he lives;
//   * use the Blood power near him: he saw it;
//   * run for the gate: whether he makes it depends on how badly he is hurt by then;
//   * lose: the wolves leave you for dead and take him. This job never costs you a whole life (a Story Mode death
//     does, and the player can't turn this event down for good).
// The outcome is kept in the System's save (system.event('job')) for later events to read.
//
// The story's own words are NOT here: they come from the locked story table (nodes ch1.job.*), like every scene. The
// plain lines below are only what shows if the table has none.
import * as THREE from 'three';
import { payTalk } from './story-talk.js';

export const CREW = 9, YOU = 7, FRIEND = 8, TAKEN = 2;   // the numbers on their backs
export const WOLVES = 3, PAY = 40, PAY_LATER = 60, ASK_AGAIN_DAYS = 2;
const MARCH = 75;            // metres walked out from the gate before the attack
const FRIEND_HP = 100, BITE = 1.7;   // health he loses a second to each wolf on him

// Left outside with wolves on him when you got back in: he only makes it if he wasn't badly hurt.
export const survivesAlone = hp => hp > FRIEND_HP / 2;
// What you walk away with. Arguing works only if someone stands there and backs you up.
export function wages(pay, answer, backedUp) {
  if (answer === 'hit') return 0;
  return answer === 'argue' && backedUp ? pay : Math.floor(pay / 2);
}

const PLAIN = {
  gate: ['The gate', ['You are one of nine. Someone chalks a number on your back: seven.']],
  out: ['Outside', ['The hunters walk in the middle. You walk on the outside.']],
  attack: ['The attack', ['Wolves. Number two is gone. The hunters are running for the gate.']],
  saw: ['Afterwards', ['Number eight saw what you did. He says he will keep it to himself.']],
  alone: ['Afterwards', ['The wolves are dead. Number eight is still on his feet.']],
  lost: ['Afterwards', ['The wolves are dead. Number eight is too.']],
  down: ['Left for dead', ['You come round in the snow. The wolves are gone, and so is number eight.']],
  ran: ['The gate', ['You make it back inside. Number eight is not behind you.']],
  limped: ['The gate', ['You make it back inside. A minute later number eight limps in after you.']],
  pay: ['Your pay', ['The hunter counts half of what you were promised into your hand. "Gate fee."']],
};

export function createShieldJob(ctx) {
  // ctx: { scene, system, story, DOME, makePerson, animate, makeMonster, removeEnemy, groundY, player, hp, setHp, gold,
  //        raiseWanted, dawn, days, converse, toast, message, setWaypoint, interactables, makeTex, inCar }
  const D = ctx.DOME, ev = () => ctx.system()?.event('job') || null, save = () => ctx.system()?.saveEvents();
  const IN = { x: D.x + 6, z: D.z + D.r - 24 };         // where they muster, just inside the South Gate (angle 0 is +z)
  const at = (x, r) => ({ x: D.x + x, z: D.z + r });    // out there: x across the column, r metres from the dome's centre
  const START = D.r + 72;
  let crew = [], wolves = [], busy = false, checkT = 0, walked = 0;

  // ---- people ----
  const numberTex = n => ctx.makeTex(64, 64, g => { g.clearRect(0, 0, 64, 64); g.fillStyle = '#f4f4ef'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 32, 34); });
  function person(n, pos, hunter) {
    const h = ctx.makePerson(hunter ? { outfit: 0x3d4a3a, hair: 0x2a2520, pants: 0x2c332b } : { outfit: [0x4a4038, 0x53585e, 0x5a4a3a, 0x3f4750][n % 4], hair: 0x1d1712, pants: 0x2b2f36 });
    if (!hunter) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: numberTex(n), transparent: true })); t.position.set(0, 1.28, -0.24); t.rotation.y = Math.PI; h.root.add(t); }
    h.root.position.set(pos.x, ctx.groundY(pos.x, pos.z), pos.z); ctx.scene.add(h.root);
    const p = { h, n, hunter, gone: false }; crew.push(p); return p;
  }
  function clear() {
    if (badge) badge.s.visible = false;
    for (const p of crew) ctx.scene.remove(p.h.root); crew = [];
    for (const w of wolves) ctx.removeEnemy(w); wolves = [];
  }
  const friend = () => crew.find(p => p.n === FRIEND && !p.hunter);
  // Number eight is marked: a badge over his head (his number, and how he is) that shows through anything, so you can find him
  // among the wolves and see how he is doing. The quest says it too, and you are told when he is getting badly hurt.
  const badge = (() => {
    const cv = typeof document !== 'undefined' ? document.createElement('canvas') : null; if (!cv) return null; cv.width = 128; cv.height = 96;
    const tex = new THREE.CanvasTexture(cv), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    s.scale.set(1.3, 0.975, 1); s.renderOrder = 999; s.visible = false; ctx.scene.add(s); let shown = -1;
    return { s, draw(hp) {
      const k = Math.max(0, Math.ceil(hp)); if (k === shown) return; shown = k; const g = cv.getContext('2d'); g.clearRect(0, 0, 128, 96);
      g.fillStyle = 'rgba(12,16,22,.78)'; g.beginPath(); g.roundRect?.(14, 2, 100, 92, 14); g.fill?.();
      g.fillStyle = '#ffd34d'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('8', 64, 38);
      g.fillStyle = '#3a2224'; g.fillRect(24, 70, 80, 12); g.fillStyle = k > 60 ? '#4cd964' : k > 30 ? '#ffb020' : '#ff3b30'; g.fillRect(24, 70, 80 * k / FRIEND_HP, 12);
      tex.needsUpdate = true; } };
  })();
  let warned = FRIEND_HP;
  const howIs = hp => hp <= 0 ? 'He is dead.' : hp > 60 ? `He is holding on (${Math.ceil(hp)}%).` : hp > 30 ? `He is hurt (${Math.ceil(hp)}%).` : `He is badly hurt (${Math.ceil(hp)}%). Get the wolves off him now.`;
  function showFriend(e) {
    const f = friend(), on = !!badge && !!f && !f.dead && !f.gone && ['march', 'fight', 'home'].includes(e.stage);
    if (badge) badge.s.visible = on; if (!on) return;
    const q = f.h.root.position; badge.s.position.set(q.x, q.y + 2.45, q.z); badge.draw(e.friendHp ?? FRIEND_HP);
    if (e.stage !== 'fight') return;
    for (const t of [60, 30]) if (e.friendHp <= t && warned > t) { warned = t; ctx.toast(`◆ [SYSTEM] Number eight is ${t === 60 ? 'hurt' : 'badly hurt'} (${Math.ceil(e.friendHp)}%). ${t === 60 ? 'The wolves are on him.' : 'Get them off him!'}`); }
    ctx.system().noteEvent?.('job.eight', `Number eight is marked 8 above his head. ${howIs(e.friendHp)}`);
  }
  function go(p, to, speed, dt) {
    const q = p.h.root.position, dx = to.x - q.x, dz = to.z - q.z, d = Math.hypot(dx, dz), step = Math.min(d, speed * dt), moving = d > 0.4;
    if (moving) { q.x += dx / d * step; q.z += dz / d * step; q.y = ctx.groundY(q.x, q.z); p.h.root.rotation.y = Math.atan2(dx, dz); }
    ctx.animate(p.h, moving, speed > 3, dt);
    return d;
  }
  // the column: three hunters in the middle, the numbered ones round the outside, you in the gap at seven
  const RING = { 1: [-4, 5], 2: [4.5, 3], 3: [-5, 0], 4: [0, 7], 5: [-4, -5], 6: [4, -5], 8: [6.2, -1.5], 9: [0, -7] };
  const place = p => p.hunter ? [(p.n - 1) * 1.8, p.n === 1 ? 1.5 : 0] : RING[p.n];

  function muster() {   // standing in line at the gate, waiting
    clear();
    for (let n = 1; n <= CREW; n++) if (n !== YOU) { const p = person(n, { x: IN.x - 8 + n * 1.5, z: IN.z }); p.h.root.rotation.y = Math.PI; }
    const boss = person(1, { x: IN.x, z: IN.z - 3.5 }, true); boss.h.root.rotation.y = 0;
  }
  function column(r) {
    clear();
    for (let n = 1; n <= CREW; n++) if (n !== YOU && !(ev().stage !== 'march' && n === TAKEN)) { const [x, z] = RING[n]; person(n, at(x, r + z)); }
    for (let n = 0; n < 3; n++) { const p = { n, hunter: true }, [x, z] = place(p); person(n, at(x, r + z), true); }
  }

  // ---- the story's words ----
  const tell = (key, buttons) => ctx.system().tell('ch1.job.' + key, { title: PLAIN[key][0], pages: PLAIN[key][1] }, buttons);
  async function during(fn) { if (busy) return; busy = true; try { await fn(); } finally { busy = false; save(); } }

  // ---- the offer ----
  async function offer() {
    const e = ev(); e.stage = 'offered'; e.pay = PAY; e.day = ctx.days(); e.asked = 1; save();
    const w = await ctx.system().words('ch1.job');
    ctx.message(w?.message || `Escort work outside the dome. ${PAY} gold a head. South Gate.`);
    ctx.system().addEvent({ id: 'job.go', title: w?.title || 'Escort work', detail: w?.detail || `${PAY} gold to walk outside the dome with a hunting party. Sign on at the South Gate.`, place: 'the South Gate', xp: 60 });
    ctx.setWaypoint({ name: 'The South Gate', x: IN.x, z: IN.z });
  }
  async function askAgain() {
    const e = ev(); e.asked = 2; e.pay = PAY_LATER; save();
    const w = await ctx.system().words('ch1.job');
    ctx.message(w?.again || `Still short of people. ${PAY_LATER} gold now. South Gate.`);
  }

  // ---- out through the gate ----
  const signOn = { pos: new THREE.Vector3(IN.x, 0.2, IN.z - 2), get r() { return ev()?.stage === 'offered' && !busy && crew.length ? 4 : 0; },
    get label() { return this.r ? `Sign on and leave at dawn (${ev().pay} gold)` : ''; },
    action: () => { if (signOn.r) during(async () => {
      const e = ev(); await tell('gate');
      ctx.dawn(); Object.assign(e, { stage: 'march', friendHp: FRIEND_HP, wolves: WOLVES, saw: false, blood: false }); walked = 0;
      ctx.story().escorted = true;
      const to = at(...[RING[FRIEND][0], START - 4]); ctx.story().goOut(new THREE.Vector3(to.x, ctx.groundY(to.x, to.z), to.z), null);
      column(START);
      await new Promise(r => setTimeout(r, 900));   // (the fade of the walk through the gate)
      await tell('out');
      ctx.toast('Stay with the column.');
    }); } };
  ctx.interactables.push(signOn);

  // ---- the attack ----
  function wolfAt(x, z, onHim) { const w = ctx.makeMonster('frostWolf', 1, new THREE.Vector3(x, 0, z)); if (!w) return; w.maxHp = w.hp = 45; w.mauling = onHim; w.noGold = true; wolves.push(w); }
  function pack(n) { const f = friend()?.h.root.position || ctx.player(); for (let i = 0; i < n; i++) { const a = i * 2.1 + 0.6; wolfAt(f.x + Math.sin(a) * 2.2, f.z + Math.cos(a) * 2.2, !!friend()); } }
  function attack() { during(async () => {
    const e = ev(); e.stage = 'fight';
    const two = crew.find(p => p.n === TAKEN && !p.hunter); if (two) { two.gone = true; ctx.scene.remove(two.h.root); }
    await tell('attack');
    pack(WOLVES);
    ctx.system().addEvent({ id: 'job.live', title: 'Survive', detail: 'Kill the wolves, or get back to the gate.', place: 'outside the dome', xp: 80 });
    ctx.system().addEvent({ id: 'job.eight', title: 'Keep number eight alive', detail: 'Optional. The wolves are on him, not on you. He is marked 8 above his head.', place: 'outside the dome', xp: 80 });
    warned = FRIEND_HP; const f = friend(); if (f) ctx.setWaypoint?.({ name: 'Number eight', x: f.h.root.position.x, z: f.h.root.position.z });
  }); }
  function loseFriend() { const e = ev(), f = friend(); e.friendHp = 0; if (badge) badge.s.visible = false; if (f) { f.dead = true; f.h.rig.rotation.x = -Math.PI / 2; f.h.rig.position.y = 0.25; } for (const w of wolves) w.mauling = false; ctx.toast('Number eight has stopped moving.');
    ctx.system().endEvent('job.eight', false, 'The wolves killed number eight.'); }   // (the quest is lost the moment he dies, not when the last wolf does)
  function won() { during(async () => {
    const e = ev(), alive = e.friendHp > 0; e.stage = 'home'; e.wolves = 0; e.saw = e.blood && alive;
    ctx.system().endEvent('job.live', true);
    await tell(alive ? (e.saw ? 'saw' : 'alone') : 'lost');
    ctx.system().endEvent('job.eight', alive, 'The wolves killed number eight.');   // (after the story's page, so the notice isn't hidden behind it)
    ctx.toast('Get back to the gate.'); ctx.setWaypoint({ name: 'The South Gate', x: D.x, z: D.z + D.r + 70 });
  }); }
  function lost() { during(async () => {
    const e = ev(); e.stage = 'home'; e.friendHp = 0; e.saw = false; e.wolves = 0; e.down = true;
    for (const w of wolves) ctx.removeEnemy(w); wolves = [];
    const f = friend(); if (f) { f.gone = true; ctx.scene.remove(f.h.root); }
    ctx.system().endEvent('job.live', false, 'The wolves beat you.');
    await tell('down');
    ctx.system().endEvent('job.eight', false, 'The wolves took number eight.');
    ctx.toast('Get back to the gate.'); ctx.setWaypoint({ name: 'The South Gate', x: D.x, z: D.z + D.r + 70 });
  }); }

  // ---- back inside ----
  function backInside() { during(async () => {
    const e = ev(); ctx.story().escorted = false;
    if (e.stage === 'march') { e.stage = 'offered'; clear(); return ctx.toast('You turn back before the column has gone anywhere. Nobody pays you for that.'); }
    if (e.stage === 'fight') {   // you ran
      const alive = e.friendHp > 0 && survivesAlone(e.friendHp); e.ran = true; e.saw = e.blood && alive; if (!alive) e.friendHp = 0;
      ctx.system().endEvent('job.live', true);
      await tell(alive ? 'limped' : 'ran');
      ctx.system().endEvent('job.eight', alive, 'You ran, and number eight did not make it back.');
    }
    clear(); e.stage = 'pay'; save(); await payday();
  }); }
  async function payday() {
    const e = ev(), alive = e.friendHp > 0, half = Math.floor(e.pay / 2);
    const w = await ctx.system().words('ch1.job.pay'), t = payTalk({ backedUp: alive, say: w?.say, open: (w?.pages || PLAIN.pay[1]).join('\n\n') });
    e.answer = await ctx.converse('The hunter', t.reply, t.open) || 'take'; e.paid = wages(e.pay, e.answer, alive); e.stage = 'done'; e.friend = alive ? 'alive' : 'dead'; e.doneDay = ctx.days();
    ctx.gold(e.paid);
    ctx.system().endEvent('job.go', true);
    if (e.answer === 'hit') { ctx.raiseWanted(60); ctx.toast('You put him on the ground. The soldiers at the gate saw it. No pay.'); }
    else if (e.answer === 'argue') ctx.toast(alive ? `He pays the full ${e.paid} gold.` : `Nobody backs you up. ${e.paid} gold, and a shove.`);
    else ctx.toast(`${e.paid} gold.`);
    ctx.system().note('choice', `escort job: number eight ${e.friend}, ${e.saw ? 'saw the power' : 'saw nothing'}, ${e.ran ? 'ran' : e.down ? 'left for dead' : 'fought'}, pay: ${e.answer}`);
  }

  // Continuing a saved game in the middle of it: the same people, the same wolves, where you are.
  function restore(e) {
    const p = ctx.player(), r = Math.max(START, p.z - D.z); walked = Math.max(0, r - START);
    ctx.story().escorted = true; ctx.story().T.outside = true;
    column(r);
    if (e.stage === 'fight') { crew.filter(c => c.hunter).forEach(c => { c.gone = true; ctx.scene.remove(c.h.root); }); if (e.friendHp > 0) pack(e.wolves || 1); else { loseFriend(); pack(e.wolves || 1); } }
    if (e.stage === 'home') for (const c of crew) if (c.n !== FRIEND || c.hunter || e.friendHp <= 0) { c.gone = true; ctx.scene.remove(c.h.root); }
  }

  return {
    get stage() { return ev()?.stage || null; }, crew: () => crew, wolves: () => wolves,
    // you used the Blood power: anyone close enough sees it
    bloodUsed() { const e = ev(); if (e?.stage !== 'fight') return; e.used = true; if (e.friendHp <= 0) return; const f = friend()?.h.root.position, p = ctx.player(); if (f && Math.hypot(f.x - p.x, f.z - p.z) < 30) e.blood = true; },
    // a wolf's bite that would kill you: they leave you for dead instead
    spare(dmg) { const e = ev(); if (e?.stage !== 'fight' || ctx.hp() - dmg > 1) return false; ctx.setHp(8); lost(); return true; },
    update(dt) {
      const sys = ctx.system(); if (!sys?.ready?.()) { if (crew.length || wolves.length) clear(); return; }
      if (busy) return;
      const e = ev(), p = ctx.player(), T = ctx.story().T;
      if (!e.stage) { if ((checkT += dt) > 20) { checkT = 0; during(offer); } return; }
      if (e.stage === 'done') return;
      if (e.stage === 'pay') return void during(payday);   // (reloaded with the hunter still holding your money)
      if (e.stage === 'offered') {
        if (e.asked < 2 && ctx.days() - e.day >= ASK_AGAIN_DAYS) during(askAgain);
        const near = Math.hypot(p.x - IN.x, p.z - IN.z) < 160;
        if (near && !crew.length) muster(); else if (!near && crew.length) clear();
        for (const c of crew) ctx.animate(c.h, false, false, dt);
        return;
      }
      if (!crew.length) { if (p.z - D.z > D.r) restore(e); else { T.outside = false; return backInside(); } }
      if (!T.outside) return backInside();
      const f = friend(); showFriend(e);
      if (e.stage === 'march') {
        // they walk at your pace: the column waits if you drop behind
        const ahead = p.z - D.z - START; if (walked - ahead < 8) walked += 2 * dt;
        for (const c of crew) { const [x, z] = place(c); go(c, at(x, START + walked + z), 2.6, dt); }
        if (walked >= MARCH) attack();
        return;
      }
      // the hunters and the rest run for the gate and don't look back
      for (const c of crew) if (!c.gone && c !== f) { if (go(c, at(0, D.r + 60), 6.5, dt) < 3) { c.gone = true; ctx.scene.remove(c.h.root); } }
      if (e.stage === 'fight') {
        const alive = wolves.filter(w => w.alive); e.wolves = alive.length;
        for (const w of alive) {
          const q = w.root.position;
          if (w.mauling && (w.hp < w.maxHp || Math.hypot(q.x - p.x, q.z - p.z) < 2.2)) w.mauling = false;   // you hit it, or got in its face: it turns on you
          else if (!w.mauling && e.friendHp > 0 && Math.hypot(q.x - p.x, q.z - p.z) > 18) w.mauling = true;   // you backed off: it goes back to him
          if (w.mauling && f) {
            const t = f.h.root.position, dx = t.x - q.x, dz = t.z - q.z, d = Math.hypot(dx, dz) || 1, close = d < 1.9;
            if (!close) { q.x += dx / d * 5 * dt; q.z += dz / d * 5 * dt; q.y = ctx.groundY(q.x, q.z); }
            w.root.rotation.y = Math.atan2(dx, dz); ctx.animate(w.h, !close, true, dt, close ? 'punchR' : null);
            if (close && e.friendHp > 0) { e.friendHp -= BITE * dt; if (e.friendHp <= 0) loseFriend(); }
          }
        }
        if (f && !f.dead) ctx.animate(f.h, false, false, dt, 'block');
        if (wolves.length && !alive.length) won();
      } else if (f && !f.gone && !f.dead) {   // on the way home he keeps beside you
        const s = Math.sign(p.x - f.h.root.position.x) || 1, to = { x: p.x - s * 1.6, z: p.z }; if (Math.hypot(to.x - f.h.root.position.x, to.z - f.h.root.position.z) > 1.2) go(f, to, 5.5, dt); else ctx.animate(f.h, false, false, dt);
      }
    },
  };
}
