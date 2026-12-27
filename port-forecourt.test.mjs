// The port terminal's raised base must be exactly where you can stand on it. It used to reach 4 m past the front
// wall (z 165 to 169) while the ground there stayed at 0, so you sank to the waist in front of the door, the visitor
// steps were buried in the slab, and the town's x -160 street ran into it (residents' report building-on-road:-6,7).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

globalThis.document ??= { createElement: () => ({ getContext: () => null, style: {} }) };
const { buildHarbour } = await import('./harbour.js');

function harbour() {
  const scene = new THREE.Scene(), boxes = [];
  const box = (w, h, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d)); m.position.set(x, y, z); scene.add(m); boxes.push({ w, h, d, x, y, z }); return m; };
  const h = buildHarbour({ scene, box, colliders: [], interactables: [], makeTex: () => new THREE.Texture(), makePerson: () => { const rig = new THREE.Group(), root = new THREE.Group(); root.add(rig); return { root, rig, parts: {} }; }, animatePerson() {}, toast() {}, planeBlocks: [] });
  return { h, boxes };
}

test('the terminal base (the 1.2 m slab under the terminal) can be stood on wherever it is', () => {
  const { h, boxes } = harbour();
  const base = boxes.find(b => b.w === 60 && b.h === 1.2);
  assert.ok(base, 'the terminal base exists');
  for (let x = base.x - base.w / 2 + 0.5; x < base.x + base.w / 2; x += 2)
    for (let z = base.z - base.d / 2 + 0.5; z < base.z + base.d / 2; z += 2)
      assert.equal(h.groundAt(x, z), 1.2, `standing on the base at (${x}, ${z})`);
});

test('the visitor steps rise from the ground to the door, clear of the base, and the street stays clear of it', () => {
  const { h, boxes } = harbour();
  const base = boxes.find(b => b.w === 60 && b.h === 1.2);
  assert.equal(base.z - base.d / 2, 169, 'the base starts at the front wall');
  assert.equal(h.groundAt(-182, 163.2) < 0.1, true);
  assert.equal(Math.abs(h.groundAt(-182, 168.9) - 1.2) < 0.05, true);
  // the x -160 street (x -164.5…-155.5) ends at the town's asphalt edge, z 165: nothing raised in front of the terminal
  for (let x = -164; x <= -156; x++) for (const z of [164, 166, 168]) assert.equal(h.groundAt(x, z), null);
});
