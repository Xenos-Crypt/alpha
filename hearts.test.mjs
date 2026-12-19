import test from 'node:test';
import assert from 'node:assert/strict';
import { createHearts } from './hearts.js';
const at = (x = 0) => ({ x, distanceTo(o) { return Math.abs(this.x - o.x); }, clone() { return at(x); }, lerp() { return this; } });
function world(n, traits = {}, o = {}) {
  const S = { tick: 10 }, citizens = Array.from({ length: n }, (_, id) => ({ id, name: 'P' + id + ' X', age: 30, health: 80, wealth: 50, mood: 60, opinion: 0, bond: 0, memory: [], traits: { aggression: .3, kindness: .4, honesty: .5, ambition: .5, sociability: .5, diligence: .6, ...traits } }));
  const peds = citizens.map((c, i) => ({ c, alive: true, hidden: false, hp: 30, maxHp: 30, ped: { state: 'wander' }, root: { position: at(i * 2) } })), said = [], charged = [];
  const H = createHearts({ S, citizens, cit: e => e.c, peds: () => peds, remember: (c, t) => c.memory.unshift(t), say: (e, t) => said.push(t), own: (e, j) => { e.ped.state = 'soc'; e.soc = j; }, free: e => e.ped.state === 'wander', playerPos: () => at(-5), threat: () => ({ power: .1, armed: false, busy: !!o.busy }), news() {}, charge: (c, k) => charged.push([c.id, k]), bondUp() {} });
  return { S, citizens, peds, said, charged, H };
}
test('hurting someone leaves a grudge that fades; saying sorry helps, once', () => {
  const { H, peds, citizens } = world(1, { kindness: .95, aggression: 0 });
  H.react(peds[0], 'hit', { hurt: .4 }); const g = H.grudge(citizens[0]); assert.ok(g > 5);
  H.hourly(); assert.ok(H.grudge(citizens[0]) < g);
  citizens[0].opinion = -40; const a = H.hear(peds[0], "I'm so sorry"); assert.equal(a.act, 'calm');
  for (let i = 0; i < 200; i++) H.hourly(); assert.equal(H.grudge(citizens[0]), 0);
  assert.equal(H.hear(peds[0], 'what do you do for work?'), null);
});
test('a robbery only ever takes what they have', () => {
  const { H, peds, citizens, S } = world(1, { aggression: 0, honesty: 0, kindness: 1 }); let got = 0;
  for (let i = 0; i < 300; i++) { const r = H.hear(peds[0], 'give me your money'); got += r.gold || 0; citizens[0].opinion = 0; citizens[0].mood = 60; S.hearts = {}; }   // (each time as if for the first time: robbed again and again, anyone's temper goes)
  assert.ok(got > 0 && got <= 50); assert.ok(citizens[0].wealth >= 0);
});
test('someone who planned it comes back for you, and not while you are busy', () => {
  for (const busy of [false, true]) { const { H, S, citizens } = world(1, { aggression: .8 }, { busy }); S.hearts[0] = { g: 80, plan: 5 }; const r = H.update(5);
    if (busy) { assert.equal(r, null); assert.ok(S.hearts[0].plan); } else { assert.ok(r?.e); assert.equal(S.hearts[0].plan, undefined); assert.match(citizens[0].memory[0], /Settled/); } }
});
test('residents grow closer, fall out and sometimes fight; a fight only reaches court with witnesses', () => {
  const { H, peds, citizens, charged, S } = world(2, { aggression: .9, kindness: .1 }); const seen = new Set();
  for (let i = 0; i < 300; i++) { seen.add(H.meet(peds[0], peds[1])); } assert.ok(seen.has('row') && seen.has('chat'));
  let fights = 0; for (let i = 0; i < 100; i++) { H.startRow(peds[0], peds[1]); if (H.settleRow(peds[0], peds[1])) { fights++; assert.equal([0, 1].filter(k => peds[k].soc.loses).length, 1); } } assert.ok(fights > 10);
  assert.equal(charged.length, 0, 'nobody saw it'); assert.ok(H.rel(citizens[0], citizens[1]) < -50); assert.ok(JSON.stringify(S).length < 500);
});
test('a story death wipes what they hold against you', () => { const { H, peds, S } = world(3); for (const e of peds) H.react(e, 'threat'); assert.ok(Object.keys(S.hearts).length); H.forgetPlayer(); assert.deepEqual(S.hearts, {}); });
