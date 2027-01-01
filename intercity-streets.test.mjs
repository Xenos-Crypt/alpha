import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { ROUTE, STATIONS, stationFootprint, buildIntercityRail } from './intercity-rail.js';

// Ashford's street grid (main.js: 330 m of asphalt, 10 m streets every 40 m) and the Anthos Bay hotel (beach.js).
const TOWN = { minX: -165, maxX: 165, minZ: -165, maxZ: 165 }, HOTEL = { minX: 68, maxX: 128, minZ: 189, maxZ: 201 };
const hit = (a, b) => a.minX < b.maxX && a.maxX > b.minX && a.minZ < b.maxZ && a.maxZ > b.minZ;
// the Capital's west street (x 112-128) and its cross streets every 40 m, as regional-environment.js lays them
const capitalRoad = (x, z) => z > 672 && z < 928 && x > 112 && x < 448 && (Math.abs(x - Math.round(x / 40) * 40) <= 7.5 || Math.abs(z - Math.round(z / 40) * 40) <= 7.5);

function build() {
  const colliders = [], player = new THREE.Vector3();
  const rail = buildIntercityRail({ scene: new THREE.Scene(), sign() {}, destinations: [], interactables: [], planeBlocks: [], colliders, toast() {}, canBoard: () => true, prepare() {}, move: p => player.copy(p), carry() {}, playerPosition: () => player });
  return { rail, colliders, player };
}

test('the line keeps out of the town streets and the hotel', () => {
  for (let i = 1; i < ROUTE.length; i++) {
    const [a, b] = [ROUTE[i - 1], ROUTE[i]], r = { minX: Math.min(a[0], b[0]) - 3.5, maxX: Math.max(a[0], b[0]) + 3.5, minZ: Math.min(a[1], b[1]) - 3.5, maxZ: Math.max(a[1], b[1]) + 3.5 };
    assert.ok(!hit(r, HOTEL), `segment ${i} runs through the hotel`);
    assert.ok(!hit(r, TOWN), `segment ${i} runs down a town street`);
  }
});

test('Ashford Outskirts stands beside the town, its paving from the kerb to the stairs and the lift', () => {
  const s = STATIONS[0], on = (x, z) => s.paving.some(p => x >= p.minX && x <= p.maxX && z >= p.minZ && z <= p.maxZ), f = Object.fromEntries(stationFootprint(s).map(p => [p.name, p]));
  for (const part of Object.values(f)) assert.ok(!hit(part, TOWN), `${part.name} stands in the town`);
  assert.ok(on(165, 113), 'the zebra crossing at z 113');
  assert.ok(on((f.stairs.minX + f.stairs.maxX) / 2, f.stairs.minZ - 0.1), 'the foot of the stairs');
  assert.ok(on((f.lift.minX + f.lift.maxX) / 2, f.lift.minZ - 0.1), 'the lift door');
});

test('no leg stands in the Capital\'s streets, and every leg on land is solid', () => {
  const { rail, colliders } = build();
  rail.clearRoads(capitalRoad, (x, z) => x < 200 && z > 253 && z < 672);
  const west = rail.legs.filter(l => l.minZ > 680 && l.maxZ < 912 && l.minX < 130);
  assert.equal(west.length, 12, 'six portals, two legs each');
  for (const l of rail.legs) {
    for (const x of [l.minX, l.maxX]) for (const z of [l.minZ, l.maxZ]) assert.ok(!capitalRoad(x, z), `a leg at ${x}, ${z} stands in the road`);
    const inWater = l.minZ > 253 && l.maxZ < 672 && l.minX < 200;
    assert.equal(colliders.some(c => c.minX === l.minX && c.minZ === l.minZ && c.maxX === l.maxX && c.maxZ === l.maxZ), !inWater);
  }
});

test('no leg stands in the beach football pitch, the volleyball court, the huts or the ships\' channel', () => {
  const { rail } = build(); rail.clearRoads(capitalRoad);
  const keep = { pitch: { minX: 176, maxX: 204, minZ: 208, maxZ: 224 }, court: { minX: 174, maxX: 186, minZ: 173.5, maxZ: 182.5 }, huts: { minX: 100, maxX: 202, minZ: 189, maxZ: 194 }, channel: { minX: -400, maxX: 400, minZ: 400, maxZ: 416 } };
  for (const l of rail.legs) for (const [n, r] of Object.entries(keep)) assert.ok(!hit(l, r) || l.minX > 400, `a leg at ${l.minX}, ${l.minZ} stands in the ${n}`);
});

test('a save from before the station moved: the train waits at a station, the player wakes on the platform', () => {
  const { rail, player } = build();
  player.set(125.7, 6.6, 140);
  rail.restore({ distance: 30, index: 0, direction: 1, wait: 9, rider: false });
  assert.equal(rail.state.distance, 30);
  assert.ok(Math.abs(rail.groundAt(player.x, player.z, player.y) - 6.6) < 1e-9, 'on the platform');
  rail.restore({ distance: 845, index: 1, direction: 1, wait: 9, rider: false });
  assert.equal(rail.state.distance, rail.stops[1].distance);
  player.set(50, 0, 50); rail.restore(rail.snapshot()); assert.equal(player.x, 50, 'nobody else is moved');
});
