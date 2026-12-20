// THE WOODLAND: forest on all the open land that used to be bare grass, and the woodcutters who clear it.
//
// Where: woodland-land.js knows which land is bare; trees stand there about 7 m apart, with a glade here and there.
// They are ordinary trees to everything else: solid, a car can knock one down (it grows back), they have world IDs.
//
// Cost: some 37,000 trees, so they are drawn in two ways. The ones near you (NEAR) are the same trees the rest of the game
// has (trees.js). Further off each is a simple shape of about twenty triangles, in blocks of land that are only drawn when they are in
// view and not hidden by the fog. A phone draws a few thousand triangles more than it did for the empty grass.
//
// The woodcutters (Northwood Sawmills) work to the real clock, like the builders and the road crew, so a reload never
// resets them and every player sees the same trees standing:
//   - they clear the land for a new building the day before its builders come (building-sites.js), and it stays clear
//   - the rest of the time they fell one patch after another, COUPES; each patch grows back while they do the others
import * as THREE from 'three';
import { treeParts } from './trees.js';
import { seasonalFoliage } from './seasons.js';
import { FOLIAGE_TINT } from './trees.js';
import { LAND, isBare } from './woodland-land.js';

const GAP = 6.8, BLOCK = 120, NEAR = 58, CELL = 10, REGROW = 240;
export const COUPE_HOURS = 2, COUPE_R = 24, CLEAR_HOURS = 24, WOOD_EPOCH = Date.UTC(2026, 11, 20, 0);
export const COUPES = [[165, -275], [395, 185], [-95, -225], [405, -385], [25, -535], [355, 445], [825, -145], [55, -815], [225, 995], [595, -685], [-225, 5], [955, -375]];

const hash = (i, k, s) => { const v = Math.sin(i * 127.1 + k * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
// where the trees stand: the same in every game, worked out from the place alone
export function plantPlan(free = () => true) {
  const out = [], n = Math.ceil(LAND.n * LAND.cell / GAP);
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) {
    const x = LAND.x0 + (i + 0.5 + (hash(i, k, 1) - 0.5) * 0.75) * GAP, z = LAND.z0 + (k + 0.5 + (hash(i, k, 2) - 0.5) * 0.75) * GAP;
    if (!isBare(x, z)) continue;
    const glade = Math.sin(x / 47 + 1.3) * Math.sin(z / 39) + 0.5 * Math.sin((x + z) / 23);
    if (glade > 1.02 || hash(i, k, 3) < 0.05 || !free(x, z)) continue;
    // pine in some parts, broadleaf in others, and always a few of the rest
    const pines = Math.sin(x / 210 + 0.6) + Math.cos(z / 170), h = hash(i, k, 4), kind = h < 0.5 + pines * 0.28 ? 'pine' : h < 0.86 + pines * 0.06 ? 'oak' : 'birch';
    out.push({ x, y: 0, z, kind, species: kind, owner: 'WLD', variant: Math.floor(hash(i, k, 5) * 3), s: 0.95 + hash(i, k, 6) * 0.65, r: hash(i, k, 7) * Math.PI * 2, shade: 0.82 + hash(i, k, 8) * 0.3,
      hp: 100, tilt: 0, fallDir: 0, down: 0, wood: true, cut: false, grown: 1 });
  }
  return out;
}

// ---- the woodcutters' clock -------------------------------------------------------------------------------------------
export function coupeNow(now = Date.now()) { const t = Math.max(0, (now - WOOD_EPOCH) / (COUPE_HOURS * 3600e3)), slot = Math.floor(t); return { slot, index: slot % COUPES.length, t: t - slot }; }
// how much of patch i is standing: felled (0..1 of its trees) while they work on it, then how far it has grown back
export function coupeState(i, now = Date.now()) {
  const c = coupeNow(now); if (c.index === i) return { felled: Math.min(1, c.t * 1.1), grown: 1 };
  const since = (c.index - i + COUPES.length) % COUPES.length; if (since > c.slot) return { felled: 0, grown: 1 };   // (not reached yet)
  return { felled: 0, grown: Math.min(1, 0.12 + 0.88 * (since - 1 + c.t) / (COUPES.length - 2)) };
}
// a building plot: 0 before they start on it, 1 once it is clear (from a day before the builders come, and ever after)
export const plotCleared = (start, now = Date.now()) => Math.min(1, Math.max(0, (now - (start - CLEAR_HOURS * 3600e3)) / (CLEAR_HOURS * 3600e3) * 1.1));

export function createWoodland(ctx) {
  // ctx: { scene, free(x,z), plots: [{ rect, start, name }], makePerson, animatePerson, interactables, destinations, toast, makeTex, view() }
  const { scene } = ctx, trees = plantPlan(ctx.free), root = new THREE.Group(); root.name = 'woodland'; scene.add(root);
  // where trees are felled they are oaks and birches: under a pine's low boughs you couldn't see the men at work
  for (const t of trees) if (t.kind === 'pine' && (COUPES.some(([x, z]) => Math.hypot(t.x - x, t.z - z) < COUPE_R) || (ctx.plots || []).some(({ rect: r }) => t.x > r.minX && t.x < r.maxX && t.z > r.minZ && t.z < r.maxZ))) t.kind = t.species = t.shade < 1 ? 'oak' : 'birch';
  const grid = new Map(), key = (x, z) => Math.floor(x / CELL) * 100003 + Math.floor(z / CELL);
  for (const t of trees) { const k = key(t.x, t.z); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(t); }
  const standing = t => !t.cut && t.hp > 0;
  function around(x, z, r, fn) { for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let k = Math.floor((z - r) / CELL); k <= Math.floor((z + r) / CELL); k++) for (const t of grid.get(i * 100003 + k) || []) if (fn(t) === false) return; }
  const trunk = t => 0.3 * Math.max(0.5, t.s * t.grown);

  // ---- far trees: simple shapes, one mesh of each kind per block of land ----
  const flat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }); seasonalFoliage(flat, FOLIAGE_TINT);
  const simple = {};
  for (const kind of ['pine', 'oak', 'birch']) simple[kind] = simpleTree(kind);
  const blocks = new Map(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), qt = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), axis = new THREE.Vector3(), pos = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  for (const t of trees) { const bx = Math.floor(t.x / BLOCK), bz = Math.floor(t.z / BLOCK), k = bx + ',' + bz; if (!blocks.has(k)) blocks.set(k, { x: (bx + 0.5) * BLOCK, z: (bz + 0.5) * BLOCK, lists: {}, meshes: [] }); const b = blocks.get(k); (b.lists[t.kind] ||= []).push(t); }
  function matrixOf(t, size) {
    q.setFromAxisAngle(up, t.r);
    if (t.tilt > 0) { axis.set(Math.cos(t.fallDir), 0, -Math.sin(t.fallDir)); q.premultiply(qt.setFromAxisAngle(axis, t.tilt)); }
    return m4.compose(pos.set(t.x, t.y, t.z), q, sc.set(size, size, size));
  }
  for (const b of blocks.values()) for (const kind in b.lists) {
    const list = b.lists[kind], im = new THREE.InstancedMesh(simple[kind], flat, list.length);
    list.forEach((t, i) => { t.far = im; t.fi = i; im.setMatrixAt(i, matrixOf(t, t.s)); im.setColorAt(i, col.setScalar(t.shade)); });
    im.computeBoundingSphere(); im.userData.isForest = im.userData.noCull = true; im.castShadow = im.receiveShadow = false; im.matrixAutoUpdate = false; root.add(im); b.meshes.push(im);
  }
  const showFar = t => { t.far.setMatrixAt(t.fi, matrixOf(t, standing(t) && !t.close ? t.s * t.grown : 0)); t.far.instanceMatrix.needsUpdate = true; };

  // ---- near trees: the full models, in a few meshes that are refilled as you walk ----
  const CAP = 80, pools = new Map();
  for (const kind of ['pine', 'oak', 'birch']) for (let v = 0; v < 3; v++) {
    const p = treeParts(kind, v), pair = [new THREE.InstancedMesh(p.wood, p.woodMat, CAP), new THREE.InstancedMesh(p.leaf, p.leafMat, CAP)];
    pair[1].customDepthMaterial = p.depth;
    for (const im of pair) { im.count = 0; im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.userData.isForest = im.userData.noCull = true; root.add(im); }
    pools.set(kind + v, { pair, list: [] });
  }
  let close = [], cx = 1e9, cz = 1e9, stale = true;
  function refill(x, z) {
    cx = x; cz = z; stale = false;
    const was = close; close = []; for (const t of was) t.keep = false;
    for (const p of pools.values()) p.list.length = 0;
    around(x, z, NEAR, t => { if (t.cut || Math.hypot(t.x - x, t.z - z) > NEAR) return; const p = pools.get(t.kind + t.variant); if (p.list.length >= CAP) return; p.list.push(t); t.keep = true; close.push(t); });
    for (const t of was) if (!t.keep) { t.close = false; showFar(t); }
    for (const t of close) if (!t.close) { t.close = true; showFar(t); }
    for (const p of pools.values()) { p.list.forEach((t, i) => { t.ni = i; const m = matrixOf(t, t.s * t.grown); for (const im of p.pair) { im.setMatrixAt(i, m); im.setColorAt(i, col.setScalar(Math.min(1.1, t.shade + 0.1))); } });
      for (const im of p.pair) { im.count = p.list.length; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; } }
  }
  const redraw = t => { if (t.close) { const m = matrixOf(t, t.s * t.grown); for (const im of pools.get(t.kind + t.variant).pair) { im.setMatrixAt(t.ni, m); im.instanceMatrix.needsUpdate = true; } } else showFar(t); };

  // ---- solid: what stands at a place, and what pushes you out of it ----
  const HIGH = 6;   // (over the treetops nothing is in the way)
  function hits(x, z, r, y = 0) { if (y > HIGH) return false; let hit = false; around(x, z, r + 0.6, t => { if (standing(t) && Math.hypot(t.x - x, t.z - z) < r + trunk(t)) { hit = true; return false; } }); return hit; }
  function push(p, r) { if (p.y > HIGH) return false; let hit = false; around(p.x, p.z, r + 0.6, t => { if (!standing(t)) return; const dx = p.x - t.x, dz = p.z - t.z, d = Math.hypot(dx, dz), lim = r + trunk(t); if (d < lim) { hit = true; if (d > 1e-3) { p.x = t.x + dx / d * lim; p.z = t.z + dz / d * lim; } else p.x += lim; } }); return hit; }
  function nearest(x, z, maxD = 1.6) { let best = null, bd = maxD; around(x, z, maxD, t => { if (!standing(t)) return; const d = Math.hypot(t.x - x, t.z - z); if (d < bd) { bd = d; best = t; } }); return best; }
  const moving = new Set();
  function topple(t, dir) { t.hp = 0; t.fallDir = dir; t.falling = true; t.down = 0; moving.add(t); }
  function damage(t, speed, fromX = t.x - 1, fromZ = t.z) {   // (the same sums as trees.js)
    if (!t || !standing(t) || speed < 2) return null;
    const before = t.hp; t.hp = Math.max(0, t.hp - speed * 2.4 / (({ oak: 1.25, birch: 0.7 }[t.kind] || 1) * Math.max(0.6, t.s * t.grown)));
    if (t.hp <= 0) topple(t, Math.atan2(t.x - fromX, t.z - fromZ));
    return { before, after: t.hp, fell: t.hp <= 0 };
  }
  // for good: something is being built here
  // for good, a whole piece of land (somebody's grounds, built after the forest)
  function clearRect(minX, maxX, minZ, maxZ) { const r = Math.hypot(maxX - minX, maxZ - minZ) / 2; around((minX + maxX) / 2, (minZ + maxZ) / 2, r, t => { if (!t.cut && t.x > minX && t.x < maxX && t.z > minZ && t.z < maxZ) { t.cut = t.gone = true; stale = true; showFar(t); } }); }
  function clear(x, z, r) { around(x, z, r, t => { if (!t.cut && Math.hypot(t.x - x, t.z - z) < r) { t.cut = t.gone = true; stale = true; showFar(t); } }); }

  // ---- the woodcutters ----
  const order = (list, x, z) => list.sort((a, b) => (a.x + a.z * 0.6) - (b.x + b.z * 0.6));   // they work across the patch from one side
  const patches = COUPES.map(([x, z], i) => { const list = []; around(x, z, COUPE_R, t => { if (Math.hypot(t.x - x, t.z - z) < COUPE_R) list.push(t); }); return { i, x, z, trees: order(list), state: () => coupeState(i, clockNow()) }; });
  const plots = (ctx.plots || []).map(p => { const x = (p.rect.minX + p.rect.maxX) / 2, z = (p.rect.minZ + p.rect.maxZ) / 2, list = []; around(x, z, 45, t => { if (t.x > p.rect.minX && t.x < p.rect.maxX && t.z > p.rect.minZ && t.z < p.rect.maxZ) list.push(t); }); for (const t of list) t.plot = true; return { x, z, plot: p, trees: order(list), state: () => ({ felled: plotCleared(p.start, clockNow()), grown: 1 }) }; });
  for (const c of patches) c.trees = c.trees.filter(t => !t.plot);
  let clockShift = 0; const clockNow = () => Date.now() + clockShift;
  // bring a patch up to date; `live`: somebody is watching, so a tree that is due falls instead of just being gone
  function settle(P, live) {
    const st = P.state(), n = Math.min(P.trees.length, Math.floor(st.felled * (P.trees.length + 0.999))); P.n = n; P.felled = st.felled;
    P.trees.forEach((t, i) => {
      const cut = i < n;
      if (cut && !t.cut && !t.felling) { if (live && standing(t) && t.grown > 0.6) { t.felling = true; topple(t, 0.9); } else { t.cut = true; stale = true; showFar(t); } }
      else if (!cut && (t.cut || t.felling)) { t.cut = t.felling = false; t.hp = 100; t.tilt = 0; stale = true; moving.delete(t); showFar(t); }
      if (!cut && Math.abs(t.grown - st.grown) > 0.02) { t.grown = st.grown; redraw(t); }
    });
  }
  const stumps = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.27, 0.34, 0.4, 8), [0, 1, 2].map(i => new THREE.MeshStandardMaterial({ color: i === 1 ? 0xd9b27c : 0x5e4330, roughness: 1 })), 120); stumps.count = 0; stumps.frustumCulled = false; stumps.castShadow = true; stumps.userData.noCull = true; root.add(stumps);
  const teams = [makeTeam('patch'), makeTeam('plot')];
  function makeTeam(id) {
    const g = new THREE.Group(); g.visible = false; root.add(g);
    const logs = []; const bark = new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 1 }), face = new THREE.MeshStandardMaterial({ color: 0xd9b27c, roughness: 0.9 });
    for (let i = 0; i < 15; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 4.6, 8), [bark, face, face]); m.rotation.z = Math.PI / 2; let row = 0, k = i; while (k >= 5 - row) { k -= 5 - row; row++; } m.position.set(0, 0.28 + row * 0.49, (k - (4 - row) / 2) * 0.57); m.castShadow = true; g.add(m); logs.push(m); }
    const tex = ctx.makeTex?.(512, 192, c => { c.fillStyle = '#3a2a18'; c.fillRect(0, 0, 512, 192); c.strokeStyle = '#e8c98a'; c.lineWidth = 8; c.strokeRect(8, 8, 496, 176); c.fillStyle = '#f4e6c6'; c.textAlign = 'center'; c.font = 'bold 46px sans-serif'; c.fillText('TREE FELLING', 256, 82); c.font = '28px sans-serif'; c.fillText('Northwood Sawmills · keep back', 256, 136); });
    const sign = new THREE.Group(); sign.position.set(0, 0, 4.4); g.add(sign);
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.9, 0.12), bark); p.position.set(s, 0.95, 0); sign.add(p); }
    for (const s of [0, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.86), new THREE.MeshStandardMaterial({ map: tex || null, roughness: 0.8 })); p.position.set(0, 1.6, s ? -0.07 : 0.07); p.rotation.y = s ? Math.PI : 0; sign.add(p); }
    const men = [0, 1].map(i => { const h = ctx.makePerson({ outfit: i ? 0x9a2f24 : 0x2f5d3a, pants: 0x3a3226, hair: i ? 0x5a3b22 : 0x111111 });
      const hat = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.5 })); hat.position.y = 1.92; h.rig.add(hat);
      const axe = new THREE.Group(), haft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.85, 6), face), blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.26), new THREE.MeshStandardMaterial({ color: 0xb8bec4, metalness: 0.7, roughness: 0.35 })); blade.position.set(0, 0.38, 0.1); axe.add(haft, blade); axe.position.set(0, -0.62, 0.18); axe.rotation.x = 1.5; h.armR.pivot.add(axe);
      h.root.visible = false; scene.add(h.root); return { h, ph: i * 1.7, at: null }; });
    const ask = { pos: new THREE.Vector3(0, -999, 0), r: 2.6, label: 'Talk to the woodcutters', action: () => ctx.toast?.('🪓 ' + describe(T)) }; ctx.interactables?.push(ask);
    const T = { id, g, logs, sign, men, ask, P: null };
    return T;
  }
  function describe(T) {
    const P = T.P; if (!P) return '"Nothing to fell just now."'; const left = P.trees.length - P.n;
    if (P.plot) return `"We're clearing this land for ${P.plot.name}. ${left ? `${left} tree${left > 1 ? 's' : ''} to go` : 'All down'}, then the builders come in."`;
    const due = plots.filter(p => p.plot.start > clockNow()).sort((a, b) => a.plot.start - b.plot.start)[0];
    return `"${left ? `${left} more tree${left > 1 ? 's' : ''} in this patch` : 'This patch is done'}, then we leave it to grow back and go on to the next.${due ? ` We'll be clearing the land for ${due.plot.name} soon.` : ''}"`;
  }
  const pin = { name: 'Woodcutters at work (Northwood Sawmills)', x: COUPES[0][0], z: COUPES[0][1] }; ctx.destinations?.push(pin);
  function jobs() { const i = coupeNow(clockNow()).index, due = plots.find(p => { const f = p.state().felled; return f > 0 && clockNow() < p.plot.start && p.trees.length; }); return [patches[i], due || null]; }
  function placeTeam(T, P) {
    T.P = P; const on = !!P; T.g.visible = on; if (!on) { for (const m of T.men) m.h.root.visible = false; T.ask.pos.y = -999; return; }
    // the pile and the sign stand in the middle of the patch, clear of its trees
    let bx = P.x, bz = P.z, best = -1; for (let a = 0; a < 24; a++) { const x = P.x + Math.cos(a * 2.4) * a * 0.45, z = P.z + Math.sin(a * 2.4) * a * 0.45; let d = 99; around(x, z, 12, t => { d = Math.min(d, Math.hypot(t.x - x, t.z - z)); }); if (d > best) { best = d; bx = x; bz = z; } }
    T.g.position.set(bx, 0, bz); for (const m of T.men) m.at = null;
    if (T.id === 'patch') { pin.x = bx; pin.z = bz; }
  }

  let tick = 0, clock = 0;
  function update(dt, player, night = false) {
    clock += dt;
    const far = (ctx.view?.() ?? 500) + BLOCK * 0.75;
    for (const b of blocks.values()) { const on = Math.hypot(b.x - player.x, b.z - player.z) < far && Math.abs(player.y) < 900; for (const m of b.meshes) m.visible = on; }
    // falling, lying, growing back (a tree a car knocked down); one the woodcutters felled is cut up once it is down
    for (const t of moving) {
      if (t.falling) { t.tilt = Math.min(Math.PI / 2 - 0.06, t.tilt + dt * (0.45 + t.tilt * 2.6)); if (t.tilt >= Math.PI / 2 - 0.06) t.falling = false; redraw(t); }
      else { t.down += dt; if (t.felling) { if (t.down > 9) { t.felling = false; t.cut = true; t.tilt = 0; moving.delete(t); stale = true; showFar(t); } } else if (t.down > REGROW) { t.hp = 100; t.tilt = 0; moving.delete(t); redraw(t); } }
    }
    if ((tick -= dt) <= 0) {   // the woodcutters' clock moves slowly
      tick = 1; const now = jobs();
      teams.forEach((T, i) => { if (T.P !== now[i]) placeTeam(T, now[i]); });
      for (const P of [...patches, ...plots]) settle(P, P === teams[0].P || P === teams[1].P ? Math.hypot(P.x - player.x, P.z - player.z) < 150 : false);
      let n = 0; for (const T of teams) if (T.P) { for (let i = 0; i < T.P.n && n < 120; i++) { const t = T.P.trees[i]; if (!t.cut) continue; stumps.setMatrixAt(n++, m4.makeTranslation(t.x, 0.2, t.z)); } T.logs.forEach((m, i) => { m.visible = i < Math.ceil(T.P.n * 15 / Math.max(1, T.P.trees.length)); }); }
      stumps.count = n; stumps.instanceMatrix.needsUpdate = true;
    }
    for (const T of teams) if (T.P) {
      const near = Math.hypot(T.P.x - player.x, T.P.z - player.z) < 110;
      T.men.forEach((m, i) => {
        const r = m.h.root; r.visible = near; if (!near) { m.at = null; return; }
        const t = T.P.trees[T.P.n], a = t ? Math.atan2(t.x - T.g.position.x, t.z - T.g.position.z) + (i ? 1.2 : -1.2) : i, gx = t ? t.x - Math.sin(a) * 1.05 : T.g.position.x + (i ? 3.4 : -3.4), gz = t ? t.z - Math.cos(a) * 1.05 : T.g.position.z + 1;
        if (!m.at) { m.at = { x: gx, z: gz }; r.position.set(gx, 0, gz); }
        const dx = gx - r.position.x, dz = gz - r.position.z, d = Math.hypot(dx, dz); m.ph += dt;
        if (d > 0.15) { const s = Math.min(d, 1.7 * dt); r.position.x += dx / d * s; r.position.z += dz / d * s; if (d > 0.6) r.rotation.y = Math.atan2(dx, dz); push(r.position, 0.3); ctx.animatePerson(m.h, true, dt); }
        else { r.rotation.y = t ? Math.atan2(t.x - r.position.x, t.z - r.position.z) : Math.PI * i; ctx.animatePerson(m.h, false, dt); if (t) { const k = (m.ph * 0.75) % 1, sw = k < 0.7 ? k / 0.7 : 1 - (k - 0.7) / 0.3; m.h.armR.pivot.rotation.x = -0.6 - sw * 1.7; m.h.armL.pivot.rotation.x = -0.5 - sw * 1.4; m.h.rig.rotation.x = 0.16 - sw * 0.16; } }
      });
      const p = T.men[0].h.root.position; T.ask.pos.set(near ? p.x : T.g.position.x, 0, near ? p.z : T.g.position.z);
    }
    if (stale || Math.hypot(player.x - cx, player.z - cz) > 6) refill(player.x, player.z);
  }
  for (const P of [...patches, ...plots]) settle(P, false);
  return { trees, update, hits, push, nearest, damage, clear, clearRect, patches, plots, teams, get near() { return close; }, get count() { return trees.length; }, setClock(ms) { clockShift = ms; tick = 0; } };
}

// a tree of about twenty triangles, the size and colour of the real one
function simpleTree(kind) {
  const p = treeParts(kind, 0), bb = new THREE.Box3(); for (const g of [p.wood, p.leaf]) { g.computeBoundingBox(); bb.union(g.boundingBox); }
  const H = bb.max.y, R = Math.min(bb.max.x, -bb.min.x, bb.max.z, -bb.min.z), leafC = new THREE.Color({ pine: 0x2f6b34, oak: 0x4f8a36, birch: 0x7fae4a }[kind]), barkC = new THREE.Color(kind === 'birch' ? 0xcfc8ba : 0x5e4330);
  const pos = [], col = [];
  const add = (geo, c, y0, y1) => { const g = geo.index ? geo.toNonIndexed() : geo, a = g.attributes.position; for (let i = 0; i < a.count; i++) { pos.push(a.getX(i), a.getY(i), a.getZ(i)); const k = 0.62 + 0.38 * Math.min(1, Math.max(0, (a.getY(i) - y0) / (y1 - y0))); col.push(c.r * k, c.g * k, c.b * k); } };
  if (kind === 'pine') { add(new THREE.ConeGeometry(R, H * 0.55, 6, 1, true).translate(0, H * 0.46, 0), leafC, H * 0.15, H); add(new THREE.ConeGeometry(R * 0.68, H * 0.5, 6, 1, true).translate(0, H * 0.75, 0), leafC, H * 0.3, H); add(new THREE.CylinderGeometry(0.16, 0.24, H * 0.25, 3, 1, true).translate(0, H * 0.125, 0), barkC, -1, H); }
  else { const lo = kind === 'birch' ? 0.36 : 0.38; add(new THREE.IcosahedronGeometry(1, 0).scale(R * 0.95, H * (1 - lo) / 2, R * 0.95).translate(0, H * (1 + lo) / 2, 0), leafC, H * lo, H); add(new THREE.CylinderGeometry(0.14, 0.26, H * 0.5, 4, 1, true).translate(0, H * 0.25, 0), barkC, -1, H); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
