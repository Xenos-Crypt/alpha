import test from 'node:test';
import assert from 'node:assert/strict';
import { readCatch, nightTalk, cartTalk, guardTalk } from './story-talk.js';
import { softened, payFor, DOWN_AT } from './live-catch.js';
const run = (t, lines) => { let r; for (const l of lines) { r = t.reply(l); assert.ok(r.text, 'always says something'); if (r.end) return r; } return r; };

test('no blow can kill the one that has to live', () => {
  let hp = 120; for (const dmg of [10, 500, 30, 1]) { hp -= softened(hp, dmg, 120); assert.ok(hp >= 120 * DOWN_AT); }
  assert.equal(softened(120, 10, 120), 10);
});
test('what you say about this job is understood', () => {
  for (const [t, k] of [["who's buying", 'buyer'], ['who is it for', 'buyer'], ['what do they want it for', 'buyer'], ['whose coat is that', 'coat'], ['what happened to number two', 'coat'], ['let them go', 'free'], ['here it is', 'here'], ['take it', 'here'], ["there's a man out there with cages", 'cages'], ['yh', 'yes'], ['nah', 'no'], ['how much', 'money']]) assert.equal(readCatch(t), k, t);
});
test('the offer: yes, a better price once, no twice, or tomorrow', () => {
  const t = nightTalk({ pay: 125 }); assert.match(t.open, /125/); assert.match(t.reply('more').text, /150/); t.reply('more'); assert.deepEqual([t.reply('ok').end, t.pay], ['works', 150]);
  assert.equal(run(nightTalk({ pay: 125 }), ['no', 'no']).end, 'refused'); assert.equal(nightTalk({ pay: 1 }).reply(null).end, 'later'); assert.equal(nightTalk({ pay: 1, again: true }).reply(null).end, 'refused');
  assert.equal(run(nightTalk({ pay: 1 }), Array(9).fill('blorp')).end, 'later', 'it never goes on for ever');
});
test('nobody says who is buying', () => {
  for (const t of [nightTalk({ pay: 1 }), cartTalk({ carrying: true }), guardTalk()]) for (const l of ["who's buying", 'who is the buyer', 'who is it for']) assert.doesNotMatch(t.reply(l).text, /church|yabatan|association|blood|famil/i);
});
test('at the cart: he only gets it if you hand it over', () => {
  assert.equal(cartTalk({ carrying: true }).reply('here you go').end, 'deliver'); assert.equal(cartTalk({ carrying: false }).reply('yes').end, undefined);
  assert.equal(run(cartTalk({ carrying: true }), ['who is buying', 'whose coat is that', 'no', 'bye']).end, 'ok'); assert.equal(cartTalk({ carrying: true }).reply(null).end, 'ok');
});
test('the soldier: one slip is forgiven, saying it twice is telling', () => {
  assert.equal(run(guardTalk(), ['hello', 'cold night', 'bye']).end, 'ok'); assert.equal(guardTalk().reply('there are monsters in cages over there').end, undefined);
  assert.equal(run(guardTalk(), ['there are monsters in cages over there', 'look at the cart']).end, 'told');
});
test('the pay follows your share', () => { assert.equal(payFor(.5), 125); assert.equal(payFor(.7), 175); assert.equal(payFor(undefined), 125); });
