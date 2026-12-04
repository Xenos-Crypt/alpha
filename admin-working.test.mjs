import test from 'node:test';
import assert from 'node:assert/strict';
import { poseAt } from './admin-working.js';

// a gate 4 m long along x, 2 m tall, the admin standing to its south (+z): outwards is +z
const gate = { x0: -2, x1: 2, z0: -0.1, z1: 0.1, y0: 0, y1: 2 }, out = { ox: 0, oz: 1 };
const freeEnd = (p, len) => { const ex = (-p.hinge[0]) / Math.abs(p.hinge[0] || 1) * len; const a = p.angle; return [p.hinge[0] + ex * Math.cos(a), p.hinge[1] - ex * Math.sin(a)]; };

test('rises by its own height, sinks by it, nothing when shut', () => {
  assert.equal(poseAt(gate, { move: 'rise', ...out }, 1).dy, 2.05);
  assert.equal(poseAt(gate, { move: 'sink', ...out }, 1).dy, -2.05);
  assert.equal(poseAt(gate, { move: 'rise', ...out }, 0).dy, 0);
});

test('left and right are as the admin faced it', () => {
  // facing north (-z) from the south, their left is -x and their right is +x
  assert.ok(poseAt(gate, { move: 'slide', side: 'right', ...out }, 1).dx > 3.5);
  assert.ok(poseAt(gate, { move: 'slide', side: 'left', ...out }, 1).dx < -3.5);
  assert.equal(poseAt(gate, { move: 'swing', side: 'left', way: 'out', ...out }, 1).hinge[0], -2);
  assert.equal(poseAt(gate, { move: 'swing', side: 'right', way: 'out', ...out }, 1).hinge[0], 2);
});

test('outwards swings towards where the admin stood, inwards away from them', () => {
  for (const side of ['left', 'right']) {
    const o = poseAt(gate, { move: 'swing', side, way: 'out', ...out }, 1), i = poseAt(gate, { move: 'swing', side, way: 'in', ...out }, 1);
    assert.ok(freeEnd(o, 4)[1] > 3.9, `${side} hinge, outwards: the free end ends up on the admin's side`);
    assert.ok(freeEnd(i, 4)[1] < -3.9, `${side} hinge, inwards: the free end ends up on the far side`);
  }
});
