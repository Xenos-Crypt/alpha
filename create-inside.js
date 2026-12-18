// CREATE MODE: the things that go inside buildings, which you place yourself, storey by storey:
// staircases, lifts, escalators and moving platforms; walls and doors to make rooms; and furniture: chairs,
// tables, sofas and beds, TVs and screens, phones, kitchen things, bathroom things, storage, lights and decor.
// Many kinds of each.
//
// Each one: sub (its group in the catalogue), w × d footprint, h (how tall it is solid; 0 = you walk through or
// over it), standOn (you can stand on its top), and make() for how it looks (+z is its front).
// Staircases and lifts also say how you climb them:
//   climb(lx, lz) -> height above the floor it stands on at that point (its own coordinates), or null if not on it
//   cut: 'one' (it cuts a hole in the floor above) or 'shaft' (a hole through every floor above)
//   push: an escalator carries you along (m/s, towards -z)
// A lift or platform moves by its script (create-code.js): its default one is here, and you can change it (a lift
// that goes sideways is a couple of lines).
import * as THREE from 'three';

const mats = new Map();
const M = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? .7, metalness: o.metal ?? 0, emissive: o.em ?? 0, emissiveIntensity: o.ei ?? 1, transparent: o.op != null, opacity: o.op ?? 1 })); return mats.get(k); };
function kit() {
  const g = new THREE.Group();
  const B = (w, h, d, x, y, z, c, o) => { const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'object' ? c : M(c, o)); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; g.add(e); return e; };
  const C = (rt, rb, h, x, y, z, c, o, seg = 14) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'object' ? c : M(c, o)); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; g.add(e); return e; };
  const S = (r, x, y, z, c, o) => { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), M(c, o)); e.position.set(x, y, z); e.castShadow = true; g.add(e); return e; };
  return { g, B, C, S };
}
const WOOD = 0x8b5a2b, DARKWOOD = 0x4e3221, OAK = 0xb08a5e, WHITE = 0xf2f2ee, BLACK = 0x1e1e1e, STEEL = 0x9aa1a8, CHROME = { metal: .85, rough: .25 };
const legs4 = (B, w, d, h, c, t = .05, o) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(t, h, t, sx * (w / 2 - t), h / 2, sz * (d / 2 - t), c, o); };
const screen = (B, w, h, x, y, z, on = true) => { B(w, h, .05, x, y, z, BLACK, { rough: .3 }); B(w - .06, h - .06, .01, x, y, z + .027, on ? 0x1b3b6f : 0x0a0a0a, on ? { em: 0x2c64b8, ei: .55, rough: .2 } : { rough: .2 }); };

// ---------------------------------------------------------------- stairs, lifts and getting about
const H = 3;   // one storey
const ramp = (len, rise = H) => (lx, lz, w) => (Math.abs(lx) <= w / 2 && Math.abs(lz) <= len / 2 ? THREE.MathUtils.clamp(rise * (len / 2 - lz) / len, 0, rise) : null);
function stairsMesh(w, len, tread, side = WOOD, rail = 0x3a3a3a, glass = false) {
  const { g, B } = kit(), n = 15;
  for (let i = 0; i < n; i++) { const y = H * (i + 1) / n, z = len / 2 - len * (i + .5) / n; B(w, .1, len / n + .02, 0, y - .05, z, tread); B(w, y - .1, .04, 0, (y - .1) / 2, z + len / (2 * n), side); }
  // the rails, sloping with the stairs
  for (const sx of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, Math.hypot(len, H)), glass ? M(0x9cc3d9, { op: .35, rough: .1 }) : M(rail, CHROME)); r.position.set(sx * (w / 2 - .03), H / 2 + .95, 0); r.rotation.x = Math.atan2(H, len); g.add(r);
    for (let i = 0; i <= 4; i++) { const z = len / 2 - len * i / 4, y = H * i / 4; B(.04, .95, .04, sx * (w / 2 - .03), y + .48, z, rail, CHROME); }
  }
  return g;
}
function spiralMesh(r, tread = OAK, pole = 0x3a3a3a) {
  const { g, B, C } = kit(), n = 16;
  C(.08, .08, H + 1, 0, (H + 1) / 2, 0, pole, CHROME);
  for (let i = 0; i < n; i++) { const a = -Math.PI + (i + .5) / n * 2 * Math.PI, y = H * (i + 1) / n; const s = new THREE.Mesh(new THREE.BoxGeometry(r - .1, .08, .55), M(tread)); s.position.set(Math.sin(a) * r / 2, y - .04, Math.cos(a) * r / 2); s.rotation.y = a + Math.PI / 2; s.castShadow = true; g.add(s); B(.03, .95, .03, Math.sin(a) * (r - .05), y + .47, Math.cos(a) * (r - .05), pole, CHROME); }
  return g;
}
function spiral(r) { return (lx, lz) => { const d = Math.hypot(lx, lz); if (d > r || d < .2) return null; const a = Math.atan2(lx, lz); return H * (a + Math.PI) / (2 * Math.PI); }; }

export const LIFT_SCRIPT = `// A lift. Press E on it to go up a floor; at the top it takes you back down to the bottom.
// me.y is how high it is; me.base is the bottom floor's height and me.top the top floor's.
// Try changing it: make it go sideways by moving me.x instead of me.y!
let target = me.y;
const speed = 1.6;   // metres a second
on('use', () => {
  target = me.y + 3 > me.top + 0.01 ? me.base : me.y + 3;
  say(target > me.y ? 'Going up' : 'Going down');
});
on('tick', dt => {
  const d = target - me.y;
  me.y += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
});`;
export const PLATFORM_SCRIPT = `// A moving platform: it slides back and forth 6 metres, and carries you if you stand on it.
// me.x, me.y and me.z are where it is; me.turn is which way it faces (in radians).
const start = me.x;
on('tick', (dt, time) => {
  me.x = start + Math.sin(time * 0.6) * 6;
});`;
export const SIDEWAYS_LIFT_SCRIPT = `// A lift that goes sideways: press E and it carries you 8 metres along, press again and it comes back.
let target = me.x;
const start = me.x;
on('use', () => { target = Math.abs(me.x - start) < 0.1 ? start + 8 : start; });
on('tick', dt => {
  const d = target - me.x;
  me.x += Math.sign(d) * Math.min(Math.abs(d), 2 * dt);
});`;

function liftMesh(glass) {
  const { g, B } = kit();
  B(2, .12, 2, 0, .06, 0, 0x5a6470, { metal: .6, rough: .4 });
  for (const [x, z, w, d] of [[0, -.97, 2, .06], [-.97, 0, .06, 2], [.97, 0, .06, 2]]) B(w, 2.3, d, x, 1.21, z, glass ? 0x9cc3d9 : 0xb8bec6, glass ? { op: .3, rough: .1, metal: .2 } : { metal: .5, rough: .4 });
  B(2, .1, 2, 0, 2.4, 0, 0x5a6470, { metal: .6 });
  B(.12, .2, .04, .8, 1.2, -.92, 0xffd166, { em: 0xffb703, ei: .8 });   // the button
  return g;
}

// ---------------------------------------------------------------- the list
// [id, sub, name, icon, w, d, h, make, extra]
const L = [];
const add = (id, sub, name, icon, w, d, h, make, extra = {}) => L.push({ id, sub, name, icon, w, d, h, make, ...extra });

// staircases and lifts
add('stairs', 'Staircases', 'Wooden staircase', '🪜', 1.2, 4.8, 0, () => stairsMesh(1.2, 4.8, OAK), { climb: ramp(4.8), cut: 'one', mat: 'WOD', materials: { timber: 3 } });
add('stairs-stone', 'Staircases', 'Stone staircase', '🪨', 1.4, 4.8, 0, () => stairsMesh(1.4, 4.8, 0xbdb6a8, 0xa9a293, 0x2b2b2b), { climb: ramp(4.8), cut: 'one', mat: 'STN', materials: { stone: 4 } });
add('stairs-wide', 'Staircases', 'Grand staircase', '🏛️', 2.4, 5.4, 0, () => stairsMesh(2.4, 5.4, 0x7a1f2b, 0xeee6d6, 0xd4af37), { climb: ramp(5.4), cut: 'one', mat: 'STN.FAB', materials: { stone: 6, carpet: 2 } });
add('stairs-glass', 'Staircases', 'Glass staircase', '🧊', 1.2, 4.8, 0, () => stairsMesh(1.2, 4.8, 0xd9dde2, 0xc9ced4, 0x9aa1a8, true), { climb: ramp(4.8), cut: 'one', mat: 'GLS.STL', materials: { glass: 3, steel: 2 } });
add('stairs-spiral', 'Staircases', 'Spiral staircase', '🌀', 2.6, 2.6, 0, () => spiralMesh(1.3), { climb: spiral(1.3), cut: 'one', mat: 'STL.WOD', materials: { steel: 2, timber: 2 } });
add('escalator', 'Staircases', 'Escalator', '↗️', 1.4, 5.4, 0, () => { const g = stairsMesh(1.4, 5.4, 0x55595e, 0xc0c4c8, 0x1e1e1e); return g; }, { climb: ramp(5.4), cut: 'one', push: 1.1, mat: 'STL', materials: { steel: 5 } });
add('lift', 'Lifts & platforms', 'Lift', '🛗', 2.2, 2.2, 0, () => liftMesh(false), { climb: (lx, lz) => (Math.abs(lx) < 1 && Math.abs(lz) < 1 ? .12 : null), cut: 'shaft', script: LIFT_SCRIPT, moves: true, mat: 'STL', materials: { steel: 6, motor: 1 } });
add('lift-glass', 'Lifts & platforms', 'Glass lift', '🔷', 2.2, 2.2, 0, () => liftMesh(true), { climb: (lx, lz) => (Math.abs(lx) < 1 && Math.abs(lz) < 1 ? .12 : null), cut: 'shaft', script: LIFT_SCRIPT, moves: true, mat: 'GLS.STL', materials: { glass: 4, steel: 4, motor: 1 } });
add('platform', 'Lifts & platforms', 'Moving platform', '🟦', 3, 3, 0, () => { const { g, B } = kit(); B(3, .25, 3, 0, .6, 0, 0x3867d6, { metal: .4, rough: .4 }); B(3.02, .05, 3.02, 0, .74, 0, 0xffd166); return g; }, { climb: (lx, lz) => (Math.abs(lx) < 1.5 && Math.abs(lz) < 1.5 ? .75 : null), script: PLATFORM_SCRIPT, moves: true, mat: 'STL', materials: { steel: 4, motor: 1 } });
add('platform-sideways', 'Lifts & platforms', 'Sideways lift', '↔️', 2.2, 2.2, 0, () => liftMesh(true), { climb: (lx, lz) => (Math.abs(lx) < 1 && Math.abs(lz) < 1 ? .12 : null), script: SIDEWAYS_LIFT_SCRIPT, moves: true, mat: 'GLS.STL', materials: { glass: 4, steel: 4, motor: 1 } });

// walls and doors: make rooms
function wallMesh(len, colour, glass, half) { const { g, B } = kit(); const h = half ? 1.1 : H - .05; B(len, h, .15, 0, h / 2, 0, colour, glass ? { op: .3, rough: .1, metal: .2 } : { rough: .9 }); if (glass) { B(len, .06, .17, 0, h, 0, 0x3a3a3a, CHROME); B(len, .06, .17, 0, .03, 0, 0x3a3a3a, CHROME); } return g; }
add('wall', 'Walls & doors', 'Wall', '🧱', 4, .2, 3, () => wallMesh(4, 0xefe9dd), { mat: 'BRK', materials: { bricks: 2 } });
add('wall-short', 'Walls & doors', 'Short wall', '▫️', 2, .2, 3, () => wallMesh(2, 0xefe9dd), { mat: 'BRK', materials: { bricks: 1 } });
add('wall-glass', 'Walls & doors', 'Glass partition', '🪟', 4, .2, 3, () => wallMesh(4, 0x9cc3d9, true), { mat: 'GLS', materials: { glass: 2 } });
add('wall-half', 'Walls & doors', 'Half wall', '▬', 4, .2, 1.1, () => wallMesh(4, 0xd8cfc0, false, true), { mat: 'BRK', materials: { bricks: 1 } });
function doorWall(style) {
  const { g, B } = kit(); const W = 2, dw = style === 'double' ? 1.5 : .95, wall = 0xefe9dd;
  B((W - dw) / 2, H - .05, .15, -(W + dw) / 4, (H - .05) / 2, 0, wall); B((W - dw) / 2, H - .05, .15, (W + dw) / 4, (H - .05) / 2, 0, wall); B(dw, H - .05 - 2.2, .15, 0, 2.2 + (H - .05 - 2.2) / 2, 0, wall);
  const c = { wood: [0x6b3f22, {}], glass: [0x9cc3d9, { op: .4, rough: .1 }], metal: [0x5a6470, { metal: .7, rough: .35 }], white: [0xf2efe8, {}], double: [0x4e3221, {}], sliding: [0xd9d2c3, {}] }[style];
  const leaves = style === 'double' ? [-1, 1] : [-1], lw = style === 'double' ? dw / 2 - .02 : dw - .04;
  const pivots = [];
  for (const side of leaves) {
    const pivot = new THREE.Group(); pivot.position.set(side * dw / 2, 0, 0); g.add(pivot);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(lw, 2.16, .05), M(c[0], c[1])); leaf.position.set(-side * lw / 2, 1.08, 0); leaf.castShadow = true; pivot.add(leaf);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), M(0xd4af37, CHROME)); knob.position.set(-side * (lw - .12), 1, .05); pivot.add(knob);
    pivot.userData.side = side; pivots.push(pivot);
  }
  g.userData.door = { pivots, sliding: style === 'sliding', width: dw };
  return g;
}
for (const [k, n, i] of [['wood', 'Wooden door', '🚪'], ['white', 'White door', '⬜'], ['glass', 'Glass door', '🪟'], ['metal', 'Security door', '🔒'], ['double', 'Double doors', '🚪'], ['sliding', 'Sliding door', '↔️']])
  add('door-' + k, 'Walls & doors', n, i, 2, .2, 3, () => doorWall(k), { door: true, solids: [[-1, -.48 * (k === 'double' ? 1.58 : 1), -.1, .1], [.48 * (k === 'double' ? 1.58 : 1), 1, -.1, .1]], mat: k === 'metal' ? 'STL' : k === 'glass' ? 'GLS' : 'WOD', materials: { timber: 1 } });

// chairs
function chair(seat, back, legs, o = {}) { const { g, B } = kit(); legs4(B, .45, .45, .45, legs, .04, o.legOpts); B(.48, .06, .48, 0, .47, 0, seat, o.seatOpts); B(.48, .5, .05, 0, .75, -.21, back, o.seatOpts); return g; }
add('chair-dining', 'Chairs', 'Dining chair', '🪑', 1, 1, .9, () => chair(WOOD, WOOD, WOOD), { mat: 'WOD' });
add('chair-white', 'Chairs', 'White chair', '🪑', 1, 1, .9, () => chair(WHITE, WHITE, 0xcfcfcf), { mat: 'PLS' });
add('chair-office', 'Chairs', 'Office chair', '💺', 1, 1, 1.1, () => { const { g, B, C } = kit(); C(.04, .04, .4, 0, .25, 0, STEEL, CHROME); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; B(.04, .04, .32, Math.sin(a) * .16, .05, Math.cos(a) * .16, BLACK).rotation.y = a; } B(.52, .1, .5, 0, .48, 0, BLACK); B(.5, .6, .08, 0, .85, -.23, BLACK); for (const s of [-1, 1]) B(.05, .05, .32, s * .27, .65, 0, BLACK); return g; }, { mat: 'PLS.STL' });
add('chair-gaming', 'Chairs', 'Gaming chair', '🎮', 1, 1, 1.3, () => { const { g, B, C } = kit(); C(.05, .05, .4, 0, .25, 0, BLACK); B(.56, .12, .52, 0, .5, 0, 0xc1121f); B(.54, .85, .1, 0, 1, -.25, 0xc1121f); B(.3, .7, .11, 0, 1.02, -.25, BLACK); return g; }, { mat: 'PLS' });
add('armchair', 'Chairs', 'Armchair', '🛋️', 1, 1, .9, () => { const { g, B } = kit(); B(.9, .45, .85, 0, .23, 0, 0x7a5c48, { rough: 1 }); B(.9, .5, .2, 0, .7, -.33, 0x7a5c48, { rough: 1 }); for (const s of [-1, 1]) B(.16, .28, .85, s * .37, .57, 0, 0x6c503e, { rough: 1 }); return g; }, { mat: 'FAB' });
add('stool', 'Chairs', 'Bar stool', '🍸', 1, 1, .8, () => { const { g, C } = kit(); C(.03, .03, .75, 0, .38, 0, STEEL, CHROME); C(.18, .18, .07, 0, .78, 0, BLACK); C(.18, .18, .02, 0, .3, 0, STEEL, CHROME); return g; }, { mat: 'STL' });
add('throne', 'Chairs', 'Throne', '👑', 1, 1, 1.8, () => { const { g, B } = kit(); B(.8, .5, .7, 0, .25, 0, 0xd4af37, CHROME); B(.8, 1.3, .12, 0, 1.15, -.3, 0xd4af37, CHROME); B(.66, .08, .6, 0, .52, .02, 0x7a1f2b, { rough: 1 }); B(.6, 1, .04, 0, 1.15, -.23, 0x7a1f2b, { rough: 1 }); return g; }, { mat: 'GLD' });

// tables
function table(w, d, h, top, leg, o = {}) { const { g, B } = kit(); legs4(B, w, d, h - .05, leg, .06, o.leg); B(w, .05, d, 0, h - .025, 0, top, o.top); return g; }
add('table-dining', 'Tables', 'Dining table', '🍽️', 2, 1, .78, () => table(1.6, .9, .78, OAK, DARKWOOD), { standOn: true, mat: 'WOD' });
add('table-coffee', 'Tables', 'Coffee table', '☕', 2, 1, .45, () => table(1.1, .6, .45, DARKWOOD, DARKWOOD), { standOn: true, mat: 'WOD' });
add('table-round', 'Tables', 'Round café table', '⚪', 1, 1, .75, () => { const { g, C } = kit(); C(.04, .04, .72, 0, .36, 0, BLACK); C(.22, .22, .03, 0, .015, 0, BLACK); C(.4, .4, .04, 0, .74, 0, WHITE); return g; }, { standOn: true, mat: 'STL' });
add('desk', 'Tables', 'Office desk', '🖥️', 2, 1, .75, () => { const g = table(1.4, .7, .75, WHITE, STEEL, { leg: CHROME }); return g; }, { standOn: true, mat: 'WOD.STL' });
add('desk-pc', 'Tables', 'Desk with computer', '💻', 2, 1, .75, () => { const g = table(1.4, .7, .75, WHITE, STEEL, { leg: CHROME }); const { B } = { B: (w, h, d, x, y, z, c, o) => { const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c, o)); e.position.set(x, y, z); g.add(e); return e; } }; screen(B, .6, .38, 0, 1.0, -.15); B(.05, .2, .05, 0, .85, -.17, BLACK); B(.45, .02, .15, 0, .76, .12, 0x2b2b2b); return g; }, { standOn: true, mat: 'WOD.STL' });
add('table-glass', 'Tables', 'Glass table', '🔹', 2, 1, .75, () => table(1.4, .8, .75, 0x9cc3d9, STEEL, { top: { op: .4, rough: .05 }, leg: CHROME }), { mat: 'GLS.STL' });
add('table-meeting', 'Tables', 'Meeting table', '🤝', 4, 2, .76, () => table(3.2, 1.3, .76, 0x3b2a1e, BLACK), { standOn: true, mat: 'WOD' });
add('workbench', 'Tables', 'Workbench', '🔧', 2, 1, .9, () => { const g = table(1.8, .8, .9, 0x9c6b3c, 0x5a6470); return g; }, { standOn: true, mat: 'WOD.STL' });

// sofas and beds
add('sofa', 'Sofas & beds', 'Sofa', '🛋️', 3, 1, .85, () => { const { g, B } = kit(), c = 0x4a6fa5; B(2.2, .42, .9, 0, .21, 0, c, { rough: 1 }); B(2.2, .5, .22, 0, .65, -.34, c, { rough: 1 }); for (const s of [-1, 1]) B(.2, .3, .9, s * 1.0, .55, 0, c, { rough: 1 }); return g; }, { mat: 'FAB' });
add('sofa-leather', 'Sofas & beds', 'Leather sofa', '🟫', 3, 1, .85, () => { const { g, B } = kit(), c = 0x3b2417; B(2.2, .42, .9, 0, .21, 0, c, { rough: .4 }); B(2.2, .5, .22, 0, .65, -.34, c, { rough: .4 }); for (const s of [-1, 1]) B(.2, .3, .9, s * 1.0, .55, 0, c, { rough: .4 }); return g; }, { mat: 'LTH' });
add('bed-single', 'Sofas & beds', 'Single bed', '🛏️', 1, 2, .55, () => { const { g, B } = kit(); B(.95, .3, 2, 0, .15, 0, WOOD); B(.9, .2, 1.95, 0, .4, 0, WHITE, { rough: 1 }); B(.95, .6, .08, 0, .5, -.98, WOOD); B(.5, .1, .3, 0, .55, -.75, 0xdfe7f1); return g; }, { standOn: true, mat: 'WOD.FAB' });
add('bed-double', 'Sofas & beds', 'Double bed', '🛏️', 2, 2, .55, () => { const { g, B } = kit(); B(1.6, .3, 2.05, 0, .15, 0, DARKWOOD); B(1.55, .2, 2, 0, .4, 0, WHITE, { rough: 1 }); B(1.6, .9, .08, 0, .6, -1, DARKWOOD); for (const s of [-1, 1]) B(.55, .1, .3, s * .38, .55, -.78, 0xdfe7f1); B(1.55, .05, 1.1, 0, .53, .4, 0x4a6fa5, { rough: 1 }); return g; }, { standOn: true, mat: 'WOD.FAB' });
add('bed-bunk', 'Sofas & beds', 'Bunk beds', '🪜', 1, 2, 1.8, () => { const { g, B } = kit(); for (const y of [.35, 1.35]) { B(.95, .12, 2, 0, y, 0, WOOD); B(.9, .15, 1.95, 0, y + .14, 0, WHITE, { rough: 1 }); } for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(.06, 1.9, .06, sx * .45, .95, sz * .97, WOOD); return g; }, { mat: 'WOD' });

// TVs and screens
add('tv', 'TVs & screens', 'TV on a stand', '📺', 2, 1, 1.3, () => { const { g, B } = kit(); B(1.6, .45, .45, 0, .23, 0, DARKWOOD); screen(B, 1.3, .76, 0, .95, 0); return g; }, { mat: 'PLS.GLS' });
add('tv-wall', 'TVs & screens', 'Wall TV', '🖼️', 2, 1, 0, () => { const { g, B } = kit(); screen(B, 1.6, .92, 0, 1.6, -.45); return g; }, { mat: 'PLS.GLS' });
add('tv-retro', 'TVs & screens', 'Old box TV', '📼', 1, 1, 1.1, () => { const { g, B } = kit(); B(.7, .45, .4, 0, .23, 0, WOOD); B(.62, .5, .5, 0, .72, 0, 0x6b5b4b); B(.46, .36, .02, 0, .74, .26, 0x2a3a3a, { em: 0x3d5c5c, ei: .4 }); return g; }, { mat: 'PLS.GLS' });
add('screen-big', 'TVs & screens', 'Big screen', '🎬', 4, 1, 0, () => { const { g, B } = kit(); B(.1, 1.2, .1, -1.6, .6, -.3, BLACK); B(.1, 1.2, .1, 1.6, .6, -.3, BLACK); screen(B, 3.6, 2.0, 0, 2.1, -.3); return g; }, { mat: 'PLS.GLS' });
add('monitor', 'TVs & screens', 'Computer screen', '🖥️', 1, 1, 0, () => { const { g, B } = kit(); B(.25, .02, .2, 0, .01, 0, BLACK); B(.04, .3, .04, 0, .16, -.05, BLACK); screen(B, .6, .36, 0, .42, -.05); return g; }, { mat: 'PLS.GLS' });
add('arcade', 'TVs & screens', 'Arcade machine', '🕹️', 1, 1, 1.8, () => { const { g, B } = kit(); B(.7, 1.8, .7, 0, .9, 0, 0x2b2d42); B(.58, .45, .02, 0, 1.35, .36, 0x111111, { em: 0xff5d8f, ei: .5 }); B(.6, .1, .3, 0, 1, .4, 0x2b2d42); return g; }, { mat: 'PLS' });

// phones
add('phone-desk', 'Phones', 'Desk phone', '☎️', 1, 1, 0, () => { const { g, B } = kit(); B(.22, .06, .18, 0, .78, 0, BLACK); B(.2, .04, .05, 0, .83, -.05, BLACK); B(.05, .78, .05, 0, .39, 0, 0x777777); return g; }, { mat: 'PLS', usable: 'phone' });
add('phone-wall', 'Phones', 'Wall phone', '📞', 1, 1, 0, () => { const { g, B } = kit(); B(.2, .3, .08, 0, 1.5, -.45, 0xf2efe8); B(.06, .24, .06, .07, 1.5, -.4, 0xf2efe8); return g; }, { mat: 'PLS', usable: 'phone' });
add('phone-box', 'Phones', 'Phone box', '🟥', 1, 1, 2.4, () => { const { g, B } = kit(); for (const [x, z] of [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]]) B(.1, 2.4, .1, x, 1.2, z, 0xc1121f); for (const [x, z, w, d] of [[0, -.45, .8, .04], [-.45, 0, .04, .8], [.45, 0, .04, .8]]) B(w, 2, d, x, 1.1, z, 0x9cc3d9, { op: .3, rough: .1 }); B(1, .2, 1, 0, 2.45, 0, 0xc1121f); B(.25, .35, .1, 0, 1.4, -.38, BLACK); return g; }, { mat: 'STL.GLS', usable: 'phone', h: 2.4, solids: [[-.5, .5, -.5, -.4], [-.5, -.4, -.5, .5], [.4, .5, -.5, .5]] });
add('phone-smart', 'Phones', 'Phone on a table', '📱', 1, 1, .78, () => { const g = table(.6, .6, .74, OAK, DARKWOOD); const e = new THREE.Mesh(new THREE.BoxGeometry(.08, .01, .16), M(BLACK)); e.position.set(0, .755, 0); g.add(e); return g; }, { mat: 'PLS.GLS', usable: 'phone' });

// kitchen
add('fridge', 'Kitchen', 'Fridge', '🧊', 1, 1, 1.9, () => { const { g, B } = kit(); B(.75, 1.9, .7, 0, .95, 0, 0xe9ecef, { metal: .3, rough: .3 }); B(.04, .5, .04, .3, 1.3, .37, STEEL, CHROME); B(.74, .01, .02, 0, 1.2, .36, 0xaaaaaa); return g; }, { mat: 'STL' });
add('cooker', 'Kitchen', 'Cooker', '🍳', 1, 1, .9, () => { const { g, B, C } = kit(); B(.7, .9, .65, 0, .45, 0, WHITE); for (const [x, z] of [[-.17, -.15], [.17, -.15], [-.17, .15], [.17, .15]]) C(.1, .1, .01, x, .905, z, BLACK); B(.5, .3, .02, 0, .45, .33, BLACK, { rough: .2 }); return g; }, { standOn: true, mat: 'STL' });
add('counter', 'Kitchen', 'Kitchen counter', '🔲', 2, 1, .9, () => { const { g, B } = kit(); B(2, .86, .62, 0, .43, 0, 0xf4f1ea); B(2, .04, .66, 0, .88, 0, 0x3a3a3a, { rough: .3 }); for (let i = -.75; i <= .75; i += .5) B(.02, .6, .02, i, .5, .32, 0x999999); return g; }, { standOn: true, mat: 'WOD.STN' });
add('sink', 'Kitchen', 'Sink unit', '🚰', 1, 1, .9, () => { const { g, B } = kit(); B(.9, .86, .62, 0, .43, 0, 0xf4f1ea); B(.9, .04, .66, 0, .88, 0, 0x3a3a3a); B(.5, .02, .38, 0, .9, 0, STEEL, CHROME); B(.04, .25, .04, 0, 1.02, -.22, STEEL, CHROME); return g; }, { mat: 'STL' });
add('washer', 'Kitchen', 'Washing machine', '🫧', 1, 1, .85, () => { const { g, B, C } = kit(); B(.62, .85, .6, 0, .43, 0, WHITE); const d = C(.2, .2, .03, 0, .45, .31, 0x9cc3d9, { op: .6, rough: .1 }); d.rotation.x = Math.PI / 2; return g; }, { standOn: true, mat: 'STL' });

// bathroom
add('toilet', 'Bathroom', 'Toilet', '🚽', 1, 1, .45, () => { const { g, B, C } = kit(); C(.2, .16, .4, 0, .2, .05, WHITE, { rough: .2 }); B(.42, .35, .18, 0, .62, -.22, WHITE, { rough: .2 }); return g; }, { mat: 'CER' });
add('bath', 'Bathroom', 'Bath', '🛁', 2, 1, .55, () => { const { g, B } = kit(); B(1.7, .55, .8, 0, .28, 0, WHITE, { rough: .2 }); B(1.5, .05, .6, 0, .52, 0, 0x9cc3d9, { op: .7 }); return g; }, { mat: 'CER' });
add('shower', 'Bathroom', 'Shower', '🚿', 1, 1, 2.1, () => { const { g, B } = kit(); B(.9, .1, .9, 0, .05, 0, WHITE); for (const [x, z, w, d] of [[0, -.45, .9, .04], [-.45, 0, .04, .9], [.45, 0, .04, .9]]) B(w, 2, d, x, 1.1, z, 0x9cc3d9, { op: .25, rough: .1 }); B(.04, .4, .04, 0, 2, -.4, STEEL, CHROME); return g; }, { mat: 'GLS.CER', h: 2.1, solids: [[-.5, .5, -.5, -.4], [-.5, -.4, -.5, .5], [.4, .5, -.5, .5]] });
add('basin', 'Bathroom', 'Washbasin', '🪥', 1, 1, .85, () => { const { g, B, C } = kit(); C(.08, .1, .8, 0, .4, 0, WHITE); B(.55, .15, .42, 0, .85, 0, WHITE, { rough: .2 }); B(.5, .6, .03, 0, 1.4, -.22, 0xdfe7f1, { metal: .9, rough: .05 }); return g; }, { mat: 'CER' });

// storage
add('bookshelf', 'Storage', 'Bookshelf', '📚', 1, 1, 2, () => { const { g, B } = kit(); B(.9, 2, .35, 0, 1, 0, DARKWOOD); const cols = [0xc1121f, 0x2a9d8f, 0xe9c46a, 0x264653, 0xf4a261]; for (let y = .3; y < 2; y += .45) for (let i = 0; i < 7; i++) B(.09, .3, .25, -.35 + i * .11, y, .03, cols[(i + Math.round(y * 10)) % 5]); return g; }, { mat: 'WOD' });
add('wardrobe', 'Storage', 'Wardrobe', '🚪', 2, 1, 2, () => { const { g, B } = kit(); B(1.4, 2, .6, 0, 1, 0, WOOD); B(.02, 1.9, .02, 0, 1, .31, DARKWOOD); return g; }, { mat: 'WOD' });
add('drawers', 'Storage', 'Chest of drawers', '🗄️', 1, 1, .9, () => { const { g, B } = kit(); B(.9, .9, .5, 0, .45, 0, OAK); for (const y of [.2, .45, .7]) B(.8, .02, .02, 0, y, .26, DARKWOOD); return g; }, { standOn: true, mat: 'WOD' });
add('shelf-shop', 'Storage', 'Shop shelves', '🛒', 2, 1, 1.7, () => { const { g, B } = kit(); B(1.8, 1.7, .05, 0, .85, -.25, 0x6c757d); const cols = [0xe76f51, 0x2a9d8f, 0xe9c46a, 0x8ecae6]; for (const y of [.25, .7, 1.15, 1.55]) { B(1.8, .03, .5, 0, y, 0, 0x6c757d); for (let i = 0; i < 8; i++) B(.15, .2, .2, -.78 + i * .22, y + .12, 0, cols[(i + y * 10 | 0) % 4]); } return g; }, { mat: 'STL' });
add('filing', 'Storage', 'Filing cabinet', '🗃️', 1, 1, 1.3, () => { const { g, B } = kit(); B(.5, 1.3, .6, 0, .65, 0, 0x8a8f94, { metal: .5 }); for (const y of [.3, .65, 1]) B(.3, .03, .02, 0, y, .31, BLACK); return g; }, { mat: 'STL' });
add('till', 'Storage', 'Shop counter and till', '🧾', 2, 1, 1, () => { const { g, B } = kit(); B(1.8, 1, .6, 0, .5, 0, DARKWOOD); B(.4, .25, .3, .5, 1.12, 0, BLACK); screen(B, .25, .18, .5, 1.35, -.05); return g; }, { standOn: true, mat: 'WOD' });

// lights
add('lamp-floor', 'Lights', 'Floor lamp', '💡', 1, 1, 0, () => { const { g, C } = kit(); C(.15, .15, .03, 0, .015, 0, BLACK); C(.015, .015, 1.6, 0, .8, 0, BLACK); C(.12, .2, .25, 0, 1.6, 0, 0xfff1c4, { em: 0xffe08a, ei: 1.1 }); return g; }, { mat: 'STL', light: 1.6 });
add('lamp-table', 'Lights', 'Table lamp', '🕯️', 1, 1, 0, () => { const { g, C } = kit(); C(.06, .08, .3, 0, .9, 0, 0x8b5a2b); C(.1, .16, .18, 0, 1.12, 0, 0xfff1c4, { em: 0xffe08a, ei: 1.1 }); C(.03, .03, .75, 0, .375, 0, 0x777777); return g; }, { mat: 'STL', light: 1.1 });
add('chandelier', 'Lights', 'Chandelier', '✨', 2, 2, 0, () => { const { g, C, S } = kit(); C(.01, .01, .5, 0, 2.7, 0, 0xd4af37, CHROME); C(.4, .4, .05, 0, 2.45, 0, 0xd4af37, CHROME); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; S(.07, Math.sin(a) * .4, 2.52, Math.cos(a) * .4, 0xfff1c4, { em: 0xffe08a, ei: 1.3 }); } return g; }, { mat: 'GLS.GLD', light: 2.5 });
add('neon', 'Lights', 'Neon sign', '🌈', 2, 1, 0, () => { const { g, B } = kit(); B(1.6, .5, .05, 0, 2.1, -.45, 0x111111); B(1.4, .08, .02, 0, 2.2, -.42, 0xff5d8f, { em: 0xff5d8f, ei: 2 }); B(1.1, .08, .02, 0, 2.02, -.42, 0x4cc9f0, { em: 0x4cc9f0, ei: 2 }); return g; }, { mat: 'GLS', light: 2.1 });

// decor
add('rug', 'Decor', 'Rug', '🟥', 3, 2, 0, () => { const { g, B } = kit(); B(2.6, .015, 1.7, 0, .008, 0, 0x9b2226, { rough: 1 }); B(2.2, .016, 1.3, 0, .009, 0, 0xe9c46a, { rough: 1 }); return g; }, { mat: 'FAB' });
add('plant', 'Decor', 'Pot plant', '🪴', 1, 1, 0, () => { const { g, C, S } = kit(); C(.18, .14, .35, 0, .18, 0, 0xb5522b); for (let i = 0; i < 5; i++) S(.18, Math.sin(i * 1.3) * .12, .55 + i * .08, Math.cos(i * 1.3) * .12, 0x3f7a3a, { rough: 1 }); return g; }, { mat: 'PLT' });
add('painting', 'Decor', 'Painting', '🖼️', 1, 1, 0, () => { const { g, B } = kit(); B(.9, .65, .04, 0, 1.6, -.45, 0xd4af37, CHROME); B(.8, .55, .01, 0, 1.6, -.425, 0x457b9d); B(.4, .2, .01, .1, 1.5, -.42, 0xf4a261); return g; }, { mat: 'WOD.FAB' });
add('clock', 'Decor', 'Grandfather clock', '🕰️', 1, 1, 2, () => { const { g, B, C } = kit(); B(.55, 2, .35, 0, 1, 0, DARKWOOD); const f = C(.2, .2, .02, 0, 1.6, .18, WHITE); f.rotation.x = Math.PI / 2; return g; }, { mat: 'WOD' });
add('piano', 'Decor', 'Piano', '🎹', 2, 1, 1.2, () => { const { g, B } = kit(); B(1.5, 1.2, .55, 0, .6, -.1, BLACK, { rough: .2 }); B(1.4, .04, .2, 0, .78, .25, WHITE); for (let i = 0; i < 20; i++) if (i % 7 !== 2 && i % 7 !== 6) B(.03, .02, .12, -.65 + i * .07, .81, .2, BLACK); return g; }, { mat: 'WOD' });

export const INSIDE = L;
