// A second way round in the west (the ring road behind the airport) and in the east (the road over Sunset Ridge counts as a road).
import test from 'node:test';import assert from 'node:assert/strict';
import { LINKS } from './road-links.js';import { ACCESS_ROADS } from './access-roads.js';import { onHillRoad, RIDGE_ROAD } from './hills.js';
const touch = (p, q) => p[0] < q[1] && q[0] < p[1] && p[2] < q[3] && q[2] < p[3], has = (r, x, z) => x >= r[0] && x <= r[1] && z >= r[2] && z <= r[3];
test('the west has a ring: north road, round the airport, airport road; and the prison road joins it', () => {
  const ring = LINKS.filter(r => r[0] < -455 && has([-1002, -455, -442, 272], r[0], r[2]) && r[1] - r[0] + r[3] - r[2] > 60), at = (x, z) => ring.find(r => has(r, x, z));
  const seen = new Set([at(-461, -400)]); for (let more = true; more;) { more = false; for (const r of ring) if (!seen.has(r) && [...seen].some(s => touch(s, r))) { seen.add(r); more = true; } }
  for (const [x, z] of [[-461, -440], [-700, -330], [-905, 0], [-665, 257], [-998, 266]]) assert(at(x, z) && seen.has(at(x, z)), x + ',' + z);
  const prison = ACCESS_ROADS.find(r => r[0] === -1001.5 && r[3] === 693.5); assert([...seen].some(r => touch(r, prison)));
  for (const r of seen) assert(!(r[0] < -520 && r[1] > -600 && r[2] < 240 && r[3] > -240), 'clear of the runway');
});
test('the road over the ridge is a road from end to end, and joins at both ends', () => {
  for (let z = 562; z < 1095; z += 5) assert(onHillRoad(960, z)); assert(!onHillRoad(945, 800));
  assert(LINKS.some(r => has(r, 960, RIDGE_ROAD.minZ + 2))); assert(RIDGE_ROAD.maxZ > 1093);
});
