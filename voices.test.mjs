// Voices (voices.js): a man speaks with a man's voice and a woman with a woman's, the same one every time.
import test from 'node:test';import assert from 'node:assert/strict';import { pickVoice, voiceSex, sexOfTitle } from './voices.js';
const V = (name, lang = 'en-GB') => ({ name, lang });
const mac = [V('Daniel'), V('Samantha', 'en-US'), V('Karen', 'en-AU'), V('Fred', 'en-US'), V('Moira', 'en-IE'), V('Rishi', 'en-IN'), V('Thomas', 'fr-FR')];
const chrome = [V('Google US English', 'en-US'), V('Google UK English Female'), V('Google UK English Male')];
const windows = [V('Microsoft David - English (United States)', 'en-US'), V('Microsoft Zira - English (United States)', 'en-US'), V('Microsoft Mark - English (United States)', 'en-US')];
const android = [V('English United Kingdom', 'en-GB'), V('English United States', 'en-US')];
test('each kind of device: men get men\'s voices, women women\'s, and never the other', () => {
  for (const list of [mac, chrome, windows]) for (const name of ['Ada', 'Bola Okafor', 'Kim', 'The hunter', 'Receptionist', 'x', 'Number Eight']) {
    assert.equal(voiceSex(pickVoice(list, 'm', name).voice), 'm', name); assert.equal(voiceSex(pickVoice(list, 'f', name).voice), 'f', name);
  }
  assert.deepEqual(pickVoice(mac, 'f', 'Ada'), pickVoice(mac, 'f', 'Ada'));
  assert(new Set(['Ada', 'Bea', 'Cleo', 'Dot', 'Eve', 'Fay'].map(n => pickVoice(mac, 'f', n).voice.name)).size > 1, 'not everybody sounds the same');
  assert.equal(pickVoice(mac, 'm', 'Jean').voice.lang.slice(0, 2), 'en');
});
test('a device whose voices don\'t say: the pitch is lower for a man than for any woman', () => {
  for (const n of ['a', 'b', 'c', 'd', 'e', 'f', 'g']) assert(pickVoice(android, 'm', n).pitch < pickVoice(android, 'f', 'z' + n).pitch);
  assert(Math.max(...'abcdefg'.split('').map(n => pickVoice(android, 'm', n).pitch)) < 0.95); assert(Math.min(...'abcdefg'.split('').map(n => pickVoice(android, 'f', n).pitch)) > 1.15);
  assert.equal(pickVoice([], 'm', 'a').voice, null);
});
test('titles', () => { assert.equal(sexOfTitle('The hunter'), 'm'); assert.equal(sexOfTitle('The soldier'), 'm'); assert.equal(sexOfTitle('The old woman'), 'f'); assert.equal(sexOfTitle('Receptionist'), null); });
