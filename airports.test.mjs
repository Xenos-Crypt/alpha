// Airports for the cities (airports.js) and the scheduled flight that goes round them (transport.js flight plans).
import test from 'node:test';import assert from 'node:assert/strict';
import { AIRPORTS, airportLand, flightPlan } from './airports.js';import { DOME } from './border.js';import { LINKS } from './road-links.js';
const inside = (x, z, m = 0) => Math.hypot(x - DOME.x, z - DOME.z) < DOME.r - m;
test('every airport: inside the dome, a road in, its parts on its own ground, none on top of another', () => {
  const lands = AIRPORTS.map(airportLand);
  for (const [i, A] of AIRPORTS.entries()) {
    const l = lands[i]; for (const [x, z] of [...A.a, A.stand, A.tower, A.plane, [A.apron[0], A.apron[2]], [A.apron[1], A.apron[3]], [A.apron[1], A.apron[2]], [A.apron[0], A.apron[3]]]) assert(inside(x, z, 40), A.name + ' ' + x + ',' + z);
    assert(LINKS.some(r => r[0] === A.road[0] && r[1] === A.road[1]), 'road in');
    const [tx, tz, , td] = A.terminal; assert(A.road[2] <= tz + td / 2 + 1 && A.road[3] > tz + td / 2, 'the road comes to the front of the terminal');
    for (const [x, z] of [A.stand, A.plane, A.tower, [tx, tz]]) assert(x > l.minX && x < l.maxX && z > l.minZ && z < l.maxZ);
    const ap = A.apron; assert(A.stand[0] > ap[0] && A.stand[0] < ap[1] && A.stand[1] > ap[2] && A.stand[1] < ap[3], 'the stand is on the apron');
  }
  assert(!(lands[0].maxX > lands[1].minX && lands[1].maxX > lands[0].minX && lands[0].maxZ > lands[1].minZ && lands[1].maxZ > lands[0].minZ));
});
test('the flight lands on the runway, taxis to the stand, and stays inside the shield', () => {
  for (const A of AIRPORTS) {
    const P = flightPlan(A), [[x0, z0], [x1, z1]] = A.a, on = q => Math.abs((q.x - x0) * (z1 - z0) - (q.z - z0) * (x1 - x0)) / Math.hypot(x1 - x0, z1 - z0) < A.W / 2;
    assert(on(P.touch) && P.touch.y === 0); assert(on(P.taxi[0])); assert.deepEqual([P.stand.x, P.stand.z], A.stand);
    for (const q of [P.from, P.up]) assert(inside(q.x, q.z, 80), A.name + ' ' + q.x + ',' + q.z);
    assert(P.from.y > 40 && P.up.y > 40);
  }
});
test('the apron meets the taxiway and the road edge to edge, never under them (no flicker)', () => {
  // world_bugs petition:surface-overlap:47,-19 (1169, -482) and -5,41 (-115, 1036): apron and asphalt at one height
  const over = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > 0 && Math.min(a[3], b[3]) - Math.max(a[2], b[2]) > 0;
  for (const A of AIRPORTS) {
    const [[x0, z0], [x1, z1]] = A.a, alongX = z0 === z1;
    const taxi = alongX ? [Math.min(x0, x1), Math.max(x0, x1), A.taxiZ - 7, A.taxiZ + 7] : [A.taxiX - 7, A.taxiX + 7, Math.min(z0, z1), Math.max(z0, z1)];
    assert(!over(A.apron, taxi), A.name + ': apron under the taxiway');
    assert(!over(A.apron, A.road), A.name + ': apron under the road');
  }
});
