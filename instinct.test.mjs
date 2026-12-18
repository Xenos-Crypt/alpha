import test from 'node:test';
import assert from 'node:assert/strict';
import { decide, feelings, takesApology, grudgeAfter, fadeGrudge, readWords, line } from './instinct.js';

const rng = s => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const who = o => ({ traits: { aggression: .25, kindness: .5, honesty: .5, ambition: .5, diligence: .65, ...o?.traits }, mood: 65, opinion: 0, bond: 0, grudge: 0, age: 35, hp: 1, crook: null, ...o, ...(o?.traits ? { traits: { aggression: .25, kindness: .5, honesty: .5, ambition: .5, diligence: .65, ...o.traits } } : {}) });
const tally = (ev, self, at, n = 2000) => { const r = rng(42), c = {}; for (let i = 0; i < n; i++) { const a = decide(ev, self, at, r).act; c[a] = (c[a] || 0) + 1; } for (const k in c) c[k] /= n; return c; };
const hothead = who({ traits: { aggression: .85, kindness: .15 } }), saint = who({ traits: { aggression: .03, kindness: .95 } }), coward = who({ traits: { aggression: .03, kindness: .3, honesty: .85 } }), snake = who({ traits: { aggression: .3, kindness: .05, honesty: .05 }, crook: 'Fraudster' });

test('the same insult: the hot-head swings or shouts, the kind one lets it go, the snake keeps it', () => {
  const h = tally('insult', hothead), s = tally('insult', saint), k = tally('insult', snake);
  assert.ok((h.punch || 0) > .3, JSON.stringify(h)); assert.ok((h.forgive || 0) < .02);
  assert.ok(s.forgive > .8, JSON.stringify(s)); assert.ok(!(s.punch > .01));
  assert.ok((k.plot || 0) > (s.plot || 0) + .1, JSON.stringify(k)); assert.ok(!k.police);
});
test('hit by someone armed and dangerous: a coward runs or reports, and hardly anyone swings', () => {
  const at = { power: .9, armed: true, hurt: .5 }, c = tally('hit', coward, at); assert.ok((c.run || 0) + (c.police || 0) > .85, JSON.stringify(c));
  assert.ok((tally('hit', who(), at).punch || 0) < .05);
  const h = tally('hit', hothead, at); assert.ok((h.punch || 0) > .1, 'a hot-head sometimes takes the risk: ' + JSON.stringify(h));
});
test('nobody is a machine: an ordinary person does at least three different things', () => assert.ok(Object.values(tally('hit', who(), { power: .2, hurt: .3 })).filter(v => v > .05).length >= 3));
test('history counts: a friend forgives more, a grudge less', () => {
  const f = tally('insult', who({ bond: 80, opinion: 60 })).forgive || 0, n = tally('insult', who()).forgive || 0, g = tally('insult', who({ grudge: 90, opinion: -60 })).forgive || 0;
  assert.ok(f > n && n > g, [f, n, g].join());
});
test('getting hurt makes them afraid, and friends beside them braver', () => {
  assert.ok(feelings('hit', who({ hp: .2 })).fear > feelings('hit', who()).fear + .3); assert.ok(feelings('hit', who(), { friends: 3, power: .5 }).fear < feelings('hit', who(), { power: .5 }).fear);
});
test('a child always gets away and never fights', () => assert.deepEqual(Object.keys(tally('hit', who({ age: 12, traits: { aggression: 1 } }))), ['run']));
test('grudges: forgiving clears most of it, time heals, sorry works better on the kind', () => {
  assert.ok(grudgeAfter(0, 'hit', 'run', hothead.traits) > 30); assert.ok(grudgeAfter(40, 'insult', 'forgive', saint.traits) < 20); assert.ok(fadeGrudge(10, saint.traits) < fadeGrudge(10, hothead.traits));
  const rate = p => { const r = rng(7); let n = 0; for (let i = 0; i < 500; i++) n += takesApology(p, r); return n / 500; }; assert.ok(rate({ ...saint, grudge: 40 }) > .8); assert.ok(rate({ ...hothead, grudge: 90 }) < .1);
});
test('what you say is taken the way a person would take it', () => {
  for (const [t, k] of [['you are an idiot', 'insult'], ['Shut up!', 'insult'], ["you're not stupid", 'praise'], ['my car is ugly and old, where can I sell it', null], ["I'll kill you", 'threat'], ["I won't hurt you", null], ['give me your money', 'robbery'], ['can I give you some money', null], ['fight me', 'challenge'], ["I'm so sorry about that", 'sorry'], ["I'm not sorry", null], ['you are really kind', 'praise'], ['what do you do for work?', null], ['hello', null], ['', null]]) assert.equal(readWords(t), k, t);
});
test('there is something to say for everything they can do', () => { for (const ev of ['hit', 'insult', 'threat', 'robbery', 'challenge', 'sawHit']) for (const a of ['punch', 'shout', 'forgive', 'run', 'police', 'plot', 'give']) assert.ok(line(ev, a).length > 1); assert.ok(line('payback')); });
