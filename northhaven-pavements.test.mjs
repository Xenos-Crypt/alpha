// Northhaven's public buildings must leave the pavement free: pedestrians walk between the four corners of each
// block, 11 m from its centre (main.js cornerPos), and the street's kerb is 12 m out. A building wider than 20 m put
// its walls on those corners, so walkers there kept walking into a wall (world_bugs petition:person-stuck:47,-12 ...).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { buildWorldExpansion } from './world-expansion.js';

test('no Northhaven wall stands on a pavement corner or past the kerb', () => {
  const solids = [], civicBuildings = [], player = new THREE.Vector3();
  buildWorldExpansion({ scene: new THREE.Scene(), box(w, h, d, x, y, z, c, solid) { if (solid) solids.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 }); }, sign() {},
    makePerson: () => ({ root: new THREE.Group() }), animatePerson() {}, interactables: [], destinations: [], civicBuildings,
    makeMonster: (type, level, pos) => ({ type, level, alive: true, hp: 50, maxHp: 50, root: { position: pos.clone() }, h: { rig: new THREE.Group() } }),
    playerPosition: () => player, reportIntrusion() {}, civilians: () => [], killCivilian() {}, talk() {}, food() {}, heal() {}, fence() {}, tree() {} });
  const sites = civicBuildings.filter(b => b.name.startsWith('Northhaven '));
  assert.equal(sites.length, 13);
  for (const b of sites) {
    // the footprint stays inside the 1 m clear of the corners (and so 2 m clear of the kerb)
    assert(b.maxX - b.x <= 10 && b.x - b.minX <= 10 && b.maxZ - b.z <= 10 && b.z - b.minZ <= 10, b.name);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const cx = b.x + sx * 11, cz = b.z + sz * 11;
      const hit = solids.find(s => cx > s.minX - 0.3 && cx < s.maxX + 0.3 && cz > s.minZ - 0.3 && cz < s.maxZ + 0.3);
      assert(!hit, `${b.name}: pavement corner (${cx}, ${cz}) is inside a wall`);
    }
  }
});
