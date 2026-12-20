// CREATE MODE: build your own world on empty land. Pick a house, a building, a road, a tree, a pond or a
// park bench from the catalogue and place it where you want: move it, turn it, copy it, remove it. Then walk
// around what you built.
//   - the land is flat, and things stand on it: two things can't occupy the same spot (a red outline tells
//     you). Roads, pavements, lawns and ponds are ground; houses, trees and benches stand on the ground, and
//     can stand on a lawn or pavement but not on a road.
//   - ponds are dug into the land (ponds.js): the water sits in a hollow, below the grass.
//   - trees are the game's own species (botany.js) with their botanical names.
//   - nothing comes from nowhere: every piece gets an ID in the game's standard format (owner PLR: built by
//     you), says which firm makes its materials, and the world keeps a bill of materials.
//   - worlds save on this device, and to your account when you're signed in (Supabase table "creations").
import * as THREE from 'three';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './supabase-config.js';
import { treeMesh } from './trees.js';
import { PLANTS, TREE_SHAPE } from './botany.js';
import { digPond, holeMaterial, pondSlotsFree } from './ponds.js';
import { makeId } from './world-ids.js';
import { makeBuilding, toLocal, toWorld, STOREY, DOOR_STYLES } from './create-building.js';
import { INSIDE, LIFT_SCRIPT, SIDEWAYS_LIFT_SCRIPT } from './create-inside.js';
import { createScripts, EXAMPLES } from './create-code.js';
import { CARS, carMesh, WEAPONS, weaponPickup, JOBS, personFigure, crates, barrier, sandbags, container } from './create-things.js';
import { createPlay, dressPerson } from './create-play.js';
import { loadPeopleKit } from './people.js';
import { ROLES, SIDES, setPerson, personKind } from './create-people.js';
import { PROVIDERS, listModels, ask, systemPrompt, describeWorld, readAnswer, planLines, keyStore } from './create-ai.js';
import { autoCreate, THEMES, SIZES } from './create-auto.js';
import { createTogether } from './create-together.js';
import { fenceEntries, fenceAround, areaOf, KINDS as FENCES, LONGEST } from './create-fence.js';

const $ = id => document.getElementById(id);
const supabase = (() => { try { return createClient(SUPABASE_URL, SUPABASE_ANON_KEY); } catch { return null; } })();

// ───────────────────────── scene ─────────────────────────
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$('view').append(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xa9d4f2); scene.fog = new THREE.Fog(0xa9d4f2, 260, 900);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 2500);
scene.add(new THREE.HemisphereLight(0xdfefff, 0x5a7040, .9));
const sun = new THREE.DirectionalLight(0xfff2dc, 1.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -90, right: 90, top: 90, bottom: -90, near: 1, far: 400 }); scene.add(sun, sun.target);
scene.add(camera);   // (so what's held in your hands, a child of the camera, is drawn)
// the land: grass to the horizon
const grassTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#5f8f45'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) { g.fillStyle = `hsl(${95 + Math.random() * 20},${35 + Math.random() * 20}%,${28 + Math.random() * 14}%)`; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(400, 400); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const groundMat = holeMaterial(new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1 }));
const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), groundMat); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const grid = new THREE.GridHelper(400, 400, 0xffffff, 0xffffff); grid.material.transparent = true; grid.material.opacity = .08; grid.position.y = .01; scene.add(grid);
const grid10 = new THREE.GridHelper(400, 40, 0xffffff, 0xffffff); grid10.material.transparent = true; grid10.material.opacity = .22; grid10.position.y = .012; scene.add(grid10);

// ───────────────────────── building blocks ─────────────────────────
const mats = new Map();
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? .8, metalness: o.metal ?? 0, emissive: o.emissive ?? 0, emissiveIntensity: o.ei ?? 1, transparent: o.opacity != null, opacity: o.opacity ?? 1, map: o.map ?? null })); return mats.get(k); };
function B(g, w, h, d, x, y, z, m, shadow = true) { const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'number' ? mat(m) : m); e.position.set(x, y, z); e.castShadow = shadow; e.receiveShadow = true; g.add(e); return e; }
function C(g, rt, rb, h, x, y, z, m, seg = 12) { const e = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof m === 'number' ? mat(m) : m); e.position.set(x, y, z); e.castShadow = true; e.receiveShadow = true; g.add(e); return e; }
function flat(g, w, d, x, z, y, m) { const e = new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof m === 'number' ? mat(m, { rough: .95 }) : m); e.rotation.x = -Math.PI / 2; e.position.set(x, y, z); e.receiveShadow = true; g.add(e); return e; }
// a wall with windows in rows (one row per floor)
const facades = new Map();
function facade(wall, glass, frame = 0xeeeeee, cols = 2, style = 'house') {
  const k = [wall, glass, frame, cols, style].join(); if (facades.has(k)) return facades.get(k);
  const c = document.createElement('canvas'); c.width = 128 * cols; c.height = 128; const g = c.getContext('2d'), hex = n => '#' + n.toString(16).padStart(6, '0');
  g.fillStyle = hex(wall); g.fillRect(0, 0, c.width, 128);
  if (style === 'brick') { g.strokeStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < 128; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(c.width, y); g.stroke(); } }
  for (let i = 0; i < cols; i++) {
    const x = i * 128;
    if (style === 'glass') { g.fillStyle = hex(glass); g.fillRect(x + 4, 10, 120, 100); g.fillStyle = hex(frame); g.fillRect(x + 62, 10, 4, 100); }
    else { g.fillStyle = hex(frame); g.fillRect(x + 30, 28, 68, 66); g.fillStyle = hex(glass); g.fillRect(x + 35, 33, 58, 56); g.fillStyle = hex(frame); g.fillRect(x + 62, 33, 4, 56); g.fillRect(x + 35, 58, 58, 4); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; facades.set(k, t); return t;
}
function walls(g, w, d, h, floors, tex, y0 = 0) {
  const mk = (len) => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(len / 3.2)) / (tex.image.width / 128), floors); return new THREE.MeshStandardMaterial({ map: t, roughness: .85 }); };
  const top = mat(0x8a8a86), m = [mk(d), mk(d), top, top, mk(w), mk(w)];
  const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); e.position.set(0, y0 + h / 2, 0); e.castShadow = e.receiveShadow = true; g.add(e); return e;
}
function pitchedRoof(g, w, d, y, rise, colour, gable = 0xf0e6d2) {
  const s = new THREE.Shape([new THREE.Vector2(-d / 2 - .5, 0), new THREE.Vector2(d / 2 + .5, 0), new THREE.Vector2(0, rise)]);
  const geo = new THREE.ExtrudeGeometry(s, { depth: w + .5, bevelEnabled: false }); geo.translate(0, 0, -(w + .5) / 2); geo.rotateY(Math.PI / 2);
  const r = new THREE.Mesh(geo, [mat(gable), mat(colour, { rough: .9 })]); r.position.y = y; r.castShadow = r.receiveShadow = true; g.add(r); return r;
}
function door(g, x, z, colour = 0x6b3f22, w = 1.1) { B(g, w, 2.2, .12, x, 1.1, z, colour); B(g, .08, .08, .1, x + w * .35, 1.05, z + .06, 0xd4af37, false); }
function signText(text, bg = '#1d3557', fg = '#ffffff') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
  g.fillStyle = fg; g.font = 'bold 64px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: .6 });
}
function sign(g, text, w, x, y, z, bg, fg) { const e = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), signText(text, bg, fg)); e.position.set(x, y, z); g.add(e); return e; }

// a house, a shop, an office: hollow, so you can go in: walls with windows, a real door at the front (+z), floors,
// stairs, furniture and a roof (create-building.js)
let BUILD_HOLES = [], BUILD_ITEM = null;   // (set by build() while it makes a building: see holesFor)
function building(spec) { return makeBuilding({ mat, facade, sign, pitchedRoof }, { ...spec, door: BUILD_ITEM?.door || spec.door }, BUILD_HOLES); }

// ───────────────────────── roads (10 m tiles) ─────────────────────────
const ASPHALT = 0x3b3d40, PAVE = 0xb8b2a6, KERB = .12;
function asphalt(g, w, d, x, z) { return flat(g, w, d, x, z, .02, ASPHALT); }
function pavement(g, w, d, x, z) { return B(g, w, KERB, d, x, KERB / 2, z, PAVE, false); }
function dashes(g, axis, from, to, at = 0) { for (let t = from + 1; t < to; t += 3) { const e = flat(g, axis === 'z' ? .15 : 1.4, axis === 'z' ? 1.4 : .15, axis === 'z' ? at : t, axis === 'z' ? t : at, .03, 0xf2f2f2); } }
const road = {
  straight() { const g = new THREE.Group(); asphalt(g, 6, 10, 0, 0); pavement(g, 2, 10, -4, 0); pavement(g, 2, 10, 4, 0); dashes(g, 'z', -5, 5); return g; },
  cross() { const g = new THREE.Group(); asphalt(g, 10, 6, 0, 0); asphalt(g, 6, 10, 0, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) pavement(g, 2, 2, sx * 4, sz * 4); return g; },
  tee() { const g = new THREE.Group(); asphalt(g, 6, 10, 0, 0); asphalt(g, 5, 6, 2.5, 0); pavement(g, 2, 10, -4, 0); pavement(g, 2, 2, 4, -4); pavement(g, 2, 2, 4, 4); dashes(g, 'z', -5, 5); return g; },
  corner() { const g = new THREE.Group(); asphalt(g, 6, 8, 0, 1); asphalt(g, 5, 6, 2.5, 0); pavement(g, 2, 10, -4, 0); pavement(g, 8, 2, 0, -4); pavement(g, 2, 2, 4, 4); return g; },
  zebra() { const g = road.straight(); for (let x = -2.5; x <= 2.5; x += 1) flat(g, .5, 3, x, 0, .031, 0xf6f6f6); for (const sx of [-1, 1]) { C(g, .05, .05, 2.4, sx * 3.4, 1.2, 1.9, 0x222222, 6); const b = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), mat(0xffa500, { emissive: 0xff8800, ei: .6 })); b.position.set(sx * 3.4, 2.5, 1.9); g.add(b); } return g; },
  roundabout() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.RingGeometry(3.5, 9, 40), mat(ASPHALT, { rough: .95 })); r.rotation.x = -Math.PI / 2; r.position.y = .02; r.receiveShadow = true; g.add(r);
    C(g, 3.5, 3.5, .3, 0, .15, 0, 0x6f9a4a, 32); for (const [x, z] of [[0, 9.5], [0, -9.5], [9.5, 0], [-9.5, 0]]) asphalt(g, Math.abs(x) ? 1 : 6, Math.abs(z) ? 1 : 6, x, z);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) pavement(g, 4, 4, sx * 8, sz * 8); return g; },
  carpark() { const g = new THREE.Group(); asphalt(g, 20, 20, 0, 0); for (let x = -8.75; x <= 8.75; x += 2.5) { flat(g, .12, 5, x, -6.5, .03, 0xf2f2f2); flat(g, .12, 5, x, 6.5, .03, 0xf2f2f2); } sign(g, 'P', 1.2, -9, 2.2, 9.9, '#1d4ed8'); C(g, .05, .05, 2, -9, 1, 9.85, 0x555555, 6); return g; },
  pavement() { const g = new THREE.Group(); pavement(g, 10, 10, 0, 0); return g; },
  plaza() { const g = new THREE.Group(); B(g, 10, .1, 10, 0, .05, 0, 0xd9cfbd, false); for (let i = -4; i <= 4; i += 2) flat(g, 10, .05, 0, i, .105, 0xc9bea9); return g; },
  lawn() { const g = new THREE.Group(); flat(g, 10, 10, 0, 0, .025, 0x6aa84f); return g; },
};

// ───────────────────────── the catalogue ─────────────────────────
// w × d is the footprint (metres, before turning); layer 'ground' items lie on the land, 'object' items stand on it
const P = (id, cat, name, icon, w, d, o) => ({ id, cat, name, icon, w, d, layer: 'object', snap: 1, ...o });
const CATALOGUE = [
  P('cottage', 'Homes', 'Cottage', '🏡', 8, 7, { cls: 'BLD', kind: 'HSE', mat: 'BRK.WOD', maker: 'Westhaven Builders', materials: { bricks: 6, timber: 3, glass: 1, 'roof tiles': 2 }, make: () => { const g = building({ kind: 'house', w: 8, d: 7, wall: 0xefe3c8, roof: 0x8a3b2b, rise: 2.6, doorColour: 0x2f5d8a }); B(g, .7, 1.6, .7, 2.2, 4.4, -.6, 0x8a5a44); return g; } }),
  P('house', 'Homes', 'Family house', '🏠', 10, 8, { cls: 'BLD', kind: 'HSE', mat: 'BRK.WOD', maker: 'Westhaven Builders', materials: { bricks: 10, timber: 4, glass: 2, 'roof tiles': 3 }, make: () => building({ kind: 'house', w: 10, d: 8, floors: 2, wall: 0xd9c7a8, roof: 0x5a4a44, rise: 2.4, style: 'brick' }) }),
  P('terrace', 'Homes', 'Terraced row', '🏘️', 18, 8, { cls: 'BLD', kind: 'HSE', mat: 'BRK', maker: 'Westhaven Builders', materials: { bricks: 18, timber: 5, glass: 3, 'roof tiles': 5 }, make: () => { const g = building({ kind: 'house', doors: [-6, 6], w: 18, d: 8, floors: 2, wall: 0xa0503c, roof: 0x3d3d44, rise: 2.2, style: 'brick', frame: 0xffffff }); return g; } }),
  P('bungalow', 'Homes', 'Bungalow', '🛖', 12, 9, { cls: 'BLD', kind: 'HSE', mat: 'BRK.WOD', maker: 'Westhaven Builders', materials: { bricks: 9, timber: 4, glass: 2, 'roof tiles': 3 }, make: () => building({ kind: 'house', w: 12, d: 9, wall: 0xf3efe6, roof: 0x6b4a3a, rise: 1.8, doorColour: 0x8a3b3b }) }),
  P('mansion', 'Homes', 'Mansion', '🏰', 22, 14, { cls: 'BLD', kind: 'MAN', mat: 'STN.BRK', maker: 'Westhaven Builders', materials: { stone: 20, bricks: 20, timber: 8, glass: 6, 'roof tiles': 8 }, make: () => { const g = building({ kind: 'mansion', w: 22, d: 14, floors: 3, wall: 0xeae2d0, roof: 0x3a3f4a, rise: 3.5, style: 'house' }); for (const x of [-3, 3]) C(g, .35, .4, 6, x, 3, 7.6, 0xf6f1e4); B(g, 8, .4, 2.4, 0, 6.2, 7.4, 0xeae2d0); return g; } }),
  P('flats', 'Homes', 'Block of flats', '🏢', 16, 12, { cls: 'BLD', kind: 'APT', mat: 'CON.GLS', maker: 'Westhaven Builders', materials: { concrete: 30, steel: 8, glass: 10 }, make: () => building({ kind: 'flats', w: 16, d: 12, floors: 6, wall: 0xc9c2b4, glass: 0x7fa3bd, style: 'brick', frame: 0xe8e4dc }) }),
  P('shop', 'Buildings', 'Corner shop', '🏪', 10, 10, { cls: 'BLD', kind: 'SHP', mat: 'BRK.GLS', maker: 'Westhaven Builders', materials: { bricks: 9, glass: 3, timber: 2 }, make: () => building({ kind: 'shop', w: 10, d: 10, floors: 2, wall: 0xb5651d, style: 'brick', label: 'SHOP', labelBg: '#2a9d8f', awning: 0x2a9d8f }) }),
  P('cafe', 'Buildings', 'Café', '☕', 10, 8, { cls: 'BLD', kind: 'SHP', mat: 'BRK.GLS', maker: 'Westhaven Builders', materials: { bricks: 8, glass: 3, timber: 2 }, make: () => { const g = building({ kind: 'cafe', w: 10, d: 8, wall: 0xf1e3c6, label: 'CAFÉ', labelBg: '#7a3b2b', awning: 0xc0392b }); for (const x of [-3, 3]) { C(g, .5, .5, .05, x, .75, 6, 0xffffff); C(g, .05, .05, .75, x, .37, 6, 0x333333, 6); } return g; } }),
  P('supermarket', 'Buildings', 'Supermarket', '🛒', 24, 18, { cls: 'BLD', kind: 'SUP', mat: 'STL.GLS', maker: 'Westhaven Builders', materials: { steel: 20, glass: 12, concrete: 15 }, make: () => building({ kind: 'super', w: 24, d: 18, floors: 2, wall: 0xe8e8e2, glass: 0x9cc3d9, style: 'glass', frame: 0xd0d0d0, label: 'SUPERMARKET', labelBg: '#e63946' }) }),
  P('office', 'Buildings', 'Office tower', '🏙️', 14, 14, { cls: 'BLD', kind: 'OFF', mat: 'STL.GLS', maker: 'Westhaven Builders', materials: { steel: 40, glass: 40, concrete: 25 }, make: () => building({ kind: 'office', w: 14, d: 14, floors: 12, wall: 0x5a6d7d, glass: 0x8fb8d8, frame: 0x44525e, style: 'glass' }) }),
  P('school', 'Buildings', 'School', '🏫', 24, 16, { cls: 'BLD', kind: 'SCH', mat: 'BRK.GLS', maker: 'Westhaven Builders', materials: { bricks: 30, glass: 10, timber: 6 }, make: () => building({ kind: 'school', w: 24, d: 16, floors: 2, wall: 0xb5523b, style: 'brick', frame: 0xffffff, label: 'SCHOOL', labelBg: '#1d3557', roof: 0x3d3d44, rise: 3 }) }),
  P('hospital', 'Buildings', 'Hospital', '🏥', 24, 20, { cls: 'BLD', kind: 'HSP', mat: 'CON.GLS', maker: 'Westhaven Builders', materials: { concrete: 40, glass: 16, steel: 12 }, make: () => building({ kind: 'hospital', w: 24, d: 20, floors: 4, wall: 0xf4f4f0, glass: 0x9cc3d9, label: '✚ HOSPITAL', labelBg: '#ffffff', labelFg: '#d62828' }) }),
  P('police', 'Buildings', 'Police station', '🚓', 16, 12, { cls: 'BLD', kind: 'POL', mat: 'BRK.GLS', maker: 'Westhaven Builders', materials: { bricks: 16, glass: 5, steel: 3 }, make: () => building({ kind: 'police', w: 16, d: 12, floors: 2, wall: 0xd9d4c7, label: 'POLICE', labelBg: '#1d4ed8' }) }),
  P('fire', 'Buildings', 'Fire station', '🚒', 16, 14, { cls: 'BLD', kind: 'FIR', mat: 'BRK.STL', maker: 'Westhaven Builders', materials: { bricks: 16, steel: 6, glass: 3 }, make: () => { const g = building({ kind: 'fire', w: 16, d: 14, floors: 2, wall: 0xc8b8a0, style: 'brick', label: 'FIRE STATION', labelBg: '#d62828' }); for (const x of [-4.5, 4.5]) B(g, 4, 3.6, .15, x, 1.8, 7.05, 0xc1121f); return g; } }),
  P('villa', 'Homes', 'Modern villa', '🏝️', 16, 12, { cls: 'BLD', kind: 'HSE', mat: 'CON.GLS', maker: 'Westhaven Builders', materials: { concrete: 14, glass: 8, steel: 3 }, make: () => building({ kind: 'house', w: 16, d: 12, floors: 2, wall: 0xf5f3ee, glass: 0x7fa7c2, frame: 0x2b2b2b, style: 'glass', door: 'glass', doors: [-3] }) }),
  P('cabin', 'Homes', 'Log cabin', '🪵', 9, 7, { cls: 'BLD', kind: 'HSE', mat: 'WOD', maker: 'Northwood Sawmills', materials: { timber: 12, glass: 1 }, make: () => building({ kind: 'house', w: 9, d: 7, floors: 1, wall: 0x8b5a2b, glass: 0x9cc3d9, frame: 0x5a3a1e, style: 'brick', roof: 0x4e3221, rise: 2.4, door: 'wood', inside: 0xd8c3a0, floorColour: 0x8b5a2b }) }),
  P('townhouse', 'Homes', 'Townhouse', '🏚️', 7, 10, { cls: 'BLD', kind: 'HSE', mat: 'BRK', maker: 'Westhaven Builders', materials: { bricks: 14, timber: 4, glass: 3 }, make: () => building({ kind: 'house', w: 7, d: 10, floors: 3, wall: 0x8c4a3a, glass: 0x9cc3d9, frame: 0xf4f1ea, style: 'brick', roof: 0x3d3d3d, rise: 2.2, door: 'red' }) }),
  P('towerflats', 'Homes', 'Tower block', '🏬', 18, 16, { cls: 'BLD', kind: 'APT', mat: 'CON.GLS', maker: 'Westhaven Builders', materials: { concrete: 60, steel: 16, glass: 20 }, make: () => building({ kind: 'flats', w: 18, d: 16, floors: 10, wall: 0xb9b4aa, glass: 0x7fa7c2, frame: 0x6f6f6a, style: 'house', door: 'metal', doors: [-2, 2] }) }),
  P('office-glass', 'Buildings', 'Glass office', '🔷', 16, 14, { cls: 'BLD', kind: 'OFF', mat: 'STL.GLS', maker: 'Westhaven Builders', materials: { steel: 30, glass: 50 }, make: () => building({ kind: 'office', w: 16, d: 14, floors: 8, wall: 0x2f4a62, glass: 0x5aa0c8, frame: 0x1e2a36, style: 'glass', door: 'glass', doors: [0], label: 'OFFICES', labelBg: '#1e2a36' }) }),
  P('office-park', 'Buildings', 'Business park', '🏢', 30, 16, { cls: 'BLD', kind: 'OFF', mat: 'BRK.GLS', maker: 'Westhaven Builders', materials: { bricks: 30, glass: 20, steel: 10 }, make: () => building({ kind: 'office', w: 30, d: 16, floors: 2, wall: 0xd9d4c7, glass: 0x7fa7c2, frame: 0x3a3a3a, style: 'glass', door: 'double', doors: [-8, 8] }) }),
  P('skyscraper', 'Buildings', 'Skyscraper', '🌆', 20, 20, { cls: 'BLD', kind: 'OFF', mat: 'STL.GLS', maker: 'Westhaven Builders', materials: { steel: 120, glass: 140, concrete: 60 }, make: () => building({ kind: 'office', w: 20, d: 20, floors: 24, wall: 0x22303c, glass: 0x6fb0d8, frame: 0x101820, style: 'glass', door: 'glass', doors: [-2, 2] }) }),
  P('factory', 'Buildings', 'Factory', '🏭', 26, 18, { cls: 'BLD', kind: 'IND', mat: 'STL.BRK', maker: 'Westhaven Builders', materials: { steel: 30, bricks: 24 }, make: () => building({ kind: 'warehouse', w: 26, d: 18, floors: 2, wall: 0x9b5a3c, glass: 0x5d7488, frame: 0x3a3a3a, style: 'brick', door: 'metal', doors: [-7, 0, 7], label: 'FACTORY', labelBg: '#3a3a3a', inside: 0xa8a8a2, floorColour: 0x6f6f6a }) }),
  P('garage', 'Buildings', 'Garage workshop', '🔧', 10, 8, { cls: 'BLD', kind: 'IND', mat: 'STL.CON', maker: 'Westhaven Builders', materials: { steel: 6, concrete: 6 }, make: () => building({ kind: 'warehouse', w: 10, d: 8, floors: 1, wall: 0x7d8790, glass: 0x5d7488, frame: 0x5a636b, style: 'brick', door: 'metal', doors: [-2.5, 2.5], label: 'GARAGE', labelBg: '#3a4048', inside: 0xa8a8a2, floorColour: 0x6f6f6a }) }),
  P('road', 'Roads', 'Road', '🛣️', 10, 10, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'ROD', mat: 'ASP', maker: 'Westhaven Highways', materials: { asphalt: 6, 'paving slabs': 4 }, make: road.straight }),
  P('cross', 'Roads', 'Crossroads', '➕', 10, 10, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'ROD', mat: 'ASP', maker: 'Westhaven Highways', materials: { asphalt: 8, 'paving slabs': 2 }, make: road.cross }),
  P('tee', 'Roads', 'T-junction', '⊤', 10, 10, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'ROD', mat: 'ASP', maker: 'Westhaven Highways', materials: { asphalt: 7, 'paving slabs': 3 }, make: road.tee }),
  P('corner', 'Roads', 'Bend', '↱', 10, 10, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'ROD', mat: 'ASP', maker: 'Westhaven Highways', materials: { asphalt: 6, 'paving slabs': 4 }, make: road.corner }),
  P('zebra', 'Roads', 'Zebra crossing', '🦓', 10, 10, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'XNG', mat: 'ASP.PLS', maker: 'Westhaven Highways', materials: { asphalt: 6, 'paving slabs': 4, paint: 1 }, make: road.zebra }),
  P('roundabout', 'Roads', 'Roundabout', '🔄', 20, 20, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'ROD', mat: 'ASP', maker: 'Westhaven Highways', materials: { asphalt: 20, 'paving slabs': 6 }, make: road.roundabout }),
  P('carpark', 'Roads', 'Car park', '🅿️', 20, 20, { layer: 'ground', snap: 10, road: true, cls: 'LND', kind: 'SRF', mat: 'ASP', maker: 'Westhaven Highways', materials: { asphalt: 20, paint: 2 }, make: road.carpark }),
  P('pavement', 'Roads', 'Pavement', '⬜', 10, 10, { layer: 'ground', snap: 10, cls: 'LND', kind: 'PTH', mat: 'STN', maker: 'Deepstone Quarries', materials: { 'paving slabs': 10 }, make: road.pavement }),
  P('plaza', 'Roads', 'Town square paving', '🔲', 10, 10, { layer: 'ground', snap: 10, cls: 'LND', kind: 'PTH', mat: 'STN', maker: 'Deepstone Quarries', materials: { stone: 10 }, make: road.plaza }),
  P('lawn', 'Nature', 'Lawn', '🟩', 10, 10, { layer: 'ground', snap: 10, cls: 'LND', kind: 'LWN', mat: 'GRS', maker: 'Rootstock Nurseries (turf)', materials: { turf: 10 }, make: road.lawn }),
  P('pond', 'Nature', 'Pond', '💧', 10, 8, { layer: 'ground', snap: 1, pond: true, cls: 'LND', kind: 'PND', mat: 'WAT.MUD', maker: 'Westhaven Builders (dug and lined with clay)', materials: { clay: 4, water: 1 }, make: () => new THREE.Group() }),
  ...Object.keys(TREE_SHAPE).map(k => P('tree-' + k, 'Nature', PLANTS[k].common, '🌳', 2, 2, { tree: k, cls: 'PLT', kind: PLANTS[k].kind, mat: PLANTS[k].code, maker: 'Rootstock Nurseries', botanical: PLANTS[k].botanical, materials: { 'young tree': 1 }, make: (it) => { const m = treeMesh(TREE_SHAPE[k], it.seed % 3); m.scale.setScalar(.9); return m; } })),
  ...[['tApeldoorn', 'Tulip bed'], ['rIngrid', 'Rose bed'], ['lavender', 'Lavender bed'], ['sunflower', 'Sunflower bed']].map(([k, n]) => P('bed-' + k, 'Nature', n, '🌷', 4, 2, { cls: 'LND', kind: 'BED', mat: PLANTS[k].code, maker: 'Rootstock Nurseries', botanical: PLANTS[k].botanical, materials: { 'young plants': 1, soil: 1 }, make: () => flowerBed(k) })),
  P('hedge', 'Nature', 'Yew hedge', '🟫', 4, 1, { cls: 'PLT', kind: 'SHR', mat: 'TAX', maker: 'Rootstock Nurseries', botanical: 'Taxus baccata', materials: { 'young plants': 1 }, make: () => { const g = new THREE.Group(); B(g, 4, 1.3, .9, 0, .65, 0, 0x2f6b2a); return g; } }),
  P('bench', 'Park', 'Park bench', '🪑', 2, 1, { cls: 'PRD', kind: 'BEN', mat: 'WOD.STL', maker: 'Northwood Sawmills', materials: { timber: 1, steel: 1 }, make: () => { const g = new THREE.Group(); B(g, 1.8, .08, .45, 0, .45, 0, 0x8a5a2b); B(g, 1.8, .45, .08, 0, .72, -.2, 0x8a5a2b); for (const x of [-.8, .8]) B(g, .08, .45, .45, x, .22, 0, 0x2b2f2a); return g; } }),
  P('picnic', 'Park', 'Picnic table', '🧺', 2, 2, { cls: 'PRD', kind: 'PIC', mat: 'WOD', maker: 'Northwood Sawmills', materials: { timber: 2 }, make: () => { const g = new THREE.Group(); B(g, 1.8, .07, .8, 0, .75, 0, 0x9a6a3b); for (const z of [-.7, .7]) B(g, 1.8, .06, .3, 0, .45, z, 0x9a6a3b); for (const x of [-.7, .7]) B(g, .1, .75, 1.6, x, .37, 0, 0x7a5030); return g; } }),
  P('lamp', 'Park', 'Lamp post', '💡', 1, 1, { cls: 'PRD', kind: 'LMP', mat: 'STL.GLS', maker: 'Ironforge Steel', materials: { steel: 1, glass: 1 }, make: () => { const g = new THREE.Group(); C(g, .06, .09, 4, 0, 2, 0, 0x2b2f33, 8); const l = new THREE.Mesh(new THREE.SphereGeometry(.25, 12, 10), mat(0xfff2c0, { emissive: 0xffe08a, ei: .8 })); l.position.y = 4.1; g.add(l); return g; } }),
  P('fountain', 'Park', 'Fountain', '⛲', 6, 6, { cls: 'BLD', kind: 'FNT', mat: 'STN.WAT', maker: 'Westhaven Builders; pump by Spark & Pipe Utilities', materials: { stone: 4, water: 1, pump: 1 }, make: () => { const g = new THREE.Group(); C(g, 2.8, 3, .7, 0, .35, 0, 0xd9d2c3, 32); const w = C(g, 2.55, 2.55, .05, 0, .62, 0, mat(0x5aa9d6, { opacity: .85 }), 32); w.castShadow = false; C(g, .3, .4, 1.6, 0, 1.1, 0, 0xd9d2c3); C(g, 1, .6, .25, 0, 1.9, 0, 0xd9d2c3, 20); return g; } }),
  P('swings', 'Park', 'Swings', '🛝', 4, 2, { cls: 'PRD', kind: 'PLY', mat: 'STL.PLS', maker: 'Ironforge Steel, Petra Polymers', materials: { steel: 2, plastic: 1 }, make: () => { const g = new THREE.Group(); for (const x of [-1.9, 1.9]) for (const z of [-.6, .6]) { const p = B(g, .08, 2.6, .08, x, 1.25, z * .7, 0xc1121f); p.rotation.x = z > 0 ? -.25 : .25; } B(g, 3.9, .1, .1, 0, 2.5, 0, 0xc1121f); for (const x of [-.8, .8]) { B(g, .02, 1.9, .02, x - .2, 1.5, 0, 0x555555); B(g, .02, 1.9, .02, x + .2, 1.5, 0, 0x555555); B(g, .6, .05, .25, x, .55, 0, 0x1d3557); } return g; } }),
  P('bin', 'Park', 'Litter bin', '🗑️', 1, 1, { cls: 'PRD', kind: 'BIN', mat: 'STL', maker: 'Ironforge Steel', materials: { steel: 1 }, make: () => { const g = new THREE.Group(); C(g, .3, .26, .9, 0, .45, 0, 0x2f4f3a, 12); return g; } }),
  P('busstop', 'Park', 'Bus shelter', '🚏', 4, 2, { cls: 'PRD', kind: 'SGN', mat: 'STL.GLS', maker: 'Ironforge Steel, Clearview Glassworks', materials: { steel: 2, glass: 2 }, make: () => { const g = new THREE.Group(); B(g, 3.6, .1, 1.5, 0, 2.5, 0, 0x2b2f33); B(g, 3.6, 2.3, .05, 0, 1.25, -.7, mat(0xbfe3f2, { opacity: .35 })); for (const x of [-1.75, 1.75]) B(g, .08, 2.5, .08, x, 1.25, .65, 0x2b2f33); B(g, 2.6, .08, .4, 0, .5, -.45, 0x8a5a2b); return g; } }),
  ...fenceEntries(P),
  P('railing', 'Fences', 'Iron railing', '🚧', 4, 1, { cls: 'LND', kind: 'FEN', mat: 'STL', maker: 'Ironforge Steel', materials: { steel: 1 }, make: () => { const g = new THREE.Group(); for (let x = -1.9; x <= 1.9; x += .2) B(g, .03, 1.4, .03, x, .7, 0, 0x1e1f22, false); for (const y of [.15, 1.3]) B(g, 4, .05, .05, 0, y, 0, 0x1e1f22, false); return g; } }),
  // ── for fights: cover, and a warehouse to go into
  P('crates', 'Combat', 'Stacked crates', '📦', 2, 2, { cls: 'PRD', kind: 'CRT', mat: 'WOD', maker: 'Northwood Sawmills', materials: { timber: 3 }, h: 2.3, make: () => crates() }),
  P('barrier', 'Combat', 'Concrete barrier', '🧱', 3, 1, { cls: 'PRD', kind: 'BAR', mat: 'CON', maker: 'Deepstone Quarries', materials: { concrete: 2 }, h: .9, standOn: true, make: () => barrier() }),
  P('sandbags', 'Combat', 'Sandbags', '🟫', 3, 1, { cls: 'PRD', kind: 'SND', mat: 'FAB', maker: 'Loomhouse Textiles (sacks), Deepstone Quarries (sand)', materials: { fabric: 1, sand: 3 }, h: .9, standOn: true, make: () => sandbags() }),
  P('container', 'Combat', 'Shipping container', '🚢', 6, 3, { cls: 'PRD', kind: 'CTN', mat: 'STL', maker: 'Ironforge Steel', materials: { steel: 6 }, h: 2.6, make: () => container([0x1d6fa3, 0xb5522b, 0x2f7a3a, 0x8a8f94][Math.floor(Math.random() * 4)]) }),
  P('warehouse', 'Combat', 'Warehouse', '🏭', 20, 14, { cls: 'BLD', kind: 'WRH', mat: 'STL.CON', maker: 'Westhaven Builders', materials: { steel: 18, concrete: 12 }, make: () => building({ kind: 'warehouse', w: 20, d: 14, floors: 2, wall: 0x7d8790, glass: 0x5d7488, frame: 0x5a636b, style: 'brick', doors: [-5, 5], inside: 0xa8a8a2, floorColour: 0x7a7a74, label: 'WAREHOUSE', labelBg: '#3a4048' }) }),
  // ── cars: get in and drive them when you play
  ...Object.entries(CARS).map(([k, c]) => P('car-' + k, 'Vehicles', c.name, c.icon, 2, Math.ceil(c.len), { cls: 'VEH', kind: c.police ? 'POL' : c.taxi ? 'TXI' : k === 'van' ? 'VAN' : 'CAR', mat: 'STL.GLS', maker: 'Velo Motors', materials: { steel: 2, glass: 1, rubber: 1 }, vehicle: true, car: k, free: true, h: c.h, make: () => carMesh(k) })),
  // ── people: each has a job, which decides where they go and what they do
  ...Object.entries(JOBS).map(([k, j]) => P('person-' + k, 'People', j.name, j.icon, 1, 1, { cls: 'PER', kind: { resident: 'RES', shopkeeper: 'SHK', waiter: 'WTR', doctor: 'DOC', teacher: 'TCH', office: 'OFC', builder: 'BLR', jogger: 'JOG', firefighter: 'FFR', police: 'POL', soldier: 'SOL', gangster: 'GNG', raider: 'RAI', blasterman: 'BLT' }[k] || 'RES', mat: 'HUM', maker: 'born in Westhaven', materials: {}, person: true, job: k, free: true, make: () => personFigure(k) })),
  // ── weapons: on a stand, to pick up when you play
  ...Object.entries(WEAPONS).map(([k, w]) => P('wpn-' + k, 'Weapons', w.name, w.icon, 1, 1, { cls: 'PRD', kind: w.kind, mat: w.mat, maker: w.maker, materials: { steel: 1 }, pickup: true, weapon: k, free: true, make: () => weaponPickup(k) })),
  // ── inside: stairs, lifts, walls, doors and furniture (create-inside.js); you place these yourself, a storey at a time
  ...INSIDE.map(t => P(t.id, ['Staircases', 'Lifts & platforms'].includes(t.sub) ? 'Stairs & lifts' : 'Furniture', t.name, t.icon, t.w, t.d, { ...t, layer: 'inside', snap: .5, cls: 'PRD',
    kind: { Staircases: 'STR', 'Lifts & platforms': 'LFT', 'Walls & doors': t.door ? 'DOR' : 'WAL', Chairs: 'CHR', Tables: 'TBL', 'Sofas & beds': 'SOF', 'TVs & screens': 'TVS', Phones: 'PHN', Kitchen: 'KIT', Bathroom: 'BTH', Storage: 'STO', Lights: 'LGT', Decor: 'DEC' }[t.sub] || 'FRN',
    mat: t.mat || 'WOD', maker: makerOf(t), materials: t.materials || { timber: 1 } })),
];
function makerOf(t) {
  if (['Staircases', 'Lifts & platforms'].includes(t.sub) && /STL|GLS/.test(t.mat || '')) return 'Ironforge Steel (frames), Clearview Glassworks (glass)';
  if (['TVs & screens', 'Phones'].includes(t.sub)) return 'Atlas Dynamics';
  if (t.sub === 'Bathroom' || /CER|STN/.test(t.mat || '')) return 'Deepstone Quarries';
  if (t.sub === 'Lights') return 'Spark & Pipe Utilities';
  if (/FAB|LTH/.test(t.mat || '')) return 'Loomhouse Textiles, Northwood Sawmills';
  if (/STL/.test(t.mat || '')) return 'Ironforge Steel';
  return 'Northwood Sawmills';
}
// titles and the groups under them
const SUBS = {
  cottage: 'Houses', house: 'Houses', terrace: 'Houses', bungalow: 'Houses', mansion: 'Houses', villa: 'Houses', cabin: 'Houses', townhouse: 'Houses',
  flats: 'Flats', towerflats: 'Flats',
  shop: 'Shops & food', cafe: 'Shops & food', supermarket: 'Shops & food',
  office: 'Offices', 'office-glass': 'Offices', 'office-park': 'Offices', skyscraper: 'Offices',
  school: 'Public buildings', hospital: 'Public buildings', police: 'Public buildings', fire: 'Public buildings',
  warehouse: 'Industrial', factory: 'Industrial', garage: 'Industrial',
  pavement: 'Paving', plaza: 'Paving', lawn: 'Ground', pond: 'Ground', hedge: 'Flowers & hedges',
  bench: 'Seats & tables', picnic: 'Seats & tables', lamp: 'Street things', bin: 'Street things', busstop: 'Street things', railing: 'Iron', fountain: 'Features & play', swings: 'Features & play',
  crates: 'Cover', barrier: 'Cover', sandbags: 'Cover', container: 'Cover',
};
for (const p of CATALOGUE) {
  if (['Homes', 'Buildings'].includes(p.cat) || p.id === 'warehouse') { p.cat = 'Buildings'; p.building = true; }
  if (p.id === 'fountain') p.building = false;
  p.sub ||= SUBS[p.id] || (p.cat === 'Roads' ? 'Roads' : p.tree ? 'Trees' : p.id.startsWith('bed-') ? 'Flowers & hedges' : p.vehicle ? (CARS[p.car]?.police || CARS[p.car]?.taxi || p.car === 'van' ? 'Service vehicles' : 'Cars')
    : p.person ? ({ police: 'Services', doctor: 'Services', firefighter: 'Services', soldier: 'Fighters', gangster: 'Fighters', raider: 'Fighters', blasterman: 'Fighters' }[p.job] || 'Everyday') : p.pickup ? ({ blaster: 'Energy', plasma: 'Energy', rocket: 'Heavy' }[p.weapon] || 'Guns') : 'Other');
}
const TITLES = ['Buildings', 'Furniture', 'Stairs & lifts', 'Roads', 'Nature', 'Park', 'Fences', 'Vehicles', 'People', 'Weapons', 'Combat'];
const BY_ID = Object.fromEntries(CATALOGUE.map(p => [p.id, p]));
// houses you design yourself (Buildings > Your designs): kept with the world, and in your library on this device
const DESIGNS_KEY = 'create:designs';
function designDef(id, spec) {
  const d = P('custom-' + id, 'Buildings', spec.name || 'My house', spec.icon || '🏡', Math.round(spec.w), Math.round(spec.d), { sub: 'Your designs', building: true, custom: id, spec, cls: 'BLD', kind: 'HSE', mat: spec.style === 'glass' ? 'STL.GLS' : 'BRK.WOD', maker: 'Westhaven Builders (to your design)',
    materials: { bricks: Math.round(spec.w * spec.d * spec.floors / 12), glass: spec.floors * 2, timber: 3 }, make: () => building({ kind: spec.kind || 'house', w: spec.w, d: spec.d, floors: spec.floors, wall: spec.wall, glass: spec.glass, frame: spec.frame, style: spec.style, roof: spec.roof === 'flat' ? null : spec.roofColour, rise: Math.min(3, spec.w / 5), door: spec.door, doors: spec.doors }) });
  return d;
}
function registerDesign(id, spec) { const d = designDef(id, spec); const i = CATALOGUE.findIndex(p => p.id === d.id); if (i >= 0) CATALOGUE[i] = d; else CATALOGUE.push(d); BY_ID[d.id] = d; return d; }
function libraryDesigns() { try { return JSON.parse(localStorage.getItem(DESIGNS_KEY)) || {}; } catch { return {}; } }
for (const [id, spec] of Object.entries(libraryDesigns())) registerDesign(id, spec);
function flowerBed(key) {
  const g = new THREE.Group(); B(g, 4, .18, 2, 0, .09, 0, 0x4a3426, false);
  const s = PLANTS[key], tall = key === 'sunflower' ? 1.7 : key === 'lavender' ? .5 : .45;
  const stem = new THREE.InstancedMesh(new THREE.CylinderGeometry(.015, .015, 1, 4), mat(0x3f7f3a), 40), head = new THREE.InstancedMesh(new THREE.SphereGeometry(key === 'sunflower' ? .16 : .07, 8, 6), mat(s.colour), 40), o = new THREE.Object3D();
  for (let i = 0; i < 40; i++) { const x = -1.8 + (i % 10) * .4, z = -.75 + Math.floor(i / 10) * .5; o.position.set(x, .18 + tall / 2, z); o.scale.set(1, tall, 1); o.updateMatrix(); stem.setMatrixAt(i, o.matrix); o.position.y = .18 + tall; o.scale.set(1, 1, 1); o.updateMatrix(); head.setMatrixAt(i, o.matrix); }
  g.add(stem, head); return g;
}

// ───────────────────────── the world you're building ─────────────────────────
let world = newWorld('My world');
// a new thing's number: in your own world they count up; building in someone else's, they're random so two builders never clash
function nextSeed() { return session && session.role !== 'creator' ? 1e6 + Math.floor(Math.random() * 2e9) : world.next++; }
function newWorld(name) { return { id: crypto.randomUUID(), name, items: [], next: 1, updated: Date.now() }; }
const placed = [];   // { item, def, obj, pond }
const sizeOf = (def, r) => (r % 2 ? [def.d, def.w] : [def.w, def.d]);
const rectOf = (def, x, z, r) => { const [w, d] = sizeOf(def, r); return { x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }; };
const overlap = (a, b) => a.x0 < b.x1 - .01 && a.x1 > b.x0 + .01 && a.z0 < b.z1 - .01 && a.z1 > b.z0 + .01;
// can this go here? ground can't overlap ground; objects can't overlap objects, and don't stand on roads or in ponds
function blocked(def, x, z, r, skip, storey = Math.max(0, viewStorey)) {
  const R = rectOf(def, x, z, r);
  if (def.layer === 'inside') {
    const b = buildingAt(x, z, skip?.def.building ? skip : null);
    if (storey > 0 && (!b || storey >= b.storeys)) return b ? `That building only has ${b.storeys} floor${b.storeys > 1 ? 's' : ''}` : 'Upstairs things go inside a building';
    if (def.cut && (!b || storey >= b.storeys - 1)) return b ? 'Stairs and lifts need a floor above them' : 'Stairs and lifts go inside a building with more than one floor';
    if (b) { const I = b.parts.inner, c = [toLocal(b.p.item, R.x0, R.z0), toLocal(b.p.item, R.x1, R.z1)]; if (Math.min(c[0].x, c[1].x) < I.x0 - .01 || Math.max(c[0].x, c[1].x) > I.x1 + .01 || Math.min(c[0].z, c[1].z) < I.z0 - .01 || Math.max(c[0].z, c[1].z) > I.z1 + .01) return 'That would go through the wall'; }
    for (const p of placed) { if (p === skip || p.def.layer !== 'inside' || (p.item.s || 0) !== storey) continue; if (overlap(R, rectOf(p.def, p.item.x, p.item.z, p.item.r))) return `There's already a ${p.def.name.toLowerCase()} there`; }
    return null;
  }
  for (const p of placed) { if (p === skip || p.def.layer === 'inside') continue; const Q = rectOf(p.def, p.item.x, p.item.z, p.item.r);
    if (!overlap(R, Q)) continue;
    if (p.def.layer === def.layer) return `There's already a ${p.def.name.toLowerCase()} there`;
    const g = def.layer === 'ground' ? def : p.def, o = def.layer === 'ground' ? p.def : def; if (g.pond) return 'That would be in the pond'; if (g.road && !o.free) return 'That would be in the road'; }
  if (def.pond && !skip && pondSlotsFree() === 0) return 'A world can have up to 8 ponds';
  return null;
}
const idOf = (def, item) => makeId(def.cls, def.kind, def.mat, 'PLR', `create:${world.id}:${item.seed}`);
function build(item) {
  const def = BY_ID[item.p]; if (!def) return null;
  if (def.building) { BUILD_HOLES = holesFor(item, def); BUILD_ITEM = item; }
  let obj; try { obj = def.make(item); } finally { BUILD_HOLES = []; BUILD_ITEM = null; }
  obj.position.set(item.x, def.layer === 'inside' ? baseY(item) : 0, item.z); obj.rotation.y = -item.r * Math.PI / 2;
  obj.traverse(o => { o.userData.item = item; }); scene.add(obj);
  const p = { item, def, obj };
  if (def.pond) { const [w, d] = sizeOf(def, item.r); p.pond = digPond(scene, { x: item.x, z: item.z, rx: w / 2, rz: d / 2, rim: .01, level: -.3, bed: -1.4, materials: [groundMat] }); }
  placed.push(p); cutaway(p); if (def.person) wantBody(p); return p;
}
// people get their real bodies while you build too, a couple a frame so a whole town doesn't stall the page
let peopleKit = null, kitAsked = false; const bodyQueue = [];
function wantBody(p) { bodyQueue.push(p); if (!kitAsked) { kitAsked = true; loadPeopleKit().then(k => { peopleKit = k; }).catch(() => { }); } }
function dressSome() { if (peopleKit) for (let i = 0; i < 2 && bodyQueue.length; ) { const p = bodyQueue.shift(); if (placed.includes(p)) { dressPerson(peopleKit, p); i++; } } }
// ---- inside things: the storey they stand on, the building they're in, and the holes their stairs and lifts cut
function buildingAt(x, z, skip) {
  for (const p of placed) { if (p === skip || !p.def.building) continue; const parts = p.obj.userData.parts; if (!parts) continue; const L = toLocal(p.item, x, z), I = parts.inner; if (L.x > I.x0 && L.x < I.x1 && L.z > I.z0 && L.z < I.z1) return { p, parts, storeys: parts.storeys }; }
  return null;
}
function baseY(item) { const s = item.s || 0; return s * STOREY + (s > 0 || buildingAt(item.x, item.z) ? .05 : 0); }
function holesFor(bItem, bDef) {
  const out = [], R = rectOf(bDef, bItem.x, bItem.z, bItem.r), floors = bDef.spec?.floors ?? null;
  for (const it of world.items) {
    const d = BY_ID[it.p]; if (!d?.cut || d.layer !== 'inside') continue;
    const Q = rectOf(d, it.x, it.z, it.r); if (Q.x0 < R.x0 || Q.x1 > R.x1 || Q.z0 < R.z0 || Q.z1 > R.z1) continue;
    const c = [toLocal(bItem, Q.x0, Q.z0), toLocal(bItem, Q.x1, Q.z1)], s = it.s || 0;
    out.push({ x0: Math.min(c[0].x, c[1].x), x1: Math.max(c[0].x, c[1].x), z0: Math.min(c[0].z, c[1].z), z1: Math.max(c[0].z, c[1].z), from: s + 1, to: d.cut === 'shaft' ? 99 : s + 1 });
  }
  void floors; return out;
}
// a staircase or lift was put in, moved or taken out: the buildings round it remake their floors
function refreshBuildingsAt(...pts) {
  const hit = new Set(); for (const [x, z] of pts) { const b = buildingAt(x, z); if (b) hit.add(b.p); }
  for (const p of hit) { const it = p.item; unbuild(p); build(it); }
}
// seeing inside: everything above the storey you're working on is cut away
let viewStorey = -1;
function cutaway(p) {
  const k = viewStorey;
  if (p.def.building) p.obj.traverse(o => { if (o.userData.storey != null) o.visible = k < 0 || o.userData.storey <= k; });
  else if (p.def.layer === 'inside') p.obj.visible = k < 0 || (p.item.s || 0) <= k;
}
function setStorey(k) {
  const max = Math.max(0, ...placed.filter(p => p.def.building).map(p => p.obj.userData.parts?.storeys || 1)) - 1;
  viewStorey = THREE.MathUtils.clamp(k, -1, Math.max(0, max));
  $('stName').textContent = viewStorey < 0 ? 'Outside' : viewStorey === 0 ? 'Ground floor' : `Floor ${viewStorey}`;
  for (const p of placed) cutaway(p);
  plane.constant = -(Math.max(0, viewStorey) * STOREY + (viewStorey > 0 ? .05 : 0));
  if (lastPointer) hover(...lastPointer);
}
function unbuild(p) { scene.remove(p.obj); p.pond?.remove(); const i = placed.indexOf(p); if (i >= 0) placed.splice(i, 1); }
function rebuildAll() { for (const p of [...placed]) unbuild(p); for (const it of world.items) build(it); refreshInfo(); }

// undo / redo: each step is a copy of the world's items
const undo = [], redo = [];
function remember() { undo.push(JSON.stringify(world.items)); if (undo.length > 80) undo.shift(); redo.length = 0; }
function restore(json) { world.items = JSON.parse(json); rebuildAll(); select(null); autosave(); }

// ───────────────────────── camera ─────────────────────────
const view = { tx: 0, tz: 0, dist: 70, yaw: .7, pitch: .85 };
function placeCamera() {
  const { tx, tz, dist, yaw, pitch } = view;
  camera.position.set(tx + Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist, tz + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(tx, 0, tz);
  sun.position.set(tx + 60, 120, tz + 40); sun.target.position.set(tx, 0, tz);
}
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitP = new THREE.Vector3();
function groundAt(cx, cy) { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, hitP) ? hitP.clone() : null; }
function pickAt(cx, cy) { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); const hits = ray.intersectObjects(placed.map(p => p.obj).filter(o => o.visible), true).filter(h => { let o = h.object; while (o) { if (!o.visible) return false; o = o.parent; } return true; }); const objHit = hits.find(h => h.object.userData.item && BY_ID[h.object.userData.item.p].layer === 'object') || hits[0]; return objHit ? placed.find(p => p.item === objHit.object.userData.item) : null; }

// ───────────────────────── tools: place, select, move ─────────────────────────
let tool = null;            // { def, r } while placing
let selected = null, moving = false;
let ghost = null, ghostOK = true;
const outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0x3fd17a })); outline.visible = false; scene.add(outline);
function showOutline(def, x, z, r, ok, h = 0, y0 = 0) { const [w, d] = sizeOf(def, r); outline.visible = true; outline.scale.set(w, Math.max(.3, h), d); outline.position.set(x, y0 + Math.max(.3, h) / 2, z); outline.material.color.set(ok ? 0x3fd17a : 0xff4d4d); }
function snap(def, v, r) { const s = def.snap; const [w, d] = sizeOf(def, r); return { x: Math.round((v.x - w / 2) / s) * s + w / 2, z: Math.round((v.z - d / 2) / s) * s + d / 2 }; }
function startPlacing(def) {
  if (visiting) return;
  cancelTool(); select(null); tool = { def, r: 0 };
  ghost = def.make({ seed: 1 }); ghost.traverse(o => { if (o.material) { o.material = (Array.isArray(o.material) ? o.material[0] : o.material).clone(); o.material.transparent = true; o.material.opacity = .55; o.material.depthWrite = false; } o.castShadow = false; }); scene.add(ghost);
  if (def.area) hint(`${def.name}: click or tap one corner of the land, then the opposite corner · Esc to stop`);
  else hint(`Placing: ${def.name}. Click or tap to place · R or ⟳ to turn · Esc to stop`);
  document.querySelectorAll('.cat-item').forEach(b => b.classList.toggle('on', b.dataset.id === def.id));
}
function cancelTool() { if (ghost) { scene.remove(ghost); ghost = null; } tool = null; moving = false; outline.visible = false; $('why').textContent = ''; document.querySelectorAll('.cat-item').forEach(b => b.classList.remove('on')); hint(''); }
let lastPointer = null;
// the height a thing being placed stands at: inside things on the storey you're working on
function placeY(def, x, z) { if (def.layer !== 'inside') return 0; const k = Math.max(0, viewStorey); return k * STOREY + (k > 0 || buildingAt(x, z) ? .05 : 0); }
function hover(cx, cy) {
  lastPointer = [cx, cy];
  const g = groundAt(cx, cy); if (!g) return;
  if (tool?.def.area) {
    const a = tool.from || g, R = areaOf(a, g); ghost.visible = !tool.from; ghost.position.set(Math.round(g.x), 0, Math.round(g.z)); outline.visible = !!tool.from; $('why').textContent = '';
    if (tool.from) { const h = FENCES[tool.def.area].h; outline.scale.set(R.x1 - R.x0, h, R.z1 - R.z0); outline.position.set((R.x0 + R.x1) / 2, h / 2, (R.z0 + R.z1) / 2); outline.material.color.set(R.ok ? 0x3fd17a : 0xff4d4d); $('why').textContent = R.ok ? `${R.x1 - R.x0} × ${R.z1 - R.z0} m${R.x1 - R.x0 === LONGEST || R.z1 - R.z0 === LONGEST ? ' (the most in one go)' : ''}` : Math.max(R.x1 - R.x0, R.z1 - R.z0) < 3 ? '' : 'Make it at least 6 m each way'; }
    return;
  }
  if (tool) { const { x, z } = snap(tool.def, g, tool.r), y = placeY(tool.def, x, z); ghost.position.set(x, y, z); ghost.rotation.y = -tool.r * Math.PI / 2; const why = blocked(tool.def, x, z, tool.r); ghostOK = !why; showOutline(tool.def, x, z, tool.r, ghostOK, tool.def.h || 0, y); $('why').textContent = why || ''; }
  else if (moving && selected) { const { x, z } = snap(selected.def, g, selected.item.r); selected.obj.position.set(x, placeY(selected.def, x, z), z); const why = blocked(selected.def, x, z, selected.item.r, selected); ghostOK = !why; showOutline(selected.def, x, z, selected.item.r, ghostOK); $('why').textContent = why || ''; }
}
function clickAt(cx, cy) {
  if (visiting && !walking) { select(pickAt(cx, cy)); return; }
  const g = groundAt(cx, cy); if (!g) return;
  if (tool?.def.area) {
    if (!tool.from) { tool.from = { x: Math.round(g.x), z: Math.round(g.z) }; hover(cx, cy); hint('Now the opposite corner · Esc to stop'); return; }
    const R = areaOf(tool.from, g); if (R.ok) fenceArea(R, tool.def.area); else hover(cx, cy); return;
  }
  if (tool) {
    hover(cx, cy); if (!ghostOK) return;
    remember(); const { x, z } = ghost.position; const item = { p: tool.def.id, x, z, r: tool.r, seed: nextSeed() }; if (tool.def.layer === 'inside') item.s = Math.max(0, viewStorey); world.items.push(item); build(item); if (tool.def.cut) refreshBuildingsAt([x, z]); autosave(); refreshInfo();
    return;
  }
  if (moving && selected) {
    hover(cx, cy); if (!ghostOK) return;
    remember(); const it = selected.item, { x, z } = selected.obj.position, was = [it.x, it.z], inner = selected.def.building ? insideOf({ ...selected, item: { ...it } }) : []; it.x = x; it.z = z; if (selected.def.layer === 'inside') it.s = Math.max(0, viewStorey); const p = selected; unbuild(p); carryInside(inner, o => { o.x += x - was[0]; o.z += z - was[1]; }); let q = build(it); for (const o of inner) build(o.item); if (p.def.cut) { refreshBuildingsAt(was, [x, z]); q = placed.find(o => o.item === it); } moving = false; select(q); autosave(); return;
  }
  select(pickAt(cx, cy));
}
// a whole fence in one go (create-fence.js); one press of Undo takes all of it away again
function fenceArea(R, kind) {
  const F = fenceAround(R, kind, (id, x, z, r) => blocked(BY_ID[id], x, z, r)); cancelTool();
  if (!F.pieces.length) return hint('There is no room for a fence there.');
  remember(); for (const q of F.pieces) { const item = { ...q, seed: nextSeed() }; world.items.push(item); build(item); } autosave(); refreshInfo();
  hint(`Fenced. ${F.gate ? 'There is a gate in the front.' : F.road ? 'It is open where the road goes through.' : 'It is open where something was in the way.'}${F.skipped && F.gate ? ' It is open where something was in the way.' : ''} Undo takes it all away.`);
}
function turn() {
  if (tool) { tool.r = (tool.r + 1) % 4; if (lastPointer) hover(...lastPointer); return; }
  if (!selected) return;
  const it = selected.item, r = (it.r + 1) % 4; if (blocked(selected.def, it.x, it.z, r, selected, it.s || 0)) { $('why').textContent = 'No room to turn it here'; return; }
  remember(); const inner = selected.def.building ? insideOf(selected) : []; it.r = r; const cut = selected.def.cut; unbuild(selected); carryInside(inner, o => { const dx = o.x - it.x, dz = o.z - it.z; o.x = it.x - dz; o.z = it.z + dx; o.r = (o.r + 1) % 4; }); let q = build(it); for (const o of inner) build(o.item); if (inner.length) { const b = placed.find(o => o.item === it); if (b) { unbuild(b); q = build(it); } } if (cut) { refreshBuildingsAt([it.x, it.z]); q = placed.find(o => o.item === it); } select(q); autosave();
}
function insideOf(bp) { const R = rectOf(bp.def, bp.item.x, bp.item.z, bp.item.r); return placed.filter(o => o.def.layer === 'inside' && o.item.x > R.x0 && o.item.x < R.x1 && o.item.z > R.z0 && o.item.z < R.z1); }
function carryInside(list, fn) { for (const o of list) { fn(o.item); unbuild(o); } }   // (they're built again after the building, so they stand on its floors)
function removeSelected() { if (!selected) return; remember(); if (selected.def.building) for (const o of insideOf(selected)) { world.items.splice(world.items.indexOf(o.item), 1); unbuild(o); } const it = selected.item, cut = selected.def.cut; world.items.splice(world.items.indexOf(it), 1); unbuild(selected); if (cut) refreshBuildingsAt([it.x, it.z]); select(null); autosave(); refreshInfo(); }
function copySelected() { if (!selected) return; startPlacing(selected.def); tool.r = selected.item.r; }
function select(p) {
  selected = p; moving = false;
  if (!p) { outline.visible = false; $('sel').hidden = true; return; }
  $('logBtn').hidden = !canSaveGuests();
  const box = new THREE.Box3().setFromObject(p.obj); showOutline(p.def, p.item.x, p.item.z, p.item.r, true, box.max.y);
  $('sel').hidden = false; $('selName').textContent = `${p.def.icon} ${p.def.name}`;
  $('selBot').textContent = p.def.botanical ? p.def.botanical : '';
  $('selId').textContent = idOf(p.def, p.item);
  $('selMaker').textContent = `Built by you · materials from ${p.def.maker}`;
  $('jobRow').hidden = !p.def.person; if (p.def.person) $('jobSel').value = p.def.job;
  $('doorRow').hidden = $('furnish').hidden = !p.def.building; if (p.def.building) $('doorSel').value = p.item.door || p.def.spec?.door || 'wood';
  $('selNameIn').value = p.item.name || '';
  if (p.def.layer === 'inside') $('selBot').textContent = (p.item.s || 0) === 0 ? 'On the ground floor' : `On floor ${p.item.s}`;
  if (p.item.code || p.def.script) $('selBot').textContent += (p.item.code ? ' · has your code' : ' · moves by its code');
  showWho(p);
}

// ───────────────────────── playing in what you built (create-play.js) ─────────────────────────
let walking = false; const me = { x: 0, z: 0, yaw: 0, pitch: 0 }; const keys = {};
const ai = { provider: 'anthropic', key: null, model: null, models: null, keep: false, ...(keyStore.load() || {}) };   // (your own key: only ever in this browser, create-ai.js)
const play = createPlay({ scene, camera, placed, keys, rectOf, hint: t => hint(t), get start() { return playStart; },
  baseY, buildingAt: (x, z) => buildingAt(x, z), worldCode: () => world.code, codeError: er => codeError(er), say: t => say(t),
  placeTemp: (id, o) => { const def = BY_ID[id]; if (!def) { codeError({ id: 'world', message: `build.place: there's nothing called '${id}' in the catalogue` }); return null; } const item = { p: id, x: +o.x || 0, z: +o.z || 0, r: ((Math.round((+o.turn || 0) / (Math.PI / 2)) % 4) + 4) % 4, s: Math.max(0, Math.round(+o.storey || 0)), seed: 'code' + (++codeSeeds) }; const p = build(item); if (p) p.temp = true; return p; },
  unplaceTemp: p => unbuild(p),
  mind: { ready: () => isMine() && !!ai.key,   /* (only in your own world: someone else's people never spend your key) */ ask: (system, text) => ask({ provider: ai.provider, key: ai.key, model: ai.model, system, messages: [{ role: 'user', content: text }], most: 1500 }) },
  talk: who => openTalk(who),
  ui: { hud: $('playHud'), health: $('hpFill'), weapon: $('weaponLine'), prompt: $('usePrompt'), crosshair: $('crosshair'), flash: $('hurtFlash') } });
let playStart = { x: 0, z: 12, yaw: 0 }, codeSeeds = 0;
function startWalk() {
  cancelTool(); select(null); walking = true; grid.visible = grid10.visible = false; if (viewStorey >= 0) setStorey(-1);
  if (!world.start) playStart = { x: view.tx, z: view.tz + 12, yaw: 0 }; else playStart = { ...world.start, yaw: 0 };
  document.body.classList.add('walking'); play.start();
}
function stopWalk() {
  const m = play.me; walking = false; $('talk').hidden = true; play.stop(); if (document.pointerLockElement) document.exitPointerLock();
  grid.visible = grid10.visible = true; document.body.classList.remove('walking');
  if (m) { view.tx = m.x; view.tz = m.z; }
  rebuildAll();   // playing changes nothing: everything goes back to where you put it
  hint('');
}
function walkStep(dt) {
  play.update(dt);
  const p = play.me; if (p) { sun.position.set(p.x + 60, 120, p.z + 40); sun.target.position.set(p.x, 0, p.z); }
}

// ───────────────────────── saving ─────────────────────────
const LOCAL = 'create:worlds';
const localWorlds = () => { try { return JSON.parse(localStorage.getItem(LOCAL)) || {}; } catch { return {}; } };
let saveTimer = 0, account = null;
// Who you are in the world that's open. null: a world kept only on this device (a guest's own).
// Otherwise { role: creator | admin | builder | visitor, code, public, everyoneBuilds, admins, owner, author, inCloud }.
let session = null, visiting = null, myName = null;
const canBuild = () => !session || session.role !== 'visitor';
const isMine = () => !session || session.role === 'creator';
const canSaveGuests = () => !!account && !!session && (session.role === 'creator' || session.role === 'admin');
// what's been saved to the account (cloudBase) and what's been sent to the others here (liveBase), thing by thing
let cloudBase = new Map(), liveBase = new Map(), metaBase = '', liveMetaBase = '', liveTimer = 0;
const pending = new Set();   // guests' changes nobody has saved yet (the creator or an admin presses Save)
let pendingLog = [];
const guestName = (() => { try { let n = localStorage.getItem('create:guestName'); if (!n) { n = 'Guest ' + (1000 + Math.floor(Math.random() * 9000)); localStorage.setItem('create:guestName', n); } return n; } catch { return 'Guest'; } })();
const myLabel = () => myName || (account ? 'Player' : guestName);
const snapOf = (items = world.items) => { const m = new Map(); for (const it of items) m.set(it.seed, JSON.stringify(it)); return m; };
const metaOfW = w => JSON.stringify({ start: w.start || null, code: w.code || '', designs: w.designs || {}, next: w.next || 1, name: w.name });
const metaOf = () => metaOfW(world);
function diffFrom(base, { skip = null, only = null } = {}) {
  const now = snapOf(), put = [], del = [], want = s => (!skip || !skip.has(s)) && (!only || only.has(s));
  for (const [s, j] of now) if (base.get(s) !== j && want(s)) put.push(JSON.parse(j));
  for (const s of base.keys()) if (!now.has(s) && want(s)) del.push(s);
  return { put, del };
}
function rebase(base, seeds) { const now = snapOf(); for (const s of seeds) { if (now.has(s)) base.set(s, now.get(s)); else base.delete(s); } }
const seedsOf = d => [...d.put.map(i => i.seed), ...d.del];
// the log: what happened, kept against the building it happened in
function bseedOf(it) { if (!it) return null; if (BY_ID[it.p]?.building) return it.seed; const b = buildingAt(it.x, it.z); return b ? b.p.item.seed : null; }
function logFor(d, base, by, guest) {
  const n = d.put.length + d.del.length; if (!n) return [];
  if (n > 30) return [{ bseed: null, what: `built or changed ${n} things at once`, by, guest }];
  const nm = it => (it?.name || BY_ID[it?.p]?.name || 'something').toLowerCase(), a = s => (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s;
  const out = [];
  for (const it of d.put) { const old = base.has(it.seed) ? JSON.parse(base.get(it.seed)) : null;
    const what = !old ? `placed ${a(nm(it))}` : (old.x !== it.x || old.z !== it.z) ? `moved the ${nm(it)}` : old.r !== it.r ? `turned the ${nm(it)}` : `changed the ${nm(it)}`;
    out.push({ bseed: bseedOf(it), what, by, guest }); }
  for (const s of d.del) { const old = base.has(s) ? JSON.parse(base.get(s)) : null; out.push({ bseed: bseedOf(old), what: `removed the ${nm(old)}`, by, guest }); }
  return out;
}
function keepLocal() { if (!isMine()) return; try { const all = localWorlds(); all[world.id] = world; localStorage.setItem(LOCAL, JSON.stringify(all)); localStorage.setItem('create:last', world.id); } catch { } }
function autosave() {
  if (visiting) return;
  world.updated = Date.now(); keepLocal();
  clearTimeout(liveTimer); liveTimer = setTimeout(liveSend, 250);
  clearTimeout(saveTimer); saveTimer = setTimeout(cloudSave, 2500);
  $('saved').textContent = isMine() ? 'Saved on this device' : account ? 'Saving…' : pending.size ? 'Waiting for the creator to save' : '';
}
// tell everyone here what you just changed
function liveSend() {
  if (!together.live || !canBuild()) return;
  const d = diffFrom(liveBase), m = metaOf(), guest = !account;
  if (d.put.length || d.del.length) { together.edit({ ...d, guest, log: guest ? logFor(d, liveBase, myLabel(), true) : [] }); rebase(liveBase, seedsOf(d)); if (guest) { for (const s of seedsOf(d)) pending.add(s); $('saved').textContent = 'Waiting for the creator to save'; refreshSession(); } }
  if (m !== liveMetaBase) { liveMetaBase = m; together.meta(JSON.parse(m)); }
}
// save to the account: your own changes always; guests' changes only when the creator or an admin presses Save (all = true)
async function cloudSave(all = false) {
  if (!account || !supabase || visiting || !session) return { ok: false };
  liveSend();
  const own = diffFrom(cloudBase, { skip: pending }); let put = own.put, del = own.del, log = logFor(own, cloudBase, myLabel(), false);
  if (all && pending.size) { if (!canSaveGuests()) return { ok: false }; const g = diffFrom(cloudBase, { only: pending }); put = put.concat(g.put); del = del.concat(g.del); log = log.concat(pendingLog); }
  const m = metaOf(), metaChanged = m !== metaBase;
  if (session.inCloud && !put.length && !del.length && !metaChanged) { $('saved').textContent = isMine() ? 'Saved to your account' : 'Saved'; return { ok: true, seeds: [] }; }
  const meta = metaChanged ? { ...JSON.parse(m), ...(isMine() ? { author: myName } : {}) } : {};
  const { data, error } = await supabase.rpc('creation_apply', { p_id: world.id, p_name: world.name, p_put: put, p_del: del, p_meta: meta, p_log: log });
  if (error) {
    // before world-mode.sql's "together" part is run: the old way, the whole world at once (your own worlds only)
    if (/function|schema cache/i.test(error.message) && isMine()) { const r = await supabase.from('creations').upsert({ id: world.id, owner: account.id, name: world.name, data: { items: world.items, next: world.next, start: world.start, code: world.code, designs: world.designs, author: myName }, updated_at: new Date().toISOString() }); $('saved').textContent = r.error ? 'Saved on this device (' + r.error.message + ')' : 'Saved to your account'; return { ok: !r.error }; }
    $('saved').textContent = 'Not saved: ' + error.message; return { ok: false, error: error.message };
  }
  const seeds = [...put.map(i => i.seed), ...del]; rebase(cloudBase, seeds); metaBase = m;
  if (all) { pending.clear(); pendingLog = []; together.poke('saved', { seeds }); }
  session.inCloud = true; if (data?.code) session.code = data.code; if (data?.role) session.role = data.role;
  $('saved').textContent = isMine() ? 'Saved to your account' : 'Saved to the shared world'; refreshSession();
  return { ok: true, seeds };
}
async function listWorlds() {
  const out = Object.values(localWorlds());
  if (account && supabase) { const { data } = await supabase.from('creations').select('id,owner,name,data,shared,share_code,updated_at').eq('owner', account.id).order('updated_at', { ascending: false });
    for (const r of data || []) { const cw = worldFromRow(r), i = out.findIndex(w => w.id === r.id); if (i < 0) out.push(cw); else if (cw.updated > (out[i].updated || 0)) out[i] = cw; } }
  return out.sort((a, b) => b.updated - a.updated);
}
function sessFromRow(r, role) { return { role: r.role || role || 'visitor', code: r.share_code ?? r.code ?? null, public: r.shared ?? r.public ?? true, everyoneBuilds: !!r.everyone_builds, admins: r.admins || [], owner: r.owner, author: r.data?.author ?? null, inCloud: true }; }
const newSess = () => (account ? { role: 'creator', code: null, public: true, everyoneBuilds: false, admins: [], owner: account.id, author: myName, inCloud: false } : null);
// open a world. sess: who you are in it (left out: your own new or local world). base: what's already saved of it.
function openWorld(w, visit = null, sess, base = null, baseMeta = '') {
  session = sess === undefined ? newSess() : sess; visiting = visit;
  for (const [id, spec] of Object.entries(w.designs || {})) registerDesign(id, spec);
  world = { ...w, items: w.items.map(i => ({ ...i })) }; undo.length = redo.length = 0; $('worldName').value = world.name; rebuildAll(); select(null);
  cloudBase = base ? snapOf(base) : new Map(); metaBase = base ? baseMeta : ''; liveBase = snapOf(); liveMetaBase = metaOf(); pending.clear(); pendingLog = [];
  refreshSession();
  if (session) together.join(world.id); else together.leave();
  autosave();
}
// your own world: the copy on your account wins if it's newer than the one on this device
async function openMine(w) {
  if (!account) return openWorld(w, null, null);
  let row = null; try { const r = await supabase.from('creations').select('id,owner,name,data,shared,share_code,admins,everyone_builds,updated_at').eq('id', w.id).maybeSingle(); row = r.data; } catch { }
  if (row && row.owner === account.id) { const cw = worldFromRow(row); openWorld(Date.parse(row.updated_at) >= (w.updated || 0) - 1000 ? cw : w, null, sessFromRow(row, 'creator'), cw.items, metaOfW(cw)); }
  else openWorld(w);
}
// the bars and buttons that depend on who you are here
function refreshSession() {
  const s = session, mine = isMine();
  document.body.classList.toggle('visiting', !!visiting);
  $('visitBar').hidden = mine;
  if (!mine) $('visitText').textContent = `${visiting ? '🌍 Visiting' : '🛠 Building in'} “${world.name}”${s.author ? ' by ' + s.author : ''}${s.role === 'admin' ? ' · admin' : s.role === 'builder' && !account ? ' · the creator saves your changes' : ''}`;
  $('visitCopy').hidden = !mine && !visiting && s.role !== 'builder' ? true : false;
  $('worldName').readOnly = !mine;
  $('codeChip').hidden = !s?.code; $('codeChip').textContent = '🔢 ' + (s?.code || '');
  $('settingsBtn').hidden = !(s && s.role === 'creator');
  $('saveGuests').hidden = !(canSaveGuests() && pending.size); $('saveGuests').textContent = `💾 Save guests' changes (${pending.size})`;
  $('who').textContent = !s ? (account ? 'Your world' : 'Guest: saving on this device only') : mine ? 'Your world' : s.role === 'visitor' ? 'Looking round' : account ? 'Saving to the shared world' : 'Guest builder';
  $('logBtn').hidden = !(canSaveGuests() && selected);
  if (!$('share').hidden) refreshSettings();
}
// ---- changes from the others here
function applyChanges(put, del) {
  const bySeed = new Map(placed.map(p => [p.item.seed, p])), at = [];
  const gone = s => { const p = bySeed.get(s); if (p) { at.push([p.item.x, p.item.z]); if (selected === p) select(null); unbuild(p); bySeed.delete(s); } const i = world.items.findIndex(it => it.seed === s); if (i >= 0) world.items.splice(i, 1); };
  for (const s of del) gone(s);
  for (const it of put) gone(it.seed);
  for (const it of put) { world.items.push(it); if (BY_ID[it.p]) { build(it); at.push([it.x, it.z]); } if (it.seed < 1e6) world.next = Math.max(world.next, it.seed + 1); }
  if (at.length) refreshBuildingsAt(...at);
  refreshInfo();
}
function onRemoteEdit(e) {
  if (!e || !Array.isArray(e.put) || !Array.isArray(e.del)) return;
  applyChanges(e.put.filter(i => i && i.seed != null && BY_ID[i.p]), e.del.filter(s => s != null));
  const seeds = seedsOf(e); rebase(liveBase, seeds);
  if (e.guest) { for (const s of seeds) pending.add(s); pendingLog.push(...(Array.isArray(e.log) ? e.log.slice(0, 200) : []).map(l => ({ bseed: l.bseed ?? null, what: String(l.what || '').slice(0, 120), by: String(l.by || 'Guest').slice(0, 30), guest: true }))); }
  else { rebase(cloudBase, seeds); for (const s of seeds) pending.delete(s); }   // a signed-in builder saves their own changes
  undo.length = redo.length = 0;   // undo would bring back things other people changed
  refreshSession();
}
function onRemoteMeta(m) {
  if (!m || typeof m !== 'object') return;
  for (const [id, spec] of Object.entries(m.designs || {})) registerDesign(id, spec);
  if (typeof m.name === 'string' && m.name) { world.name = m.name.slice(0, 60); $('worldName').value = world.name; }
  world.start = m.start || world.start; if (typeof m.code === 'string') world.code = m.code; if (m.designs) world.designs = m.designs; if (+m.next > world.next) world.next = +m.next;
  liveMetaBase = metaOf(); keepLocal(); refreshSession();
}
async function onPoke(kind, p) {
  if (kind === 'saved') { const seeds = Array.isArray(p.seeds) ? p.seeds : []; rebase(cloudBase, seeds); for (const s of seeds) pending.delete(s); pendingLog = []; refreshSession(); if (!account && seeds.length) hint('The creator saved your changes.'); }
  if (kind === 'role' || kind === 'settings') await refreshStatus(true);
}
// the creator changed something: check what you are now
async function refreshStatus(told) {
  if (!session || isMine()) return;
  let st = null; try { const r = await supabase.rpc('creation_status', { p_id: world.id }); st = r.data; } catch { }
  if (!st) return;
  if (st.private) { hint('The creator made this world private, so you left it.'); openWorld(newWorld('My world')); return; }
  const was = session.role; session = { ...session, ...sessFromRow(st), author: session.author };
  visiting = session.role === 'visitor' ? { owner: st.owner, author: session.author } : null;
  together.retrack(); refreshSession();
  if (told && was !== session.role) hint(session.role === 'admin' ? '⭐ The creator made you an admin: you can build here and save guests\' changes.' : session.role === 'visitor' ? 'You can look round and play here, but not build.' : account ? 'You can build here now: your changes are saved for everyone.' : 'You can build here now: the creator or an admin saves your changes.');
}
const together = createTogether({ supabase, scene, me: () => ({ uid: account?.id || null, name: myLabel(), role: session?.role || 'creator' }),
  pose: () => walking && play.me ? { x: play.me.x, y: play.me.feet || 0, z: play.me.z, yaw: play.me.yaw || 0, mode: 'play' } : { x: view.tx, y: 5, z: view.tz, yaw: 0, mode: 'build' },
  onEdit: onRemoteEdit, onMeta: onRemoteMeta, onPoke, onPeople: () => { if (!$('share').hidden) refreshSettings(); } });

// ───────────────────────── panels ─────────────────────────
function hint(t) { $('hint').textContent = t || 'Pick something from the catalogue, then click on the land to place it. Click a placed thing to move, turn, copy or remove it.'; }
function refreshInfo() {
  $('count').textContent = `${world.items.length} placed`;
  const tally = {}; for (const it of world.items) { const d = BY_ID[it.p]; if (d) for (const [k, n] of Object.entries(d.materials || {})) tally[k] = (tally[k] || 0) + n; }
  const list = $('bill'); list.replaceChildren();
  for (const [k, n] of Object.entries(tally).sort((a, b) => b[1] - a[1])) { const li = document.createElement('li'); li.textContent = `${n} × ${k}`; list.append(li); }
  if (!list.children.length) { const li = document.createElement('li'); li.textContent = 'Nothing yet'; list.append(li); }
}
let catTitle = TITLES[0];
function buildCatalogue() {
  const tabs = $('tabs'); tabs.replaceChildren();
  for (const c of TITLES) { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => { $('search').value = ''; showCatalogue(c); }; tabs.append(b); }
  $('search').oninput = () => showCatalogue(catTitle);
  showCatalogue(catTitle);
}
function itemButton(p) {
  const b = document.createElement('button'); b.className = 'cat-item'; b.dataset.id = p.id; b.type = 'button';
  const i = document.createElement('span'); i.className = 'ic'; i.textContent = p.icon; const n = document.createElement('span'); n.textContent = p.name; b.append(i, n);
  if (p.botanical) { const bo = document.createElement('i'); bo.textContent = p.botanical; b.append(bo); }
  b.title = `${p.name}: ${p.w}×${p.d} m · ${p.maker}`; b.onclick = () => (tool?.def === p ? cancelTool() : startPlacing(p));
  b.classList.toggle('on', tool?.def === p); return b;
}
function showCatalogue(cat) {
  catTitle = cat; const items = $('items'), q = $('search').value.trim().toLowerCase(); items.replaceChildren();
  $('tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', !q && b.textContent === cat));
  const list = q ? CATALOGUE.filter(p => (p.name + ' ' + p.sub + ' ' + p.cat + ' ' + (p.botanical || '')).toLowerCase().includes(q)) : CATALOGUE.filter(p => p.cat === cat);
  const subs = [...new Set(list.map(p => p.sub))];
  if (!q && cat === 'Buildings' && !subs.includes('Your designs')) subs.push('Your designs');
  for (const sub of subs) {
    const h = document.createElement('h3'); h.textContent = q ? `${list.find(p => p.sub === sub)?.cat || ''} › ${sub}` : sub; items.append(h);
    if (sub === 'Your designs' && !q) { const b = document.createElement('button'); b.type = 'button'; b.className = 'cat-item newDesign'; b.textContent = '➕ Design your own house'; b.onclick = () => openDesigner(); items.append(b); }
    for (const p of list.filter(p => p.sub === sub)) items.append(itemButton(p));
  }
  if (!list.length && q) { const p = document.createElement('p'); p.textContent = 'Nothing matches that.'; items.append(p); }
}

// ---- designing your own house
function openDesigner() {
  const sel = $('dDoor'); if (!sel.options.length) for (const [k, d] of Object.entries(DOOR_STYLES)) { const o = document.createElement('option'); o.value = k; o.textContent = d.name; sel.append(o); }
  $('design').hidden = false;
}
$('dClose').onclick = () => { $('design').hidden = true; };
$('dSave').onclick = () => {
  const n = id => +$(id).value, hexOf = id => parseInt($(id).value.slice(1), 16);
  const w = THREE.MathUtils.clamp(Math.round(n('dW')), 6, 40), d = THREE.MathUtils.clamp(Math.round(n('dD')), 6, 40), floors = THREE.MathUtils.clamp(Math.round(n('dF')), 1, 30), doorsN = +$('dDoors').value;
  const spec = { name: $('dName').value.trim().slice(0, 40) || 'My house', kind: $('dKind').value, w, d, floors, style: $('dStyle').value, wall: hexOf('dWall'), glass: hexOf('dGlass'), frame: hexOf('dFrame'), roof: $('dRoof').value, roofColour: hexOf('dRoofC'), door: $('dDoor').value,
    doors: doorsN === 1 ? [0] : doorsN === 2 ? [-w / 4, w / 4] : [-w / 3, 0, w / 3], icon: { house: '🏡', shop: '🏪', cafe: '☕', office: '🏢', school: '🏫', hospital: '🏥', police: '🚓', warehouse: '🏭' }[$('dKind').value] };
  const id = Date.now().toString(36);
  world.designs = { ...(world.designs || {}), [id]: spec };
  try { const lib = libraryDesigns(); lib[id] = spec; localStorage.setItem(DESIGNS_KEY, JSON.stringify(lib)); } catch { }
  const def = registerDesign(id, spec); $('design').hidden = true; autosave(); showCatalogue('Buildings'); startPlacing(def);
};

// ---- code: a thing's script, or the world's
let codeFor = null;   // a placed thing, or 'world'
function openCode(target) {
  codeFor = target; const isWorld = target === 'world', def = isWorld ? null : target.def;
  $('codeTitle').textContent = isWorld ? '</> World code' : `</> Code for the ${def.name.toLowerCase()}${target.item.name ? ' “' + target.item.name + '”' : ''}`;
  $('codeHelp').textContent = isWorld
    ? 'Runs when you press Play. Use on(\'start\', …) and on(\'tick\', (dt, time) => …); build.box({ x, y, z, w, h, d, colour }) makes blocks, build.place(\'chair-office\', { x, z, storey }) places catalogue things, say(text) shows a message, player.x / player.z is where you are.'
    : 'How this thing behaves when you play. me.x, me.y, me.z and me.turn move it (and carry whoever stands on it); on(\'use\', …) runs when you press E by it, on(\'tick\', (dt, time) => …) every frame, on(\'touch\', …) when you step on it. say(text) shows a message; find(\'name\') gets another thing by its name.';
  const ex = $('codeEx'); ex.replaceChildren(new Option('—', ''));
  EXAMPLES.lift.code = LIFT_SCRIPT; EXAMPLES.sideways.code = SIDEWAYS_LIFT_SCRIPT;
  for (const [k, e] of Object.entries(EXAMPLES)) if (!!e.world === isWorld && (isWorld || !!e.person === !!def.person)) ex.append(new Option(e.name, k));
  $('codeText').value = isWorld ? (world.code || '') : (target.item.code ?? def.script ?? '// Code for this thing. Pick an example above to start from.\n');
  $('codeLog').textContent = ''; $('code').hidden = false; $('codeText').focus();
}
$('codeEx').onchange = e => { const k = e.target.value; if (k && EXAMPLES[k]) $('codeText').value = EXAMPLES[k].code; };
function saveCode() {
  const text = $('codeText').value;
  try { new Function('me', 'on', 'player', 'say', 'find', 'build', text); } catch (er) { $('codeLog').textContent = 'There\'s a mistake in the code: ' + er.message; return false; }
  remember();
  if (codeFor === 'world') world.code = text; else if (codeFor) { const def = codeFor.def; if (def.script && text.trim() === def.script.trim()) delete codeFor.item.code; else codeFor.item.code = text; }
  autosave(); $('codeLog').textContent = 'Saved.'; return true;
}
$('codeSave').onclick = () => { if (saveCode()) $('code').hidden = true; };
$('codePlay').onclick = () => { if (saveCode()) { $('code').hidden = true; startWalk(); } };
$('codeReset').onclick = () => { $('codeText').value = codeFor === 'world' ? '' : (codeFor?.def.script || ''); };
$('codeClose').onclick = () => { $('code').hidden = true; };
$('codeText').addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target, a = t.selectionStart; t.setRangeText('  ', a, t.selectionEnd, 'end'); } e.stopPropagation(); });
$('worldCode').onclick = () => openCode('world');
$('codeBtn').onclick = () => { if (selected) openCode(selected); };
function codeError(er) {
  const who = er.id === 'world' ? 'World code' : er.id != null ? (placed.find(p => p.item.seed === er.id)?.def.name || 'A thing') + '\'s code' : 'Code';
  hint(`⚠️ ${who}: ${er.message}`); $('codeLog').textContent = `${who}: ${er.message}`;
}
let sayTimer = 0;
function say(t) { const e = $('say'); e.textContent = t; e.style.opacity = 1; clearTimeout(sayTimer); sayTimer = setTimeout(() => { e.style.opacity = 0; }, 3000); }

// ---- filling a building: stairs up through every floor, and furniture that fits what it is
const FURNISH = {
  house: [['sofa', 'tv', 'table-coffee', 'rug', 'table-dining', 'chair-dining', 'chair-dining', 'counter', 'fridge', 'cooker', 'plant'], ['bed-double', 'wardrobe', 'drawers', 'bed-single', 'lamp-floor', 'bath', 'toilet', 'basin']],
  flats: [['sofa', 'tv', 'table-dining', 'chair-dining', 'counter', 'fridge', 'plant'], ['bed-double', 'wardrobe', 'sofa', 'tv', 'counter', 'toilet', 'basin']],
  mansion: [['sofa-leather', 'sofa-leather', 'tv-wall', 'rug', 'piano', 'table-dining', 'chair-dining', 'chair-dining', 'chandelier', 'counter', 'fridge', 'cooker', 'clock'], ['bed-double', 'wardrobe', 'drawers', 'bath', 'toilet', 'basin', 'bookshelf', 'painting']],
  shop: [['shelf-shop', 'shelf-shop', 'shelf-shop', 'till', 'plant']],
  super: [['shelf-shop', 'shelf-shop', 'shelf-shop', 'shelf-shop', 'shelf-shop', 'shelf-shop', 'shelf-shop', 'shelf-shop', 'till', 'till', 'fridge', 'fridge']],
  cafe: [['counter', 'table-round', 'table-round', 'table-round', 'stool', 'stool', 'chair-white', 'chair-white', 'plant', 'neon']],
  office: [['till', 'sofa', 'plant', 'desk-pc', 'chair-office'], ['desk-pc', 'chair-office', 'desk-pc', 'chair-office', 'desk-pc', 'chair-office', 'filing', 'plant', 'phone-desk', 'table-meeting']],
  school: [['desk', 'chair-white', 'desk', 'chair-white', 'desk', 'chair-white', 'desk', 'chair-white', 'bookshelf', 'screen-big']],
  hospital: [['till', 'chair-white', 'chair-white', 'plant'], ['bed-single', 'bed-single', 'bed-single', 'bed-single', 'drawers', 'basin']],
  police: [['till', 'desk-pc', 'chair-office', 'desk-pc', 'chair-office', 'filing', 'phone-desk']],
  fire: [['workbench', 'drawers', 'phone-wall', 'sofa', 'tv']],
  warehouse: [['shelf-shop', 'shelf-shop', 'workbench', 'filing']],
};
function furnish(bp, { maxFloors = 99 } = {}) {
  const parts = bp.obj.userData.parts, it = bp.item, I = parts.inner, floors = Math.min(parts.storeys, maxFloors), added = [];
  const put = (id, lx, lz, s, r = it.r) => { const def = BY_ID[id]; if (!def) return false; const w = toWorld(it, lx, lz), [sw, sd] = sizeOf(def, r); const pos = { x: Math.round((w.x - sw / 2) / def.snap) * def.snap + sw / 2, z: Math.round((w.z - sd / 2) / def.snap) * def.snap + sd / 2 }; if (blocked(def, pos.x, pos.z, r, null, s)) return false; const item = { p: id, x: pos.x, z: pos.z, r, s, seed: nextSeed() }; world.items.push(item); added.push(item); placed.push({ item, def, obj: new THREE.Group() }); return true; };
  // stairs: a flight from every floor to the next, side by side so each starts where the last one comes out
  if (parts.storeys > 1 && floors > 1 && I.x1 - I.x0 > 6 && I.z1 - I.z0 > 5.5) for (let k = 0; k < Math.min(floors, parts.storeys) - 1; k++) put('stairs', I.x0 + .8 + (k % 2) * 1.4, (I.z0 + I.z1) / 2 - .3, k);
  // furniture: walk a grid over each floor (away from the stairs) and put each thing in the first place it fits
  const kind = parts.kind === 'super' ? 'super' : parts.kind, lists = FURNISH[kind] || FURNISH.house;
  for (let k = 0; k < floors; k++) {
    const want = lists[Math.min(k, lists.length - 1)];
    const spots = []; for (let lz = I.z0 + 1; lz < I.z1 - 1.5; lz += 1.5) for (let lx = I.x0 + (parts.storeys > 1 ? 3.6 : 1); lx < I.x1 - .8; lx += 1.5) spots.push([lx, lz]);
    let si = 0;
    for (const id of want) { while (si < spots.length && !put(id, spots[si][0], spots[si][1], k)) si++; si++; }
  }
  // (the placeholders let blocked() see what's been added; now build them for real)
  for (let i = placed.length - 1; i >= 0; i--) if (added.includes(placed[i].item)) placed.splice(i, 1);
  for (const item of added) build(item);
  if (added.some(i => BY_ID[i.p].cut)) refreshBuildingsAt([it.x, it.z]);
  return added.length;
}
$('furnish').onclick = () => { if (!selected?.def.building) return; remember(); const n = furnish(selected); const it = selected.item; select(placed.find(p => p.item === it)); autosave(); refreshInfo(); hint(n ? `Furnished: ${n} things put in. Use ▲ ▼ by the floor name to see inside each floor, and change anything you like.` : 'There\'s no room left to put anything in.'); };
$('selNameIn').onchange = e => { if (!selected) return; remember(); const v = e.target.value.trim().slice(0, 40); if (v) selected.item.name = v; else delete selected.item.name; autosave(); };
for (const [k, d] of Object.entries(DOOR_STYLES)) { const o = document.createElement('option'); o.value = k; o.textContent = d.name; $('doorSel').append(o); }
$('doorSel').onchange = e => { if (!selected?.def.building) return; remember(); const it = selected.item; it.door = e.target.value; unbuild(selected); select(build(it)); autosave(); };
$('stUp').onclick = () => setStorey(viewStorey + 1); $('stDown').onclick = () => setStorey(viewStorey - 1);

// ───────────────────────── input ─────────────────────────
const el = renderer.domElement; el.style.touchAction = 'none';
const pointers = new Map(); let drag = null, pinch = null;
el.addEventListener('contextmenu', e => e.preventDefault());
el.addEventListener('pointerdown', e => {
  // playing: on a computer, the first click captures the mouse (to look round), then clicks shoot; on a touch
  // screen you drag to look and use the buttons
  if (walking && e.pointerType === 'mouse') {
    if (document.pointerLockElement !== el) { el.requestPointerLock?.(); return; }
    if (e.button === 0) play.fireDown(); return;
  }
  el.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x), dist: view.dist, yaw: view.yaw }; drag = null; return; }
  drag = { x: e.clientX, y: e.clientY, button: e.button, moved: 0, tx: view.tx, tz: view.tz, yaw: view.yaw, pitch: view.pitch, my: me.yaw, mp: me.pitch, touch: e.pointerType === 'touch' };
});
el.addEventListener('pointermove', e => {
  if (walking && document.pointerLockElement === el) { play.look(e.movementX, e.movementY); return; }
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) { const [a, b] = [...pointers.values()]; view.dist = THREE.MathUtils.clamp(pinch.dist * pinch.d / Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)), 12, 400); view.yaw = pinch.yaw - (Math.atan2(b.y - a.y, b.x - a.x) - pinch.ang); return; }
  if (!drag) { if (!walking) hover(e.clientX, e.clientY); return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
  if (walking) { play.look(e.clientX - (drag.lx ?? drag.x), e.clientY - (drag.ly ?? drag.y)); drag.lx = e.clientX; drag.ly = e.clientY; return; }
  if (drag.button === 2 || e.shiftKey) { view.yaw = drag.yaw - dx * .006; view.pitch = THREE.MathUtils.clamp(drag.pitch + dy * .005, .25, 1.45); }
  else if (drag.moved > 6 && !(drag.touch && (tool || moving))) { const k = view.dist / innerHeight * 1.6, c = Math.cos(view.yaw), s = Math.sin(view.yaw); view.tx = drag.tx - (dx * c + dy * s) * k; view.tz = drag.tz - (-dx * s + dy * c) * k; }
  if (drag.touch && (tool || moving)) hover(e.clientX, e.clientY);
});
const up = e => {
  if (walking) play.fireUp();
  pointers.delete(e.pointerId);
  if (pinch) { if (pointers.size < 2) pinch = null; drag = null; return; }
  if (drag && drag.moved < 7 && drag.button === 0 && !walking) clickAt(e.clientX, e.clientY);
  drag = null;
};
el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { pointers.delete(e.pointerId); drag = null; pinch = null; });
el.addEventListener('wheel', e => { e.preventDefault(); view.dist = THREE.MathUtils.clamp(view.dist * (1 + Math.sign(e.deltaY) * .1), 12, 400); }, { passive: false });
addEventListener('keydown', e => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  keys[e.code] = true;
  if (walking && e.code !== 'Escape' && play.key(e.code)) { e.preventDefault(); return; }
  if (walking && e.code === 'Space') e.preventDefault();
  if (e.code === 'Escape') { if (walking) stopWalk(); else if (tool || moving) { if (moving && selected) { selected.obj.position.set(selected.item.x, selected.def.layer === 'inside' ? baseY(selected.item) : 0, selected.item.z); } cancelTool(); } else select(null); }
  if (e.code === 'KeyR' && !walking) turn();
  if ((e.code === 'Delete' || e.code === 'Backspace') && selected) removeSelected();
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); if (e.shiftKey) $('redo').click(); else $('undo').click(); }
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyY') { e.preventDefault(); $('redo').click(); }
  if (!walking && !e.ctrlKey && !e.metaKey) { const k = 3 * view.dist / 70, c = Math.cos(view.yaw), s = Math.sin(view.yaw); if (e.code === 'KeyW') { view.tx -= s * k; view.tz -= c * k; } if (e.code === 'KeyS') { view.tx += s * k; view.tz += c * k; } if (e.code === 'KeyA') { view.tx -= c * k; view.tz += s * k; } if (e.code === 'KeyD') { view.tx += c * k; view.tz -= s * k; } }
});
addEventListener('keyup', e => { keys[e.code] = false; });
for (const d of ['up', 'down', 'left', 'right']) { const b = $('w' + d); b.addEventListener('pointerdown', e => { e.preventDefault(); keys[d] = true; }); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => { keys[d] = false; }); }
$('turn').onclick = turn; $('del').onclick = removeSelected; $('copy').onclick = copySelected;
$('move').onclick = () => { if (!selected) return; moving = true; hint(`Moving: ${selected.def.name}. Click or tap where it should go · Esc to cancel`); };
$('undo').onclick = () => { if (!undo.length) return; redo.push(JSON.stringify(world.items)); restore(undo.pop()); };
$('redo').onclick = () => { if (!redo.length) return; undo.push(JSON.stringify(world.items)); restore(redo.pop()); };
$('walk').onclick = () => (walking ? stopWalk() : startWalk());
// touch screens get buttons for shooting, using, switching weapon and jumping
if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
$('pFire').addEventListener('pointerdown', e => { e.preventDefault(); play.fireDown(); }); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) $('pFire').addEventListener(ev, () => play.fireUp());
$('pUse').onclick = () => play.use(); $('pSwap').onclick = () => play.cycle(1);
$('pJump').addEventListener('pointerdown', e => { e.preventDefault(); keys.jump = true; }); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) $('pJump').addEventListener(ev, () => { keys.jump = false; });
$('selX').onclick = () => select(null);
// ---- who someone is: character, side, role, weapon, clothes (create-people.js)
const opt = (sel, v, text) => sel.append(new Option(text, v));
opt($('whoSide'), '', 'As their job'); for (const [k, v] of Object.entries(SIDES)) opt($('whoSide'), k, v);
opt($('whoRole'), '', 'As their job'); for (const [k, r] of Object.entries(ROLES)) opt($('whoRole'), k, `${r.icon} ${r.name}: ${r.about}`);
opt($('whoGun'), '', 'As their role'); opt($('whoGun'), 'none', 'None'); for (const [k, w] of Object.entries(WEAPONS)) opt($('whoGun'), k, `${w.icon} ${w.name}`);
const hexStr = n => '#' + n.toString(16).padStart(6, '0');
function showWho(p) {
  $('whoBox').hidden = !p.def.person; if (!p.def.person) return;
  const it = p.item, J = JOBS[p.def.job] || JOBS.resident, K = personKind(it, p.def.job);
  if (it.name) $('selName').textContent = `${p.def.icon} ${it.name}`;
  $('selMaker').textContent = `${J.name}: ${K.J.side === 'hostile' ? 'against you and the police' : K.J.side === 'law' ? 'on your side, fights the hostile ones' : 'goes to work and runs from trouble'}${K.R ? ` · ${K.R.name.toLowerCase()}: ${K.R.about}` : ''}`;
  $('whoChar').value = it.character || ''; $('whoSide').value = it.side || ''; $('whoRole').value = it.role || ''; $('whoGun').value = it.gun || '';
  $('whoShirt').value = it.shirt || hexStr(J.outfit[0]); $('whoTrousers').value = it.trousers || hexStr(J.outfit[1]); $('whoThink').checked = !!it.think;
  $('whoNote').textContent = it.think && !ai.key ? 'They need your API key to think: open 🤖 AI and add it. Until then they act from their job and role.' : it.think ? 'Up to 60 AI thoughts between everyone each time you press Play. Press E by them to talk.' : '';
}
function setWho(o) {
  if (!selected?.def.person || visiting) return; remember(); const it = selected.item; setPerson(it, o);
  if ('character' in o || 'think' in o) showWho(selected); else { unbuild(selected); select(build(it)); }
  autosave();
}
$('whoChar').onchange = e => setWho({ character: e.target.value.trim() }); $('whoSide').onchange = e => setWho({ side: e.target.value }); $('whoRole').onchange = e => setWho({ role: e.target.value }); $('whoGun').onchange = e => setWho({ gun: e.target.value });
$('whoShirt').onchange = e => setWho({ shirt: e.target.value }); $('whoTrousers').onchange = e => setWho({ trousers: e.target.value }); $('whoThink').onchange = e => setWho({ think: e.target.checked });
// talking to someone who thinks, while you play
let talkTo = null;
function openTalk(who) { talkTo = who; $('talkWho').textContent = who.name; $('talkSaid').textContent = ''; $('talk').hidden = false; if (document.pointerLockElement) document.exitPointerLock(); for (const k in keys) keys[k] = false; $('talkText').value = ''; $('talkText').focus(); }
$('talkEnd').onclick = () => { $('talk').hidden = true; talkTo = null; $('talkText').blur(); };
$('talkText').onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); $('talkEnd').onclick(); } };
$('talkForm').onsubmit = async e => {
  e.preventDefault(); const text = $('talkText').value.trim(), who = talkTo; if (!text || !who) return;
  $('talkText').value = ''; $('talkSaid').textContent = '…'; const said = await who.say(text); if (talkTo === who) $('talkSaid').textContent = said ? `“${said}”` : `${who.name} says nothing.`;
};

// ---- AI mode: you ask, it proposes, you say yes (create-ai.js)
for (const [k, p] of Object.entries(PROVIDERS)) opt($('aiWho'), k, p.name);
let aiTalk = [], aiStop = null;
function aiShow(setup) { $('aiSetup').hidden = !setup; $('aiChat').hidden = setup; $('aiKeyBtn').hidden = setup || !ai.key; $('aiForget').hidden = !ai.key; }
function aiModels(list, now) { $('aiModel').replaceChildren(...list.map(id => new Option(id, id))); ai.model = list.includes(now) ? now : list[0]; $('aiModel').value = ai.model; }
$('aiBtn').onclick = () => { const s = !$('ai').hidden; $('ai').hidden = s; if (!s) { select(null); cancelTool(); aiShow(!ai.key); if (ai.key && !$('aiModel').options.length) aiModels(ai.models || [ai.model], ai.model); } };
$('aiClose').onclick = () => { $('ai').hidden = true; }; $('aiKeyBtn').onclick = () => aiShow(true);
$('aiWho').onchange = () => { $('aiKey').placeholder = PROVIDERS[$('aiWho').value].hint; }; $('aiWho').onchange();
$('aiModel').onchange = e => { ai.model = e.target.value; saveKey(); };
const saveKey = () => keyStore.save({ provider: ai.provider, key: ai.key, model: ai.model, models: ai.models }, ai.keep);
$('aiSave').onclick = async () => {
  const provider = $('aiWho').value, key = $('aiKey').value.trim(); if (!key) { $('aiMsg').textContent = 'Paste your API key first.'; return; }
  $('aiSave').disabled = true; $('aiMsg').textContent = 'Checking…';
  try { const models = await listModels(provider, key); Object.assign(ai, { provider, key, models, keep: $('aiKeep').checked }); aiModels(models); saveKey(); $('aiKey').value = ''; $('aiMsg').textContent = ''; aiShow(false); if (!$('aiLog').children.length) aiLine('it', 'Ready. What shall we make?'); $('aiText').focus(); }
  catch (e) { $('aiMsg').textContent = e.message; } finally { $('aiSave').disabled = false; }
};
$('aiForget').onclick = () => { keyStore.forget(); Object.assign(ai, { key: null, model: null, models: null }); $('aiModel').replaceChildren(); $('aiMsg').textContent = 'Your key is gone from this browser.'; aiShow(true); };
function aiLine(cls, text) { const d = document.createElement('div'); d.className = cls; d.textContent = text; $('aiLog').append(d); $('aiLog').scrollTop = 1e6; return d; }
$('aiText').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('aiSend').onclick(); } };
$('aiSend').onclick = async () => {
  if (aiStop) { aiStop.abort(); return; }
  const text = $('aiText').value.trim(); if (!text || visiting || !ai.key) return;
  $('aiText').value = ''; aiLine('you', text); const wait = aiLine('it', 'Thinking…'), forWorld = world.id; aiStop = new AbortController(); $('aiSend').textContent = 'Stop';
  const say = `${describeWorld(world, { selected: selected?.item, centre: { x: view.tx, z: view.tz } })}\n\nThe creator asks: ${text}`;
  try {
    const raw = await ask({ provider: ai.provider, key: ai.key, model: ai.model, system: systemPrompt(CATALOGUE.filter(d => !d.area).map(d => (d.building ? { ...d, storeys: d.spec?.floors || +(/floors:\s*(\d+)/.exec(String(d.make))?.[1] || 1) } : d))), messages: [...aiTalk, { role: 'user', content: say }], signal: aiStop.signal });
    const A = readAnswer(raw, Object.fromEntries(Object.entries(BY_ID).filter(([, d]) => !d.area))); wait.remove(); aiPlan(A, forWorld);
    // it remembers what was said, not every old copy of the world
    aiTalk.push({ role: 'user', content: text }, { role: 'assistant', content: JSON.stringify({ reply: A.reply, actions: A.actions.length ? `(${A.actions.length} proposed)` : [] }) }); aiTalk = aiTalk.slice(-12);
  } catch (e) { wait.className = 'it bad'; wait.textContent = e.message; } finally { aiStop = null; $('aiSend').textContent = 'Ask'; }
};
function aiPlan(A, forWorld) {
  const d = aiLine('it', A.reply), name = n => { const i = world.items.find(i => i.seed === n); return i ? (i.name || BY_ID[i.p]?.name.toLowerCase() || 'a thing') : `number ${n} (not there)`; };
  const list = (lines, cls) => { if (!lines.length) return; const u = document.createElement('ul'); u.className = cls; for (const l of lines) { const li = document.createElement('li'); li.textContent = l; u.append(li); } d.append(u); };
  list(planLines(A.actions, BY_ID, name), ''); list([...new Set(A.refused)].slice(0, 6), 'no');
  if (!A.actions.length) return;
  const row = document.createElement('div'); row.className = 'acts'; const yes = document.createElement('button'), no = document.createElement('button'); yes.type = no.type = 'button'; yes.className = 'go'; yes.textContent = 'Do it'; no.textContent = 'No thanks'; row.append(yes, no); d.append(row); $('aiLog').scrollTop = 1e6;
  no.onclick = () => { row.replaceChildren('Left as it was.'); };
  yes.onclick = () => {
    if (world.id !== forWorld || !canBuild()) { row.replaceChildren('You have opened another world since. Ask again here.'); return; }
    const snap = () => new Map(world.items.map(i => [i.seed, JSON.stringify(i)])), before = snap(), code = world.code, start = world.start, R = aiApply(A.actions), after = snap(), codeNow = world.code, startNow = JSON.stringify(world.start);
    row.remove(); list([`Done: ${R.done} of ${A.actions.length}.`], ''); list([...new Set(R.failed)].slice(0, 8), 'no');
    if (R.failed.length) aiTalk.push({ role: 'user', content: 'These did not fit and were left out: ' + R.failed.slice(0, 20).join('; ') }, { role: 'assistant', content: '{"reply":"Understood.","actions":[]}' });
    const un = document.createElement('button'); un.type = 'button'; un.textContent = '↶ Undo all of this'; un.onclick = () => {
      // only what the AI changed, and only where nobody has changed it since (friends may be building here too)
      if (world.id !== forWorld || !canBuild()) return; remember(); const now = snap(), keep = world.items.filter(i => !(after.has(i.seed) && !before.has(i.seed) && now.get(i.seed) === after.get(i.seed))).map(i => (before.has(i.seed) && before.get(i.seed) !== after.get(i.seed) && now.get(i.seed) === after.get(i.seed) ? JSON.parse(before.get(i.seed)) : i));
      for (const [seed, json] of before) if (!after.has(seed) && !now.has(seed)) keep.push(JSON.parse(json));
      if (world.code === codeNow) world.code = code; if (JSON.stringify(world.start) === startNow) world.start = start;
      world.items = keep; rebuildAll(); select(null); autosave(); un.remove(); list(['Undone.'], ''); }; d.append(un); $('aiLog').scrollTop = 1e6;
  };
}
// do what it proposed, by the same rules as placing things by hand
function aiApply(actions) {
  remember(); let done = 0; const failed = [], byN = n => placed.find(p => p.item.seed === n), cuts = [];
  const fits = (def, x, z, r, s, skip) => { // the spot asked for, or the nearest free one within a few metres
    let why = null; const step = def.layer === 'inside' ? .5 : def.snap >= 10 ? 10 : 1, rings = def.snap >= 10 ? 0 : 5;
    for (let k = 0; k <= rings; k++) for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== k) continue; const at = snap(def, { x: x + i * step, z: z + j * step }, r); const no = blocked(def, at.x, at.z, r, skip, s); if (!no) return at; why ||= no; }
    return { why };
  };
  for (const a of actions) {
    if (a.do === 'place') {
      const def = BY_ID[a.id], s = def.layer === 'inside' ? a.storey : 0, at = fits(def, a.x, a.z, a.turn, s); if (at.why) { failed.push(`${def.name} at ${Math.round(a.x)}, ${Math.round(a.z)}: ${at.why.toLowerCase()}`); continue; }
      const item = { p: a.id, x: at.x, z: at.z, r: a.turn, seed: nextSeed() }; if (def.layer === 'inside') item.s = s; if (a.name) item.name = a.name; if (a.code) item.code = a.code; if (def.person) setPerson(item, a);
      world.items.push(item); build(item); if (def.cut) cuts.push([at.x, at.z]); done++;
    } else if (a.do === 'worldCode') { if (a.code.trim()) world.code = a.code; else delete world.code; done++; }
    else if (a.do === 'start') { world.start = { x: a.x, z: a.z }; done++; }
    else {
      const p = a.n != null ? byN(a.n) : [...placed].reverse().find(p => p.def.building && p.item.name === a.name); if (!p) { failed.push(`Nothing in the world is ${a.n != null ? 'number ' + a.n : `called "${a.name}"`}`); continue; }
      const it = p.item;
      if (a.do === 'remove') { if (p.def.building) for (const o of insideOf(p)) { world.items.splice(world.items.indexOf(o.item), 1); unbuild(o); } world.items.splice(world.items.indexOf(it), 1); unbuild(p); if (p.def.cut) cuts.push([it.x, it.z]); done++; }
      else if (a.do === 'move') { if (p.def.building && insideOf(p).length) { failed.push(`The ${p.def.name.toLowerCase()} has things inside: move it by hand so they go with it`); continue; } const r = a.turn ?? it.r, at = fits(p.def, a.x, a.z, r, it.s || 0, p); if (at.why) { failed.push(`Moving the ${p.def.name.toLowerCase()}: ${at.why.toLowerCase()}`); continue; } cuts.push([it.x, it.z], [at.x, at.z]); unbuild(p); Object.assign(it, { x: at.x, z: at.z, r }); build(it); done++; }
      else if (a.do === 'edit') { if (a.name != null) { if (a.name) it.name = a.name; else delete it.name; } if (a.code != null) { if (a.code.trim()) it.code = a.code; else delete it.code; } if (p.def.person) { setPerson(it, a); unbuild(p); build(it); } done++; }
      else if (a.do === 'furnish') { if (!p.def.building) { failed.push(`The ${p.def.name.toLowerCase()} isn't a building`); continue; } const n = furnish(p); if (n) done++; else failed.push(`No room left to furnish the ${p.def.name.toLowerCase()}`); }
    }
  }
  if (cuts.length) refreshBuildingsAt(...cuts);
  select(null); autosave(); refreshInfo(); return { done, failed };
}
// a person's job: change it from the selection panel
for (const [k, j] of Object.entries(JOBS)) { const o = document.createElement('option'); o.value = k; o.textContent = `${j.icon} ${j.name}`; $('jobSel').append(o); }
$('jobSel').onchange = e => { if (!selected?.def.person) return; remember(); const it = selected.item; it.p = 'person-' + e.target.value; unbuild(selected); const q = build(it); select(q); autosave(); refreshInfo(); };
// auto create
const autoPick = { theme: 'fight', size: 'medium' };
function autoButtons(box, list, key) { box.replaceChildren(); for (const [k, v] of Object.entries(list)) { const b = document.createElement('button'); b.type = 'button'; b.textContent = (v.icon ? v.icon + ' ' : '') + v.name; b.classList.toggle('on', autoPick[key] === k); b.onclick = () => { autoPick[key] = k; autoButtons(box, list, key); }; box.append(b); } }
$('autoBtn').onclick = () => { if (walking) stopWalk(); autoButtons($('autoThemes'), THEMES, 'theme'); autoButtons($('autoSizes'), SIZES, 'size'); $('auto').hidden = false; };
$('autoClose').onclick = () => { $('auto').hidden = true; };
$('autoGo').onclick = () => { $('auto').hidden = true; runAuto({ ...autoPick, people: $('autoPeople').checked, cars: $('autoCars').checked, weapons: $('autoWeapons').checked }); };
function runAuto(opts) {
  autosave(); openWorld(newWorld('My world'));
  const { start, name } = autoCreate(opts, { BY_ID, blocked: (def, x, z, r) => blocked(def, x, z, r), add: it => { const item = { ...it, seed: nextSeed() }; world.items.push(item); build(item); } });
  for (const p of placed.filter(p => p.def.building)) furnish(p, { maxFloors: (p.obj.userData.parts?.storeys || 1) <= 3 ? 3 : 1 });
  world.name = name; world.start = start; $('worldName').value = name;
  view.tx = start.x; view.tz = start.z - 12; view.dist = 110; refreshInfo(); autosave();
  hint(`${name}: ${world.items.length} things placed. Change anything you like, or press ▶ Play.`);
}
$('back').onclick = () => { autosave(); location.href = './index.html'; };
$('worldName').onchange = e => { world.name = e.target.value.trim().slice(0, 60) || 'My world'; autosave(); };
$('newWorld').onclick = () => { if (world.items.length && !confirmTwice('newWorld', 'Press New again to start an empty world (this one stays saved).')) return; openWorld(newWorld('My world')); };
async function showMine() {
  const list = $('worldList'); list.replaceChildren(); $('tabMine').classList.add('on'); $('tabShared').classList.remove('on');
  const ws = await listWorlds();
  for (const w of ws) { const b = document.createElement('button'); b.type = 'button'; b.textContent = `${w.shareCode ? '🔢 ' + w.shareCode + ' · ' : ''}${w.name} · ${w.items.length} things · ${new Date(w.updated).toLocaleDateString()}`; b.onclick = () => { $('worlds').hidden = true; openMine(w); }; list.append(b); }
  if (!ws.length) { const p = document.createElement('p'); p.textContent = 'No saved worlds yet.'; list.append(p); }
}
async function showShared() {
  const list = $('worldList'); list.replaceChildren(); $('tabShared').classList.add('on'); $('tabMine').classList.remove('on');
  const p = document.createElement('p'); p.style.cssText = 'margin:4px 0 10px;font-size:13px'; p.textContent = 'Type the 4-digit code of the world you want to join.' + (account ? '' : ' Guests can join too.');
  const inp = document.createElement('input'); inp.id = 'joinCode'; inp.inputMode = 'numeric'; inp.maxLength = 4; inp.autocomplete = 'off'; inp.placeholder = '0000';
  const row = document.createElement('div'); row.className = 'row'; row.style.marginTop = '10px';
  const look = document.createElement('button'); look.type = 'button'; look.textContent = 'Join';
  const play = document.createElement('button'); play.type = 'button'; play.textContent = '▶ Join and play';
  const msg = document.createElement('p'); msg.id = 'joinMsg'; msg.style.cssText = 'margin:8px 0 0;font-size:13px';
  inp.oninput = () => { inp.value = inp.value.replace(/\D/g, '').slice(0, 4); msg.textContent = ''; };
  const go = async andPlay => {
    if (!/^\d{4}$/.test(inp.value)) { msg.textContent = 'The code is 4 numbers.'; return; }
    look.disabled = play.disabled = true; msg.textContent = 'Finding it…';
    try { const { data, error } = await supabase.rpc('open_shared_world', { p_code: inp.value }); if (error) throw error;
      if (!data) throw new Error('No world has that code.'); if (data.private) throw new Error('That world is private: only its creator and their admins can join.');
      $('worlds').hidden = true; visit(data, andPlay); }
    catch (e) { msg.textContent = /function|schema cache/i.test(e.message || '') ? 'Joining by code needs the latest world-mode.sql in Supabase.' : (e.message || String(e)); }
    finally { look.disabled = play.disabled = false; }
  };
  look.onclick = () => go(false); play.onclick = () => go(true); inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') go(false); };
  row.append(look, play); list.append(p, inp, row, msg); inp.focus();
}
// open a world someone shared with a code: yours opens as normal; someone else's opens to look round and play
function worldFromRow(r) { return { id: r.id, name: r.name, items: Array.isArray(r.data?.items) ? r.data.items : [], next: r.data?.next || 1, start: r.data?.start, code: r.data?.code, designs: r.data?.designs, shared: r.shared, shareCode: r.share_code, updated: Date.parse(r.updated_at) }; }
function visit(r, andPlay) {
  if (walking) stopWalk();
  const w = worldFromRow(r), s = sessFromRow(r), base = w.items, bm = metaOfW(w);
  if (s.role === 'creator') openWorld(w, null, s, base, bm);
  else openWorld(w, s.role === 'visitor' ? { owner: r.owner, author: s.author } : null, s, base, bm);
  const s0 = w.start; if (s0) { view.tx = s0.x; view.tz = s0.z - 12; }
  if (andPlay) startWalk(); else if (!isMine()) hint(visiting ? 'Look round, then press ▶ Play to play it.' : account ? 'You can build here: your changes are saved to this world for everyone.' : 'You can build here as a guest: your changes show for everyone, and the creator or an admin saves them.');
}
$('openWorld').onclick = () => { $('worlds').hidden = false; showMine(); };
$('joinBtn').onclick = () => { $('worlds').hidden = false; showShared(); };
$('tabMine').onclick = () => showMine(); $('tabShared').onclick = () => showShared();
$('visitPlay').onclick = () => startWalk();
$('visitCopy').onclick = () => { const w = { ...world, id: crypto.randomUUID(), name: (world.name + ' (my copy)').slice(0, 60), shared: false, shareCode: null, updated: Date.now() }; openWorld(w); hint('This copy is yours: change anything you like. It saves as your own world.'); };
// sharing yours
// ---- the creator's settings
$('settingsBtn').onclick = () => { $('share').hidden = false; $('shareMsg').textContent = ''; refreshSettings(); };
function refreshSettings() {
  const s = session || {}; $('shareCode').textContent = s.code || '····';
  $('visPublic').checked = s.public !== false; $('visPrivate').checked = s.public === false; $('everyoneBuilds').checked = !!s.everyoneBuilds;
  const list = $('peopleList'); list.replaceChildren();
  for (const p of together.people()) {
    const row = document.createElement('div'); row.className = 'person';
    const isAdmin = p.uid && (s.admins || []).includes(p.uid), role = p.me ? 'you · creator' : isAdmin ? 'admin' : p.uid ? (s.everyoneBuilds ? 'builder' : 'visitor') : (s.everyoneBuilds ? 'guest builder' : 'guest');
    const t = document.createElement('span'); t.textContent = `${p.name} · ${role}`; row.append(t);
    if (!p.me && p.uid) { const b = document.createElement('button'); b.type = 'button'; b.textContent = isAdmin ? 'Remove admin' : '⭐ Make admin'; b.onclick = () => setAdmin(p.uid, !isAdmin, p.name); row.append(b); }
    else if (!p.me) { const i = document.createElement('i'); i.textContent = 'guests can\'t be admins'; row.append(i); }
    list.append(row);
  }
  if (!list.children.length) list.textContent = 'Just you right now.';
  $('adminCount').textContent = (s.admins || []).length ? `${s.admins.length} admin${s.admins.length > 1 ? 's' : ''} (they keep it when they leave).` : 'No admins yet. Make someone an admin while they\'re here.';
}
async function settingsCall(fn, args, ok) {
  $('shareMsg').textContent = 'Saving…';
  if (!session?.inCloud) { const r = await cloudSave(); if (!r.ok) { $('shareMsg').textContent = 'Save the world first (it needs a moment to reach your account).'; return null; } }
  const { data, error } = await supabase.rpc(fn, { p_id: world.id, ...args });
  if (error) { $('shareMsg').textContent = /function|schema cache/i.test(error.message) ? 'This needs the latest world-mode.sql in Supabase.' : error.message; return null; }
  $('shareMsg').textContent = ok; return data ?? true;
}
async function setVisibility() { const r = await settingsCall('creation_settings', { p_public: $('visPublic').checked, p_everyone_builds: $('everyoneBuilds').checked }, 'Saved.'); if (r) { Object.assign(session, sessFromRow(r, 'creator'), { author: session.author }); together.poke('settings'); } refreshSession(); }
$('visPublic').onchange = $('visPrivate').onchange = $('everyoneBuilds').onchange = setVisibility;
async function setAdmin(uid, on, name) { const r = await settingsCall('creation_set_admin', { p_user: uid, p_on: on }, on ? `${name} is an admin now.` : `${name} isn't an admin any more.`); if (r) { session.admins = r.admins || []; together.poke('role', { to: uid }); } refreshSettings(); }
$('newCode').onclick = async () => { const c = await settingsCall('creation_new_code', {}, 'New code. The old one doesn\'t work any more.'); if (c) { session.code = c; refreshSession(); } };
$('copyCode').onclick = async () => { try { await navigator.clipboard.writeText(session?.code || ''); $('shareMsg').textContent = 'Code copied.'; } catch { $('shareMsg').textContent = 'The code is ' + (session?.code || '') + '.'; } };
$('codeChip').onclick = async () => { try { await navigator.clipboard.writeText(session?.code || ''); hint(`Code ${session?.code} copied: friends press 🚪 Join world and type it in.`); } catch { hint(`Your world's code is ${session?.code}: friends press 🚪 Join world and type it in.`); } };
$('saveGuests').onclick = async () => { $('saveGuests').disabled = true; const r = await cloudSave(true); $('saveGuests').disabled = false; hint(r.ok ? 'Guests\' changes saved.' : 'Couldn\'t save: ' + (r.error || 'try again')); };
// ---- the log: what's been changed, building by building
async function showLog(bseed, title) {
  $('logPanel').hidden = false; $('logTitle').textContent = title; const list = $('logList'); list.textContent = 'Loading…';
  const { data, error } = await supabase.rpc('creation_log_read', { p_id: world.id, p_bseed: bseed });
  list.replaceChildren();
  if (error) { list.textContent = /function|schema cache/i.test(error.message) ? 'The log needs the latest world-mode.sql in Supabase.' : error.message; return; }
  for (const e of data || []) { const li = document.createElement('li'); li.textContent = `${e.by}${e.guest ? ' (guest)' : ''} ${e.what}`; const t = document.createElement('small'); t.textContent = ' · ' + new Date(e.at).toLocaleString(); li.append(t); list.append(li); }
  if (pending.size && bseed == null) { const li = document.createElement('li'); li.textContent = `…and ${pending.size} guest change${pending.size > 1 ? 's' : ''} not saved yet.`; list.prepend(li); }
  if (!list.children.length) list.textContent = 'Nothing saved has changed here yet.';
}
$('logBtn').onclick = () => { if (!selected) return; const b = BY_ID[selected.item.p]?.building ? selected : buildingAt(selected.item.x, selected.item.z)?.p; if (b) showLog(b.item.seed, `📜 ${b.item.name || b.def.name}: what's changed`); else showLog(null, '📜 Everything that\'s changed'); };
$('worldLog').onclick = () => showLog(null, '📜 Everything that\'s changed');
$('logClose').onclick = () => { $('logPanel').hidden = true; };
$('shareClose').onclick = () => { $('share').hidden = true; };
$('worldsClose').onclick = () => { $('worlds').hidden = true; };
const armed = {}; function confirmTwice(k, msg) { if (Date.now() - (armed[k] || 0) < 4000) return true; armed[k] = Date.now(); hint(msg); return false; }
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

// ───────────────────────── start ─────────────────────────
buildCatalogue(); hint(''); refreshInfo();
(async () => {
  try { const { data } = await supabase.auth.getSession(); account = data?.session?.user || null; } catch { }
  $('who').textContent = account ? 'Saving to your account' : 'Guest: saving on this device only';
  if (account) try { const { data } = await supabase.rpc('get_my_username'); myName = data || null; } catch { }
  const last = localStorage.getItem('create:last'), all = localWorlds();
  if (last && all[last]) await openMine(all[last]); else openWorld(world);
})();
let t0 = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - t0) / 1000); t0 = now;
  if (walking) walkStep(dt); else { placeCamera(); dressSome(); }
  together.update(dt);
  renderer.render(scene, camera); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// for checks
window.__create = { ai, aiApply, visit, autosave, get visiting() { return visiting; }, together, get session() { return session; }, pending, cloudSave, openMine, applyChanges, showLog, build, rebuildAll, play, runAuto, furnish, setStorey, openCode, saveCode, registerDesign, buildingAt, get viewStorey() { return viewStorey; }, CATALOGUE, get world() { return world; }, placed, startPlacing, clickAt, hover, select, turn, removeSelected, startWalk, stopWalk, view, camera, renderer, scene, blocked, BY_ID, me, keys, idOf };
