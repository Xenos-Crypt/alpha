// Create Mode: Auto create lays out every theme with nothing inside anything else, and turning between a
// building's own coordinates and the world goes both ways.
import test from 'node:test';
import assert from 'node:assert/strict';
import { autoCreate, THEMES, SIZES } from './create-auto.js';
import { toLocal, toWorld } from './create-building.js';

// the catalogue entries auto create uses, with their sizes and layers (as in create.js)
const defs = {
  plaza: [10, 10, 'ground'], pavement: [10, 10, 'ground'], road: [10, 10, 'ground', 1], zebra: [10, 10, 'ground', 1], cross: [10, 10, 'ground', 1], lawn: [10, 10, 'ground'], pond: [10, 8, 'ground', 0, 1],
  railing: [4, 1], warehouse: [20, 14], crates: [2, 2], barrier: [3, 1], sandbags: [3, 1], container: [6, 3],
  cottage: [8, 7], house: [10, 8], terrace: [18, 8], bungalow: [12, 9], flats: [16, 12], office: [14, 14], shop: [10, 10], cafe: [10, 8], supermarket: [24, 18], school: [24, 16], hospital: [24, 20], police: [16, 12], fire: [16, 14],
  bench: [2, 1], fountain: [6, 6], picnic: [2, 2], lamp: [1, 1], 'bed-tApeldoorn': [2, 2], 'bed-rIngrid': [2, 2], 'bed-lavender': [2, 2],
};
for (const t of ['oak', 'birch', 'pine', 'cherry', 'maple', 'willow', 'beech']) defs['tree-' + t] = [2, 2];
const free = ['car-hatch', 'car-saloon', 'car-suv', 'car-sports', 'car-taxi', 'car-van', 'wpn-pistol', 'wpn-rifle', 'wpn-shotgun', 'wpn-blaster', 'wpn-plasma', 'wpn-rocket'];
for (const k of free) defs[k] = k.startsWith('car') ? [2, 5, 'object', 0, 0, 1] : [1, 1, 'object', 0, 0, 1];
for (const j of ['resident', 'shopkeeper', 'waiter', 'doctor', 'teacher', 'office', 'builder', 'jogger', 'firefighter', 'police', 'soldier', 'gangster', 'raider', 'blasterman']) defs['person-' + j] = [1, 1, 'object', 0, 0, 1];
const BY_ID = Object.fromEntries(Object.entries(defs).map(([id, [w, d, layer = 'object', road = 0, pond = 0, fr = 0]]) => [id, { id, w, d, layer, road: !!road, pond: !!pond, free: !!fr }]));
const rect = (def, x, z, r) => { const [w, d] = r % 2 ? [def.d, def.w] : [def.w, def.d]; return { x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }; };
const overlap = (a, b) => a.x0 < b.x1 - .01 && a.x1 > b.x0 + .01 && a.z0 < b.z1 - .01 && a.z1 > b.z0 + .01;

function run(theme, size) {
  const items = [];
  const blocked = (def, x, z, r) => { const R = rect(def, x, z, r); for (const it of items) { const o = BY_ID[it.p], Q = rect(o, it.x, it.z, it.r); if (!overlap(R, Q)) continue; if (o.layer === def.layer) return 'taken'; const g = def.layer === 'ground' ? def : o, ob = def.layer === 'ground' ? o : def; if (g.pond) return 'pond'; if (g.road && !ob.free) return 'road'; } return null; };
  const out = autoCreate({ theme, size, seed: 42 }, { BY_ID, blocked, add: it => items.push(it) });
  return { items, out };
}

for (const theme of Object.keys(THEMES)) for (const size of Object.keys(SIZES)) {
  test(`auto create: ${theme}, ${size}`, () => {
    const { items, out } = run(theme, size);
    assert.ok(items.length > 30, `${theme} ${size}: only ${items.length} things`);
    assert.ok(out.start && Number.isFinite(out.start.x), 'it says where you start');
    // nothing on the same layer overlaps anything else
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j], A = BY_ID[a.p], B = BY_ID[b.p];
      if (A.layer !== B.layer) continue;
      assert.ok(!overlap(rect(A, a.x, a.z, a.r), rect(B, b.x, b.z, b.r)), `${a.p} at ${a.x},${a.z} overlaps ${b.p} at ${b.x},${b.z}`);
    }
    const count = p => items.filter(i => i.p.startsWith(p)).length;
    if (theme === 'fight') { assert.ok(count('person-gangster') + count('person-raider') + count('person-blasterman') >= 5, 'enemies'); assert.equal(count('wpn-'), 6, 'one of every weapon'); assert.ok(count('warehouse') >= 1, 'a warehouse'); }
    else { assert.ok(count('person-') >= 5, 'people'); assert.ok(count('car-') >= 2, 'cars'); }
  });
}

test('a building turned any quarter turn: world to its own coordinates and back', () => {
  for (const r of [0, 1, 2, 3]) { const it = { x: 7, z: -11, r }; const w = toWorld(it, 2.5, -1.25), l = toLocal(it, w.x, w.z); assert.ok(Math.abs(l.x - 2.5) < 1e-9 && Math.abs(l.z + 1.25) < 1e-9); }
  // three.js turns the building by -r quarter turns: at r = 1, -90° about y, its front (+z) faces -x
  const w = toWorld({ x: 0, z: 0, r: 1 }, 0, 1); assert.ok(Math.abs(w.x + 1) < 1e-9 && Math.abs(w.z) < 1e-9);
});
