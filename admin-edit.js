// ADMIN EDIT: the admin's power to change the world in place, on a laptop.
//
// Press B (or "Admin: Edit power" in the System window) and the mouse is set free. Then:
//   - hold the RIGHT mouse button and drag: a crop box is drawn on the screen. Let go and everything inside it is
//     selected (yellow outlines). A plain right-click selects the one thing under the cursor.
//   - a menu comes up where you let go: Move, Copy, Cut, Paste, Duplicate, Rotate 90°, Delete, Undo, Deselect.
//   - Move / Paste / Duplicate: the things follow the mouse; left-click puts them down, R turns them 90° while you
//     place them, right-click or Esc cancels.
//   - shortcuts: M move, Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+D duplicate, R rotate, Delete, Ctrl+Z undo,
//     Esc deselect. B leaves Edit (the camera works again; WASD keeps working while you edit).
//
// What gets picked up:
//   - a city building as one piece (its walls, its invisible walls and its no-fly box together), a tree, a vehicle,
//     a person, and every other separate thing in the world (a bench, a bin, a wall, a kiosk...).
//   - flat ground (roads, pavements, lawns, floors) only when the crop box covers all of it, so cropping a car
//     doesn't take the road with it.
//   - only what you framed: the thing that fills the box and what's around it, not things far behind it that show
//     through (they're taken only if they fill a good part of the box themselves).
//   - anything's invisible wall, its seats and the prompts on it move (or go) with it.
//   - the big merged areas (whole estates drawn as one piece) and the ground itself are too big to pick up.
//
// Every change is saved (on this device, for this account) and played back when the game loads, so the world stays
// the way you left it. Things are found again by where and what they were when the world was built. Parked vehicles
// come back where you left them; traffic and people go on with their lives.
export const ROT_Q = q => ((q % 4) + 4) % 4;
// a point turned q quarter-turns about (cx, cz), the same way a Y rotation of q × 90° turns a model
export function rotXZ(x, z, cx, cz, q) {
  const dx = x - cx, dz = z - cz;
  switch (ROT_Q(q)) { case 1: return [cx + dz, cz - dx]; case 2: return [cx - dx, cz - dz]; case 3: return [cx - dz, cz + dx]; default: return [x, z]; }
}
// an axis-aligned box on the ground (a collider) turned about a pivot and then shifted: still axis-aligned, as
// long as the turn is a whole number of quarter-turns
export function moveRect(r, cx, cz, q, dx, dz) {
  if (r.circleRadius != null) { const [x, z] = rotXZ(r.circleX, r.circleZ, cx, cz, q); r.circleX = x + dx; r.circleZ = z + dz; }
  if (r.minX == null) return r;
  const [ax, az] = rotXZ(r.minX, r.minZ, cx, cz, q), [bx, bz] = rotXZ(r.maxX, r.maxZ, cx, cz, q);
  r.minX = Math.min(ax, bx) + dx; r.maxX = Math.max(ax, bx) + dx; r.minZ = Math.min(az, bz) + dz; r.maxZ = Math.max(az, bz) + dz;
  return r;
}
import { createWorking, MOVES, TRIGGERS, SPEEDS } from './admin-working.js';
import { createImprovise, canShape, boxInfo, pieceMesh } from './admin-improvise.js';
// a group that only holds a place's pieces: not a mesh, more than one piece, and left where it was made (at the
// origin, unturned, unscaled), so each piece stands in the world exactly where its own position says
export function holdsPieces(o) {
  return !o.isMesh && o.children.length > 1 && o.position.lengthSq() < 1e-6 && o.scale.x === 1 && o.scale.y === 1 && o.scale.z === 1 && Math.abs(o.quaternion.w) > 0.999999;
}
const STORE = uid => 'adminEdits:' + uid;
const MAX_REACH = 400, BIG = 60, FLAT = 0.4;

export function createAdminEdit(ctx) {
  const { THREE, scene, camera, canvas } = ctx;
  const UP = new THREE.Vector3(0, 1, 0), box = new THREE.Box3(), v3 = new THREE.Vector3(), qY = new THREE.Quaternion();
  let active = false, uid = null, ops = [], opSeq = 1;
  // how things work (Edit > Working): moving things (admin-working.js), and the two kinds of door
  const working = createWorking({ THREE, colliders: ctx.colliders(), interactables: ctx.interactables(), near: (x, y, z, r) => ctx.near?.(x, y, z, r), changed: objs => ctx.changed(objs), toast: ctx.toast });
  const roomDoorOf = u => u.type === 'thing' ? ctx.roomDoors?.()?.doorOf?.(u.objs[0]) : null, entranceOf = u => u.type === 'thing' ? ctx.entranceDoors?.()?.doorOf?.(u.objs[0]) : null;
  const canWork = u => u.type === 'thing' || u.type === 'building';
  // ---- the index: every editable thing in the world as a "unit" ------------------------------------------------
  const units = new Map();          // key -> unit
  const unitOf = new WeakMap();     // top-level object or record -> unit
  const known = new WeakSet();      // scene children already looked at
  const owned = new WeakSet();      // objects that belong to a record unit (building meshes, vehicle groups...)
  const assigned = new WeakSet();   // colliders / spots already given to a unit
  let grid = new Map();             // 4 m cells -> loose solid units (for handing out colliders)
  const CELL = 4, gk = (i, k) => i * 100003 + k;
  const helpers = new THREE.Group(); helpers.userData.noEdit = true; helpers.name = 'admin edit outlines'; scene.add(helpers);

  const roundK = (n, f = 10) => Math.round(n * f);
  function keyFree(k) { if (!units.has(k)) return k; let n = 2; while (units.has(k + '#' + n)) n++; return k + '#' + n; }
  function addUnit(u) { u.key = keyFree(u.key); units.set(u.key, u); for (const o of u.objs || []) unitOf.set(o, u); if (u.rec) unitOf.set(u.rec, u); return u; }
  function boxOf(objs) { box.makeEmpty(); for (const o of objs) { o.updateWorldMatrix(true, true); box.expandByObject(o); } return box.isEmpty() ? null : box.clone(); }
  function centre(b) { return { x: (b.min.x + b.max.x) / 2, y: b.min.y, z: (b.min.z + b.max.z) / 2 }; }

  function scan(deadline = Infinity) {
    records();
    return things(deadline);
  }
  // records first (buildings, trees, vehicles, people), so their pieces aren't also taken as loose things
  function records() {
    for (const b of ctx.buildings()) if (!unitOf.has(b) && b.meshes?.length && b.alive !== false) {
      for (const m of b.meshes) owned.add(m);
      const u = addUnit({ key: `b:${Math.round(b.x)},${Math.round(b.z)},${Math.round(b.w)}x${Math.round(b.d)}`, type: 'building', rec: b, objs: b.meshes.slice(), colliders: [b.collider, ...(b.extraColliders || [])].filter(Boolean), blocks: (b.blocks || []).slice(), spots: [] });
      u.colliders.forEach(c => assigned.add(c)); u.bbox = boxOf(u.objs); if (!u.bbox) units.delete(u.key);
      // its inside (a walk-in building: walls, door, stairs, floors) goes, moves and comes back with it
      u.walkIn = ctx.walkIns?.()?.list.find(W => Math.abs(W.x - b.x) < 0.01 && Math.abs(W.z - b.z) < 0.01) || null;
      if (u.walkIn) { for (const c of u.walkIn.colliders) assigned.add(c); if (u.walkIn.doorSpot) assigned.add(u.walkIn.doorSpot); }
    }
    for (const t of ctx.forest().trees) if (!unitOf.has(t) && !t.gone) {
      const u = addUnit({ key: `t:${roundK(t.x)},${roundK(t.z)}`, type: 'tree', rec: t, objs: [], colliders: t.collider ? [t.collider] : [], spots: [] });
      if (t.collider) assigned.add(t.collider);
      const h = 7 * t.s; u.bbox = new THREE.Box3(new THREE.Vector3(t.x - 2 * t.s, t.y, t.z - 2 * t.s), new THREE.Vector3(t.x + 2 * t.s, t.y + h, t.z + 2 * t.s));
    }
    for (const v of ctx.vehicles()) if (!unitOf.has(v) && v.group) { owned.add(v.group); const p = v.group.position; addUnit({ key: `v:${v.kind}:${Math.round(p.x)},${Math.round(p.z)}`, type: 'vehicle', rec: v, objs: [v.group], colliders: [], spots: [], moving: true }); }
    ctx.peds().forEach((e, i) => { if (!unitOf.has(e) && e.root) { owned.add(e.root); addUnit({ key: `p:${i}`, type: 'person', rec: e, objs: [e.root], colliders: [], spots: [], moving: true }); } });
    for (const o of ctx.skip()) if (o) owned.add(o);
  }
  // then every other separate thing standing in the world (a few milliseconds at a time when there's a deadline,
  // so getting ready never freezes the game)
  const look = o => {
      known.add(o);
      if (owned.has(o) || o.userData.noEdit || o.userData.isForest || o.isLight || o.isCamera || o.isSprite || o.isPoints) return;
      if (/vehicle|person|npc|sky|sun|cloud|ocean|sea surface|terrain/i.test(o.name || '')) return;
      let hasMesh = false; o.traverse(m => { if (m.isMesh) hasMesh = true; }); if (!hasMesh) return;
      const b = boxOf([o]); if (!b || !isFinite(b.min.x)) return;
      const sx = b.max.x - b.min.x, sy = b.max.y - b.min.y, sz = b.max.z - b.min.z;
      const big = Math.max(sx, sz) > BIG;
      const u = { key: `o:${o.name || o.type}|${roundK((b.min.x + b.max.x) / 2)},${roundK(b.min.y)},${roundK((b.min.z + b.max.z) / 2)}|${roundK(sx)}x${roundK(sy)}x${roundK(sz)}`, type: 'thing', objs: [o], colliders: [], spots: [], bbox: b, flat: sy < FLAT, big };
      // A whole place built into one group left at the world's origin (the hospital forecourt, the naval base, Anthos
      // Bay, the leisure park...) is not one thing: picking a chair there took the entire place, or nothing at all
      // once the place was too big. Its pieces are looked at one by one instead. The group keeps its unit (and key),
      // so edits saved on it still play back, but it is never picked itself.
      if (isContainer(o)) { u.container = true; for (const c of o.children) if (c.visible && !known.has(c)) queue.push(c); }
      addUnit(u); if (!big && !u.flat && !u.container) fresh.push(u);
    };
  function things(deadline) {
    let done = 0;
    while (queue.length) { if (++done > 400 && performance.now() > deadline) return false; { const c = queue.pop(); if (!known.has(c)) look(c); } }
    for (const o of scene.children) {
      if (known.has(o)) continue;
      if (++done > 400 && performance.now() > deadline) return false;   // (at least 400 each time, so it always gets there)
      if (!o.visible) continue;   // (looked at again once it shows)
      look(o);
      while (queue.length) { if (++done > 400 && performance.now() > deadline) return false; { const c = queue.pop(); if (!known.has(c)) look(c); } }
    }
    assign();
    return true;
  }
  // Straight after loading, only the things the saved edits name are looked for, where their keys say they stand, so
  // the edits are in the world within moments. (Going through all 30,000-odd things in the world a few milliseconds at a
  // time took over half a minute, and until then the world looked unedited: pressing B made it hurry.)
  function quickFind(keys) {
    records();
    const want = new Map(), C = 16, cell = (x, z) => Math.floor(x / C) + ',' + Math.floor(z / C);
    for (const k of keys) {
      if (units.has(k)) continue;
      const m = /^o:.*\|(-?\d+),(-?\d+),(-?\d+)\|(\d+)x(\d+)x(\d+)(?:#\d+)?$/.exec(k); if (!m) continue;
      const t = { x: +m[1] / 10, z: +m[3] / 10, rx: +m[4] / 20 + 3, rz: +m[6] / 20 + 3 };
      for (let i = Math.floor((t.x - t.rx) / C); i <= Math.floor((t.x + t.rx) / C); i++) for (let j = Math.floor((t.z - t.rz) / C); j <= Math.floor((t.z + t.rz) / C); j++) { const kk = i + ',' + j; (want.get(kk) || want.set(kk, []).get(kk)).push(t); }
    }
    if (!want.size) return;
    const near = (o, px, pz) => (want.get(cell(px, pz)) || []).some(t => Math.abs(px - t.x) <= t.rx && Math.abs(pz - t.z) <= t.rz);
    for (const o of scene.children) {
      if (!o.visible) continue;
      if (isContainer(o)) {   // (a place's group: the pieces near what the edits name)
        if (!known.has(o)) look(o);
        for (const c of o.children) if (c.visible && !known.has(c) && near(c, o.position.x + c.position.x, o.position.z + c.position.z)) look(c);
      } else if (!known.has(o) && near(o, o.position.x, o.position.z)) look(o);
    }
    assign();
  }
  const queue = [];   // pieces of place groups still to look at
  const isContainer = o => holdsPieces(o) && (o.parent === scene || unitOf.get(o.parent)?.container);
  const fresh = [], seen = new WeakSet();
  function assign() {
    // hand each loose invisible wall, seat and prompt to the smallest solid thing it sits inside
    for (const u of fresh.splice(0)) { const b = u.bbox; for (let i = Math.floor(b.min.x / CELL); i <= Math.floor(b.max.x / CELL); i++) for (let k = Math.floor(b.min.z / CELL); k <= Math.floor(b.max.z / CELL); k++) { const kk = gk(i, k); if (!grid.has(kk)) grid.set(kk, []); grid.get(kk).push(u); } }
    const owner = (x0, z0, x1, z1, y, tol) => {
      let best = null, ba = Infinity;
      for (const u of grid.get(gk(Math.floor((x0 + x1) / 2 / CELL), Math.floor((z0 + z1) / 2 / CELL))) || []) {
        if (u.gone) continue; const b = u.bbox;
        if (x0 < b.min.x - tol || x1 > b.max.x + tol || z0 < b.min.z - tol || z1 > b.max.z + tol) continue;
        if (y != null && (y < b.min.y - 1.5 || y > b.max.y + 0.5)) continue;
        const a = (b.max.x - b.min.x) * (b.max.z - b.min.z); if (a < ba) { ba = a; best = u; }
      }
      return best;
    };
    for (const c of ctx.colliders()) {
      if (assigned.has(c) || seen.has(c)) continue; seen.add(c);   // (each wall is looked at once)
      const r = c.circleRadius != null ? { minX: c.circleX - c.circleRadius, maxX: c.circleX + c.circleRadius, minZ: c.circleZ - c.circleRadius, maxZ: c.circleZ + c.circleRadius } : c;
      if (r.minX == null) continue;
      const u = owner(r.minX, r.minZ, r.maxX, r.maxZ, null, 0.3); if (u) { assigned.add(c); u.colliders.push(c); }
    }
    for (const b of units.values()) if (b.type === 'building' && !b.spotsDone) {   // a building's seats and prompts: anything inside its footprint
      b.spotsDone = true; const r = b.rec, hw = r.w / 2 + 0.5, hd = r.d / 2 + 0.5;
      for (const it of ctx.interactables()) if (!assigned.has(it) && it.pos && Math.abs(it.pos.x - r.x) < hw && Math.abs(it.pos.z - r.z) < hd) { assigned.add(it); b.spots.push(it); }
      for (const s of ctx.sitSpots()) if (!assigned.has(s) && Math.abs(s.x - r.x) < hw && Math.abs(s.z - r.z) < hd) { assigned.add(s); b.spots.push(s); }
    }
    for (const it of ctx.interactables()) if (!assigned.has(it) && !seen.has(it) && it.pos) { seen.add(it); const u = owner(it.pos.x, it.pos.z, it.pos.x, it.pos.z, it.pos.y, 1); if (u) { assigned.add(it); u.spots.push(it); } }
    for (const s of ctx.sitSpots()) if (!assigned.has(s) && !seen.has(s) && s.x != null) { seen.add(s); const u = owner(s.x, s.z, s.x, s.z, s.seatY, 1); if (u) { assigned.add(s); u.spots.push(s); } }
  }
  const unitBox = u => {
    if (u.type === 'tree') return u.bbox;
    if (u.moving || !u.bbox) u.bbox = boxOf(u.objs);
    return u.bbox;
  };

  // ---- changing things ---------------------------------------------------------------------------------------
  function spotPos(s) { return s.pos ? s.pos : s; }
  function moveObj(o, cx, cz, q, dx, dz) {
    const [x, z] = rotXZ(o.position.x, o.position.z, cx, cz, q);
    o.position.x = x + dx; o.position.z = z + dz;
    if (ROT_Q(q)) { qY.setFromAxisAngle(UP, ROT_Q(q) * Math.PI / 2); o.quaternion.premultiply(qY); }
    o.updateMatrix(); o.updateMatrixWorld(true);
  }
  // turn a unit q quarter-turns about (cx, cz), then shift it by (dx, dz): its model, its walls, its seats
  function transform(u, cx, cz, q, dx, dz) { detachWalls(u); working.hold(u); transform0(u, cx, cz, q, dx, dz); working.resume(u); }
  function transform0(u, cx, cz, q, dx, dz) {
    if (u.type === 'tree') {
      const t = u.rec, [x, z] = rotXZ(t.x, t.z, cx, cz, q); t.x = x + dx; t.z = z + dz; t.r += ROT_Q(q) * Math.PI / 2;
      ctx.forest().place(t);
    } else for (const o of u.objs) moveObj(o, cx, cz, q, dx, dz);
    for (const c of u.colliders) moveRect(c, cx, cz, q, dx, dz);
    for (const b of u.blocks || []) moveRect(b, cx, cz, q, dx, dz);
    for (const s of u.spots) { const p = spotPos(s), [x, z] = rotXZ(p.x, p.z, cx, cz, q); p.x = x + dx; p.z = z + dz; if (s.yaw != null) s.yaw -= ROT_Q(q) * Math.PI / 2; }
    if (u.type === 'building') {
      const b = u.rec, [x, z] = rotXZ(b.x, b.z, cx, cz, q); b.x = x + dx; b.z = z + dz; if (ROT_Q(q) % 2) [b.w, b.d] = [b.d, b.w];
      const o = walkInOut(u); if (o) { const [wx, wz] = rotXZ(o.x, o.z, cx, cz, q), [nx, nz] = rotXZ(o.nx, o.nz, 0, 0, q); o.x = wx + dx; o.z = wz + dz; o.nx = nx; o.nz = nz; if (ROT_Q(q) % 2) [o.w, o.d] = [o.d, o.w]; walkInIn(u, o); }
    }
    if (u.bbox && u.type !== 'tree' && !u.moving) { const r = { minX: u.bbox.min.x, maxX: u.bbox.max.x, minZ: u.bbox.min.z, maxZ: u.bbox.max.z }; moveRect(r, cx, cz, q, dx, dz); u.bbox.min.x = r.minX; u.bbox.max.x = r.maxX; u.bbox.min.z = r.minZ; u.bbox.max.z = r.maxZ; }
    if (u.type === 'tree') u.bbox.translate(v3.set(u.rec.x - (u.bbox.min.x + u.bbox.max.x) / 2, 0, u.rec.z - (u.bbox.min.z + u.bbox.max.z) / 2));
    ctx.colliderMoved();
  }
  // a walk-in building's inside is built from these (walkin.js add()); it's taken away and built again where it goes
  const WALKIN_KEYS = ['b', 'x', 'z', 'w', 'd', 'floors', 'base', 'top', 'nx', 'nz', 'type', 'name', 'wallMat'];
  const walkInOpts = W => Object.fromEntries(WALKIN_KEYS.map(k => [k, W[k]]));
  function walkInOut(u) { if (!u.walkIn) return null; const o = walkInOpts(u.walkIn); ctx.walkIns().remove(u.walkIn); u.walkIn = null; return o; }
  function walkInIn(u, o) { if (!o || u.walkIn) return; const W = ctx.walkIns().add(o); u.walkIn = W; for (const c of W.colliders) assigned.add(c); if (W.doorSpot) assigned.add(W.doorSpot); }
  function removeFrom(arr, set) { for (let i = arr.length - 1; i >= 0; i--) if (set.has(arr[i])) arr.splice(i, 1); }
  // A long invisible wall that runs along several pieces (the bridge's railing wall runs its whole length, past the
  // separate railing pieces you can see) belongs to none of them. Before one of those pieces is deleted or moved,
  // the wall is cut where the piece stands: the part along the piece becomes the piece's own (so it goes, or moves,
  // with it) and the rest stays. Without this, deleting the railing left an invisible wall you couldn't walk through.
  function detachWalls(u) {
    if (u.wallsCut || u.type === 'tree' || u.type === 'person' || u.moving) return; u.wallsCut = true;
    const b = unitBox(u); if (!b) return;
    const all = ctx.colliders(), add = [], drop = new Set();
    for (const c of all) {
      if (assigned.has(c) || c.circleRadius != null || c.minX == null) continue;
      if (c.maxX <= b.min.x || c.minX >= b.max.x || c.maxZ <= b.min.z || c.minZ >= b.max.z) continue;   // (not where it stands)
      const alongX = c.maxX - c.minX >= c.maxZ - c.minZ, thin = alongX ? c.maxZ - c.minZ : c.maxX - c.minX;
      if (thin > 1.2) continue;   // (only a wall-like strip; anything wider is ground or a building's own)
      const [lo, hi, a0, a1] = alongX ? ['minX', 'maxX', b.min.x, b.max.x] : ['minZ', 'maxZ', b.min.z, b.max.z];
      const mid = copyRect(c); mid[lo] = Math.max(c[lo], a0); mid[hi] = Math.min(c[hi], a1);
      if (mid[hi] - mid[lo] < 0.05) continue;
      drop.add(c); u.colliders.push(mid); assigned.add(mid); add.push(mid);
      if (c[lo] < a0 - 0.05) { const r = copyRect(c); r[hi] = a0; add.push(r); }
      if (c[hi] > a1 + 0.05) { const r = copyRect(c); r[lo] = a1; add.push(r); }
      (u.cuts ||= []).push(c);
    }
    if (!drop.size) return;
    removeFrom(all, drop); all.push(...add); ctx.colliderMoved();
  }
  function remove(u) {
    if (u.gone) return; detachWalls(u); u.gone = true; working.hold(u);
    const cols = new Set(u.colliders); removeFrom(ctx.colliders(), cols);
    if (u.blocks?.length) removeFrom(ctx.planeBlocks(), new Set(u.blocks));
    if (u.spots.length) { const s = new Set(u.spots); removeFrom(ctx.interactables(), s); removeFrom(ctx.sitSpots(), s); }
    if (u.type === 'tree') { u.rec.gone = true; ctx.forest().place(u.rec); }
    else if (u.type === 'person') { const e = u.rec; u.was = { alive: e.alive, respawn: e.respawn }; e.adminGone = true; e.alive = false; e.respawn = Infinity; e.root.visible = false; }
    else {
      u.camB = u.objs.filter(o => ctx.camBlockers().includes(o)); if (u.camB.length) removeFrom(ctx.camBlockers(), new Set(u.camB));
      u.homes = u.objs.map(o => o.parent); for (const o of u.objs) o.removeFromParent();   // (remembered: a piece of a place goes back into its place)
      if (u.type === 'building') { u.rec.alive = false; u.rec.adminRemoved = true; u.walkInWas = walkInOut(u); }
      if (u.type === 'vehicle') { const i = ctx.vehicles().indexOf(u.rec); if (i >= 0) ctx.vehicles().splice(i, 1); u.rec.disabled = true; }
    }
  }
  function restore(u) {
    if (!u.gone) return; u.gone = false;
    ctx.colliders().push(...u.colliders.filter(c => !(u.type === 'tree' && u.rec.hp <= 0)));
    if (u.blocks?.length) ctx.planeBlocks().push(...u.blocks);
    for (const s of u.spots) (s.pos ? ctx.interactables() : ctx.sitSpots()).push(s);
    working.resume(u);
    if (u.type === 'tree') { u.rec.gone = false; ctx.forest().place(u.rec); }
    else if (u.type === 'person') { const e = u.rec; e.adminGone = false; e.alive = u.was?.alive ?? true; e.respawn = u.was?.respawn ?? 0; e.root.visible = true; }
    else {
      u.objs.forEach((o, i) => (u.homes?.[i] || scene).add(o));
      if (u.camB?.length) ctx.camBlockers().push(...u.camB);
      if (u.type === 'building') { u.rec.alive = true; u.rec.adminRemoved = false; walkInIn(u, u.walkInWas); u.walkInWas = null; }
      if (u.type === 'vehicle') { ctx.vehicles().push(u.rec); u.rec.disabled = false; }
    }
  }
  // a fresh copy of a unit, in the same place (moved afterwards)
  const copyRect = c => { const n = { ...c }; delete n._n; delete n._s; delete n.tree; return n; };
  function cloneObj(o) { const c = o.clone(true); c.visible = true; scene.add(c); return c; }
  function cloneUnit(u, key) {
    let n;
    if (u.type === 'tree') {
      const t = u.rec, f = ctx.forest(), nt = f.add(t.x, t.y, t.z, { kind: t.kind, variant: t.variant, species: t.species, owner: t.owner });
      nt.s = t.s; nt.r = t.r; nt.tint = t.tint.clone(); nt.y = t.y;
      if (nt.collider) { const h = 0.3 * Math.max(0.8, nt.s); Object.assign(nt.collider, { minX: nt.x - h, maxX: nt.x + h, minZ: nt.z - h, maxZ: nt.z + h }); }
      f.flush();
      n = { key, type: 'tree', rec: nt, objs: [], colliders: nt.collider ? [nt.collider] : [], spots: [], bbox: u.bbox.clone() };
      if (nt.collider) assigned.add(nt.collider);
    } else if (u.type === 'vehicle') {
      const v = u.rec, g = cloneObj(v.group), map = new Map(); const a = [], b = []; v.group.traverse(o => a.push(o)); g.traverse(o => b.push(o)); a.forEach((o, i) => map.set(o, b[i]));
      const nv = {}; for (const [k, val] of Object.entries(v)) nv[k] = map.has(val) ? map.get(val) : Array.isArray(val) && val.some(x => map.has(x)) ? val.map(x => map.get(x) ?? x) : val;
      Object.assign(nv, { group: g, speed: 0, ai: null, driver: null, passengers: null, disabled: false, stolen: false, stolenBy: null, owned: false, health: 100, taskDriven: false, _fp: undefined, exploded: false, carriedBy: null, adminCopy: true });
      ctx.vehicles().push(nv); owned.add(g);
      n = { key, type: 'vehicle', rec: nv, objs: [g], colliders: [], spots: [], moving: true };
    } else if (u.type === 'person') return null;   // a person can't be copied
    else {
      const objs = u.objs.map(cloneObj); objs.forEach(o => owned.add(o));
      const cols = u.colliders.map(copyRect); ctx.colliders().push(...cols); cols.forEach(c => assigned.add(c));
      const spots = u.spots.filter(s => !s.pos).map(s => ({ ...s })); ctx.sitSpots().push(...spots); spots.forEach(s => assigned.add(s));   // seats come along; a prompt's action belongs to its own place, so it doesn't
      const cam = u.objs.map((o, i) => ctx.camBlockers().includes(o) ? objs[i] : null).filter(Boolean); ctx.camBlockers().push(...cam);
      n = { key, type: u.type, objs, colliders: cols, spots, bbox: u.bbox?.clone(), flat: u.flat };
      if (u.type === 'building') {
        const b = u.rec, blocks = (b.blocks || []).map(copyRect); ctx.planeBlocks().push(...blocks);
        const nb = { ...b, meshes: objs, collider: cols[0] || null, extraColliders: cols.slice(1), blocks, alive: true, damage: 0, adminCopy: true };
        ctx.buildings().push(nb); n.rec = nb; n.blocks = blocks; n.spotsDone = true;
      }
    }
    ctx.colliderMoved();
    return addUnit(n);
  }
  // a vehicle copy that can be remade even when the one it was copied from is gone (traffic drives off)
  function vehicleRecipe(v) {
    const count = new Map(); v.group.traverse(m => { if (!m.isMesh || !m.material?.color || m.material.transparent) return; const c = m.material.color, l = c.r + c.g + c.b; if (l < 0.35 || Math.abs(c.r - c.g) + Math.abs(c.g - c.b) < 0.05 && l < 1.2) return; const h = c.getHex(); count.set(h, (count.get(h) || 0) + 1); });
    const color = [...count].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0x888888;
    return { kind: v.kind, style: v.carStyle, color };
  }

  // ---- operations (live, and played back on load) ---------------------------------------------------------------
  // op = { t:'del'|'move'|'copy', keys, cx, cz, q, dx, dz, id, recipes }
  // every change is written into the thing's own world ID history (world-ids.js), so the ID always says what happened to it
  const idOf = u => u.rec || u.objs?.[0];
  const where = u => { const b = unitBox(u); return b ? `(${Math.round((b.min.x + b.max.x) / 2)}, ${Math.round((b.min.z + b.max.z) / 2)})` : ''; };
  const note = (u, what, gone = null) => { try { ctx.idEdited?.(idOf(u), what, gone); } catch { } };
  function apply(op) {
    const out = [];
    op.left = [];
    for (const k of op.keys) {
      const u = units.get(k);
      if (!u) { op.left.push(k); continue; }
      if (op.t === 'del') { remove(u); out.push(u); note(u, 'removed by the admin', true); }
      else if (op.t === 'move') { transform(u, op.cx, op.cz, op.q, op.dx, op.dz); out.push(u); note(u, `${op.dx || op.dz ? 'moved' : 'turned'} by the admin${op.q ? ` (turned ${ROT_Q(op.q) * 90}°)` : ''}, now at ${where(u)}`); }
      else if (op.t === 'copy') { const n = cloneUnit(u, op.id + '|' + k); if (n) { transform(n, op.cx, op.cz, op.q, op.dx, op.dz); out.push(n); note(u, `copied by the admin to ${where(n)}`); } }
      else if (op.t === 'work') { const was = setWork(u, op.how, op); (op.prev ||= {})[k] ??= was; out.push(u); note(u, `made to work differently by the admin: ${workWords(u, op.how)}`); }
      else if (op.t === 'mat') { (op.prev ||= {})[k] ??= matOf.get(u) || null; setMat(u, op.mat); out.push(u); note(u, op.mat ? `now made of ${MATS[op.mat]?.name.toLowerCase()} (changed by the admin)` : 'back to what it was built of (by the admin)'); }
      else if (op.t === 'swap') { remove(u); out.push(u); note(u, 'exchanged by the admin for something else', true); }
      else if (op.t === 'shape') out.push(...shapeUnit(u, op));
      else if (op.t === 'dissect') out.push(...dissectBuilding(u, op));
    }
    if (op.t === 'swap') {   // the thing put in its place: a copy of what the admin copied
      const c = op.copy; c.id = op.id + 'x'; const made = apply(c); op.left.push(...c.left.map(k => 'c:' + k));
      ctx.changed(objsOf(out)); return (op.made = made);
    }
    if (op.t === 'copy') for (const k of [...op.left]) {   // a vehicle copied from traffic that isn't here this time: build it again
      const r = op.recipes?.[k]; if (!r) continue;
      const v = ctx.makeVehicle(r.kind, r.color, r.style); if (!v) continue;
      v.group.position.set(r.x, r.y, r.z); v.group.rotation.y = r.ry; v.speed = 0; v.ai = null; v.adminCopy = true; v.group.updateMatrixWorld(true); owned.add(v.group);
      out.push(addUnit({ key: op.id + '|' + k, type: 'vehicle', rec: v, objs: [v.group], colliders: [], spots: [], moving: true }));
      op.left.splice(op.left.indexOf(k), 1);
    }
    op.made = out;
    if (out.length || op.t !== 'copy') ctx.changed(objsOf(op.t === 'copy' ? out : op.keys.map(k => units.get(k)).filter(Boolean)));
    return out;
  }
  const objsOf = list => list.flatMap(u => u.objs || []);
  // set how one thing works; returns how it worked before (to undo). how: { move, way, side, by, speed, door: { way, by },
  // entrance: { style, locked } }; op.ox, op.oz: "outwards" (towards where the admin stood when they set it)
  function setWork(u, how, op) {
    const rd = roomDoorOf(u), ed = entranceOf(u);
    if (rd) {
      const was = { door: { swing: rd.swing, by: rd.by } };
      if (how.door) { let swing = how.door.swing; if (!swing && how.door.way) { const p = pivotOf([u]); const s = ctx.roomDoors().swingFor(rd, p.x + op.ox * 5, p.z + op.oz * 5); swing = how.door.way === 'out' ? s : -s; } ctx.roomDoors().setWorking(rd, { swing, by: how.door.by }); }
      return was;
    }
    if (ed) {
      const was = { entrance: { style: ed.style, locked: ed.locked } };
      if (how.entrance) { ctx.entranceDoors().restyle(ed, how.entrance.style); ctx.entranceDoors().lock(ed, how.entrance.locked); }
      return was;
    }
    if (!canWork(u)) return null;
    const was = working.howOf(u);
    working.set(u, how.move ? { ...how, ox: how.ox ?? op.ox, oz: how.oz ?? op.oz } : { move: 'none' });
    return was || { move: 'none' };
  }
  function workWords(u, how) {
    if (roomDoorOf(u)) return how.door ? `opens ${how.door.way === 'in' ? 'inwards' : 'outwards'}, ${how.door.by === 'auto' ? 'by itself' : how.door.by === 'locked' ? 'locked' : 'with E'}` : 'a door';
    if (entranceOf(u)) return how.entrance ? `${how.entrance.style} door${how.entrance.locked ? ', locked' : ''}` : 'a door';
    return `${(MOVES[how.move] || 'still').toLowerCase()}${how.move === 'swing' ? `, ${how.way === 'in' ? 'inwards' : 'outwards'}` : ''}${how.move === 'slide' || how.move === 'swing' ? `, ${how.side}` : ''}${how.by && how.move !== 'none' ? `, ${TRIGGERS[how.by].toLowerCase()}` : ''}`;
  }
  function undoOp(op) {
    const keys = op.t === 'copy' ? op.keys.map(k => op.id + '|' + k) : op.keys, touched = keys.map(k => units.get(k)).filter(Boolean);
    for (const k of keys) {
      const u = units.get(k); if (!u) continue;
      if (op.t === 'del') { restore(u); note(u, 'put back by the admin', false); }
      else if (op.t === 'move') { transform(u, op.cx + op.dx, op.cz + op.dz, -op.q, -op.dx, -op.dz); note(u, `moved back by the admin, now at ${where(u)}`); }
      else if (op.t === 'work') { setWork(u, op.prev?.[k] || { move: 'none' }, op); note(u, 'put back to how it worked before, by the admin'); }
      else if (op.t === 'mat') { setMat(u, op.prev?.[k] ?? null); note(u, 'material put back by the admin'); }
      else if (op.t === 'swap') { restore(u); note(u, 'put back by the admin (an undone exchange)', false); }
      else if (op.t === 'dissect') { undissect(u, op); note(u, 'put back together by the admin (an undone dissect)'); }
      else if (op.t === 'shape') {   // its pieces go, and it stands whole again
        for (let i = 0; i < op.pieces.length; i++) { const n = units.get(op.id + '|' + i); if (!n) continue; remove(n); units.delete(n.key); ctx.changed(n.objs); n.objs.forEach(o => o.geometry?.dispose()); }
        restore(u); note(u, 'put back whole by the admin (an undone Improvise)', false);
      }
      else if (op.t === 'copy') {   // a copy is taken out for good
        remove(u); units.delete(k); note(u, 'removed by the admin (an undone copy)', true);
        if (u.type === 'building') { const i = ctx.buildings().indexOf(u.rec); if (i >= 0) ctx.buildings().splice(i, 1); }
      }
    }
    if (op.t === 'swap') undoOp({ ...op.copy, t: 'copy' });
    ctx.changed(objsOf(touched));
  }
  // ---- Improvise: one wall (any box-shaped piece) cut, dissected, made longer, shorter, higher or thinner ----
  // op = { t: 'shape', keys: [key], pieces: [{ a0, a1, h, t }] }: the thing is taken away and each piece stands in its
  // place as a thing of its own (key op.id|i), with its own invisible wall if the thing had one
  const canShapeU = u => !!u && u.type === 'thing' && !u.gone && u.objs?.length === 1 && canShape(u.objs[0]);
  function shapeUnit(u, op) {
    if (!canShapeU(u) || !op.pieces?.length) return [];
    const orig = u.objs[0], info = boxInfo(orig), blocks = ctx.camBlockers().includes(orig);
    remove(u);   // (its share of any long wall it stood along is cut off first, and goes with it)
    const wall = u.colliders.find(c => c.minX != null), home = u.homes?.[0] || scene;
    const made = op.pieces.map((p, i) => {
      const m = pieceMesh(THREE, orig, info, p, mat => ctx.glow?.(mat)); home.add(m); m.updateMatrixWorld(true); owned.add(m);
      const b = boxOf([m]), cols = [];
      if (wall) { const c = copyRect(wall); delete c.circleX; delete c.circleZ; delete c.circleRadius; Object.assign(c, { minX: b.min.x, maxX: b.max.x, minZ: b.min.z, maxZ: b.max.z }); cols.push(c); assigned.add(c); ctx.colliders().push(c); }
      if (blocks) ctx.camBlockers().push(m);
      const n = addUnit({ key: op.id + '|' + i, type: 'thing', objs: [m], colliders: cols, spots: [], bbox: b, flat: b.max.y - b.min.y < FLAT });
      note(n, `made by the admin (Improvise): piece ${i + 1} of ${op.pieces.length}, ${+(p.a1 - p.a0).toFixed(2)} m long`);
      return n;
    });
    note(u, `cut into ${made.length} piece${made.length > 1 ? 's' : ''} by the admin (Improvise)`, true);
    ctx.colliderMoved(); ctx.changed([orig, ...made.flatMap(n => n.objs)]);
    return made;
  }
  // A building can't be cut like a wall: it's many parts. Improvise dissects it into them instead, each a thing of its
  // own to select, move, delete or improvise: its block of upper floors becomes four outer walls, a roof and a floor
  // slab (the window details go with the wall they're on); the cornice, the units on the roof, the awning, the camera
  // and the fire-escape steps are each a piece; and the ground-floor walls of a walk-in building take their invisible
  // walls with them (so deleting one really opens it up). The inside, the door and the lift keep working.
  // op = { t: 'dissect', keys: [building key] }: its parts are keyed op.id|i, always in the same order.
  const canDissect = u => !!u && u.type === 'building' && !u.gone && !u.container && u.objs?.length > 0;
  const isTower = o => o.isMesh && o.geometry?.type === 'BoxGeometry' && Array.isArray(o.material) && o.material.length === 6;
  function towerParts(m) {
    const p = m.geometry.parameters, W = p.width * m.scale.x, H = p.height * m.scale.y, D = p.depth * m.scale.z, T = Math.min(0.3, W / 4, D / 4);
    const [side, , top, bottom, front] = m.material;
    const mk = (name, w, h, d, lx, ly, lz, mats) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats); s.name = name; s.castShadow = s.receiveShadow = true;
      s.position.set(lx, ly, lz).applyQuaternion(m.quaternion).add(m.position); s.quaternion.copy(m.quaternion); s.userData = { ...m.userData, buildingPart: true };
      s.updateMatrix(); s.updateMatrixWorld(true); return s;
    };
    return [
      mk('outer wall', W, H, T, 0, 0, D / 2 - T / 2, [top, top, top, top, front, front]),
      mk('outer wall', W, H, T, 0, 0, -D / 2 + T / 2, [top, top, top, top, front, front]),
      mk('outer wall', T, H, D - 2 * T, W / 2 - T / 2, 0, 0, [side, side, top, top, top, top]),
      mk('outer wall', T, H, D - 2 * T, -W / 2 + T / 2, 0, 0, [side, side, top, top, top, top]),
      mk('roof', W - 2 * T, T, D - 2 * T, 0, H / 2 - T / 2, 0, top),
      mk('floor slab', W - 2 * T, T, D - 2 * T, 0, -H / 2 + T / 2, 0, bottom),
    ];
  }
  const inside = (c, b, tol) => c.minX != null && c.minX >= b.min.x - tol && c.maxX <= b.max.x + tol && c.minZ >= b.min.z - tol && c.maxZ <= b.max.z + tol;
  function dissectBuilding(u, op) {
    if (!canDissect(u)) return [];
    const b = u.rec, cams = ctx.camBlockers(), D = u.dissect = { objs: u.objs.slice(), meshes: b.meshes, towers: [], made: [], newCols: [], dropped: [], handed: [] };
    const objs = [], base = unitBox(u)?.min.y ?? 0;
    for (const o of D.objs) {
      if (!isTower(o)) { objs.push(o); continue; }
      const home = o.parent || scene, parts = towerParts(o); parts.forEach(s => { home.add(s); owned.add(s); });   // (owned: the part is its own unit below, not found again as a loose thing)
      const kids = [...o.children]; for (const c of kids) { c.updateMatrixWorld(true); const w = c.getWorldPosition(new THREE.Vector3()); let best = parts[0], bd = Infinity; for (const s of parts) { const d = s.getWorldPosition(new THREE.Vector3()).distanceToSquared(w); if (d < bd) { bd = d; best = s; } } best.attach(c); }
      o.removeFromParent(); const ci = cams.indexOf(o); if (ci >= 0) cams.splice(ci, 1, ...parts.slice(0, 4));
      D.towers.push({ o, home, parts, kids }); objs.push(...parts);
    }
    // its invisible walls: a solid block's footprint becomes the four walls it now is; anything else goes with the part it's in
    const cols = ctx.colliders(), handOut = [];
    for (const c of u.colliders) {
      const t = D.towers.find(t => { const g = t.o.geometry.parameters, p = t.o.position; return Math.abs(c.minX - (p.x - g.width / 2)) < 0.05 && Math.abs(c.maxX - (p.x + g.width / 2)) < 0.05 && Math.abs(c.minZ - (p.z - g.depth / 2)) < 0.05 && Math.abs(c.maxZ - (p.z + g.depth / 2)) < 0.05; });
      if (t && t.o.position.y - t.o.geometry.parameters.height / 2 < base + 1.5) {
        const i = cols.indexOf(c); if (i >= 0) cols.splice(i, 1); D.dropped.push(c);
        for (const s of t.parts.slice(0, 4)) { const bx = boxOf([s]), n = { minX: bx.min.x, maxX: bx.max.x, minZ: bx.min.z, maxZ: bx.max.z }; cols.push(n); assigned.add(n); D.newCols.push(n); handOut.push([s, n]); }
      } else handOut.push([null, c]);
    }
    const made = objs.map((o, i) => { const bx = boxOf([o]); return addUnit({ key: op.id + '|' + i, type: 'thing', objs: [o], colliders: [], spots: [], bbox: bx, flat: bx ? bx.max.y - bx.min.y < FLAT : false, part: true }); });
    for (const [s, c] of handOut) { const n = s ? made.find(x => x.objs[0] === s) : made.filter(x => x.bbox && inside(c, x.bbox, 0.3)).sort((a, z) => a.bbox.getSize(v3).x * a.bbox.getSize(v3).z - z.bbox.getSize(v3).x * z.bbox.getSize(v3).z)[0]; if (n) n.colliders.push(c); }
    // a walk-in building's ground-floor walls were already things of their own: now their invisible walls go with them
    for (const c of u.walkIn?.colliders || []) {
      let best = null, ba = Infinity;
      for (const t of units.values()) { if (t.type !== 'thing' || t.gone || t.big || t.container || t.objs.length !== 1 || !t.bbox || !inside(c, t.bbox, 0.06)) continue; const a = (t.bbox.max.x - t.bbox.min.x) * (t.bbox.max.z - t.bbox.min.z); if (a < ba) { ba = a; best = t; } }
      if (best && !best.colliders.includes(c)) { best.colliders.push(c); D.handed.push([best, c]); }
    }
    b.meshes = objs; u.container = true; D.made = made;
    for (const n of made) note(n, `a part of a building, dissected by the admin (Improvise): ${n.objs[0].name || 'a piece'}`);
    note(u, `dissected into ${made.length} parts by the admin (Improvise)`);
    ctx.colliderMoved(); ctx.changed([...D.towers.map(t => t.o), ...objs]);
    return made;
  }
  function undissect(u, op) {
    const D = u.dissect; if (!D) return;
    const cols = ctx.colliders(), cams = ctx.camBlockers();
    for (const n of D.made) { if (n.gone) restore(n); units.delete(n.key); }
    for (const t of D.towers) {
      for (const c of t.kids) t.o.attach(c);
      for (const s of t.parts) { s.removeFromParent(); const i = cams.indexOf(s); if (i >= 0) cams.splice(i, 1); s.geometry.dispose(); }
      t.home.add(t.o); cams.push(t.o);
    }
    for (const c of D.newCols) { const i = cols.indexOf(c); if (i >= 0) cols.splice(i, 1); }
    cols.push(...D.dropped);
    for (const [t, c] of D.handed) { const i = t.colliders.indexOf(c); if (i >= 0) t.colliders.splice(i, 1); if (t.gone && !cols.includes(c)) cols.push(c); }
    u.rec.meshes = D.meshes; u.container = false; u.dissect = null;
    ctx.colliderMoved(); ctx.changed([...D.towers.map(t => t.o), ...D.objs]);
  }
  function showDissect(x, y) {
    const u = sel[0]; if (!canDissect(u)) return;
    const towers = u.objs.filter(isTower).length, other = u.objs.length - towers;
    work.innerHTML = `<h4>Improvise: ${u.walkIn?.name || u.rec?.name || 'this building'}</h4><div class="note">A building can't be cut like a wall: it's many parts. Dissect it, and each part becomes a thing of its own that you can select, move, delete, copy or Improvise (cut, resize).</div>
      <h4>It comes apart into</h4><div class="note">${towers ? `${towers * 4} outer walls, ${towers} roof${towers > 1 ? 's' : ''} and ${towers} floor slab${towers > 1 ? 's' : ''} (the block of upper floors)` : ''}${other ? `${towers ? ', and ' : ''}${other} other part${other > 1 ? 's' : ''} (cornice, roof units, awning, camera, fire-escape steps…)` : ''}${u.walkIn ? '. Its ground-floor walls take their invisible walls with them. The inside, the door and the lift keep working.' : '.'}</div>
      <div class="btns"><button type="button" data-a="cancel">Cancel</button><button type="button" class="go" data-a="dissect">🔪 Dissect it</button></div>`;
    work.style.display = 'block'; work.onchange = null;
    work.style.left = Math.max(8, Math.min(x + 4, innerWidth - work.offsetWidth - 8)) + 'px'; work.style.top = Math.max(8, Math.min(y + 4, innerHeight - work.offsetHeight - 8)) + 'px';
    work.onclick = e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return; e.stopPropagation(); work.style.display = 'none';
      if (a === 'dissect') { const made = commit({ t: 'dissect', keys: [u.key] }); select(made || []); ctx.toast(`🔪 Dissected into ${made?.length || 0} parts. Right-click a wall and choose Improvise to cut or resize it.`); }
    };
  }
  const improv = createImprovise({ THREE, toast: ctx.toast, idOf: o => ctx.worldIdOf?.(o) });
  function showImprovise() {
    const u = sel[0]; if (canDissect(u)) return showDissect(mouse.x, mouse.y);
    if (!canShapeU(u)) return ctx.toast('Improvise works on one solid piece shaped like a box: a wall, a railing, a beam, a slab.');
    improv.open(u, { matName: MATS[matOf.get(u)]?.name, onApply: pieces => { const made = commit({ t: 'shape', keys: [u.key], pieces }); select(made || []); } });
  }
  // ---- Exchange: what a thing is made of ----
  // Materials by name (saved edits keep the name). Signs and pictures (flat panels with a picture on them) keep their face.
  const MATS = {
    wood: { name: 'Wood', color: 0x8a5a36, rough: 0.8 }, glass: { name: 'Glass', color: 0x9fd3ff, rough: 0.05, metal: 0.3, opacity: 0.35 },
    brick: { name: 'Brick', color: 0x9c4a32, rough: 0.9 }, stone: { name: 'Stone', color: 0x8f8a80, rough: 0.95 },
    concrete: { name: 'Concrete', color: 0xa9a9a4, rough: 0.9 }, steel: { name: 'Steel', color: 0x9aa3ab, rough: 0.3, metal: 0.8 },
    marble: { name: 'Marble', color: 0xeeeae2, rough: 0.25 }, plaster: { name: 'Plaster (white)', color: 0xf2efe8, rough: 0.85 },
  };
  const matCache = new Map(), builtMat = new WeakMap(), matOf = new Map();
  const matFor = name => { let m = matCache.get(name); if (!m) { const d = MATS[name]; m = new THREE.MeshStandardMaterial({ color: d.color, roughness: d.rough, metalness: d.metal || 0, transparent: !!d.opacity, opacity: d.opacity ?? 1, depthWrite: !d.opacity, side: d.opacity ? THREE.DoubleSide : THREE.FrontSide }); matCache.set(name, m); } return m; };
  const canMat = u => u.type !== 'person' && u.type !== 'tree' && !u.gone;
  function setMat(u, name) {
    if (!canMat(u)) return;
    for (const root of u.objs) root.traverse(m => {
      if (!m.isMesh || m.isSkinnedMesh || m.isInstancedMesh) return;
      if (m.geometry?.type === 'PlaneGeometry' && m.material?.map) return;   // a sign or a picture
      if (!builtMat.has(m)) builtMat.set(m, m.material);
      m.material = name && MATS[name] ? matFor(name) : builtMat.get(m);
    });
    if (name && MATS[name]) matOf.set(u, name); else matOf.delete(u);
  }
  // (a person you deleted is gone for this visit only: residents have lives, and a saved delete would take a different
  // person next time, since people are found again by their place in the list, not by where they are)
  // The admin's edits are the world's: saved on the server for every player (ctx.shared), like a merged change.
  // This device keeps a copy too, so the world still looks the same offline.
  const CACHE = 'worldEdits:cache';
  let author = false, pushT = 0;
  const snapshot = () => ({ v: 1, seq: opSeq, ops: ops.map(({ left, made, ...o }) => ({ ...o, ...(o.copy ? { copy: (({ left, made, ...c }) => c)(o.copy) } : {}), keys: o.keys.filter(k => !k.startsWith('p:')) })).filter(o => o.keys.length) });
  function save() {
    const data = snapshot();
    try { const txt = JSON.stringify(data); if (uid) localStorage.setItem(STORE(uid), txt); localStorage.setItem(CACHE, txt); } catch { ctx.toast('⚠️ Edit: could not save this change on this device.'); }
    if (author && ctx.shared?.push) { clearTimeout(pushT); pushT = setTimeout(() => ctx.shared.push(data).catch(() => ctx.toast('⚠️ Edit: saved on this device, but it could not reach the server, so other players will not see it yet. It is sent with your next change.')), 600); }
  }
  function commit(op) {
    op.id = op.id || 'e' + (opSeq++);
    const out = apply(op); ops.push(op); save();
    return out;
  }
  // ---- loading: play every saved change back once the world exists (and again for things built later) --------
  let pending = [], retryT = 0;
  // get the index ready in the background (8 ms at a time), then call done
  function warm(done) { if (scan(performance.now() + 8)) { done?.(); } else setTimeout(() => warm(done), 30); }
  // The admin's edits come back as soon as the game starts: first the ones this device saw last time (straight away, no
  // waiting for the server), then the world's from the server once it answers; only if those differ is the world
  // played back again from them. (They used to wait for the server and then for a look through every thing in the
  // world, over half a minute in all, and until then the world looked unedited: pressing B made it hurry.)
  const listOf = saved => (saved?.ops || []).map(o => ({ ...o, keys: (o.keys || []).filter(k => !k.startsWith('p:')) })).filter(o => o.keys.length);   // (people deleted on an earlier visit aren't taken again)
  const sig = list => JSON.stringify(list.map(({ left, made, prev, ...o }) => ({ ...o, ...(o.copy ? { copy: (({ left, made, ...c }) => c)(o.copy) } : {}) })));
  let playGen = 0;
  function play(saved) {
    playGen++; pending = [];
    ops = listOf(saved); opSeq = saved?.seq || ops.length + 1;
    // the things the edits name, found straight away and the edits played back; anything not found yet is tried again
    // as the look through the world goes on (a few milliseconds at a time), and once it's done
    quickFind(ops.flatMap(o => o.keys));
    for (const op of ops) { apply(op); if (op.left.length) pending.push(op); }
    retryT = 0; const gen = playGen; if (pending.length) setTimeout(() => gen === playGen && retry(), 4000);
    warm(() => { if (gen === playGen && pending.length) retry(); });
  }
  function unplay() {   // (what was played back, taken back again, newest first)
    for (const op of ops.slice().reverse()) { const done = op.keys.filter(k => !op.left?.includes(k)); if (done.length) undoOp({ ...op, keys: done }); }
    pending = [];
  }
  async function load(userId, { admin = false } = {}) {
    uid = userId; author = admin;
    const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
    const mine = uid ? read(STORE(uid)) : null, cached = read(CACHE);
    const first = (admin && mine) || cached; play(first);
    let shared; try { shared = await ctx.shared?.fetch?.(); } catch { shared = undefined; }   // (undefined: the server can't be reached)
    let saved;
    if (shared === undefined) saved = first;   // offline: the world as last seen
    else if (admin && mine?.ops?.length && !shared?.ops?.length) { saved = mine; ctx.shared?.push?.(mine).catch(() => {}); }   // the admin's edits from before they were shared become the world's
    else saved = shared;
    if (sig(listOf(saved)) !== sig(listOf(first))) { unplay(); play(saved); }
    else opSeq = Math.max(opSeq, saved?.seq || 0);
    try { localStorage.setItem(CACHE, JSON.stringify(saved || { v: 1, seq: 1, ops: [] })); } catch { }
  }
  function retry() {
    retryT += 4; scan(performance.now() + 8);   // (a few milliseconds of the look through the world, never a freeze: the rest goes on in the background)
    for (const op of pending) {
      if (op.t === 'swap') {   // (what is still missing: things to take away, and things to copy into their place)
        const gone = op.left.filter(k => !k.startsWith('c:')), copy = op.left.filter(k => k.startsWith('c:')).map(k => k.slice(2));
        op.left = []; for (const k of gone) { const u = units.get(k); if (u) remove(u); else op.left.push(k); }
        if (copy.length) { const c = { ...op.copy, keys: copy }; apply(c); op.left.push(...c.left.map(k => 'c:' + k)); }
        continue;
      }
      const keys = op.keys; op.keys = op.left; apply(op); op.keys = keys;
    }
    pending = pending.filter(op => op.left.length);
    if (pending.length && retryT < 90) { const gen = playGen; setTimeout(() => gen === playGen && retry(), 4000); }
  }

  // ---- the screen side: crop box, outlines, menu -----------------------------------------------------------------
  const css = document.createElement('style');
  css.textContent = `#editCrop{position:fixed;border:1.5px dashed #ffd43b;background:rgba(255,212,59,.12);pointer-events:none;z-index:60;display:none}
#editBar{position:fixed;top:8px;left:50%;transform:translateX(-50%);background:rgba(20,22,28,.85);color:#ffd43b;font:600 13px system-ui,sans-serif;padding:6px 12px;border-radius:8px;z-index:60;display:none;pointer-events:none;white-space:nowrap}
#editMenu{position:fixed;z-index:61;background:rgba(22,24,30,.96);border:1px solid #3a3f4b;border-radius:10px;padding:6px;min-width:190px;font:14px system-ui,sans-serif;color:#eee;display:none;box-shadow:0 8px 24px rgba(0,0,0,.45)}
#editMenu .hd{font-size:12px;color:#aab;padding:4px 8px 6px;border-bottom:1px solid #333;margin-bottom:4px;max-width:240px}
#editMenu button{display:flex;justify-content:space-between;gap:16px;width:100%;background:none;border:0;color:inherit;font:inherit;text-align:left;padding:6px 8px;border-radius:6px;cursor:pointer}
#editMenu button:hover:not(:disabled){background:#2f3542}#editMenu button:disabled{opacity:.38;cursor:default}#editMenu button kbd{font:12px system-ui;color:#99a}
#editMenu button.danger{color:#ff8787}`;
  document.head.append(css);
  const crop = document.createElement('div'); crop.id = 'editCrop';
  const bar = document.createElement('div'); bar.id = 'editBar';
  const menu = document.createElement('div'); menu.id = 'editMenu';
  document.body.append(crop, bar, menu);
  const setBar = t => { bar.textContent = t; };

  let sel = [], clip = null, drag = null, placing = null;
  function outline() {
    for (const h of helpers.children.slice()) { h.removeFromParent(); h.geometry?.dispose(); }
    const list = placing ? placing.units : sel;
    for (const u of list.slice(0, 600)) { const b = placing?.ghost ? placing.ghostBox(u) : unitBox(u); if (b) helpers.add(new THREE.Box3Helper(b, placing ? 0x74c0fc : 0xffd43b)); }
  }
  const describe = list => {
    const n = {}; for (const u of list) n[u.type] = (n[u.type] || 0) + 1;
    const word = { building: ['building', 'buildings'], tree: ['tree', 'trees'], vehicle: ['vehicle', 'vehicles'], person: ['person', 'people'], thing: ['thing', 'things'] };
    return Object.entries(n).map(([k, c]) => `${c} ${word[k][c === 1 ? 0 : 1]}`).join(', ');
  };
  function ndc(x, y) { const r = canvas.getBoundingClientRect(); return [((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1]; }
  const ray = new THREE.Raycaster();
  const frustum = new THREE.Frustum(), cropCam = new THREE.PerspectiveCamera(), m4 = new THREE.Matrix4();
  function pickRect(x0, y0, x1, y1) {
    scan();
    const [ax, ay] = ndc(Math.min(x0, x1), Math.max(y0, y1)), [bx, by] = ndc(Math.max(x0, x1), Math.min(y0, y1));
    const inR = p => p.z < 1 && p.x >= ax && p.x <= bx && p.y >= ay && p.y <= by;
    camera.updateMatrixWorld(); const cam = camera.getWorldPosition(new THREE.Vector3());
    // the part of the view inside the box (for what the box touches, even a long wall whose middle is off to one side)
    const r = canvas.getBoundingClientRect();
    cropCam.copy(camera); cropCam.setViewOffset(r.width, r.height, Math.min(x0, x1) - r.left, Math.min(y0, y1) - r.top, Math.max(2, Math.abs(x1 - x0)), Math.max(2, Math.abs(y1 - y0))); cropCam.updateProjectionMatrix();
    frustum.setFromProjectionMatrix(m4.multiplyMatrices(cropCam.projectionMatrix, camera.matrixWorldInverse));
    const cands = [], occl = [], touch = [];
    for (const u of units.values()) {
      if (u.gone || u.rec === ctx.driving() || u.type === 'person') continue;   // (people just passing through aren't part of what you crop: pick a person with a plain right-click)
      const b = unitBox(u); if (!b) continue;
      const d = b.distanceToPoint(cam); if (d > MAX_REACH) continue;
      const c = b.getCenter(v3.clone()).project(camera);
      if (u.big) { if (c.z < 1 && Math.abs(c.x) < 2 && Math.abs(c.y) < 2) occl.push(...u.objs); continue; }
      if (u.container) continue;   // (its pieces are picked, not the group that holds them)
      const touches = frustum.intersectsBox(b);
      if (!inR(c)) { if (touches && !u.flat && u.type !== 'tree') touch.push({ u, d, b }); continue; }
      if (u.flat) {   // ground only when the whole of it is in the box
        let all = true; for (const x of [b.min.x, b.max.x]) for (const z of [b.min.z, b.max.z]) if (!inR(v3.set(x, b.max.y, z).project(camera))) all = false;
        if (!all) { occl.push(...u.objs); continue; }
      }
      cands.push({ u, d, b });
    }
    if (!cands.length && !touch.length) return [];
    // What you framed, not everything behind it. Rays across the box find what it shows and how much of it each
    // thing fills. When one thing fills most of the box, that's what you were cropping: it's taken with what's
    // around it, and things far behind it that show past its edges are left (a crop round a low wall used to take
    // every road marking, bench and building that showed over the top of it, hundreds of metres away, and Move
    // carried the lot). When nothing fills most of it (a crop over a whole street), everything you can see in it is
    // taken. Either way, things hidden behind the nearest walls are left alone.
    const objs = [...cands, ...touch].flatMap(c => c.u.type === 'tree' ? [] : c.u.objs).concat(occl);
    const N = 9, hits = new Map(), dists = []; let far = 0, any = false;
    const ownerOf = o => { for (; o; o = o.parent) { const u = unitOf.get(o); if (u) return u; } return null; };
    for (let i = 0; i < N; i++) for (let k = 0; k < N; k++) {
      ray.setFromCamera({ x: ax + (bx - ax) * (i + 0.5) / N, y: ay + (by - ay) * (k + 0.5) / N }, camera);
      const hit = ray.intersectObjects(objs, true).find(h => h.object.visible); if (!hit) continue;
      any = true; far = Math.max(far, hit.distance); dists.push(hit.distance);
      const u = ownerOf(hit.object); if (u) hits.set(u, (hits.get(u) || 0) + 1);
    }
    const limit = any ? far + 6 : Infinity;
    const seen = cands.filter(c => c.d <= limit || c.u.type === 'tree' && c.d <= limit + 10).concat(touch.filter(c => hits.get(c.u)));
    let main = null; for (const c of seen) if ((hits.get(c.u) || 0) > (main ? hits.get(main.u) : 0)) main = c;
    if (!main || hits.get(main.u) < N * N * 0.3) {
      // (an area: what's at about the depth most of the box shows, not the odd thing far off showing through a gap)
      dists.sort((a, b) => a - b); const med = dists[Math.floor(dists.length / 2)] ?? Infinity, back = Math.max(med * 2, med + 15);
      return seen.filter(c => c.d <= back || (hits.get(c.u) || 0) >= N * N * 0.1).map(c => c.u);
    }
    let mainFar = 0; for (const x of [main.b.min.x, main.b.max.x]) for (const z of [main.b.min.z, main.b.max.z]) mainFar = Math.max(mainFar, Math.hypot(x - cam.x, z - cam.z));
    return seen.filter(c => c.d <= mainFar + 6 || (hits.get(c.u) || 0) >= N * N * 0.1).map(c => c.u);
  }
  function pickPoint(x, y) {
    scan(); ray.setFromCamera(new THREE.Vector2(...ndc(x, y)), camera);
    const cam = camera.getWorldPosition(new THREE.Vector3()), objs = [];
    for (const u of units.values()) if (!u.gone && !u.big && !u.container && u.type !== 'tree' && u.rec !== ctx.driving()) { const b = unitBox(u); if (b && b.distanceToPoint(cam) < MAX_REACH && ray.ray.intersectsBox(b)) objs.push(...u.objs); }
    const hit = ray.intersectObjects(objs, true).find(h => h.object.visible);
    let best = null;
    if (hit) { let o = hit.object; while (o && !unitOf.has(o)) o = o.parent; best = o ? unitOf.get(o) : null; }
    // a tree (drawn in batches): the nearest trunk along the ray, if it's nearer than what was hit
    let tb = null, td = hit ? hit.distance : MAX_REACH;
    for (const u of units.values()) if (u.type === 'tree' && !u.gone && ray.ray.intersectsBox(u.bbox)) { const d = u.bbox.distanceToPoint(cam); if (d < td) { td = d; tb = u; } }
    return tb || best;
  }
  function showMenu(x, y) {
    const has = sel.length > 0, people = sel.length && sel.every(u => u.type === 'person');
    menu.innerHTML = '';
    const hd = document.createElement('div'); hd.className = 'hd'; hd.textContent = has ? `Selected: ${describe(sel)}` : clip ? 'Nothing selected · paste here?' : 'Nothing here to select'; menu.append(hd);
    const item = (label, key, go, on = true, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.disabled = !on; b.innerHTML = `<span>${label}</span><kbd>${key}</kbd>`; b.onclick = e => { e.stopPropagation(); hideMenu(); go(); }; menu.append(b); };
    item('Move', 'M', () => startPlace('move'), has);
    item('Copy', 'Ctrl+C', doCopy, has && !people);
    item('Cut', 'Ctrl+X', doCut, has && !people);
    item('Paste', 'Ctrl+V', () => startPlace('paste'), !!clip);
    item('Duplicate', 'Ctrl+D', () => { doCopy(); startPlace('paste'); }, has && !people);
    item('Rotate 90°', 'R', () => rotateSel(), has);
    item('Working… (how it works)', '', () => showWorking(x, y), has && sel.some(u => canWork(u)));
    item('Exchange… (swap it, or what it is made of)', '', () => showExchange(x, y), has && sel.some(u => canMat(u)));
    item(sel.length === 1 && canDissect(sel[0]) ? 'Improvise… (dissect into its parts)' : 'Improvise… (measure, cut, resize)', '', showImprovise, sel.length === 1 && (canShapeU(sel[0]) || canDissect(sel[0])));
    item('Delete', 'Del', doDelete, has, 'danger');
    item('Undo', 'Ctrl+Z', doUndo, ops.length > 0);
    item('Undo all my edits', '', () => { if (confirmAll()) undoAll(); }, ops.length > 0, 'danger');
    item('Deselect', 'Esc', () => select([]), has);
    menu.style.display = 'block';
    const w = menu.offsetWidth, h = menu.offsetHeight;
    menu.style.left = Math.min(x + 4, innerWidth - w - 8) + 'px'; menu.style.top = Math.min(y + 4, innerHeight - h - 8) + 'px';
  }
  const hideMenu = () => { menu.style.display = 'none'; };
  // ---- Working: how the selected things work ----
  const work = document.createElement('div'); work.id = 'editWork'; document.body.append(work);
  css.textContent += `#editWork{position:fixed;z-index:62;background:rgba(22,24,30,.97);border:1px solid #3a3f4b;border-radius:10px;padding:10px 12px;width:min(340px,92vw);max-height:80vh;overflow:auto;font:14px system-ui,sans-serif;color:#eee;display:none;box-shadow:0 8px 24px rgba(0,0,0,.45)}
#editWork h4{margin:8px 0 4px;color:#ffd43b;font-size:13px}#editWork label{display:block;padding:3px 0;cursor:pointer}#editWork .row{display:flex;gap:6px;flex-wrap:wrap}
#editWork select{background:#0f151c;color:#fff;border:1px solid #3a5069;border-radius:6px;padding:4px}#editWork .btns{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
#editWork button{background:#24364a;border:1px solid #3a5069;color:#fff;border-radius:8px;padding:6px 12px;font:inherit;cursor:pointer}#editWork button.go{background:#2f8f5a;border-color:#3fae6a}#editWork .note{font-size:12px;opacity:.7}`;
  const radios = (name, opts, cur) => Object.entries(opts).map(([v, l]) => `<label><input type="radio" name="${name}" value="${v}" ${String(v) === String(cur) ? 'checked' : ''}> ${l}</label>`).join('');
  function showWorking(x, y) {
    const doors = sel.filter(u => roomDoorOf(u)), ents = sel.filter(u => entranceOf(u)), things = sel.filter(u => canWork(u) && !roomDoorOf(u) && !entranceOf(u));
    const now = things.length ? working.howOf(things[0]) || { move: 'none' } : null, rd = doors.length ? roomDoorOf(doors[0]) : null, ed = ents.length ? entranceOf(ents[0]) : null;
    let h = '<div class="note">How the selected things work. "Inwards" and "outwards", "left" and "right" are as you see it from where you stand now.</div>';
    if (things.length) h += `<h4>${describe(things)}: what it does</h4>${radios('move', MOVES, now.move)}
      <div data-for="swing"><h4>Which way it swings</h4><div class="row">${radios('way', { out: 'Outwards (towards you)', in: 'Inwards (away from you)' }, now.way || 'out')}</div></div>
      <div data-for="swing slide"><h4>Hinge / slides to</h4><div class="row">${radios('side', { left: 'The left', right: 'The right' }, now.side || 'left')}</div></div>
      <div data-for="rise sink swing slide"><h4>What sets it going</h4>${radios('by', { press: TRIGGERS.press, auto: TRIGGERS.auto }, now.by || 'press')}</div>
      <div data-for="rise sink swing slide spin float"><h4>Speed</h4><div class="row">${radios('speed', SPEEDS, now.speed || 1)}</div></div>`;
    if (doors.length) h += `<h4>${doors.length === 1 ? 'The door' : doors.length + ' doors'}: opens</h4><div class="row">${radios('dway', { out: 'Outwards (towards you)', in: 'Inwards (away from you)' }, 'out')}</div>
      <h4>Opened by</h4>${radios('dby', { press: 'Press E', auto: 'Opens by itself as you come up to it', locked: 'Locked' }, rd.by)}`;
    if (ents.length) h += `<h4>${ents.length === 1 ? 'The entrance door' : ents.length + ' entrance doors'}</h4><label>Kind <select name="estyle">${['swing', 'sliding', 'revolving', 'shutter'].map(v => `<option value="${v}" ${v === ed.style ? 'selected' : ''}>${{ swing: 'Hinged (swings open outwards)', sliding: 'Sliding glass', revolving: 'Revolving', shutter: 'Roller shutter (opening hours)' }[v]}</option>`).join('')}</select></label>
      <label><input type="checkbox" name="elock" ${ed.locked ? 'checked' : ''}> Locked (nobody can go in through it)</label>`;
    h += '<div class="btns"><button type="button" data-a="cancel">Cancel</button><button type="button" class="go" data-a="apply">Make it work like this</button></div>';
    work.innerHTML = h; work.style.display = 'block';
    const val = n => work.querySelector(`[name=${n}]:checked`)?.value;
    const sync = () => { const mv = val('move'); for (const el of work.querySelectorAll('[data-for]')) el.style.display = el.dataset.for.split(' ').includes(mv) ? '' : 'none'; };
    work.onchange = sync; sync();
    work.style.left = Math.max(8, Math.min(x + 4, innerWidth - work.offsetWidth - 8)) + 'px'; work.style.top = Math.max(8, Math.min(y + 4, innerHeight - work.offsetHeight - 8)) + 'px';
    work.onclick = e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return; e.stopPropagation();
      if (a === 'cancel') { work.style.display = 'none'; return; }
      const cam = camera.getWorldPosition(new THREE.Vector3()), pv = pivotOf(sel); let ox = cam.x - pv.x, oz = cam.z - pv.z; const l = Math.hypot(ox, oz) || 1; ox /= l; oz /= l;
      const how = {};
      if (things.length) Object.assign(how, { move: val('move'), way: val('way'), side: val('side'), by: val('by'), speed: +val('speed') || 1 });
      if (doors.length) how.door = { way: val('dway'), by: val('dby') };
      if (ents.length) how.entrance = { style: work.querySelector('[name=estyle]').value, locked: work.querySelector('[name=elock]').checked };
      const list = [...things, ...doors, ...ents];
      commit({ t: 'work', keys: list.map(u => u.key), how, ox: +ox.toFixed(3), oz: +oz.toFixed(3) });
      work.style.display = 'none'; ctx.toast(`⚙️ ${describe(list)}: ${workWords(list[0], how)}.`);
    };
  }
  // ---- Exchange: swap the selected things for what you copied, or change what they are made of ----
  function showExchange(x, y) {
    const list = sel.filter(u => canMat(u)), cur = matOf.get(list[0]) || '';
    const mine = clip?.units?.filter(u => !list.includes(u)) || [];
    let h = `<div class="note">${describe(list)} selected.</div><h4>Swap it for another thing</h4>`;
    h += mine.length ? `<div class="note">Puts what you copied (${describe(mine)}) where this stands, and takes this away. Turn it after with R if it faces the wrong way.</div><div class="btns" style="justify-content:flex-start"><button type="button" class="go" data-a="swap">Swap for what I copied</button></div>`
      : '<div class="note">First copy the thing you want here: select it and press Ctrl+C. Then select this again and choose Exchange.</div>';
    h += `<h4>Change what it is made of</h4><label>Material <select name="mat"><option value="">As built</option>${Object.entries(MATS).map(([k, d]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${d.name}</option>`).join('')}</select></label>`;
    h += '<div class="btns"><button type="button" data-a="cancel">Cancel</button><button type="button" class="go" data-a="mat">Make it of this</button></div>';
    work.innerHTML = h; work.style.display = 'block'; work.onchange = null;
    work.style.left = Math.max(8, Math.min(x + 4, innerWidth - work.offsetWidth - 8)) + 'px'; work.style.top = Math.max(8, Math.min(y + 4, innerHeight - work.offsetHeight - 8)) + 'px';
    work.onclick = e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return; e.stopPropagation(); work.style.display = 'none';
      if (a === 'mat') { const mat = work.querySelector('[name=mat]').value || null; commit({ t: 'mat', keys: list.map(u => u.key), mat }); ctx.toast(`🧱 ${describe(list)}: ${mat ? 'now ' + MATS[mat].name.toLowerCase() : 'back to what it was built of'}.`); }
      else if (a === 'swap') {
        const at = pivotOf(list), from = clip.pivot || pivotOf(mine);
        const copy = { t: 'copy', keys: mine.map(u => u.key), cx: from.x, cz: from.z, q: 0, dx: +(at.x - from.x).toFixed(2), dz: +(at.z - from.z).toFixed(2) };
        const made = commit({ t: 'swap', keys: list.map(u => u.key), copy });
        select(made || []); ctx.toast(`🔁 Exchanged ${describe(list)} for ${describe(mine)}.`);
      }
    };
  }
  // (asked on the page itself, not with a browser dialog, which would freeze the game)
  let armed = 0; const confirmAll = () => { if (Date.now() - armed < 4000) { armed = 0; return true; } armed = Date.now(); ctx.toast(`Undo all ${ops.length} changes? Choose "Undo all my edits" again within 4 seconds to confirm.`); setTimeout(() => showMenu(mouse.x, mouse.y), 0); return false; };
  function select(list) { sel = list.filter(u => !u.gone); outline(); setBar(sel.length ? `EDIT · ${describe(sel)} selected · right-click for the menu` : 'EDIT · hold right-click and drag to crop · B to leave'); }
  const pivotOf = list => { const b = new THREE.Box3(); for (const u of list) { const x = unitBox(u); if (x) b.union(x); } return b.isEmpty() ? null : { x: (b.min.x + b.max.x) / 2, z: (b.min.z + b.max.z) / 2, y: b.min.y }; };
  function doCopy() { if (!sel.length) return; const units = sel.filter(u => u.type !== 'person'); clip = { units, pivot: pivotOf(units) }; ctx.toast(`📋 Copied ${describe(units)}.`); }
  function doCut() { if (!sel.length) return; doCopy(); commit({ t: 'del', keys: clip.units.map(u => u.key) }); select([]); ctx.toast('✂️ Cut. Paste (Ctrl+V) to put it somewhere else.'); }
  function doDelete() { if (!sel.length) return; const n = describe(sel); commit({ t: 'del', keys: sel.map(u => u.key) }); select([]); ctx.toast(`🗑 Deleted ${n}.`); }
  function rotateSel() { if (!sel.length) return; const p = pivotOf(sel); commit({ t: 'move', keys: sel.map(u => u.key), cx: p.x, cz: p.z, q: 1, dx: 0, dz: 0 }); outline(); }
  // back to the world as it was built: every change undone, newest first
  function undoAll() {
    if (!ops.length) return ctx.toast('Nothing to undo.');
    const n = ops.length; while (ops.length) undoOp(ops.pop());
    save(); select([]); ctx.toast(`↩️ All ${n} change${n === 1 ? '' : 's'} undone: the world is back as it was built.`);
  }
  function doUndo() {
    const op = ops.pop(); if (!op) return ctx.toast('Nothing to undo.');
    undoOp(op); save(); select(sel.filter(u => !u.gone));
    ctx.toast(`↩️ Undone: ${{ del: 'delete', copy: 'paste', move: 'move', work: 'working', mat: 'material', swap: 'exchange', shape: 'improvise', dissect: 'dissect' }[op.t] || op.t}.`);
  }
  // ---- placing (Move, Paste, Duplicate): the things follow the mouse until you click ----------------------------
  const plane = new THREE.Plane(), hitP = new THREE.Vector3();
  function groundAt(x, y, py) { ray.setFromCamera(new THREE.Vector2(...ndc(x, y)), camera); plane.set(UP, -py); return ray.ray.intersectPlane(plane, hitP) ? hitP.clone() : null; }
  let mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  function startPlace(kind) {
    const list = kind === 'move' ? sel.slice() : clip?.units.slice(); if (!list?.length) return;
    const pivot = kind === 'move' ? pivotOf(list) : clip.pivot; if (!pivot) return;
    placing = { kind, units: list, pivot, q: 0, dx: 0, dz: 0, ghost: kind === 'paste' };
    if (kind === 'move') placing.orig = list.map(u => u.type === 'tree' ? { x: u.rec.x, z: u.rec.z, r: u.rec.r } : u.objs.map(o => ({ p: o.position.clone(), q: o.quaternion.clone() })));
    // a pasted copy is shown as outlines until it's put down
    placing.base = list.map(u => unitBox(u)?.clone());
    placing.ghostBox = u => { const i = placing.units.indexOf(u), b = placing.base[i]; if (!b) return null; const r = { minX: b.min.x, maxX: b.max.x, minZ: b.min.z, maxZ: b.max.z }; moveRect(r, pivot.x, pivot.z, placing.q, placing.dx, placing.dz); return new THREE.Box3(new THREE.Vector3(r.minX, b.min.y, r.minZ), new THREE.Vector3(r.maxX, b.max.y, r.maxZ)); };
    setBar(`EDIT · ${kind === 'move' ? 'moving' : 'placing'} ${describe(list)} · left-click to put down · R to turn · right-click or Esc to cancel`);
    followMouse();
  }
  function previewMove() {   // the real things, moved for now (walls and seats follow when they're put down)
    const p = placing; p.units.forEach((u, i) => {
      const o0 = p.orig[i];
      if (u.type === 'tree') { const t = u.rec, [x, z] = rotXZ(o0.x, o0.z, p.pivot.x, p.pivot.z, p.q); t.x = x + p.dx; t.z = z + p.dz; t.r = o0.r + ROT_Q(p.q) * Math.PI / 2; ctx.forest().place(t); return; }
      u.objs.forEach((o, k) => { o.position.copy(o0[k].p); o.quaternion.copy(o0[k].q); moveObj(o, p.pivot.x, p.pivot.z, p.q, p.dx, p.dz); });
    });
  }
  function resetMove(p) {
    p.units.forEach((u, i) => {
      const o0 = p.orig[i];
      if (u.type === 'tree') { Object.assign(u.rec, { x: o0.x, z: o0.z, r: o0.r }); ctx.forest().place(u.rec); return; }
      u.objs.forEach((o, k) => { o.position.copy(o0[k].p); o.quaternion.copy(o0[k].q); o.updateMatrix(); o.updateMatrixWorld(true); });
    });
  }
  function followMouse() {
    if (!placing) return;
    const g = groundAt(mouse.x, mouse.y, placing.pivot.y);
    if (g) { placing.dx = Math.round((g.x - placing.pivot.x) * 2) / 2; placing.dz = Math.round((g.z - placing.pivot.z) * 2) / 2; }
    if (placing.kind === 'move') previewMove();
    outline();
  }
  function endPlace(put) {
    const p = placing; if (!p) return; placing = null;
    if (p.kind === 'move') resetMove(p);
    if (put && (p.dx || p.dz || p.q)) {
      const keys = p.units.map(u => u.key), base = { keys, cx: p.pivot.x, cz: p.pivot.z, q: p.q, dx: p.dx, dz: p.dz };
      if (p.kind === 'move') { commit({ t: 'move', ...base }); select(p.units); }
      else {
        // vehicles copied from traffic also keep how to build them again, in case the original isn't there next time
        const recipes = {}; for (const u of p.units) if (u.type === 'vehicle') { const g = u.rec.group, [x, z] = rotXZ(g.position.x, g.position.z, p.pivot.x, p.pivot.z, p.q); recipes[u.key] = { ...vehicleRecipe(u.rec), x: x + p.dx, y: g.position.y, z: z + p.dz, ry: g.rotation.y + ROT_Q(p.q) * Math.PI / 2 }; }
        const made = commit({ t: 'copy', ...base, recipes });
        select(made); ctx.toast(`📌 Placed ${describe(made)}.`);
      }
    } else if (put && p.kind === 'paste') { const made = commit({ t: 'copy', keys: p.units.map(u => u.key), cx: p.pivot.x, cz: p.pivot.z, q: 0, dx: 0, dz: 0 }); select(made); }
    else select(sel);
  }

  // ---- input (only while Edit is on) ------------------------------------------------------------------------------
  const onCanvas = e => e.target === canvas || e.target === document.body || e.target === document.documentElement;
  addEventListener('mousedown', e => {
    if (!active) return;
    if (menu.contains(e.target) || work.contains(e.target)) return;
    if (!onCanvas(e)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    hideMenu();
    if (placing) { endPlace(e.button === 0); return; }
    if (e.button === 2) { drag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY }; }
    else if (e.button === 0) select([]);
  }, true);
  addEventListener('mousemove', e => {
    if (!active) return; mouse = { x: e.clientX, y: e.clientY };
    if (drag) { drag.x1 = e.clientX; drag.y1 = e.clientY; const w = Math.abs(drag.x1 - drag.x0), h = Math.abs(drag.y1 - drag.y0); if (w + h > 6) Object.assign(crop.style, { display: 'block', left: Math.min(drag.x0, drag.x1) + 'px', top: Math.min(drag.y0, drag.y1) + 'px', width: w + 'px', height: h + 'px' }); }
    if (placing) followMouse();
  }, true);
  addEventListener('mouseup', e => {
    if (!active) return;
    if (menu.contains(e.target) || work.contains(e.target)) return;
    if (drag && e.button === 2) {
      e.preventDefault(); e.stopImmediatePropagation();
      const d = drag; drag = null; crop.style.display = 'none';
      if (Math.abs(d.x1 - d.x0) + Math.abs(d.y1 - d.y0) > 6) select(pickRect(d.x0, d.y0, d.x1, d.y1));
      else { const u = pickPoint(d.x0, d.y0); if (u && !sel.includes(u)) select([u]); else if (!u && !sel.length) select([]); }
      showMenu(e.clientX, e.clientY);
    } else if (onCanvas(e)) e.stopImmediatePropagation();
  }, true);
  // (keep the game's own click handlers out of it while editing; pointer events are only stopped, not cancelled,
  // because cancelling a pointerdown would stop the browser sending the mousedown the crop box needs)
  for (const ev of ['click', 'dblclick', 'contextmenu', 'pointerdown', 'pointerup']) addEventListener(ev, e => { if (active && onCanvas(e) && !menu.contains(e.target) && !work.contains(e.target)) { if (!ev.startsWith('pointer')) e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  addEventListener('keydown', e => {
    if (improv.isOpen) return;   // (Improvise has the keys while it's open)
    if (e.target?.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.code === 'KeyB' && !e.repeat && !e.ctrlKey && !e.metaKey && (active || ctx.canStart())) { e.preventDefault(); e.stopImmediatePropagation(); toggle(); return; }
    if (!active) return;
    const ctrl = e.ctrlKey || e.metaKey, k = e.code;
    const take = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (k === 'KeyL') { take(); ctx.toast('Press B to leave Edit, then L works again.'); return; }   // the mouse has to stay free while editing
    if (placing) {
      if (k === 'KeyR' && !ctrl) { take(); placing.q = ROT_Q(placing.q + 1); followMouse(); }
      else if (k === 'Escape') { take(); endPlace(false); }
      return;
    }
    if (k === 'Escape') { take(); hideMenu(); work.style.display = 'none'; select([]); }
    else if ((k === 'Delete' || k === 'Backspace') && sel.length) { take(); hideMenu(); doDelete(); }
    else if (ctrl && k === 'KeyC') { take(); doCopy(); }
    else if (ctrl && k === 'KeyX') { take(); hideMenu(); doCut(); }
    else if (ctrl && k === 'KeyV') { take(); hideMenu(); startPlace('paste'); }
    else if (ctrl && k === 'KeyD') { take(); hideMenu(); doCopy(); startPlace('paste'); }
    else if (ctrl && k === 'KeyZ') { take(); hideMenu(); doUndo(); }
    else if (!ctrl && k === 'KeyM' && sel.length) { take(); hideMenu(); startPlace('move'); }
    else if (!ctrl && k === 'KeyR' && sel.length) { take(); hideMenu(); rotateSel(); }
  }, true);

  function toggle(on = !active) {
    if (on && !ctx.canStart()) { ctx.toast(ctx.why?.() || 'Edit works for the admin, in your own game, with a mouse.'); return; }
    if (on === active) return;
    active = on;
    if (on) { if (!uid) uid = ctx.userId(); author = true; scan(); ctx.freeMouse(true); const hint = document.getElementById('mouseHint'); if (hint) hint.style.display = 'none'; bar.style.display = 'block'; select([]); ctx.toast('✏️ Edit on: hold right-click and drag to crop what you want. B to leave.'); }
    else { improv.close(); if (placing) endPlace(false); drag = null; crop.style.display = 'none'; hideMenu(); work.style.display = 'none'; sel = []; outline(); bar.style.display = 'none'; ctx.freeMouse(false); ctx.toast('✏️ Edit off.'); }
  }
  return { toggle, load, update: dt => working.update(dt), get active() { return active; }, get changes() { return ops.length; } };
}
