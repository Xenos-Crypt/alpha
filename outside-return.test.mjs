// Coming back inside the dome by any way but the gate (fainting and waking at home, an admin teleport, a taxi) must
// end your time outside. Before, the "outside" flag stayed set and the next step on the ground threw you back out
// to the snow (story.js clampOutside), even after a reload, so a player could never get back in.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

const el = () => ({ style: {}, append() {}, set innerHTML(v) {}, set textContent(v) {}, addEventListener() {} });
globalThis.document ??= { createElement: el, body: el(), head: el() };
const { createStory } = await import('./story.js');
const DOME = { x: 170, z: 150, r: 1350 };

function story() {
  const player = { position: new THREE.Vector3() };
  const s = createStory({ S: { tick: 0 }, DOME, scene: new THREE.Scene(), interactables: [], player: () => player, teleport: (at) => player.position.copy(at),
    raiseWanted() {}, toast() {}, setWaypoint() {}, makeMonster: () => ({ root: new THREE.Group() }), message() {}, system: () => null });
  return { s, p: player.position };
}

test('back inside the shield by another way: you are in, and you stay where you are', () => {
  const { s, p } = story();
  s.goOut(new THREE.Vector3(DOME.x, 0.2, DOME.z + DOME.r + 70), null);
  assert.equal(s.T.outside, true);
  for (const [x, z] of [[DOME.x, DOME.z - 488], [DOME.x, DOME.z], [DOME.x + 900, DOME.z]]) {   // home, the town centre, the east
    s.T.outside = true; p.set(x, 0.3, z);
    assert.equal(s.clampOutside(p), false);
    assert.equal(s.T.outside, false);
    assert.deepEqual([p.x, p.z], [x, z]);
  }
});

test('still outside: the shield keeps you out and the river keeps you in', () => {
  const { s, p } = story();
  s.goOut(new THREE.Vector3(DOME.x, 0.2, DOME.z + DOME.r + 70), null);
  p.set(DOME.x, 0.2, DOME.z + DOME.r + 10);   // walking at the shield from the snow
  assert.equal(s.clampOutside(p), true);
  assert.equal(s.T.outside, true);
  assert(Math.abs(Math.hypot(p.x - DOME.x, p.z - DOME.z) - (DOME.r + 40)) < 1e-6);
});
