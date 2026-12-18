// CREATE MODE: buildings you can walk into.
//
// A building is a hollow shell: walls with windows painted outside and plain walls inside, a real front door (or
// doors) that swings open as someone comes up to it, a floor on every storey, and a roof. It comes empty: what goes
// inside (staircases, lifts, chairs, tables, TVs...) you place yourself, storey by storey, and a staircase or lift
// you put in cuts its own hole in the floor above (`holes`). "Furnish" in the selection panel fills one for you.
//
// It hands back what play mode needs to walk round it, all in the building's own coordinates (+z is the front):
//   solids:   boxes you can't walk through { x0, x1, z0, z1, y0, y1 }
//   floors:   what you can stand on { x0, x1, z0, z1, y }
//   doors:    { pivots, x, z, open } (play mode swings them)
//   spots:    where people who work or live here go { work: [...], home: [...] } (inside, on the ground floor)
// Every mesh is tagged with the storey it belongs to (userData.storey; the roof is storey = storeys), so the
// builder can cut the building away above the storey you're furnishing.
import * as THREE from 'three';

export const STOREY = 3, WALL = 0.25;
const DOOR_W = 1.3, DOOR_H = 2.3;
// front doors: what they look like
export const DOOR_STYLES = {
  wood: { name: 'Wooden', colour: 0x6b3f22 },
  white: { name: 'Painted white', colour: 0xf2efe8 },
  glass: { name: 'Glass', colour: 0x9cc3d9, glass: true },
  metal: { name: 'Metal', colour: 0x5a6470, metal: true },
  double: { name: 'Double', colour: 0x3b2a1e, double: true },
  red: { name: 'Red', colour: 0x9b1d20 },
};

// a rectangle minus some others, as a list of rectangles [x0, x1, z0, z1]
export function subtract(rects, holes) {
  let out = rects;
  for (const [hx0, hx1, hz0, hz1] of holes) {
    const next = [];
    for (const [x0, x1, z0, z1] of out) {
      if (hx1 <= x0 || hx0 >= x1 || hz1 <= z0 || hz0 >= z1) { next.push([x0, x1, z0, z1]); continue; }
      if (hz0 > z0) next.push([x0, x1, z0, hz0]);
      if (hz1 < z1) next.push([x0, x1, hz1, z1]);
      const a = Math.max(z0, hz0), b = Math.min(z1, hz1);
      if (hx0 > x0) next.push([x0, hx0, a, b]);
      if (hx1 < x1) next.push([hx1, x1, a, b]);
    }
    out = next;
  }
  return out.filter(([x0, x1, z0, z1]) => x1 - x0 > .05 && z1 - z0 > .05);
}

// holes: [{ x0, x1, z0, z1, from, to }] in the building's own coordinates: cut the floors of storeys from..to
export function makeBuilding(h, spec, holes = []) {
  const { mat, facade, sign, pitchedRoof } = h;
  const { w, d, floors = 1, wall, glass = 0x9cc3d9, frame = 0xf4f1ea, style = 'house', roof = null, rise = 2, door = 'wood',
    label, labelBg, labelFg, awning, doors = [0], kind = 'house', inside = 0xf1ece2, floorColour = 0xb08a5e } = spec;
  const g = new THREE.Group(), H = floors * STOREY;
  const parts = { solids: [], floors: [], doors: [], spots: { work: [], home: [] }, kind, w, d, storeys: floors };
  const tex = facade(wall, glass, frame, 2, style), inMat = mat(inside, { rough: .9, emissive: inside, ei: .22 });   // (a little light of its own, so rooms aren't dark)
  const outMat = len => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(len / 3.2)) / (tex.image.width / 128), 1); return new THREE.MeshStandardMaterial({ map: t, roughness: .85 }); };
  let storey = 0;   // the storey the meshes being made now belong to
  const box = (sx, sy, sz, x, y, z, m, solid = true) => {
    const e = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; e.userData.storey = storey; g.add(e);
    if (solid) parts.solids.push({ x0: x - sx / 2, x1: x + sx / 2, z0: z - sz / 2, z1: z + sz / 2, y0: y - sy / 2, y1: y + sy / 2 });
    return e;
  };
  const wallPart = (sx, sy, sz, x, y, z, out, len) => { const m = [inMat, inMat, inMat, inMat, inMat, inMat]; m[{ '+x': 0, '-x': 1, '+z': 4, '-z': 5 }[out]] = outMat(len); return box(sx, sy, sz, x, y, z, m); };
  const hw = w / 2, hd = d / 2, t = WALL;
  const gaps = [...doors].sort((a, b) => a - b).map(x => [x - DOOR_W / 2, x + DOOR_W / 2]);
  // ---- the walls, a storey at a time (so the builder can cut away the ones above); the ground storey's front
  // has a gap for each door
  for (let k = 0; k < floors; k++) {
    storey = k; const y = k * STOREY + STOREY / 2;
    wallPart(w, STOREY, t, 0, y, -hd + t / 2, '-z', w);
    wallPart(t, STOREY, d - 2 * t, -hw + t / 2, y, 0, '-x', d);
    wallPart(t, STOREY, d - 2 * t, hw - t / 2, y, 0, '+x', d);
    if (k > 0) { wallPart(w, STOREY, t, 0, y, hd - t / 2, '+z', w); continue; }
    let x0 = -hw;
    for (const [a, b] of gaps) { if (a - x0 > .05) wallPart(a - x0, STOREY, t, (x0 + a) / 2, y, hd - t / 2, '+z', a - x0); x0 = b; }
    if (hw - x0 > .05) wallPart(hw - x0, STOREY, t, (x0 + hw) / 2, y, hd - t / 2, '+z', hw - x0);
    for (const [a, b] of gaps) wallPart(b - a, STOREY - DOOR_H, t, (a + b) / 2, DOOR_H + (STOREY - DOOR_H) / 2, hd - t / 2, '+z', b - a);
  }
  storey = 0;
  // ---- the front doors, in the chosen style: a leaf (or two) on hinges at the sides of each gap
  const ds = DOOR_STYLES[door] || DOOR_STYLES.wood;
  const leafMat = ds.glass ? mat(ds.colour, { metal: .2, rough: .1, opacity: .45 }) : mat(ds.colour, ds.metal ? { metal: .7, rough: .35 } : {});
  for (const x of doors) {
    const leaves = ds.double ? [[-1, DOOR_W / 2 - .03], [1, DOOR_W / 2 - .03]] : [[-1, DOOR_W - .06]];
    const pivots = [];
    for (const [side, lw] of leaves) {
      const pivot = new THREE.Group(); pivot.position.set(x + side * (DOOR_W / 2 - .03), 0, hd - t / 2); pivot.userData.side = side; g.add(pivot);
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(lw, DOOR_H - .04, .07), leafMat); leaf.position.set(-side * lw / 2, DOOR_H / 2, 0); leaf.castShadow = true; leaf.userData.storey = 0; pivot.add(leaf);
      if (ds.glass) { const fr = new THREE.Mesh(new THREE.BoxGeometry(lw, .08, .08), mat(0x3a3a3a, { metal: .6 })); fr.position.set(-side * lw / 2, DOOR_H - .06, 0); pivot.add(fr); }
      const knob = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), mat(0xd4af37, { metal: .8, rough: .3 })); knob.position.set(-side * (lw - .16), 1.05, .06); pivot.add(knob);
      pivots.push(pivot);
    }
    parts.doors.push({ pivots, pivot: pivots[0], x, z: hd, open: 0 });
  }
  for (const x of doors) box(DOOR_W + .6, .06, .9, x, .03, hd + .45, mat(0xb8b2a6), false);   // a step of paving outside each door
  // ---- the floor of every storey, with the holes cut by staircases and lifts placed inside
  const ix0 = -hw + t, ix1 = hw - t, iz0 = -hd + t, iz1 = hd - t;
  const floorMat = mat(floorColour, { rough: .75, emissive: floorColour, ei: .15 }), slabMat = mat(0xcfc8ba, { rough: .9 });
  for (let k = 0; k <= floors; k++) {
    storey = k;
    const y = k * STOREY, top = k === floors;
    const cut = k === 0 || top ? [] : holes.filter(h => k >= h.from && k <= h.to).map(h => [h.x0, h.x1, h.z0, h.z1]);
    for (const [a, b, c, e] of subtract([[ix0, ix1, iz0, iz1]], cut)) {
      if (k === 0) box(b - a, .05, e - c, (a + b) / 2, .025, (c + e) / 2, floorMat, false);
      else box(b - a, .2, e - c, (a + b) / 2, y - .05, (c + e) / 2, top ? inMat : slabMat, false);
      if (!top) parts.floors.push({ x0: a, x1: b, z0: c, z1: e, y: y + .05 });
    }
    // a ceiling light on every storey
    if (!top) { const l = new THREE.Mesh(new THREE.BoxGeometry(.8, .05, .8), mat(0xffffff, { emissive: 0xfff4d8, ei: .9 })); l.position.set(0, (k + 1) * STOREY - .2, 0); l.userData.storey = k; g.add(l); }
  }
  // ---- the roof
  storey = floors;
  const before = g.children.length;
  if (roof != null) pitchedRoof(g, w, d, H, rise, roof, wall);
  else box(w + .3, .4, d + .3, 0, H + .2, 0, mat(0x6f6f6a), false);
  if (label) sign(g, label, Math.min(w - 1, 7), 0, Math.min(H - .5, 3.6), hd + .08, labelBg, labelFg);
  if (awning) { const a = box(w * .8, .1, 1.6, 0, 2.8, hd + .8, mat(awning), false); a.rotation.x = .18; a.userData.storey = 0; }
  for (const o of g.children.slice(before)) if (o.userData.storey == null) o.userData.storey = floors;
  // where people who work or live here go: inside, near the front, on the ground floor
  parts.spots.work.push({ x: (ix0 + ix1) / 2 + 1, z: iz1 - 2, y: .05 }, { x: (ix0 + ix1) / 2 - 1, z: iz1 - 3, y: .05 });
  parts.spots.home.push({ x: (ix0 + ix1) / 2, z: (iz0 + iz1) / 2, y: .05 });
  parts.inner = { x0: ix0, x1: ix1, z0: iz0, z1: iz1 };
  g.userData.parts = parts;
  return g;
}

// ---- turning between a thing's own coordinates and the world (it's turned in quarter turns, r) ----
export function toLocal(item, x, z) { const a = item.r * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), dx = x - item.x, dz = z - item.z; return { x: dx * c + dz * s, z: -dx * s + dz * c }; }
export function toWorld(item, x, z) { const a = -item.r * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return { x: item.x + x * c + z * s, z: item.z - x * s + z * c }; }
