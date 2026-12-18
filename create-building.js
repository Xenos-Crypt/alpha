// CREATE MODE: buildings you can walk into.
//
// A building is hollow: four walls with the windows painted outside and plain walls inside, a real door (or
// doors) at the front that swings open as someone comes up to it, a floor on every storey, a staircase that
// switches back up through all of them, a roof, and furniture that fits what the building is (a house has a
// sofa, a table and beds; a shop has shelves and a counter; a school has desks; a hospital has beds...).
//
// It hands back what play mode needs to walk round it, all in the building's own coordinates (+z is the front):
//   solids:   boxes you can't walk through { x0, x1, z0, z1, y0, y1 }
//   floors:   what you can stand on { x0, x1, z0, z1, y } or a stair { ..., ramp: { axis, from, to, y0, y1 } }
//   doors:    { pivot, x, z, open } (play mode swings them)
//   spots:    where people who work or live here go { work: [...], home: [...] } (inside, on the ground floor)
import * as THREE from 'three';

export const STOREY = 3, WALL = 0.25;
const DOOR_W = 1.3, DOOR_H = 2.3;

export function makeBuilding(h, spec) {
  const { mat, facade, sign, pitchedRoof } = h;
  const { w, d, floors = 1, wall, glass = 0x9cc3d9, frame = 0xf4f1ea, style = 'house', roof = null, rise = 2, doorColour = 0x6b3f22,
    label, labelBg, labelFg, awning, doors = [0], kind = 'house', inside = 0xf1ece2, floorColour = 0xb08a5e } = spec;
  const g = new THREE.Group(), H = floors * STOREY;
  const parts = { solids: [], floors: [], doors: [], spots: { work: [], home: [] }, kind, w, d, storeys: floors };
  const tex = facade(wall, glass, frame, 2, style), inMat = mat(inside, { rough: .9, emissive: inside, ei: .22 });   // (a little light of its own, so rooms aren't dark)
  const outMat = len => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(len / 3.2)) / (tex.image.width / 128), floors); return new THREE.MeshStandardMaterial({ map: t, roughness: .85 }); };
  const box = (sx, sy, sz, x, y, z, m, solid = true) => {
    const e = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; g.add(e);
    if (solid) parts.solids.push({ x0: x - sx / 2, x1: x + sx / 2, z0: z - sz / 2, z1: z + sz / 2, y0: y - sy / 2, y1: y + sy / 2 });
    return e;
  };
  // a wall section whose outside face (facing `out`) shows the facade and the rest is plain plaster
  const wallPart = (sx, sy, sz, x, y, z, out, len) => {
    const o = outMat(len), m = [inMat, inMat, inMat, inMat, inMat, inMat];
    m[{ '+x': 0, '-x': 1, '+z': 4, '-z': 5 }[out]] = o;
    // the facade's texture runs over the whole wall: shift each piece so its windows line up with the rest
    return box(sx, sy, sz, x, y, z, m);
  };
  // ---- the four walls; the front (+z) has a gap for each door
  const hw = w / 2, hd = d / 2, t = WALL;
  wallPart(w, H, t, 0, H / 2, -hd + t / 2, '-z', w);
  wallPart(t, H, d - 2 * t, -hw + t / 2, H / 2, 0, '-x', d);
  wallPart(t, H, d - 2 * t, hw - t / 2, H / 2, 0, '+x', d);
  const gaps = [...doors].sort((a, b) => a - b).map(x => [x - DOOR_W / 2, x + DOOR_W / 2]);
  let x0 = -hw;
  for (const [a, b] of gaps) { if (a - x0 > .05) wallPart(a - x0, H, t, (x0 + a) / 2, H / 2, hd - t / 2, '+z', a - x0); x0 = b; }
  if (hw - x0 > .05) wallPart(hw - x0, H, t, (x0 + hw) / 2, H / 2, hd - t / 2, '+z', hw - x0);
  for (const [a, b] of gaps) wallPart(b - a, H - DOOR_H, t, (a + b) / 2, DOOR_H + (H - DOOR_H) / 2, hd - t / 2, '+z', b - a);   // over the door
  // ---- the doors: a panel on a hinge at one side of each gap
  for (const x of doors) {
    const pivot = new THREE.Group(); pivot.position.set(x - DOOR_W / 2 + .03, 0, hd - t / 2); g.add(pivot);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(DOOR_W - .06, DOOR_H - .04, .07), mat(doorColour)); leaf.position.set((DOOR_W - .06) / 2, DOOR_H / 2, 0); leaf.castShadow = true; pivot.add(leaf);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), mat(0xd4af37, { metal: .8, rough: .3 })); knob.position.set(DOOR_W - .22, 1.05, .06); pivot.add(knob);
    parts.doors.push({ pivot, x, z: hd, open: 0 });
  }
  // a step of paving outside each door
  for (const x of doors) box(DOOR_W + .6, .06, .9, x, .03, hd + .45, mat(0xb8b2a6), false);
  // ---- floors, the stairs and their holes
  const ix0 = -hw + t, ix1 = hw - t, iz0 = -hd + t, iz1 = hd - t;
  const floorMat = mat(floorColour, { rough: .75, emissive: floorColour, ei: .15 });
  box(ix1 - ix0, .05, iz1 - iz0, 0, .025, 0, floorMat, false); parts.floors.push({ x0: ix0, x1: ix1, z0: iz0, z1: iz1, y: .05 });
  const RUN = Math.min(4.6, ix1 - ix0 - 1.2), BAND = 1.1, sx0 = ix0 + .15, sx1 = sx0 + RUN;
  const bandZ = k => (k % 2 ? [iz0 + BAND, iz0 + 2 * BAND] : [iz0, iz0 + BAND]);   // flights switch back: one band, then the next
  const stairMat = mat(0x8d7556, { rough: .8 }), railMat = mat(0x3a3a3a, { metal: .6, rough: .4 });
  for (let k = 0; k < floors - 1; k++) {
    const [za, zb] = bandZ(k), up = k % 2 === 0, yA = k * STOREY + .05, yB = (k + 1) * STOREY + .05;
    const N = 14;
    for (let i = 0; i < N; i++) {
      const f = (i + .5) / N, x = up ? sx0 + RUN * f : sx1 - RUN * f, y = yA + (yB - yA) * (i + 1) / N;
      box(RUN / N + .01, .12, zb - za - .05, x, y - .06, (za + zb) / 2, stairMat, false);
    }
    parts.floors.push({ x0: sx0, x1: sx1, z0: za, z1: zb, ramp: { from: up ? sx0 : sx1, to: up ? sx1 : sx0, y0: yA, y1: yB } });
    // a side rail along the open side, so you can't walk in under the flight
    const side = zb;   // (the side away from the wall)
    const rail = box(RUN - .7, STOREY - .3, .05, up ? sx0 + .7 + (RUN - .7) / 2 : sx1 - .7 - (RUN - .7) / 2, yA + (STOREY - .3) / 2, side, railMat, true);
  }
  // the floor slab of each upper storey, with the hole the stairs come up through
  const slabMat = mat(0xcfc8ba, { rough: .9 });
  for (let k = 1; k <= floors; k++) {
    const y = k * STOREY, top = k === floors;
    const holes = !top ? [[sx0, sx1, ...bandZ(k - 1)]] : [];
    // split the slab round the hole: the strip in front of it, behind it, and either side of it
    const pieces = [];
    if (!holes.length) pieces.push([ix0, ix1, iz0, iz1]);
    else { const [hx0, hx1, hz0, hz1] = holes[0]; pieces.push([ix0, ix1, hz1, iz1], [ix0, ix1, iz0, hz0], [ix0, hx0, hz0, hz1], [hx1, ix1, hz0, hz1]); }
    for (const [a, b, c, e] of pieces) if (b - a > .05 && e - c > .05) {
      box(b - a, .2, e - c, (a + b) / 2, y - .1 + .05, (c + e) / 2, top ? inMat : slabMat, false);
      if (!top) parts.floors.push({ x0: a, x1: b, z0: c, z1: e, y: y + .05 });
    }
  }
  // ---- the roof
  if (roof != null) pitchedRoof(g, w, d, H, rise, roof, wall);
  else box(w + .3, .4, d + .3, 0, H + .2, 0, mat(0x6f6f6a), false);
  if (label) sign(g, label, Math.min(w - 1, 7), 0, Math.min(H - .5, 3.6), hd + .08, labelBg, labelFg);
  if (awning) { const a = box(w * .8, .1, 1.6, 0, 2.8, hd + .8, mat(awning), false); a.rotation.x = .18; }
  // ---- inside: furniture for what the building is, and where its people go
  furnish(parts, box, mat, { ix0, ix1, iz0, iz1, sx1, floors, kind, stairs: floors > 1 ? iz0 + 2 * BAND : iz0 });
  // ceiling lights so the inside isn't dark
  for (let k = 0; k < floors; k++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.8, .05, .8), mat(0xffffff, { emissive: 0xfff4d8, ei: .9 })); l.position.set(0, (k + 1) * STOREY - .03, (iz0 + iz1) / 2 + 1); g.add(l); }
  g.userData.parts = parts;
  return g;
}

// what goes inside, by the kind of building
function furnish(parts, box, mat, a) {
  const { ix0, ix1, iz0, iz1, floors, kind } = a;
  const cx = (ix0 + ix1) / 2, front = iz1 - 1.2, back = Math.max(a.stairs + .6, iz0 + .6), wide = ix1 - ix0, deep = iz1 - back;
  const wood = mat(0x8b5a2b), dark = mat(0x3b3b3b), white = mat(0xf4f4f0), fabric = mat(0x4a6fa5, { rough: 1 }), green = mat(0x3f7a52, { rough: 1 });
  const S = (sx, sy, sz, x, y, z, m, solid = true) => box(sx, sy, sz, x, y, z, m, solid);
  const work = (x, z, y = 0) => parts.spots.work.push({ x, z, y }), home = (x, z, y = 0) => parts.spots.home.push({ x, z, y });
  const yOf = k => k * STOREY + .05;
  if (kind === 'house' || kind === 'flats' || kind === 'mansion') {
    for (let k = 0; k < floors; k++) {
      const y = yOf(k);
      if (k === 0) {   // the living room and kitchen
        S(2.2, .45, .9, ix0 + 1.6, y + .22, back + .9, fabric); S(2.2, .5, .2, ix0 + 1.6, y + .5, back + .45, fabric);   // a sofa
        S(1.2, .45, .6, ix0 + 1.6, y + .22, back + 2.2, wood);   // a low table
        S(1.4, .7, .9, cx + 1, y + .37, (back + front) / 2, wood);   // a dining table
        S(Math.min(3, wide - 4), .9, .6, ix1 - Math.min(3, wide - 4) / 2 - .1, y + .45, back + .3, white);   // the kitchen counter
        home(cx + 1, (back + front) / 2 + 1, y); home(ix0 + 1.6, back + 1.6, y);
      } else {   // bedrooms
        S(1.6, .5, 2.1, ix1 - 1.1, y + .25, back + 1.2, white); S(1.6, .5, .3, ix1 - 1.1, y + .6, back + .15, wood);
        if (wide > 9) { S(1.6, .5, 2.1, cx, y + .25, back + 1.2, white); S(1.6, .5, .3, cx, y + .6, back + .15, wood); }
        S(1, 1.8, .5, ix0 + .6, y + .9, front, wood);   // a wardrobe
        home(ix1 - 2.2, back + 2.6, y);
      }
    }
  } else if (kind === 'shop' || kind === 'super') {
    const y = .05, rows = Math.max(1, Math.floor((wide - 3) / 3));
    for (let i = 0; i < rows; i++) S(.6, 1.6, Math.max(1.5, deep - 4.5), ix0 + 2 + i * 3, y + .8, back + 1 + Math.max(1.5, deep - 4.5) / 2, mat([0xe76f51, 0x2a9d8f, 0xe9c46a, 0x6c757d][i % 4]));   // shelves
    S(2.4, 1, .7, ix1 - 1.6, y + .5, front - 1, wood);   // the till
    work(ix1 - 1.6, front - 1.9, y);
  } else if (kind === 'cafe') {
    const y = .05;
    S(3, 1.05, .7, cx, y + .52, back + .5, wood); work(cx, back + 1.3, y);
    for (const [x, z] of [[ix0 + 1.6, front - .6], [cx, front - .6], [ix1 - 1.6, front - .6], [ix0 + 1.6, back + 2.6], [ix1 - 1.6, back + 2.6]]) if (x > ix0 + .8 && x < ix1 - .8) { S(.8, .75, .8, x, y + .37, z, white); }
  } else if (kind === 'office' || kind === 'school' || kind === 'police') {
    for (let k = 0; k < floors; k++) {
      const y = yOf(k), cols = Math.max(1, Math.floor((wide - 2) / 2.6)), rows = Math.max(1, Math.floor((front - back - 1) / 2.4));
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = ix0 + 1.5 + i * 2.6, z = back + 1.2 + j * 2.4; if (x > ix1 - .8) continue; S(1.4, .75, .7, x, y + .37, z, kind === 'school' ? mat(0xc9a66b) : white); }
      if (k === 0) work(cx, front - .4, y);
    }
    if (kind === 'police') { for (let i = 0; i < 6; i++) S(.05, 2.4, .05, ix1 - .3 - i * .25, 1.25, back + 2.6, dark); S(1.6, 2.4, .05, ix1 - .9, 1.25, back + 2.6 + .9, dark, false); }
  } else if (kind === 'hospital') {
    for (let k = 0; k < floors; k++) { const y = yOf(k); for (let i = 0; i < Math.floor((wide - 2) / 2.4); i++) { const x = ix0 + 1.4 + i * 2.4; S(1, .55, 2, x, y + .3, back + 1.3, white); S(1, .2, .2, x, y + .8, back + .35, mat(0x9fb3c8)); } if (k === 0) { S(2.6, 1.05, .7, cx, y + .52, front - 1, white); work(cx, front - 1.8, y); } }
  } else if (kind === 'fire') {
    S(3.4, 2.6, 7, cx - 1.5, 1.35, (back + front) / 2, mat(0xc1121f, { metal: .3, rough: .5 }));   // the engine
    work(cx + 2.5, front - 1, .05);
  } else if (kind === 'warehouse') {
    for (let i = 0; i < 6; i++) { const x = ix0 + 2 + (i % 3) * (wide - 4) / 2, z = back + 2 + Math.floor(i / 3) * (deep - 4); S(1.4, 1.4, 1.4, x, .75, z, mat(0x9c6b3c, { rough: 1 })); }
  }
  if (!parts.spots.work.length) work(cx, (back + front) / 2, .05);
  if (!parts.spots.home.length) home(cx, (back + front) / 2, .05);
  void green;
}

// ---- turning between the building's own coordinates and the world (it's turned in quarter turns, r) ----
export function toLocal(item, x, z) { const a = item.r * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), dx = x - item.x, dz = z - item.z; return { x: dx * c + dz * s, z: -dx * s + dz * c }; }
export function toWorld(item, x, z) { const a = -item.r * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return { x: item.x + x * c + z * s, z: item.z - x * s + z * c }; }
