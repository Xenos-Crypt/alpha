import test from 'node:test';
import assert from 'node:assert/strict';
import { readReply, payTalk, dealTalk } from './story-talk.js';
import { share, TASKS } from './hunter-knows.js';
const run = (t, lines) => { let r; for (const l of lines) { r = t.reply(l); assert.ok(r.text, 'always says something'); if (r.end) return r; } return r; };
test('what you type is understood the way a person would', () => {
  for (const [t, k] of [['yh', 'yes'], ['ok fine', 'yes'], ['nah', 'no'], ['no thanks', 'no'], ['i want more gold', 'money'], ['where is the rest', 'money'], ["that's not what you said", 'money'], ['you left us out there to die', 'abandoned'], ['it was a knife', 'deny'], ['I have no idea what you are talking about', 'deny'], ['how did you know', 'how'], ['who are you', 'who'], ['what do you want', 'want'], ['let me think', 'later'], ['I punch him', 'hit'], ['*hits him*', 'hit'], ['fight me', 'challenge'], ["I'll kill you", 'threat'], ['you are an idiot', 'insult'], ['ill tell the police', 'report'], ['blorp', null], ['', null]]) assert.equal(readReply(t), k, t);
});
test('at the gate: take it, argue with or without a friend beside you, swing, or walk off', () => {
  const t = b => payTalk({ backedUp: b, open: 'x' });
  assert.equal(run(t(true), ['thanks']).end, 'take'); assert.equal(run(t(true), ['you promised 40', 'no, all of it']).end, 'argue');
  assert.notEqual(run(t(true), ['give me the rest', 'all 40']).text, run(t(false), ['give me the rest', 'all 40']).text);
  assert.equal(run(t(false), ['hit him']).end, 'hit'); assert.equal(t(true).reply(null).end, 'take');
  assert.equal(run(t(true), ['blorp', 'zzz', 'qqq', 'www']).end, 'take', 'it never goes on for ever');
});
test('the hunter: agreeing needs an offer first, and you can talk the share up', () => {
  const d = o => dealTalk({ knows: true, friendAlive: true, ...o });
  let t = d(); assert.equal(t.reply('yes').end, undefined); assert.deepEqual([t.reply('yes').end, t.cut], ['works', .5]);
  t = d(); assert.equal(run(t, ['what do you want', 'how much', 'more', 'deal']).cut, .6);
  t = d(); run(t, ['you left us out there']); assert.match(t.reply('what do you want').text, /sixty/); assert.equal(t.reply('ok').cut, .6);
  assert.equal(run(d(), ['what do you want', 'no', 'no']).end, 'refused'); assert.equal(run(d(), ['fight me']).end, 'fight');
  assert.equal(d().reply(null).end, 'later'); assert.equal(d({ again: true }).reply(null).end, 'refused');
  for (const line of ['blorp', 'it was not me', 'I will kill you', 'you idiot', "I'll tell the police"]) assert.equal(run(d(), Array(12).fill(line)).end, 'refused', line);
});
test('he only says what he can know', () => { assert.notEqual(dealTalk({ knows: true }).open, dealTalk({ knows: false }).open); assert.doesNotMatch(JSON.stringify(dealTalk({ knows: true }).open), /blood/i); });
test('your share of the money', () => { assert.equal(share(0, .5), 30); assert.equal(share(0, .7), 42); assert.equal(share(TASKS.length - 1, .6), 60); });
test('the story table can replace any line', () => assert.equal(dealTalk({ knows: true, say: { openKnows: ['hello'] } }).open, 'hello'));
