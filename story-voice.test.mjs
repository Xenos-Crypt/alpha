// The voices of Story Mode (system-voice.js, api/system-voice.js): who says a line, and what happens when a line is skipped or can't be had.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createSystemVoice } from './system-voice.js';

const tick = () => new Promise(r => setTimeout(r, 5));
function stage({ down = false } = {}) {
  const asked = [], played = [], players = [], device = [];
  globalThis.Audio = class { constructor() { players.push(this); } play() { played.push(this.src); return Promise.resolve(); } pause() { this.paused = true; } };
  globalThis.URL.createObjectURL = b => 'blob:' + b.name; globalThis.URL.revokeObjectURL = () => {};
  globalThis.fetch = async url => { asked.push(String(url)); await tick(); return { ok: !down, headers: { get: () => 'audio/mpeg' }, clone() { return this; }, blob: async () => ({ name: decodeURIComponent(String(url).split('t=')[1]) }) }; };
  globalThis.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  globalThis.speechSynthesis = { cancel() {}, getVoices: () => [], speak(u) { device.push(u.text); u.onstart(); setTimeout(() => u.onend(), 2); } };
  return { asked, played, players, device };
}

test('the storyteller asks for its own voice, the System for its own, and a line made ready is fetched once', async () => {
  const s = stage(), story = createSystemVoice({ who: 'story' }), system = createSystemVoice();
  story.ready('Hello there.'); const said = story.speak('Hello there.'); await tick(); await tick();
  s.players[0].onended(); assert.equal(await said, true);
  const second = system.speak('[ Hello. ]'); await tick(); await tick(); s.players[1].onended(); assert.equal(await second, true);
  assert.deepEqual(s.asked, ['/api/system-voice?v=story&t=Hello%20there.', '/api/system-voice?t=Hello.']);
});

test('a line skipped while it is still loading never plays over the next one', async () => {
  const s = stage(), v = createSystemVoice({ who: 'story' });
  const a = v.speak('First.'); v.stop(); const b = v.speak('Second.');
  assert.equal(await a, false); await tick(); await tick(); s.players[0].onended();
  assert.equal(await b, true); assert.deepEqual(s.played, ['blob:Second.']);
});

test("without the voice service the device's own voice reads it; with the sound off nobody does", async () => {
  const s = stage({ down: true });
  assert.equal(await createSystemVoice({ who: 'story' }).speak('Read me.'), true); assert.deepEqual(s.device, ['Read me.']);
  assert.equal(await createSystemVoice({ who: 'story', volume: () => 0 }).speak('Quiet.'), false); assert.equal(s.asked.length, 1);
});

test('a line that could not be fetched early is asked for again when its turn comes', async () => {
  const s = stage({ down: true }), v = createSystemVoice({ who: 'story' }), good = globalThis.fetch;
  v.ready('Again.'); await tick(); await tick(); globalThis.fetch = async u => ({ ...await good(u), ok: true, blob: async () => ({ name: 'Again.' }) });
  const said = v.speak('Again.'); await tick(); await tick(); await tick(); s.players[0].onended();
  assert.equal(await said, true); assert.deepEqual(s.played, ['blob:Again.']); assert.equal(s.asked.length, 2);
});

test('the server gives each its own voice', async () => {
  process.env.OPENAI_API_KEY ||= 'test'; const sent = [];
  globalThis.fetch = async (u, o) => { sent.push(JSON.parse(o.body)); return { ok: true, arrayBuffer: async () => new ArrayBuffer(2) }; };
  const api = createRequire(import.meta.url)('./api/system-voice.js'), res = { status() { return this; }, setHeader() {}, send() {}, json(x) { this.error = x; } };
  for (const query of [{ t: 'One.' }, { t: 'Two.', v: 'story' }]) await api({ method: 'GET', query, headers: {} }, res);
  assert.equal(res.error, undefined); assert.equal(sent.length, 2); assert.notEqual(sent[0].voice, sent[1].voice); assert.notEqual(sent[0].instructions, sent[1].instructions);
});
