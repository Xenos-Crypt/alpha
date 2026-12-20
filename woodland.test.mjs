// The woodland and its woodcutters (woodland.js): the trees are the same in every game, keep to the bare land, are solid, and
// are down and cleared before the builders come.
import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
import { plantPlan, coupeNow, coupeState, plotCleared, createWoodland, COUPES, COUPE_HOURS, WOOD_EPOCH, CLEAR_HOURS } from './woodland.js';
import { isBare } from './woodland-land.js';
import { CREWS, plotStarts, crewState, crewOffset, siteDaysNow } from './building-sites.js';
const H = 3600e3;
test('the same trees every time, only on bare land, none where something stands', () => {
  const a = plantPlan(), b = plantPlan(); assert.deepEqual(a[500], b[500]); assert.equal(a.length, b.length);
  assert(a.length > 20000 && a.length < 60000, String(a.length)); assert(a.every(t => isBare(t.x, t.z)));
  for (const [x, z] of [[0, 0], [0, 650], [280, 800], [-560, 0], [-280, -880]]) assert(!isBare(x, z));   // the town, Riverside, the Capital, the runway, the raceway
  assert(plantPlan((x) => x < 0).every(t => t.x < 0));
});
test('a patch is felled tree by tree, then grows back before its next turn', () => {
  const round = COUPES.length * COUPE_HOURS * H, t0 = WOOD_EPOCH + round;
  assert.equal(coupeNow(t0).index, 0); let last = -1;
  for (let k = 0; k < 10; k++) { const f = coupeState(0, t0 + k / 10 * COUPE_HOURS * H).felled; assert(f > last || f === 1); last = f; }
  last = 0; for (let s = 1; s < COUPES.length; s++) { const st = coupeState(0, t0 + (s + 0.5) * COUPE_HOURS * H); assert.equal(st.felled, 0); assert(st.grown >= last); last = st.grown; } assert.equal(last, 1);
});
test('a plot is clear when its builders come, and a crew with a start date waits for it', () => {
  for (const { start } of plotStarts()) { assert.equal(plotCleared(start, start - (CLEAR_HOURS + 1) * H), 0); assert.equal(plotCleared(start, start - CLEAR_HOURS * H), 0); assert.equal(plotCleared(start, start), 1); }
  CREWS.forEach((c, i) => plotStarts().filter(p => c.plots.includes(p.p)).forEach(({ start }, j) => { if (start <= 0) return; const at = t => crewState(c, siteDaysNow(t), crewOffset(c, i)); if (start > Date.UTC(2026, 7, 21)) { assert.equal(at(start + H).index, j); assert.equal(at(start - H).index, j - 1); } }));
});
test('trunks are solid on the ground and not above the treetops; a car can fell one; cleared land stays clear', () => {
  const w = createWoodland({ scene: new THREE.Scene(), makePerson: () => ({ root: new THREE.Group(), rig: new THREE.Group(), armR: { pivot: new THREE.Group() }, armL: { pivot: new THREE.Group() } }), animatePerson() {}, plots: plotStarts() });
  const t = w.trees.find(t => !t.cut && t.z < -400), p = new THREE.Vector3(t.x + 0.1, 0, t.z);
  assert(w.hits(t.x, t.z, 0.4)); assert(!w.hits(t.x, t.z, 0.4, 20)); assert(w.push(p, 0.4)); assert(Math.hypot(p.x - t.x, p.z - t.z) > 0.6);
  for (let k = 0; k < 5; k++) w.damage(t, 25, t.x - 3, t.z); assert(t.hp === 0); assert(!w.hits(t.x, t.z, 0.1));
  const u = w.trees.find(t => !t.cut && t.x > 900 && t.z < -400); w.clear(u.x, u.z, 10); w.update(1.1, { x: u.x, y: 0, z: u.z }); assert(!w.nearest(u.x, u.z, 5));
});
