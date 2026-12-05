// Improvise (admin-improvise.js): cutting, removing, dissecting and resizing a wall's pieces, measured in metres
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { cutOut, removeSection, dissect, extend, setSize, dropPiece, sameAs, boxInfo, pieceMesh } from './admin-improvise.js';

const wall = () => [{ a0: 0, a1: 10, h: 3, t: 0.3 }];
const spans = l => l.map(p => [p.a0, p.a1]);

test('cut out 1 m to 2 m: three pieces, the middle one its own, nothing lost', () => {
  const l = cutOut(wall(), 0, 1, 2);
  assert.deepEqual(spans(l), [[0, 1], [1, 2], [2, 10]]);
  assert.equal(l[1].cut, true);
  // measured from the main piece's start: cutting 0.5–1 of the last piece (2–10) is 2.5–3 along the wall
  assert.deepEqual(spans(cutOut(l, 2, 0.5, 1)), [[0, 1], [1, 2], [2, 2.5], [2.5, 3], [3, 10]]);
});
test('remove a section leaves a gap; a section outside the piece does nothing', () => {
  assert.deepEqual(spans(removeSection(wall(), 0, 4, 5)), [[0, 4], [5, 10]]);
  assert.deepEqual(spans(removeSection(wall(), 0, 0, 3)), [[3, 10]]);
  const w = wall(); assert.equal(removeSection(w, 0, 12, 14), w);
});
test('dissect at every mark, and refuse silly numbers of pieces', () => {
  assert.deepEqual(spans(dissect(wall(), 0, 2.5)), [[0, 2.5], [2.5, 5], [5, 7.5], [7.5, 10]]);
  assert.deepEqual(spans(dissect(wall(), 0, 3)), [[0, 3], [3, 6], [6, 9], [9, 10]]);
  const w = wall(); assert.equal(dissect(w, 0, 0.01), w); assert.equal(dissect(w, 0, 20), w);
});
test('longer, shorter, higher, thinner; a piece taken away', () => {
  assert.deepEqual(spans(extend(wall(), 0, 2, 'end')), [[0, 12]]);
  assert.deepEqual(spans(extend(wall(), 0, 2, 'start')), [[-2, 10]]);
  assert.deepEqual(spans(extend(wall(), 0, -4, 'end')), [[0, 6]]);
  assert.deepEqual(spans(extend(wall(), 0, -40, 'end')), [[0, 0.05]]);   // (never shorter than 5 cm)
  const s = setSize(setSize(wall(), 0, 'h', 4.5), 0, 't', 0.2); assert.equal(s[0].h, 4.5); assert.equal(s[0].t, 0.2);
  assert.deepEqual(spans(dropPiece(cutOut(wall(), 0, 1, 2), 1)), [[0, 1], [2, 10]]);
  assert.ok(sameAs(wall(), { L: 10, H: 3, T: 0.3 })); assert.ok(!sameAs(extend(wall(), 0, 1), { L: 10, H: 3, T: 0.3 }));
});
test('a piece stands where that part of the wall stood, even when the wall is turned', () => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(10, 3, 0.3), new THREE.MeshBasicMaterial()); m.position.set(100, 1.5, 50); m.rotation.y = Math.PI / 2; m.updateMatrixWorld(true);
  const info = boxInfo(m); assert.deepEqual([info.axis, info.L, info.H, info.T], ['x', 10, 3, 0.3]);
  const p = pieceMesh(THREE, m, info, { a0: 1, a1: 2, h: 3, t: 0.3 });
  const b = new THREE.Box3().setFromObject(p);
  // turned 90°: local +x runs along world -z, so 1–2 m from the start (-5 m) is world z 50 + 4 .. 50 + 3
  assert.ok(Math.abs(b.min.z - 53) < 1e-6 && Math.abs(b.max.z - 54) < 1e-6, `z ${b.min.z}..${b.max.z}`);
  assert.ok(Math.abs(b.min.y - 0) < 1e-6 && Math.abs(b.max.y - 3) < 1e-6);
  // lower: the bottom stays on the ground
  const q = pieceMesh(THREE, m, info, { a0: 0, a1: 10, h: 1, t: 0.3 }), c = new THREE.Box3().setFromObject(q);
  assert.ok(Math.abs(c.min.y) < 1e-6 && Math.abs(c.max.y - 1) < 1e-6);
});
test("a cut piece of a facade shows its own part of the picture, the right way round on both faces", () => {
  const tex = new THREE.Texture(); tex.repeat.set(2, 3);
  const mat = new THREE.MeshStandardMaterial({ map: tex });
  const m = new THREE.Mesh(new THREE.BoxGeometry(8, 9, 0.3), mat), info = boxInfo(m);
  const p = pieceMesh(THREE, m, info, { a0: 2, a1: 4, h: 4.5, t: 0.3 });
  const front = p.material[4].map, back = p.material[5].map, end = p.material[0].map;
  assert.equal(front.repeat.x, 0.5); assert.equal(front.offset.x, 0.5);       // +z face: 2–4 m of 8, from the start
  assert.equal(back.offset.x, 1);                                              // -z face runs the other way: from the far end
  assert.equal(front.repeat.y, 1.5);                                           // half the height: half the windows up
  assert.equal(end.repeat.x, 2);                                               // the ends (across the thickness) unchanged
  assert.equal(mat.map.repeat.x, 2);                                           // the original is untouched
});
