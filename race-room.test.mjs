import test from 'node:test';
import assert from 'node:assert/strict';
import { createRaceRoom, cleanCode, cleanEvent, cleanName, newCode } from './race-room.js';
import { oval, ovalLength, within, FENCE } from './race-gate.js';
const T = ['speedway', 'forest'], tick = (ms = 15) => new Promise(r => setTimeout(r, ms));
// a pretend live channel: everyone on the same topic hears each other
function net() {
  const topics = new Map();
  const client = () => ({ realtime: { setAuth: async () => { } }, removeChannel: async c => c.bye(), channel(topic, o) {
    const key = o.config.presence.key, on = [], t = topics.get(topic) || topics.set(topic, new Set()).get(topic);
    const c = { key, meta: null, on(type, f, fn) { on.push([type, f.event, fn]); return c; }, hear(type, event, payload) { for (const [a, b, fn] of on) if (a === type && b === event) fn({ payload }); },
      presenceState() { return Object.fromEntries([...t].filter(x => x.meta).map(x => [x.key, [x.meta]])); }, sync() { for (const x of t) setTimeout(() => x.hear('presence', 'sync')); },
      subscribe(fn) { t.add(c); setTimeout(() => { fn('SUBSCRIBED'); c.sync(); }); }, track(m) { c.meta = structuredClone(m); c.sync(); return Promise.resolve(); }, send(m) { for (const x of t) if (x !== c) setTimeout(() => x.hear('broadcast', m.event, structuredClone(m.payload))); return Promise.resolve(); }, bye() { t.delete(c); for (const x of t) setTimeout(() => x.hear('presence', 'sync')); } };
    return c; } });
  return client;
}
function player(client, name) { const log = []; const rec = k => (...a) => log.push([k, ...a]); const r = createRaceRoom({ client: client(), tracks: T, me: () => ({ name, car: 'gt', colour: 1 }), wait: { look: 10, find: 80, ready: 120 }, on: { start: rec('start'), go: rec('go'), pos: rec('pos'), fin: rec('fin'), left: rec('left') } }); return Object.assign(r, { log, saw: k => log.filter(l => l[0] === k) }); }

test('codes, names and races from other people are put right', () => {
  for (const r of [0, .5, .99999]) assert.match(newCode(() => r), /^[1-9]\d{3}$/);
  assert.equal(cleanCode(' 48 21'), '4821'); assert.equal(cleanCode('123'), null); assert.equal(cleanCode('12345'), null);
  assert.equal(cleanName('<img src=x>'), 'img srcx'); assert.equal(cleanName(''), 'Player'); assert.equal(cleanName('Adé'), 'Adé');
  assert.deepEqual(cleanEvent({ track: 'nope', laps: 99 }, T), { mode: 'race', track: 'speedway', laps: 8, opp: 0, diff: 'pro' });
});
test('a whole race: code, join, start together, positions, times, again', async () => {
  const c = net(), a = player(c, 'Ann'), b = player(c, 'Ben');
  const { code } = await a.create({ track: 'forest', laps: 2 }); assert.equal(code.length, 4); assert.equal(a.canStart(), false, 'not alone');
  assert.deepEqual(await b.join(code), { code }); await tick(); assert.deepEqual(a.players().map(p => p.name), ['Ann', 'Ben']); assert.equal(b.event.track, 'forest');
  a.set({ laps: 5 }); await tick(); assert.equal(b.event.laps, 5); assert.equal(b.start(), false, 'only the one who made it starts it');
  assert.equal(a.start(), true); await tick(); assert.deepEqual(a.saw('start')[0].slice(1), b.saw('start')[0].slice(1), 'the same race and the same grid');
  a.loaded(); await tick(); assert.equal(b.saw('go').length, 0, 'waits for Ben'); b.loaded(); await tick(); assert.equal(a.saw('go').length, 1); assert.equal(b.saw('go').length, 1);
  b.tell(1, { p: 12.34, o: 99, s: 30 }); b.finished(61.5); await tick(); assert.deepEqual(a.saw('pos')[0].slice(1), [b.id, { p: 12.3, o: 15, s: 30 }]); assert.deepEqual(a.saw('fin')[0].slice(1), [b.id, 61.5]);
  a.idle(); await tick(); assert.equal(a.canStart(), false, 'Ben is still racing'); b.idle(); await tick(); assert.equal(a.start(), true);
  await b.leave(); await tick(); assert.equal(a.saw('left').length, 1); a.loaded(); await tick(); assert.equal(a.saw('go').length, 2, 'nobody waits for someone who left'); await a.leave();
});
test('someone whose game is stuck does not hold everybody up', async () => { const c = net(), a = player(c, 'A'), b = player(c, 'B'); await b.join((await a.create({})).code); await tick(); a.start(); a.loaded(); await tick(180); assert.equal(a.saw('go').length, 1); await a.leave(); await b.leave(); });
test('wrong codes say so, and the creator leaving is noticed', async () => {
  const c = net(), a = player(c, 'A'), b = player(c, 'B'); assert.match((await b.join('12')).error, /four/); assert.match((await b.join('1234')).error, /Nobody/); assert.equal(b.inside, false);
  await b.join((await a.create({})).code); await a.leave(); await tick(); assert.equal(b.hostGone, true); await b.leave();
});
test('the oval joins up, and the fence goes round all of it', () => {
  const RW = { x: -280, z: -880, straight: 190, r: 72, w: 14 }, L = ovalLength(RW);
  for (let s = 0; s < L; s += 1) { const a = oval(RW, s), b = oval(RW, s + 1), d = Math.hypot(b.x - a.x, b.z - a.z); assert.ok(Math.abs(d - 1) < .02, `jump at ${s}`); assert.ok(Math.sin(a.yaw) * (b.x - a.x) + Math.cos(a.yaw) * (b.z - a.z) > .98, `faces the wrong way at ${s}`); assert.ok(within(oval(RW, s, 12)), 'inside the fence'); }
  assert.ok(FENCE.gate[0] > FENCE.x0 && FENCE.gate[1] < FENCE.x1);
});
