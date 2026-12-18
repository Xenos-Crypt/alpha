// The city must always load from an older save, even when the number of people in town has changed since.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
const store = new Map();
globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
const el = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'style' || k === 'dataset' ? {} : k === 'children' || k === 'options' ? [] : k === 'hidden' ? true : k === 'length' ? 0 : el(), set: () => true, apply: () => el() });
globalThis.document = { createElement: el, head: el(), body: el(), getElementById: el, querySelector: el, addEventListener() {} };
globalThis.window = globalThis; globalThis.addEventListener = () => {};
const { createSociety } = await import('./society.js');
const KEY = 'aw.society.v1';
const town = n => { const peds = Array.from({ length: n }, (_, i) => ({ alive: true, hidden: false, kind: 'npc', ped: { state: 'wander' }, root: { position: new THREE.Vector3(i * 3, 0, 0), rotation: {} }, h: { armR: { pivot: { rotation: {} } }, rig: { rotation: {} } }, home: new THREE.Vector3(i * 3, 0, 0) }));
  return createSociety({ peds: () => peds, scene: new THREE.Scene(), civicBuildings: [], interactables: [], playerPosition: () => new THREE.Vector3(), groundY: () => 0, dayTime: () => .2, gold: () => 100, addGold() {}, toast() {}, resumeWander() {}, walk: () => true, animate() {}, arrest: () => false, cityAt: () => 'Ashford' }); };
function saved(s) { s.state.last = Date.now() - 5 * 60000; for (let i = 0; i < 5 && !store.has(KEY); i++) s.update(.5); return JSON.parse(store.get(KEY)); }
const errors = []; console.error = (...a) => errors.push(a.map(x => x?.stack || x).join(' '));

test('a save from a town of a different size still loads, and nobody is left tied to somebody who is gone', () => {
  const save = saved(town(120));
  save.S.last = Date.now() - 200 * 60000;   // away for 200 city hours
  // what an older version leaves behind: a partner and a child who no longer exist, and someone married to the player
  save.x[3].fm = { partner: 99999, children: [99998] }; save.x[4].fm = { partner: 'player', children: [] }; delete save.x[5];
  store.set(KEY, JSON.stringify(save));
  const s = town(620);
  assert.ok(s.citizens.every(c => c.family && (c.family.partner == null || c.family.partner === 'player' || s.citizens[c.family.partner])));
  assert.equal(s.citizens[4].family.partner, 'player', 'your own marriage is kept');
  assert.ok(s.state.tick >= save.S.tick + 200);
  assert.deepEqual(errors, []);
});

test('an hour that goes wrong is reported and the city still loads', () => {
  const save = JSON.parse(store.get(KEY)); save.S.last = Date.now() - 30 * 60000; save.S.justice = { cases: null };
  store.set(KEY, JSON.stringify(save)); errors.length = 0;
  let s; assert.doesNotThrow(() => { s = town(120); });
  assert.ok(s.state.tick > save.S.tick); assert.ok(errors.length >= 1);
});
