import test from 'node:test';
import assert from 'node:assert/strict';
import { fenceAround, fenceEntries, areaOf, KINDS, LONGEST } from './create-fence.js';
const P = (id, cat, name, icon, w, d, o) => ({ id, w, d, ...o }), DEF = Object.fromEntries([...fenceEntries(P), P('railing', '', '', '', 4, 1, {})].map(d => [d.id, d]));
const rect = q => { const D = DEF[q.p], [w, d] = q.r % 2 ? [D.d, D.w] : [D.w, D.d]; return [q.x - w / 2, q.x + w / 2, q.z - d / 2, q.z + d / 2]; };
const hits = (a, b) => a[0] < b[1] - .01 && a[1] > b[0] + .01 && a[2] < b[3] - .01 && a[3] > b[2] + .01;
// every metre round the edge has exactly one piece, except where something is in the way
function check(R, kind, things = []) {
  const free = (p, x, z, r) => things.find(t => hits(rect({ p, x, z, r }), t.at))?.why || null, F = fenceAround(R, kind, free), seen = new Map();
  for (const q of F.pieces) { assert.ok(DEF[q.p], q.p); const [a, b, c, d] = rect(q); for (let x = a; x < b - .01; x++) for (let z = c; z < d - .01; z++) { const k = `${x},${z}`; assert.ok(Number.isInteger(x) && Number.isInteger(z), 'on the grid'); assert.ok(!seen.has(k), 'nothing twice'); seen.set(k, 1); } assert.ok(!things.some(t => hits([a, b, c, d], t.at)), 'nothing in the way'); }
  for (let x = R.x0; x < R.x1; x++) for (let z = R.z0; z < R.z1; z++) { const edge = x === R.x0 || x === R.x1 - 1 || z === R.z0 || z === R.z1 - 1, taken = things.some(t => hits([x, x + 1, z, z + 1], t.at)); if (!taken) assert.equal(seen.has(`${x},${z}`), edge, `${x},${z}`); }
  return F;
}
test('an area is fenced all the way round, whatever its size, with one gate', () => {
  for (const kind of Object.keys(KINDS)) for (const [w, h] of [[6, 6], [7, 9], [40, 23], [200, 200]]) { const F = check({ x0: -5, x1: -5 + w, z0: 3, z1: 3 + h }, kind); assert.equal(F.pieces.filter(q => /gate/.test(q.p)).length, 1); }
});
test('a road goes through instead of a gate', () => {
  const road = { at: [0, 10, -100, 100], why: 'That would be in the road' }, F = check({ x0: -20, x1: 30, z0: -20, z1: 20 }, 'wire', [road]); assert.equal(F.road, true); assert.equal(F.gate, false);
  const side = check({ x0: -20, x1: 30, z0: -20, z1: 20 }, 'wood', [{ at: [-100, 0, 0, 10], why: 'That would be in the road' }]); assert.equal(side.road, true);
  const tree = check({ x0: -20, x1: 30, z0: -20, z1: 20 }, 'wood', [{ at: [-20, -18, 0, 2], why: "There's already an oak there" }]); assert.equal(tree.gate, true); assert.equal(tree.skipped, 2);
});
test('corners picked either way round, and not too big or small', () => {
  assert.deepEqual(areaOf({ x: 10, z: 10 }, { x: -2.4, z: 0 }), { x0: -3, x1: 10, z0: 0, z1: 10, ok: true }); assert.equal(areaOf({ x: 0, z: 0 }, { x: 3, z: 30 }).ok, false); assert.equal(areaOf({ x: 0, z: 0 }, { x: 900, z: 30 }).x1, LONGEST);
});
