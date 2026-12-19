import test from 'node:test';
import assert from 'node:assert/strict';
import { pack, unpack, travels, storyKeys } from './move-list.js';
const store = (o = {}, room = Infinity) => { const m = new Map(Object.entries(o)); return { m, get length() { return m.size; }, key: i => [...m.keys()][i] ?? null, getItem: k => m.get(k) ?? null, removeItem: k => m.delete(k), setItem(k, v) { if ([...m].reduce((n, [a, b]) => n + (a === k ? 0 : b.length), 0) + v.length > room) throw new Error('full'); m.set(k, v); } }; };
test('saves travel; sign-ins and AI keys never do', () => {
  const p = pack(store({ aw_solo_save_x: '1', 'system:x': '2', 'aw.society.v1': '3', 'sb-abc-auth-token': 'secret', 'create:ai': 'sk-1', 'create:last': '4' }));
  assert.deepEqual(Object.keys(p).sort(), ['aw.society.v1', 'aw_solo_save_x', 'create:last', 'system:x']); assert.deepEqual(storyKeys(p), ['aw_solo_save_x']); assert.ok(!travels('create:ai'));
});
test('everything arrives, and a sign-in sent by mistake is refused', () => { const s = store({ a: 'old' }); assert.equal(unpack({ a: 'new', b: 'x', 'sb-1-auth-token': 'no', n: 5 }, s), 2); assert.deepEqual(Object.fromEntries(s.m), { a: 'new', b: 'x' }); });
test('if the browser is full, nothing changes', () => { const s = store({ a: 'old', z: 'zz' }, 8); assert.throws(() => unpack({ a: 'newer', b: 'far too long' }, s)); assert.deepEqual(Object.fromEntries(s.m), { a: 'old', z: 'zz' }); });
