import test from 'node:test';
import assert from 'node:assert/strict';
import { readAnswer, readThought, mindPrompt, describeWorld, systemPrompt, planLines, listModels, ask } from './create-ai.js';
import { personFields, setPerson, personKind } from './create-people.js';

const BY_ID = { cottage: { id: 'cottage', name: 'Cottage', cat: 'Buildings', sub: 'Houses', w: 10, d: 8, layer: 'object', building: true }, 'person-soldier': { id: 'person-soldier', name: 'Soldier', cat: 'People', sub: 'Fighters', w: 1, d: 1, layer: 'object', person: true, job: 'soldier' } };
const J = o => JSON.stringify(o);

test('an answer is read even with words round it, and only known actions and things get through', () => {
  const A = readAnswer('Sure!\n```json\n' + J({ reply: 'ok', actions: [{ do: 'place', id: 'cottage', x: 5, z: '7', turn: 5 }, { do: 'place', id: 'deathstar' }, { do: 'place', id: 'constructor' }, { do: 'hackTheServer' }, null, { do: 'place', id: 'cottage', x: 1e9, z: NaN }] }) + '\n```', BY_ID);
  assert.equal(A.actions.length, 2); assert.equal(A.refused.length, 3);
  assert.deepEqual([A.actions[0].x, A.actions[0].z, A.actions[0].turn], [5, 7, 1]);
  assert.deepEqual([A.actions[1].x, A.actions[1].z], [2000, 0]);
  assert.throws(() => readAnswer('I cannot do that', BY_ID), /could not be read/);
});
test('code with a mistake in it is left out, and reading code never runs it', () => {
  globalThis.ran = 0;
  const A = readAnswer(J({ actions: [{ do: 'worldCode', code: 'on("start", () => {' }, { do: 'worldCode', code: 'globalThis.ran++; say("hi")' }] }), BY_ID);
  assert.equal(A.actions.length, 1); assert.match(A.refused[0], /mistake/); assert.equal(globalThis.ran, 0);
});
test('a sniper: role, side, gun and character are kept only if they are real ones', () => {
  const A = readAnswer(J({ actions: [{ do: 'place', id: 'person-soldier', x: 0, z: 0, name: 'Mara', role: 'sniper', side: 'hostile', gun: 'nuke', shirt: 'red', character: 'Patient. Never speaks first.', think: true }] }), BY_ID).actions[0];
  assert.deepEqual([A.name, A.role, A.side, A.gun, A.shirt, A.think], ['Mara', 'sniper', 'hostile', undefined, undefined, true]);
  const it = setPerson({}, A), K = personKind(it, 'soldier'); assert.equal(K.R.name, 'Sniper'); assert.equal(K.J.side, 'hostile'); assert.ok(K.R.see > 100 && K.R.far > 20);
  setPerson(it, { role: '', think: false }); assert.equal(it.role, undefined); assert.equal(it.think, undefined);
  assert.deepEqual(personFields({ role: 'toString', side: '__proto__' }), {});
});
test('a peaceful job with a fighting role fights for you; without one nothing changes', () => {
  assert.equal(personKind({ role: 'guard' }, 'shopkeeper').J.side, 'law'); assert.ok(personKind({ role: 'guard' }, 'shopkeeper').gun);
  assert.equal(personKind({}, 'shopkeeper').gun, null); assert.equal(personKind({}, 'gangster').gun, 'pistol');
});
test('the world sent to the AI never holds the key, and the plan is in plain words', () => {
  const d = describeWorld({ name: 'W', items: [{ seed: 3, p: 'cottage', x: 1, z: 2, r: 0, name: 'Home' }], code: 'say(1)' }, { selected: null, centre: { x: 4, z: 5 } });
  assert.match(d, /3 cottage 1 2 0 0 "Home"/); assert.match(d, /say\(1\)/);
  assert.match(systemPrompt(Object.values(BY_ID)), /not a yes-man/);
  assert.deepEqual(planLines([{ do: 'place', id: 'cottage' }, { do: 'place', id: 'cottage' }, { do: 'remove', n: 3 }], BY_ID), ['Place 2 × Cottage', 'Remove number 3']);
});
test('someone who thinks: only known orders, short words, and no orders at all if they have code', () => {
  assert.deepEqual(readThought('{"say":"Hi","do":"explode"}').do, null); assert.equal(readThought('rubbish').say, '');
  assert.equal(readThought('{"do":"role","role":"sniper"}').role, 'sniper'); assert.equal(readThought(J({ say: 'x'.repeat(999) })).say.length, 160);
  const s = { name: 'Mara', job: 'Soldier', side: 'law', role: 'sniper', character: 'Dry.', hp: 80, x: 0, z: 0, near: [], fighting: null, memory: [], coded: false };
  assert.match(mindPrompt(s, 'hello'), /The player just said to you: "hello"/); assert.doesNotMatch(mindPrompt({ ...s, coded: true }), /goTo/);
});
test('the key goes only to its own company', async () => {
  const seen = []; const f = async (url, o) => { seen.push([url, o.headers]); return { ok: true, json: async () => (/models/.test(url) ? { data: [{ id: 'claude-haiku-5-5' }, { id: 'claude-sonnet-5-5' }, { id: 'gpt-5' }, { id: 'gpt-5-audio' }] } : { content: [{ type: 'text', text: 'hi' }], choices: [{ message: { content: 'hi' } }] }) }; };
  assert.equal((await listModels('anthropic', 'K1', f))[0], 'claude-sonnet-5-5'); assert.deepEqual(await listModels('openai', 'K2', f), ['gpt-5']);
  await ask({ provider: 'anthropic', key: 'K1', model: 'm', system: 's', messages: [] }, f); await ask({ provider: 'openai', key: 'K2', model: 'm', system: 's', messages: [] }, f);
  for (const [url, h] of seen) { const host = new URL(url).host, text = JSON.stringify(h); assert.ok(host === 'api.anthropic.com' ? text.includes('K1') && !text.includes('K2') : host === 'api.openai.com' && text.includes('K2') && !text.includes('K1')); }
  await assert.rejects(() => ask({ provider: 'openai', key: 'bad', model: 'm', system: '', messages: [] }, async () => ({ ok: false, status: 401, json: async () => ({}) })), /not accepted/);
});
