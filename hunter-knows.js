// THE HUNTER WHO KNOWS (Story Mode, the day after the escort job): the one who paid you went back for the wolves and saw
// how they died. He waits near your flat. You talk in your own words (story-talk.js) and how it goes is up to you:
//   * agree: you work for him, for the share you talked him into;
//   * put it off: he waits one more day;
//   * refuse: he comes back the next day with his fists;
//   * fight him: win, and you name the share (70%); lose, and he does (30%). It never costs a life: he wants you alive.
// Then he sends you past the wall, and pays when you come back. What he knows depends on what you did out there: whether you
// used the power (shield-job.js keeps that). He never says what the power is, because he doesn't know. Kept in system.event('hunter').
import * as THREE from 'three';
import { dealTalk } from './story-talk.js';

export const HUNTER_SPOT = { x: 684, z: 497.6 }, WAIT_DAYS = 1;   // the main lane, the other side of your tenement from the bully
export const TASKS = [{ type: 'frostWolf', n: 3, pay: 60, name: 'Three wolves' }, { type: 'frostWolf', n: 5, pay: 100, name: 'Five wolves' }];
export const share = (task, cut) => Math.round(TASKS[task].pay * cut);
const PLAIN = {
  call: 'Seven. We need to talk. I am on your street.', again: 'Tomorrow came. Same place.', enemy: 'You should have said yes.',
  next: ['"Good." He weighs the pelts in one hand. "Five next time."'], last: ['"Good." For the first time he looks almost pleased. "Rest. The next one is bigger, and I need to find out who is buying."'],
  wait: ['"You are not done. Come back when you are."'], done: ['"Not yet. I will find you."'], off: ['"Go on, then."'],
};

export function createHunterKnows(ctx) {
  // ctx: { DOME, system, story, makePerson, makeEnemy, scene, groundY, player, gold, days, toast, message, setWaypoint, interactables, converse, next (the job after these: live-catch.js) }
  const D = ctx.DOME, ev = () => ctx.system()?.event('hunter') || null, job = () => ctx.system()?.event('job') || {}, save = () => ctx.system()?.saveEvents();
  const h = ctx.makePerson({ outfit: 0x3d4a3a, hair: 0x2a2520, pants: 0x2c332b }), spot = new THREE.Vector3(HUNTER_SPOT.x, ctx.groundY(HUNTER_SPOT.x, HUNTER_SPOT.z), HUNTER_SPOT.z);
  h.root.position.copy(spot); if (!h.root.parent) ctx.scene.add(h.root);
  const fists = {   // the fight is the game's own street fighter (main.js updateFighter), with his temper kept here
    provoked() { if (e.calm) { e.calm = false; } }, spare() { e.calm = true; e.ai.state = 'idle'; settle(false); }, knockedOut() { e.calm = true; settle(true); } };
  const e = ctx.makeEnemy({ kind: 'fighter', bully: fists, calm: true, whoName: 'the hunter', h, root: h.root, radius: 0.45, height: 2, maxHp: 160, hitScale: 0.7, hidden: true, spot: spot.clone(), flashMats: h.flashMats, ai: { state: 'idle', t: 0, combo: 0, cd: 1.2, dashCd: 3, hitDone: false } });
  h.root.visible = false;
  let busy = false, hold = 0;
  async function during(fn) { if (busy) return; busy = true; try { await fn(); } finally { busy = false; save(); } }
  const words = () => ctx.system().words('ch1.hunter');
  const about = () => ({ knows: !!(job().used || job().blood || job().saw), friendAlive: job().friend === 'alive' });

  function start(cut, how) {
    const s = ev(); Object.assign(s, { stage: 'works', cut, how, task: 0, got: 0 }); hold = 4;
    ctx.system().note('choice', `the hunter who found out: ${how}, works for him at ${Math.round(cut * 100)}%`); save();   // (the quest comes a few seconds later, so his last words can be read: see update)
  }
  function newTask() {
    const s = ev(), T = TASKS[s.task]; s.given = s.task;
    ctx.system().endEvent('hunter.meet', true);
    ctx.system().addEvent({ id: 'hunter.task' + s.task, title: T.name, detail: `Kill ${T.n} frost wolves outside the dome, then go back to the hunter in Cinder Row. Your share: ${share(s.task, s.cut)} gold. The guards at the South Gate will let you out.`, place: 'outside the dome', xp: 80 + 60 * s.task });
    ctx.setWaypoint({ name: 'The South Gate', x: GATE.pos.x, z: GATE.pos.z });
  }
  function settle(won) {   // the fight is over
    const s = ev(); if (!s.stage || s.stage === 'done') return;
    if (s.stage === 'works') { s.cut = won ? Math.max(s.cut, .7) : Math.min(s.cut, .3); ctx.toast(won ? '"Enough! Seventy. Seventy to you."' : '"Thirty, from now on. You did that."'); return save(); }
    ctx.toast(won ? 'He spits red and laughs. "Seventy to you, then. You will need me to sell it."' : '"Stay down." He crouches beside you. "Thirty to you. And you start now."');
    start(won ? .7 : .3, won ? 'beat him' : 'was beaten by him');
  }
  const meet = again => during(async () => {
    const s = ev(), w = await words(), t = dealTalk({ ...about(), again, say: w?.say });
    const end = await ctx.converse('The hunter', t.reply, t.open) || 'later';
    if (end === 'works') start(t.cut, 'agreed');
    else if (end === 'fight') { s.stage = 'fight'; e.calm = false; }
    else if (end === 'refused') { s.stage = 'enemy'; s.day = ctx.days(); ctx.system().endEvent('hunter.meet', true); ctx.system().note('choice', 'the hunter who found out: refused to work for him'); }
    else { s.stage = 'thinking'; s.day = ctx.days(); }
  });
  const report = () => during(async () => {
    const s = ev(), w = await words(), T = TASKS[s.task], one = k => { const l = w?.say?.[k]?.length ? w.say[k] : PLAIN[k]; return l[0]; };
    const tells = t => ctx.converse('The hunter', () => ({ text: one('off'), end: 'ok' }), t);   // he has said what he has to say: whatever you answer, he is done
    if (!T || s.stage === 'done') return tells(one('done'));
    if (s.got < T.n) return tells(`${one('wait')} (${s.got} of ${T.n})`);
    const pay = share(s.task, s.cut), last = s.task === TASKS.length - 1, done = s.task; s.earned = (s.earned || 0) + pay;
    ctx.gold(pay); s.task++; s.got = 0; if (last) { s.stage = 'done'; s.doneDay = ctx.days(); } save();
    await tells(`${one(last ? 'last' : 'next')}\n\nHe pays you ${pay} gold.`);
    ctx.system().endEvent('hunter.task' + done, true); if (!last) hold = 4;
  });

  ctx.interactables.push({ pos: h.root.position, get r() { return !busy && !e.hidden && e.alive && e.calm && ['call', 'again', 'works', 'done'].includes(ev()?.stage) ? 3 : 0; }, label: 'Talk to the hunter',
    action: () => { const s = ev()?.stage; if (s === 'done' && ctx.next?.()?.meet()) return; if (s === 'call' || s === 'again') meet(s === 'again'); else if (s === 'works' || s === 'done') report(); } });
  // he has paid the soldiers on the South Gate: while you have work to do, they let you out
  const gateOut = new THREE.Vector3(D.x, 0.2, D.z + D.r + 70), GATE = { pos: new THREE.Vector3(D.x - 8, 0.2, D.z + D.r - 24), get r() { const s = ev(); return s?.stage === 'works' && s.got < TASKS[s.task].n ? 4 : 0; }, label: 'Go out (the guard looks the other way)',
    action: () => { if (GATE.r) ctx.story().goOut(gateOut, 'The guard finds something interesting to look at on the wall. The gate opens just wide enough.'); } };
  ctx.interactables.push(GATE);

  return {
    entity: e, get stage() { return ev()?.stage || null; },
    killed(x) {
      const s = ev(); if (s?.stage !== 'works' || x.type !== TASKS[s.task].type || !ctx.story()?.T.outside) return;
      x.noGold = true;   // (the pelts are his to sell: your money comes from him)
      if (s.got >= TASKS[s.task].n) return; s.got++; save();
      if (s.got >= TASKS[s.task].n) { ctx.toast('That is all of them. Go back to the hunter.'); ctx.setWaypoint({ name: 'The hunter, Cinder Row', x: spot.x, z: spot.z }); } else ctx.toast(`${s.got} of ${TASKS[s.task].n}.`);
    },
    update(dt) {
      const sys = ctx.system(), ready = !!sys?.ready?.(), s = ready ? ev() : null, here = !!s?.stage && !['thinking', 'enemy'].includes(s.stage) && !(s.stage === 'done' && ctx.next?.()?.away);
      if (e.hidden === here) { e.hidden = !here; h.root.visible = here; if (here) { h.root.position.copy(spot); h.root.rotation.y = Math.PI; } }
      if (!ready || busy || job().stage !== 'done') return;
      if (s.stage === 'works' && s.given !== s.task && (hold -= dt) <= 0) { newTask(); save(); }
      const today = ctx.days(), call = async (stage, key) => { const w = await words(); s.stage = stage; ctx.message(w?.[key] || PLAIN[key]); sys.addEvent({ id: 'hunter.meet', title: w?.title || 'He knows something', detail: w?.detail || 'The hunter who paid you is waiting on your street in Cinder Row. Talk to him in your own words.', place: 'Cinder Row', xp: 60 }); ctx.setWaypoint({ name: 'The hunter, Cinder Row', x: spot.x, z: spot.z }); };
      if (!s.stage) { job().doneDay ??= today; if (today - job().doneDay >= WAIT_DAYS) during(() => call('call', 'call')); return; }
      if (s.stage === 'thinking' && today - s.day >= WAIT_DAYS) return void during(() => call('again', 'again'));
      if (s.stage === 'enemy' && today - s.day >= WAIT_DAYS) return void during(async () => { const w = await words(); s.stage = 'fight'; ctx.message(w?.enemy || PLAIN.enemy); });
      if (s.stage === 'fight' && e.calm && e.alive) { const p = ctx.player(), d = Math.hypot(p.x - h.root.position.x, p.z - h.root.position.z); if (d < 9) { e.calm = false; ctx.toast('The hunter drops his bag and raises his fists.'); } }
    },
  };
}
