// CREATE MODE: the things you can place that move or get used: cars, people (each with a job) and weapons.
// This file is what they look like and what each is; create-play.js is what they do when you play.
import * as THREE from 'three';

const mats = new Map();
const M = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? .6, metalness: o.metal ?? 0, emissive: o.em ?? 0, emissiveIntensity: o.ei ?? 1 })); return mats.get(k); };
const part = (g, geo, m, x, y, z) => { const e = new THREE.Mesh(geo, m); e.position.set(x, y, z); e.castShadow = true; e.receiveShadow = true; g.add(e); return e; };
const Bx = (g, w, h, d, x, y, z, m) => part(g, new THREE.BoxGeometry(w, h, d), m, x, y, z);

// ───────────────────────── cars ─────────────────────────
// id, name, body style, colour, length, width, top speed (m/s), who makes it
export const CARS = {
  hatch: { name: 'Hatchback', icon: '🚗', colour: 0xd62828, len: 4.0, wid: 1.8, h: 1.45, top: 34, style: 'hatch' },
  saloon: { name: 'Saloon', icon: '🚘', colour: 0x2b4c7e, len: 4.7, wid: 1.85, h: 1.45, top: 38, style: 'saloon' },
  suv: { name: 'SUV', icon: '🚙', colour: 0x2f3e46, len: 4.8, wid: 2.0, h: 1.8, top: 34, style: 'suv' },
  sports: { name: 'Sports car', icon: '🏎️', colour: 0xf4a261, len: 4.4, wid: 1.95, h: 1.15, top: 52, style: 'sports' },
  police: { name: 'Police car', icon: '🚓', colour: 0xf5f6fa, len: 4.8, wid: 1.9, h: 1.5, top: 42, style: 'saloon', police: true },
  taxi: { name: 'Taxi', icon: '🚕', colour: 0xf2c230, len: 4.7, wid: 1.85, h: 1.5, top: 36, style: 'saloon', taxi: true },
  van: { name: 'Van', icon: '🚐', colour: 0xe9ecef, len: 5.2, wid: 2.05, h: 2.3, top: 30, style: 'van' },
};
export function carMesh(key, colour) {
  const c = CARS[key] || CARS.hatch, g = new THREE.Group(), body = M(colour ?? c.colour, { metal: .35, rough: .35 });
  const glass = M(0x1f2a36, { metal: .4, rough: .1 }), tyre = M(0x151515, { rough: .9 }), rim = M(0xb8bdc2, { metal: .8, rough: .3 });
  const L = c.len, W = c.wid, H = c.h, low = .35;
  // the lower body, and the cabin on top, set back for a bonnet (longer for a saloon, none for a van)
  Bx(g, W, H * .45, L, 0, low + H * .22, 0, body);
  const cabinL = c.style === 'van' ? L * .82 : c.style === 'hatch' ? L * .55 : c.style === 'sports' ? L * .4 : L * .5;
  const cabinZ = c.style === 'van' ? -L * .07 : c.style === 'hatch' ? -L * .12 : -L * .05;
  const cabinH = H * (c.style === 'sports' ? .38 : .5);
  Bx(g, W * .92, cabinH, cabinL, 0, low + H * .45 + cabinH / 2, cabinZ, body);
  // windows: a dark band round the cabin
  Bx(g, W * .94, cabinH * .62, cabinL * .96, 0, low + H * .45 + cabinH * .55, cabinZ, glass);
  // wheels
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const w = part(g, new THREE.CylinderGeometry(.36, .36, .26, 16), tyre, sx * (W / 2 - .08), .36, sz * L * .32); w.rotation.z = Math.PI / 2;
    const r = part(g, new THREE.CylinderGeometry(.2, .2, .27, 10), rim, sx * (W / 2 - .08), .36, sz * L * .32); r.rotation.z = Math.PI / 2;
  }
  // lights: white at the front (+z), red at the back
  for (const sx of [-1, 1]) { Bx(g, .35, .14, .05, sx * (W / 2 - .3), low + H * .32, L / 2 + .01, M(0xfff6d8, { em: 0xfff1c4, ei: .6 })); Bx(g, .35, .12, .05, sx * (W / 2 - .3), low + H * .32, -L / 2 - .01, M(0xb3001b, { em: 0x7a0010, ei: .6 })); }
  if (c.police) { Bx(g, W * .9, .12, .7, 0, low + H * .45 + cabinH + .08, cabinZ, M(0x111111)); Bx(g, .4, .14, .3, -.3, low + H * .45 + cabinH + .2, cabinZ, M(0x1d4ed8, { em: 0x1d4ed8, ei: 1.2 })); Bx(g, .4, .14, .3, .3, low + H * .45 + cabinH + .2, cabinZ, M(0xd62828, { em: 0xd62828, ei: 1.2 })); Bx(g, W + .01, .25, L * .5, 0, low + H * .2, 0, M(0x1d3557)); }
  if (c.taxi) Bx(g, .7, .22, .3, 0, low + H * .45 + cabinH + .11, cabinZ, M(0x222222, { em: 0xffe066, ei: .4 }));
  g.userData.car = { key, ...c };
  return g;
}

// ───────────────────────── weapons ─────────────────────────
// dmg per hit, rate = seconds between shots, auto = hold to keep firing, pellets, spread (radians), bolt = a
// visible projectile (speed m/s, colour) instead of an instant bullet, splash = blast radius, mag = shots before
// reloading
export const WEAPONS = {
  pistol: { name: 'Pistol', icon: '🔫', dmg: 26, rate: .32, spread: .012, range: 110, mag: 12, reload: 1.3, maker: 'Ironforge Steel', mat: 'STL.PLS', kind: 'GUN' },
  rifle: { name: 'Assault rifle', icon: '🪖', dmg: 19, rate: .095, auto: true, spread: .022, range: 160, mag: 30, reload: 1.9, maker: 'Ironforge Steel', mat: 'STL.PLS', kind: 'GUN' },
  shotgun: { name: 'Shotgun', icon: '💥', dmg: 11, pellets: 9, rate: .85, spread: .085, range: 40, mag: 6, reload: 2.2, maker: 'Ironforge Steel', mat: 'STL.WOD', kind: 'GUN' },
  blaster: { name: 'Blaster', icon: '🔴', dmg: 34, rate: .26, spread: .01, range: 140, mag: 20, reload: 1.6, bolt: { speed: 85, colour: 0xff3b3b, size: .09 }, maker: 'Atlas Dynamics', mat: 'STL.PLS', kind: 'BLS' },
  plasma: { name: 'Plasma cannon', icon: '🔵', dmg: 70, rate: 1.0, spread: .005, range: 160, mag: 6, reload: 2.4, bolt: { speed: 55, colour: 0x45d6ff, size: .22 }, splash: 3.2, maker: 'Atlas Dynamics', mat: 'STL.PLS', kind: 'BLS' },
  rocket: { name: 'Rocket launcher', icon: '🚀', dmg: 150, rate: 1.5, spread: .004, range: 200, mag: 1, reload: 2.6, bolt: { speed: 38, colour: 0xffa23a, size: .14, rocket: true }, splash: 5.5, maker: 'Ironforge Steel', mat: 'STL', kind: 'RKT' },
};
export function weaponMesh(key) {
  const g = new THREE.Group(), dark = M(0x23272c, { metal: .7, rough: .35 }), grip = M(0x3b2f2a, { rough: .8 });
  if (key === 'pistol') { Bx(g, .05, .07, .22, 0, .03, .03, dark); Bx(g, .045, .13, .05, 0, -.05, -.05, grip); }
  else if (key === 'rifle') { Bx(g, .06, .08, .62, 0, 0, .1, dark); Bx(g, .05, .14, .05, 0, -.09, -.02, grip); Bx(g, .05, .1, .22, 0, -.01, -.3, dark); Bx(g, .04, .16, .05, 0, -.09, .12, dark); }
  else if (key === 'shotgun') { part(g, new THREE.CylinderGeometry(.025, .025, .6, 8), dark, 0, .02, .18).rotation.x = Math.PI / 2; Bx(g, .055, .07, .26, 0, -.02, -.18, M(0x6b4423, { rough: .8 })); Bx(g, .045, .12, .05, 0, -.08, -.08, grip); }
  else if (key === 'blaster') { Bx(g, .07, .09, .3, 0, .01, .05, M(0xdedede, { metal: .5, rough: .3 })); Bx(g, .045, .13, .05, 0, -.06, -.05, dark); Bx(g, .075, .03, .2, 0, .06, .06, M(0xff3b3b, { em: 0xff2020, ei: 1.4 })); }
  else if (key === 'plasma') { part(g, new THREE.CylinderGeometry(.07, .08, .55, 12), M(0x2b3640, { metal: .6, rough: .3 }), 0, 0, .1).rotation.x = Math.PI / 2; part(g, new THREE.TorusGeometry(.08, .015, 6, 14), M(0x45d6ff, { em: 0x45d6ff, ei: 1.6 }), 0, 0, .3); Bx(g, .05, .14, .06, 0, -.1, -.08, dark); }
  else if (key === 'rocket') { part(g, new THREE.CylinderGeometry(.08, .08, 1.0, 12), M(0x4b5320, { rough: .7 }), 0, 0, .1).rotation.x = Math.PI / 2; Bx(g, .05, .14, .06, 0, -.12, -.05, dark); Bx(g, .05, .14, .06, 0, -.12, .18, dark); }
  g.userData.weapon = key;
  return g;
}
// a weapon lying on a small stand, to pick up in play
export function weaponPickup(key) {
  const g = new THREE.Group();
  Bx(g, .9, .5, .5, 0, .25, 0, M(0x4a4f55, { metal: .4, rough: .6 }));
  const w = weaponMesh(key); w.scale.setScalar(key === 'rocket' ? .9 : 1.6); w.rotation.y = Math.PI / 2; w.position.y = .62; g.add(w);
  return g;
}

// ───────────────────────── people and their jobs ─────────────────────────
// where = the kinds of building they work in (or live in); side: civ (runs from trouble), law (fights the hostile),
// hostile (fights you and the law); gun = what they carry
export const JOBS = {
  resident: { name: 'Resident', icon: '🧍', where: ['house', 'flats', 'mansion'], live: true, side: 'civ', outfit: [0x6a8caf, 0x2d3142] },
  shopkeeper: { name: 'Shopkeeper', icon: '🧑‍💼', where: ['shop', 'super'], side: 'civ', outfit: [0x2a9d8f, 0x2d3142] },
  waiter: { name: 'Café waiter', icon: '🧑‍🍳', where: ['cafe'], side: 'civ', outfit: [0xf4f1ea, 0x1b1b1b] },
  doctor: { name: 'Doctor', icon: '🧑‍⚕️', where: ['hospital'], side: 'civ', outfit: [0xf4f4f4, 0x9fb3c8], heals: true },
  teacher: { name: 'Teacher', icon: '🧑‍🏫', where: ['school'], side: 'civ', outfit: [0x8a5a44, 0x3a3a3a] },
  office: { name: 'Office worker', icon: '👩‍💻', where: ['office'], side: 'civ', outfit: [0x3d5a80, 0x22223b] },
  builder: { name: 'Builder', icon: '👷', where: [], side: 'civ', outfit: [0xf77f00, 0x3a4a5a], roams: true },
  jogger: { name: 'Jogger', icon: '🏃', where: [], side: 'civ', outfit: [0xef476f, 0x111111], jogs: true },
  firefighter: { name: 'Firefighter', icon: '🧑‍🚒', where: ['fire'], side: 'civ', outfit: [0x8b1e1e, 0x2b2b2b] },
  police: { name: 'Police officer', icon: '👮', where: ['police'], side: 'law', gun: 'pistol', patrols: true, outfit: [0x1c2541, 0x161c30] },
  soldier: { name: 'Soldier', icon: '💂', where: [], side: 'law', gun: 'rifle', guards: true, outfit: [0x4b5320, 0x3b3f2a] },
  gangster: { name: 'Gangster', icon: '🦹', where: [], side: 'hostile', gun: 'pistol', guards: true, outfit: [0x222222, 0x111111] },
  raider: { name: 'Raider (heavy)', icon: '🥷', where: [], side: 'hostile', gun: 'rifle', guards: true, outfit: [0x5a1a1a, 0x222222] },
  blasterman: { name: 'Blaster trooper', icon: '🤖', where: [], side: 'hostile', gun: 'blaster', guards: true, outfit: [0xdedede, 0x5a5a5a] },
};
// the stand-in figure (shown until the real bodies have loaded, and in the catalogue's placing preview)
export function personFigure(job) {
  const j = JOBS[job] || JOBS.resident, g = new THREE.Group();
  const shirt = M(j.outfit[0], { rough: .9 }), pants = M(j.outfit[1], { rough: .9 }), skin = M(0xc68b59, { rough: .8 });
  Bx(g, .32, .5, .2, 0, 1.15, 0, shirt); Bx(g, .3, .8, .18, 0, .45, 0, pants);
  part(g, new THREE.SphereGeometry(.13, 12, 10), skin, 0, 1.55, 0);
  g.userData.figure = true;
  return g;
}

// ───────────────────────── cover, for fights ─────────────────────────
export function crates() { const g = new THREE.Group(), w = M(0x9c6b3c, { rough: 1 }); Bx(g, 1.2, 1.2, 1.2, -.35, .6, 0, w); Bx(g, 1.2, 1.2, 1.2, .55, .6, .1, w).rotation.y = .3; Bx(g, 1.1, 1.1, 1.1, 0, 1.75, 0, w); return g; }
export function barrier() { const g = new THREE.Group(), c = M(0xb9b4aa, { rough: .95 }); const s = new THREE.Shape([new THREE.Vector2(-.4, 0), new THREE.Vector2(.4, 0), new THREE.Vector2(.15, .9), new THREE.Vector2(-.15, .9)]); const geo = new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }); geo.translate(0, 0, -1.5); geo.rotateY(Math.PI / 2); part(g, geo, c, 0, 0, 0); return g; }
export function sandbags() { const g = new THREE.Group(), s = M(0xa89060, { rough: 1 }); for (let row = 0; row < 3; row++) for (let i = 0; i < 4 - (row % 2); i++) { const b = part(g, new THREE.CapsuleGeometry(.17, .42, 4, 8), s, -1.05 + i * .7 + (row % 2) * .35, .17 + row * .3, 0); b.rotation.z = Math.PI / 2; } return g; }
export function container(colour = 0x1d6fa3) { const g = new THREE.Group(), m = M(colour, { metal: .5, rough: .5 }); Bx(g, 6, 2.6, 2.44, 0, 1.3, 0, m); for (let i = -2.8; i <= 2.8; i += .4) Bx(g, .06, 2.5, 2.46, i, 1.3, 0, M(colour, { metal: .5, rough: .65 })); return g; }
