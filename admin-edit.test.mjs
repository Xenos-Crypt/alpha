import test from 'node:test';
import assert from 'node:assert/strict';
import { rotXZ, moveRect } from './admin-edit.js';

test('a quarter-turn moves a point the way a Y rotation turns a model', () => {
  // three.js: rotating (1, 0) by +90° about Y gives (0, -1)
  assert.deepEqual(rotXZ(1, 0, 0, 0, 1).map(n => +n.toFixed(6) + 0), [0, -1]);
  assert.deepEqual(rotXZ(1, 0, 0, 0, 4), [1, 0]);
  assert.deepEqual(rotXZ(5, 3, 5, 3, 3), [5, 3]);   // the pivot stays put
});

test('an invisible wall turns and moves with its thing, and undoing puts it back', () => {
  const r = { minX: 10, maxX: 12, minZ: 0, maxZ: 6 };   // 2 wide, 6 deep
  moveRect(r, 11, 3, 1, 5, -2);
  assert.equal(r.maxX - r.minX, 6); assert.equal(r.maxZ - r.minZ, 2);   // now 6 wide, 2 deep
  assert.equal((r.minX + r.maxX) / 2, 16); assert.equal((r.minZ + r.maxZ) / 2, 1);   // centre moved by (5, -2)
  moveRect(r, 16, 1, -1, -5, 2);   // the undo: turn back about the new centre, move back
  assert.deepEqual(r, { minX: 10, maxX: 12, minZ: 0, maxZ: 6 });
});

test('a round wall moves its centre', () => {
  const c = { circleX: 2, circleZ: 0, circleRadius: 1 };
  moveRect(c, 0, 0, 2, 1, 1);
  assert.deepEqual([c.circleX, c.circleZ], [-1, 1]);
});

test('a place built into one group at the origin is taken apart; a bench, a car or a single wall is not', async () => {
  const THREE = await import('three');
  const { holdsPieces } = await import('./admin-edit.js');
  const box = () => new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
  const place = new THREE.Group(); place.add(box(), box(), box());   // e.g. the hospital forecourt: pieces in world positions
  assert.equal(holdsPieces(place), true);
  const bench = new THREE.Group(); bench.position.set(-186, 0, -232.8); bench.add(box(), box());   // one thing, placed as a whole
  assert.equal(holdsPieces(bench), false);
  const turned = new THREE.Group(); turned.rotation.y = 0.5; turned.add(box(), box());
  assert.equal(holdsPieces(turned), false);
  const lone = new THREE.Group(); lone.add(box());   // a single piece is the thing itself
  assert.equal(holdsPieces(lone), false);
  assert.equal(holdsPieces(box()), false);
});
