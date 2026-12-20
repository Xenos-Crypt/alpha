// FENCES for Create World: four kinds (wire, wood, garden, iron), each as a 4 m length, a 1 m length, a corner and a gate.
// "Fence an area" does it for you: pick one corner of the land, then the opposite one. fenceAround() works out the pieces:
// it leaves a way through where a road crosses, and puts a gate in the front when no road does. Everything stands on the
// 1 m grid, with the fence down the middle of its metre, so corners close and you can change any piece afterwards.
import * as THREE from 'three';

export const KINDS = {
  wire: { name: 'wire fence', sub: 'Wire', h: 2.6, colour: 0x59646c, maker: 'Ironforge Steel', mat: 'STL', bill: 'steel' },
  wood: { name: 'wooden fence', sub: 'Wood', h: 1.8, colour: 0x8a5f3a, maker: 'Northwood Sawmills', mat: 'WOD', bill: 'timber' },
  picket: { name: 'garden fence', sub: 'Garden', h: 1, colour: 0xf4f2ea, maker: 'Northwood Sawmills', mat: 'WOD', bill: 'timber' },
  iron: { name: 'iron railing', sub: 'Iron', h: 1.4, colour: 0x1e1f22, maker: 'Ironforge Steel', mat: 'STL', bill: 'steel' },
};
export const LONGEST = 200;
const pieces = k => ({ long: k === 'iron' ? 'railing' : 'fence-' + k, short: `fence-${k}-1`, corner: `fence-${k}-corner`, gate: `fence-${k}-gate` });   // (the iron railing was here before: worlds already use it)
// two opposite corners of the land, as the whole metres in between
export function areaOf(a, b) {
  const side = (p, q) => { const lo = Math.floor(Math.min(p, q)), hi = Math.ceil(Math.max(p, q)); return [lo, Math.min(hi, lo + LONGEST)]; };
  const [x0, x1] = side(a.x, b.x), [z0, z1] = side(a.z, b.z); return { x0, x1, z0, z1, ok: x1 - x0 >= 6 && z1 - z0 >= 6 };
}
// the pieces of a fence round R. free(id, x, z, turn): null when that piece can stand there, else why not.
export function fenceAround(R, kind, free) {
  const id = pieces(kind), out = [], gaps = []; let road = false, skipped = 0;
  const corner = (x, z, r) => { if (!free(id.corner, x, z, r)) out.push({ p: id.corner, x, z, r }); else skipped++; };
  corner(R.x0 + .5, R.z0 + .5, 0); corner(R.x1 - .5, R.z0 + .5, 1); corner(R.x1 - .5, R.z1 - .5, 2); corner(R.x0 + .5, R.z1 - .5, 3);
  const run = (from, to, at, r) => {   // whole metres from..to along x (r 0) or z (r 1)
    const spot = (s, w) => r ? [at, s + w / 2] : [s + w / 2, at], list = []; let open = [];
    for (let s = from; s < to; s++) { const why = free(id.short, ...spot(s, 1), r); if (why) { skipped++; if (/road/.test(why)) road = true; if (open.length) list.push(open); open = []; } else open.push(s); }
    if (open.length) list.push(open);
    for (const o of list) { let s = o[0]; const end = o.at(-1) + 1; while (s < end) { const w = end - s >= 4 ? 4 : 1; const [x, z] = spot(s, w); out.push({ p: w === 4 ? id.long : id.short, x, z, r }); s += w; } }
  };
  run(R.x0 + 1, R.x1 - 1, R.z0 + .5, 0); run(R.z0 + 1, R.z1 - 1, R.x0 + .5, 1); run(R.z0 + 1, R.z1 - 1, R.x1 - .5, 1);
  const gx = Math.floor((R.x0 + R.x1) / 2) - 2, gz = R.z1 - .5, front = [];
  for (let s = R.x0 + 1; s < R.x1 - 1; s++) if (/road/.test(free(id.short, s + .5, gz, 0) || '')) front.push(s);
  if (!road && !front.length && !free(id.gate, gx + 2, gz, 0)) { run(R.x0 + 1, gx, gz, 0); out.push({ p: id.gate, x: gx + 2, z: gz, r: 0 }); run(gx + 4, R.x1 - 1, gz, 0); gaps.push('gate'); }
  else run(R.x0 + 1, R.x1 - 1, gz, 0);
  return { pieces: out, gate: gaps.length > 0, road, skipped };
}

// ---- how they look ----
const mats = new Map(), mat = c => { if (!mats.has(c)) mats.set(c, new THREE.MeshStandardMaterial({ color: c, roughness: .8, metalness: c === 0x59646c ? .4 : 0 })); return mats.get(c); };
let wireTex = null; const wireMats = new Map();
function wire(w) {
  if (!wireMats.has(w)) {
    if (!wireTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = '#aab3ba'; g.lineWidth = 3; g.beginPath(); for (const [a, b, d, e] of [[0, 0, 64, 64], [64, 0, 0, 64]]) { g.moveTo(a, b); g.lineTo(d, e); } g.stroke(); wireTex = c; }
    const t = new THREE.CanvasTexture(wireTex); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w * 4, 10); t.colorSpace = THREE.SRGBColorSpace;
    wireMats.set(w, new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: .3, side: THREE.DoubleSide, roughness: .6 }));
  }
  return wireMats.get(w);
}
// one straight stretch along x from a to b, into g
function stretch(g, kind, a, b, post = true) {
  const K = KINDS[kind], w = b - a, m = (a + b) / 2, B = (sx, sy, sz, x, y, c = K.colour) => { const e = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat(c)); e.position.set(x, y, 0); e.castShadow = true; g.add(e); return e; };
  if (post) for (const x of w > 2 ? [a + .05, m] : [a + .05]) B(.1, K.h, .1, x, K.h / 2);
  if (kind === 'wire') { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, K.h - .1), wire(w)); p.position.set(m, K.h / 2, 0); g.add(p); B(w, .05, .05, m, K.h - .05); B(w, .05, .05, m, .12); return; }
  const gap = { wood: .25, picket: .25, iron: .2 }[kind], wide = { wood: .23, picket: .13, iron: .03 }[kind], thick = kind === 'iron' ? .03 : .04, n = Math.round(w / gap);
  const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(wide, K.h - .06, thick), mat(K.colour), n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { o.position.set(a + gap * (i + .5), K.h / 2 + .02, kind === 'iron' ? 0 : .06); o.updateMatrix(); bars.setMatrixAt(i, o.matrix); } bars.castShadow = true; g.add(bars);
  for (const y of [.2, K.h - .2]) B(w, .07, .05, m, y);
}
function straight(kind, w) { const g = new THREE.Group(); stretch(g, kind, -w / 2, w / 2); return g; }
function corner(kind) {   // joins +x and +z (each turn rotates it, like the road bend)
  const g = new THREE.Group(), K = KINDS[kind], arm = new THREE.Group(); stretch(g, kind, 0, .5, false); stretch(arm, kind, 0, .5, false); arm.rotation.y = -Math.PI / 2; g.add(arm);
  const p = new THREE.Mesh(new THREE.BoxGeometry(.14, K.h + .1, .14), mat(K.colour)); p.position.y = (K.h + .1) / 2; p.castShadow = true; g.add(p); return g;
}
function gate(kind) {   // always open: the two leaves stand back against the way in
  const g = new THREE.Group(), K = KINDS[kind];
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.22, K.h + .3, .22), mat(K.colour)); p.position.set(s * 1.87, (K.h + .3) / 2, 0); p.castShadow = true; g.add(p); const leaf = new THREE.Group(); stretch(leaf, kind, 0, 1.5, false); leaf.position.set(s * 1.87, 0, .1); leaf.rotation.y = -Math.PI / 2; g.add(leaf); }
  return g;
}
// the catalogue's entries. P: create.js's own maker of entries.
export function fenceEntries(P) {
  const out = [];
  for (const [k, K] of Object.entries(KINDS)) {
    const id = pieces(k), o = n => ({ sub: K.sub, cls: 'LND', kind: 'FEN', mat: K.mat, maker: K.maker, materials: { [K.bill]: n }, h: K.h }), cap = K.name[0].toUpperCase() + K.name.slice(1);
    out.push(P('area-' + k, 'Fences', `Fence an area (${K.name})`, '🔲', 4, 1, { ...o(1), area: k, make: () => straight(k, 4) }));
    if (k !== 'iron') out.push(P(id.long, 'Fences', cap, '🚧', 4, 1, { ...o(2), make: () => straight(k, 4) }));
    out.push(P(id.short, 'Fences', `Short ${K.name}`, '▫️', 1, 1, { ...o(1), make: () => straight(k, 1) }),
      P(id.corner, 'Fences', `${cap} corner`, '📐', 1, 1, { ...o(1), make: () => corner(k) }),
      P(id.gate, 'Fences', `${cap} gate`, '🚪', 4, 1, { ...o(2), make: () => gate(k), solids: [[-2, -1.75, -.2, .2], [1.75, 2, -.2, .2], [-1.95, -1.75, .1, 1.6], [1.75, 1.95, .1, 1.6]] }));
  }
  return out;
}
