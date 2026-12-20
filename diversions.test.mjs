// Road works (traffic-roam.js setWorks, diversions.js): a road with another way round is closed and nobody drives through the
// works; the only road to a place keeps one lane open and the two directions take turns.
import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
import { createRoamingTraffic } from './traffic-roam.js';import { turnOf } from './diversions.js';
// a square of roads 200 m a side, and a dead-end road going east off its corner
const R = (minX, maxX, minZ, maxZ) => ({ minX, maxX, minZ, maxZ }), rects = [R(-5, 205, -5, 5), R(-5, 205, 195, 205), R(-5, 5, -5, 205), R(195, 205, -5, 205), R(205, 500, 195, 205), R(95, 105, -5, 205)];
const inside = (p, r) => p.x > r.minX && p.x < r.maxX && p.z > r.minZ && p.z < r.maxZ;
function world() {
  const vehicles = [], t = createRoamingTraffic({ rects, vehicles, colors: [1], groundY: () => 0, skipArea: () => false, count: () => 12, player: () => new THREE.Vector3(100, 0, 100), obstacles: () => t.cars.map(c => c.v.group.position),
    makeVehicle: () => { const v = { group: new THREE.Group() }; vehicles.push(v); return v; },
    route: (a, b, [c]) => a.x < 206 && b.x < 206 && c.maxX < 210 ? [new THREE.Vector3(a.x, 0, a.z), new THREE.Vector3(a.x + (a.x > 100 ? -100 : 100), 0, a.z), new THREE.Vector3(b.x, 0, b.z)] : null });
  return t;
}
test('a road with a way round is closed: everybody leaves it, nobody drives into the works, and it opens again', () => {
  const t = world(); for (let i = 0; i < 400; i++) t.update(0.05);
  const works = { ...R(195, 205, 70, 130), alongX: false, side: 1 }; t.setWorks([works]);
  assert(t.shut.length > 0); assert.equal(t.single.length, 0); assert.equal(t.closedRects().length, t.shut.length);
  for (let i = 0; i < 1200; i++) t.update(0.05);
  for (let i = 0; i < 6000; i++) { t.update(0.05); for (const c of t.cars) assert(!inside(c.v.group.position, works)); }
  assert(!t.setWorks([works])); t.setWorks([]); assert.equal(t.shut.length, 0); assert(t.edges.every(e => !e.shut && !e.one));
});
test('the only road to a place: one lane, never both directions at once, never in the lane that is dug up', () => {
  const t = world(), works = { ...R(300, 360, 195, 205), alongX: true, side: 1 }; for (let i = 0; i < 400; i++) t.update(0.05);
  t.setWorks([works]); assert.equal(t.shut.length, 0); assert.equal(t.single.length, 2); assert.notEqual(t.single[0].one.coned, t.single[1].one.coned);
  for (const [i, e] of t.single.entries()) { t.cars[i].e = e; t.cars[i].s = 5; t.cars[i].ox = t.cars[i].oz = 0; }
  for (let i = 0; i < 1200; i++) t.update(0.05);   // (whoever was already there when the works began drives out first)
  for (const [i, e] of t.single.entries()) Object.assign(t.cars[i], { e, s: 5, ox: 0, oz: 0, let: null, late: null });
  let through = [0, 0];
  for (let i = 0; i < 12000; i++) { t.update(0.05); const dirs = new Set(); for (const c of t.cars) { const p = c.v.group.position; if (!inside(p, works)) continue; const k = t.single.indexOf(c.e); dirs.add(k); through[k]++; assert(p.z < 200.1, 'in the dug-up lane'); } assert(dirs.size < 2); }
  assert(through[0] > 0 && through[1] > 0); for (let s = 0; s < 400; s++) { t.update(0.1); assert(!(t.mayGo(t.single[0]) && t.mayGo(t.single[1]))); }
});
test('cars from both sides that are there when the works begin get out: nobody is stuck nose to nose', () => {
  for (let k = 0; k < 12; k++) {
    const t = world(), works = { ...R(300, 360, 195, 205), alongX: true, side: 1 }; for (let i = 0; i < 200; i++) t.update(0.05);
    const es = t.edges.filter(e => e.len > 250 && e.from.z === e.to.z && Math.max(e.from.x, e.to.x) > 400), mine = t.cars.slice(0, 2); assert.equal(es.length, 2);
    mine.forEach((c, i) => { c.e = es[i]; c.s = 115 + k * 2; c.ox = c.oz = 0; }); t.setWorks([works]);
    const still = new Map(); let longest = 0, crossed = new Set();
    for (let i = 0; i < 8000; i++) { t.update(0.05); for (const c of t.cars) { if (c.let === c.e && c.e.one && c.s > c.e.one.b) crossed.add(c); const n = c.speed < 0.1 ? (still.get(c) || 0) + 0.05 : 0; still.set(c, n); longest = Math.max(longest, n); } }
    assert(longest < 120, `a car stood still for ${Math.round(longest)} s`); assert(mine.every(c => crossed.has(c)), 'one never got through');
  }
});
test('cars waiting for each other at a junction sort it out; a queue at the lights stays a queue', () => {
  for (let k = 0; k < 4; k++) {
    const t = world(), still = new Map(); for (let i = 0; i < 400; i++) t.update(0.05); t.setWorks([{ ...R(300, 360, 195, 205), alongX: true, side: 1 }]); let longest = 0;
    for (let i = 0; i < 8000; i++) { t.update(0.05); for (const c of t.cars) { const n = c.speed < 0.1 && !c.e.one ? (still.get(c) || 0) + 0.05 : 0; still.set(c, n); longest = Math.max(longest, n); } }
    assert(longest < 90, `a car stood at a junction for ${Math.round(longest)} s`);
  }
});
test('a pothole being mended never closes a road, and the sign points the way you turn', () => {
  const t = world(); t.setWorks([{ ...R(193, 207, 93, 107), alongX: false, side: 1, minor: true }]); assert.equal(t.shut.length, 0); assert(t.single.length > 0);
  const e = { from: { x: 0, z: 0 }, to: { x: 0, z: 10 }, len: 10 }, to = (x, z) => ({ from: { x: 0, z: 0 }, to: { x, z }, len: 10 });
  assert.equal(turnOf(e, to(-10, 0)), 'right'); assert.equal(turnOf(e, to(10, 0)), 'left'); assert.equal(turnOf(e, to(0, 10)), 'ahead'); assert.equal(turnOf(e, to(0, -10)), 'back');
});
