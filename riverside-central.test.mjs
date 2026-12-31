import test from 'node:test';
import assert from 'node:assert/strict';
import { STATIONS, stationFootprint } from './intercity-rail.js';

// The Capital's outer streets by Riverside Central (regional-environment.js: 16 m wide, every 40 m).
const WEST_STREET = { minX: 112, maxX: 128, minZ: 680, maxZ: 928 }, SOUTH_STREET = { minX: 112, maxX: 448, minZ: 912, maxZ: 928 };
const CORNER_BUILDING = { minX: 130.2, maxX: 149.8, minZ: 890.3, maxZ: 909.9 };
const hit = (a, b) => a.minX < b.maxX && a.maxX > b.minX && a.minZ < b.maxZ && a.maxZ > b.minZ;
const s = STATIONS.find(x => x.name === 'Riverside Central');

test('Riverside Central: stairs, lift and legs stand off the streets and out of the corner building', () => {
  for (const part of stationFootprint(s)) for (const [n, r] of Object.entries({ WEST_STREET, SOUTH_STREET, CORNER_BUILDING }))
    assert.ok(!hit(part, r), `${part.name} (${part.minX}..${part.maxX}, ${part.minZ}..${part.maxZ}) stands in ${n}`);
});

test('its paving touches the zebra crossing, the foot of the stairs and the lift door', () => {
  const on = (x, z) => s.paving.some(p => x >= p.minX && x <= p.maxX && z >= p.minZ && z <= p.maxZ);
  const f = Object.fromEntries(stationFootprint(s).map(p => [p.name, p]));
  assert.ok(on(112, 910), 'the west end of the zebra at z 910');
  assert.ok(on((f.stairs.minX + f.stairs.maxX) / 2, f.stairs.minZ - 0.1), 'the foot of the stairs');
  assert.ok(on((f.lift.minX + f.lift.maxX) / 2, f.lift.minZ - 0.1), 'the lift door');
  for (const p of s.paving) assert.ok(!hit(p, WEST_STREET) && !hit(p, SOUTH_STREET), 'paving on the carriageway');
});
