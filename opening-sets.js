// THE OPENING FILM'S SETS AND PROPS (opening-acts.js puts the people in them): the school corridor and the headmaster's
// office of the flashback, the snow outside the Dome, and the things lying about in the flat. They are built the first time
// the film needs them, stand far outside the map, and are thrown away when the film ends.
// The words on the props here are only labels; the story's own lines come from the story table while the film plays.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const FAR = { x: -9000, z: 600 };   // where the sets stand: nothing of the city is anywhere near

// A kit of parts for one set: boxes and cylinders, merged into one mesh per material, and everything thrown away together
function builder(makeTex) {
  const g = new THREE.Group(), mats = new Map(), parts = new Map(), trash = [];
  g.userData.noCull = true;   // (performance-budget.js judges distance by where a mesh stands, and these are built in place, far from their own origin)
  const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? 0.8, metalness: o.metal ?? 0, emissive: o.glow ?? 0, emissiveIntensity: o.power ?? 1, transparent: o.opacity != null, opacity: o.opacity ?? 1 })); return mats.get(k); };
  const put = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)); if (!parts.has(m)) parts.set(m, []); parts.get(m).push(geo); };
  const box = (w, h, d, x, y, z, m, rx, ry, rz) => put(new THREE.BoxGeometry(w, h, d), m, x, y, z, rx, ry, rz);
  const cyl = (r0, r1, h, x, y, z, m, rx, ry, rz) => put(new THREE.CylinderGeometry(r0, r1, h, 16), m, x, y, z, rx, ry, rz);
  // a flat picture: a poster, a label, a garment drawn on cloth
  const picture = (w, h, px, py, draw, o = {}) => { const t = makeTex(px, py, draw); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = THREE.SRGBColorSpace; trash.push(t);
    const m = o.flat ? new THREE.MeshBasicMaterial({ map: t, transparent: !!o.cut, toneMapped: false, side: o.both ? THREE.DoubleSide : THREE.FrontSide }) : new THREE.MeshStandardMaterial({ map: t, roughness: o.rough ?? 0.85, transparent: !!o.cut, alphaTest: o.cut ? 0.4 : 0, side: o.both ? THREE.DoubleSide : THREE.FrontSide });
    const geo = new THREE.PlaneGeometry(w, h, o.seg || 1, o.seg || 1), mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; trash.push(m, geo); g.add(mesh); return mesh; };
  const done = () => { for (const [m, list] of parts) { const geo = mergeGeometries(list.map(x => x.index ? x.toNonIndexed() : x)), mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; trash.push(geo); g.add(mesh); } parts.clear(); };
  return { g, mat, put, box, cyl, picture, done, dispose() { g.removeFromParent(); for (const t of trash) t.dispose(); for (const m of mats.values()) m.dispose(); } };
}

// ---- Ashford School: a corridor of lockers, 26 m long, along z ---------------------------------------------
export const HALL_W = 5.4;
export function schoolCorridor(makeTex) {
  const b = builder(makeTex), L = 26, W = HALL_W, H = 3.1, { mat, box } = b;
  const cream = mat(0xd9d2bd), green = mat(0x5f7f72), rail = mat(0x3c5148), steel = mat(0x7d8fa3, { rough: 0.45, metal: 0.35 }), dark = mat(0x23282e), lamp = mat(0xffffff, { glow: 0xf4f8ff, power: 1.1 });
  // floor: worn checked lino
  const floor = b.picture(W, L, 256, 1024, (g, w, h) => { const n = 8, s = w / n; for (let y = 0; y < h / s; y++) for (let x = 0; x < n; x++) { const v = (x + y) % 2 ? 150 : 176, j = ((x * 37 + y * 53) % 17) - 8; g.fillStyle = `rgb(${v + j},${v + j - 4},${v + j - 16})`; g.fillRect(x * s, y * s, s, s); } g.fillStyle = 'rgba(40,36,30,.18)'; for (let i = 0; i < 70; i++) g.fillRect((i * 97) % w, (i * 211) % h, 3 + i % 26, 2); }, { rough: 0.45 });
  floor.rotation.x = -Math.PI / 2;
  box(W, 0.1, L, 0, H + 0.05, 0, mat(0xc9c6bb, { glow: 0xc9c6bb, power: 0.35 }));
  for (const s of [-1, 1]) { box(0.1, 1.2, L, s * (W / 2 + 0.05), 0.6, 0, green); box(0.1, H - 1.2, L, s * (W / 2 + 0.05), 1.2 + (H - 1.2) / 2, 0, cream); box(0.03, 0.06, L, s * (W / 2 - 0.01), 1.2, 0, rail); box(0.03, 0.12, L, s * (W / 2 - 0.01), 0.06, 0, dark); }
  // lockers down both sides, a few dented, with classroom doors between them
  for (const s of [-1, 1]) for (let i = 0; i < 48; i++) { const z = -L / 2 + 0.5 + i * 0.42; if (Math.abs(z + 7.5) < 1 || Math.abs(z - 6) < 1.1 || z > L / 2 - 5) continue;
    box(0.4, 1.85, 0.4, s * (W / 2 - 0.2), 1.0, z, steel); const x = s * (W / 2 - 0.405);
    for (const y of [1.6, 1.66, 1.72]) box(0.01, 0.018, 0.22, x, y, z, dark); box(0.03, 0.09, 0.03, x, 1.05, z + 0.13, dark); box(0.012, 1.85, 0.012, x, 1.0, z + 0.205, dark); }
  for (const s of [-1, 1]) for (const z of [-7.5, 6]) { const x = s * (W / 2 - 0.02); box(0.08, 2.15, 1.1, x, 1.07, z, mat(0x8a5f3a)); box(0.1, 0.7, 0.35, x, 1.55, z + 0.2, mat(0xbfd4da, { rough: 0.2 })); box(0.12, 0.04, 0.14, x, 1.02, z - 0.4, steel); }
  // the ends: double doors with daylight in their glass
  for (const s of [-1, 1]) { const z = s * (L / 2 + 0.05); box(W, H, 0.1, 0, H / 2, z, cream); for (const k of [-1, 1]) { box(1.0, 2.2, 0.14, k * 0.52, 1.1, z, mat(0x3f6a8a)); box(0.5, 1.0, 0.16, k * 0.52, 1.45, z, mat(0xffffff, { glow: 0xdcecff, power: 1.3 })); } }
  for (let z = -11; z <= 11; z += 3.6) { box(1.2, 0.05, 0.28, 0, H - 0.03, z, lamp); }
  // the notice board: the district's league table, Ashford at the bottom of it
  const board = b.picture(1.5, 1.05, 768, 540, (g, w, h) => {
    g.fillStyle = '#a9824f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fbfaf4'; g.fillRect(60, 30, w - 120, h - 60);
    g.fillStyle = '#1d2b3a'; g.font = 'bold 40px Georgia'; g.textAlign = 'center'; g.fillText('DISTRICT SCHOOLS · RESULTS', w / 2, 84);
    g.font = '30px Georgia'; const rows = ['Riverside High', 'Capital Grammar', 'Guild Academy', 'Harbour College', 'Northhaven School'];
    g.textAlign = 'left'; rows.forEach((r, i) => { g.fillStyle = '#333'; g.fillText(`${i + 1}`, 100, 140 + i * 44); g.fillText(r, 160, 140 + i * 44); });
    g.fillText('· · ·', 160, 356); g.fillStyle = '#ffe1dc'; g.fillRect(70, 392, w - 140, 62); g.fillStyle = '#b3201a'; g.font = 'bold 36px Georgia'; g.fillText('48', 90, 436); g.fillText('ASHFORD SCHOOL', 160, 436); g.lineWidth = 6; g.strokeStyle = '#c8281f'; g.beginPath(); g.ellipse(w / 2, 424, 300, 44, -0.03, 0, 7); g.stroke();
  });
  board.position.set(-W / 2 + 0.02, 1.75, L / 2 - 2.6); board.rotation.y = Math.PI / 2;
  b.done(); return b;
}

// ---- the headmaster's office: the desk at the middle, he sits on the -z side of it --------------------------
export function headOffice(makeTex) {
  const b = builder(makeTex), { mat, box, cyl } = b, wood = mat(0x5b3a22, { rough: 0.5 }), wall = mat(0xb9ad92), panel = mat(0x6d4a2c, { rough: 0.6 });
  box(6, 0.1, 7, 0, -0.05, 0, mat(0x5a2f2f)); box(6, 0.1, 7, 0, 3.05, 0, mat(0xd8d2c2, { glow: 0xd8d2c2, power: 0.3 }));
  box(6, 3, 0.1, 0, 1.5, -2.75, wall); box(0.1, 3, 7, -3.05, 1.5, 0, wall); box(0.1, 3, 7, 3.05, 1.5, 0, wall);
  box(6, 1, 0.14, 0, 0.5, -2.75, panel); for (const s of [-1, 1]) box(0.14, 1, 7, s * 3.03, 0.5, 0, panel);
  // the back wall has a door with a big pane: you can see who is standing in the corridor
  const back = 3.25; box(3.3, 3, 0.1, -1.35, 1.5, back, wall); box(1.5, 3, 0.1, 2.25, 1.5, back, wall); box(1.2, 0.8, 0.1, 0.9, 2.6, back, wall);
  box(1.2, 0.9, 0.08, 0.9, 0.45, back, wood); box(0.16, 1.3, 0.08, 0.38, 1.55, back, wood); box(0.16, 1.3, 0.08, 1.42, 1.55, back, wood); box(1.2, 0.08, 0.08, 0.9, 2.18, back, wood); box(0.88, 1.3, 0.02, 0.9, 1.55, back, mat(0xcfe2e8, { opacity: 0.14, rough: 0.05 }));
  box(6, 3.1, 0.1, 0, 1.5, back + 3, mat(0xd9d2bd)); box(6, 1.2, 0.12, 0, 0.6, back + 2.98, mat(0x5f7f72)); box(6, 0.1, 3, 0, -0.05, back + 1.5, mat(0xa6a08c));
  // the desk, its lamp, his chair, papers in two trays
  box(2.1, 0.06, 0.95, 0, 0.76, 0, wood); box(0.5, 0.73, 0.85, -0.75, 0.37, 0, wood); box(0.5, 0.73, 0.85, 0.75, 0.37, 0, wood); box(1.1, 0.55, 0.04, 0, 0.45, 0.4, wood);
  box(0.6, 0.9, 0.1, 0, 0.95, -1.28, mat(0x2b1d16)); box(0.55, 0.1, 0.5, 0, 0.44, -0.98, mat(0x2b1d16)); cyl(0.04, 0.04, 0.4, 0, 0.2, -0.98, mat(0x333333));
  cyl(0.09, 0.1, 0.02, -0.75, 0.8, -0.1, mat(0x8a6a2c, { metal: 0.7, rough: 0.35 })); cyl(0.012, 0.012, 0.32, -0.75, 0.95, -0.1, mat(0x8a6a2c, { metal: 0.7, rough: 0.35 })); box(0.34, 0.09, 0.14, -0.72, 1.13, -0.1, mat(0x1f6b45, { glow: 0x1f6b45, power: 0.5 }));
  for (let i = 0; i < 4; i++) box(0.22, 0.012, 0.3, 0.72 + i * 0.006, 0.8 + i * 0.013, -0.05, mat(i % 2 ? 0xf2efe6 : 0xe3decf), 0, i * 0.05);
  // bookshelves, and a window with the blind half down
  box(0.35, 2.3, 2, -2.85, 1.15, -1.4, wood); for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) box(0.2, 0.3 + ((i * 7 + r) % 4) * 0.03, 0.09, -2.72, 0.45 + r * 0.52, -2.25 + i * 0.128, mat([0x6e2b2b, 0x2b4a6e, 0x3d5a3a, 0x8a7342][(i + r) % 4]));
  box(0.04, 1.3, 1.6, 2.99, 1.7, -0.8, mat(0xffffff, { glow: 0xe8f1ff, power: 1.0 })); for (let i = 0; i < 9; i++) box(0.06, 0.012, 1.66, 2.95, 2.32 - i * 0.07, -0.8, mat(0xcfc8b8));
  // the form he is filling in, and the picture on the wall
  const form = b.picture(0.22, 0.3, 256, 360, (g, w, h) => { g.fillStyle = '#fbf9f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.font = 'bold 26px Georgia'; g.textAlign = 'center'; g.fillText('EXCLUSION', w / 2, 44); g.fillStyle = '#9a9a94'; for (let i = 0; i < 9; i++) g.fillRect(24, 80 + i * 24, i % 3 === 2 ? 120 : 208, 3); });
  form.rotation.x = -Math.PI / 2; form.rotation.z = Math.PI; form.position.set(0.02, 0.795, -0.18);
  const stamp = b.picture(0.17, 0.07, 256, 104, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#c01818'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.font = 'bold 52px Impact, sans-serif'; g.textAlign = 'center'; g.fillText('EXPELLED', w / 2, 72, w - 30); }, { cut: true });
  stamp.rotation.x = -Math.PI / 2; stamp.rotation.z = Math.PI + 0.2; stamp.position.set(0.02, 0.799, -0.2); stamp.visible = false;
  const hall = b.picture(1.5, 1.0, 768, 512, (g, w, h) => {
    g.fillStyle = '#7a5a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfe4f2'; g.fillRect(28, 28, w - 56, h - 150);
    g.fillStyle = '#7f9a68'; g.fillRect(28, 300, w - 56, 62); g.fillStyle = '#e9eef2'; g.fillRect(150, 150, 470, 170); g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(130, 152); g.quadraticCurveTo(385, 60, 640, 152); g.fill();
    g.fillStyle = '#4f86a8'; for (let i = 0; i < 9; i++) g.fillRect(170 + i * 50, 190, 36, 70); g.fillStyle = '#33424d'; g.fillRect(350, 262, 70, 58); g.strokeStyle = '#d7263d'; g.lineWidth = 8; g.beginPath(); g.moveTo(250, 330); g.lineTo(520, 330); g.stroke();
    g.fillStyle = '#efe2b8'; g.fillRect(120, h - 108, w - 240, 84); g.fillStyle = '#3a2a10'; g.textAlign = 'center'; g.font = 'bold 32px Georgia'; g.fillText('THE NEW SPORTS HALL', w / 2, h - 70); g.font = 'italic 24px Georgia'; g.fillText("the gift of Mike's family", w / 2, h - 38);
  });
  hall.position.set(1.35, 1.85, -2.69);
  b.done(); return { ...b, form, stamp };
}

// ---- outside the Dome: snow, and pines in the mist ---------------------
export function snowfield(makeTex) {
  const b = builder(makeTex), { mat, put, cyl } = b, snow = mat(0xe9eff6, { rough: 1 }), pine = mat(0x3c4d4f, { rough: 1 });
  put(new THREE.CircleGeometry(90, 40), snow, 0, 0, 0, -Math.PI / 2);
  for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 16 + (i * 7.3) % 42, x = Math.sin(a) * r * 1.2, z = -6 - Math.abs(Math.cos(a)) * r, h = 4 + (i * 3.7) % 5; cyl(0.12, 0.2, h * 0.3, x, h * 0.15, z, pine); for (const k of [0, 1, 2]) cyl(0.02, h * (0.27 - k * 0.06), h * 0.38, x, h * (0.32 + k * 0.22), z, pine); }
  for (let i = 0; i < 24; i++) put(new THREE.SphereGeometry(1, 10, 6), snow, Math.sin(i * 1.9 + 1.2) * (7 + i), -0.5, -4 - (i * 5.3) % 34);
  // the mist beyond, so the walkers fade into white
  const mist = []; for (let i = 0; i < 7; i++) { const m = b.picture(90, 22, 8, 128, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(206,219,232,0)'); f.addColorStop(0.45, 'rgba(206,219,232,.5)'); f.addColorStop(1, 'rgba(214,225,236,.5)'); g.fillStyle = f; g.fillRect(0, 0, w, h); }, { cut: true, flat: true }); m.material.alphaTest = 0; m.material.depthWrite = false; m.position.set(0, 9, -9 - i * 5); mist.push(m); }
  const sky = new THREE.Mesh(new THREE.SphereGeometry(85, 20, 12), new THREE.MeshBasicMaterial({ color: 0xbccbda, side: THREE.BackSide, fog: false, toneMapped: false })); b.g.add(sky);
  b.done(); return { ...b, dispose() { sky.geometry.dispose(); sky.material.dispose(); b.dispose(); } };
}

// ---- the flat: what lies about in it while the film plays ----------------------------------------------------
// S(u, v, h) gives the world position of a spot in the flat (house-rooms.js's own frame: u across, v from the front wall)
export function flatProps(makeTex, S) {
  const b = builder(makeTex), { mat, box, put } = b, place = (o, p, rx = 0, rz = 0) => { o.position.copy(p); o.rotation.set(rx, 0, rz, 'YXZ'); return o; };
  const thing = (parts) => { const k = builder(makeTex); parts(k); k.done(); b.g.add(k.g); extra.push(k); return k.g; }, extra = [];

  // the school blazer: navy cloth, a crest on the pocket, one sleeve ripped
  const blazer = b.picture(0.95, 0.95, 640, 640, (g, w, h) => {
    g.clearRect(0, 0, w, h); const navy = '#243257', deep = '#18223f';
    g.fillStyle = navy; g.beginPath(); g.moveTo(210, 90); g.lineTo(430, 90); g.lineTo(486, 130); g.lineTo(470, 590); g.lineTo(168, 590); g.lineTo(156, 130); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(160, 128); g.lineTo(196, 250); g.lineTo(96, 470); g.lineTo(28, 440); g.lineTo(100, 200); g.closePath(); g.fill();          // the good sleeve
    g.save(); g.translate(52, 26); g.rotate(0.1); g.fillStyle = navy; g.beginPath(); g.moveTo(452, 150); g.lineTo(474, 128); g.lineTo(490, 156); g.lineTo(510, 138); g.lineTo(530, 178); g.lineTo(590, 420); g.lineTo(520, 452); g.lineTo(440, 250); g.closePath(); g.fill(); g.restore();   // the torn one, hanging off
    g.fillStyle = '#d9d2bf'; g.beginPath(); g.moveTo(470, 128); g.lineTo(492, 150); g.lineTo(482, 176); g.lineTo(500, 204); g.lineTo(478, 236); g.lineTo(468, 260); g.closePath(); g.fill();   // lining showing at the tear
    g.strokeStyle = '#e9e3d2'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(472 + i % 3 * 4, 134 + i * 14); g.lineTo(510 + i % 4 * 9, 146 + i * 13); g.stroke(); }
    g.fillStyle = deep; g.beginPath(); g.moveTo(262, 90); g.lineTo(320, 330); g.lineTo(378, 90); g.lineTo(420, 190); g.lineTo(334, 360); g.lineTo(306, 360); g.lineTo(220, 190); g.closePath(); g.fill();
    g.fillStyle = '#4a2a2a'; g.beginPath(); g.moveTo(272, 92); g.lineTo(320, 300); g.lineTo(368, 92); g.closePath(); g.fill();
    g.strokeStyle = deep; g.lineWidth = 5; g.beginPath(); g.moveTo(320, 350); g.lineTo(322, 590); g.stroke(); g.strokeRect(198, 430, 84, 10); g.strokeRect(360, 430, 84, 10);
    g.fillStyle = '#c9a24a'; for (const y of [390, 460]) { g.beginPath(); g.arc(336, y, 9, 0, 7); g.fill(); }
    g.fillStyle = '#e7c65a'; g.beginPath(); g.moveTo(386, 232); g.lineTo(450, 232); g.lineTo(450, 282); g.quadraticCurveTo(446, 312, 418, 326); g.quadraticCurveTo(390, 312, 386, 282); g.closePath(); g.fill();   // the crest
    g.fillStyle = '#8e1f2f'; g.fillRect(394, 240, 48, 40); g.fillStyle = '#fff'; g.font = 'bold 34px Georgia'; g.textAlign = 'center'; g.fillText('A', 418, 272); g.strokeStyle = '#fff8'; g.setLineDash([5, 5]); g.lineWidth = 2; g.strokeRect(382, 228, 72, 60); g.setLineDash([]);
    for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.16)'; g.lineWidth = 7; g.beginPath(); const x = 180 + (i * 61) % 270, y = 150 + (i * 97) % 400; g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 16, x + 54, y - 6); g.stroke(); }
  }, { cut: true, seg: 14, both: true });
  { const p = blazer.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.018 + 0.016 * Math.sin(x * 15 + y * 8) * Math.cos(y * 11) + 0.012 * Math.sin(x * 31)); } blazer.geometry.computeVertexNormals(); }
  place(blazer, S(-2.25, 5.15, 0.04), -Math.PI / 2, 0.5);

  // the shoes: scuffed black, one with a loose sole
  const shoe = loose => thing(k => { const black = k.mat(0x1d1b1a, { rough: 0.55 }), sole = k.mat(0x8a7458, { rough: 0.95 }), inside = k.mat(0x3a2f28);
    // its side, heel to toe, drawn once and given a width
    const side = new THREE.Shape([[-0.135, 0], [-0.14, 0.09], [-0.125, 0.102], [-0.05, 0.088], [0.0, 0.082], [0.045, 0.06], [0.1, 0.05], [0.132, 0.034], [0.14, 0]].map(([z, y]) => new THREE.Vector2(z, y)));
    k.put(new THREE.ExtrudeGeometry(side, { depth: 0.056, bevelThickness: 0.014, bevelSize: 0.008, bevelSegments: 4, curveSegments: 6 }).translate(0, 0, -0.028).rotateY(-Math.PI / 2), black, 0, 0.016, 0);
    k.put(new THREE.CircleGeometry(1, 18).scale(0.026, 0.045, 1), inside, 0, 0.1185, -0.085, -Math.PI / 2 + 0.16);
    for (let i = 0; i < 4; i++) k.box(0.046, 0.005, 0.007, 0, 0.113 - i * 0.009, -0.035 + i * 0.022, k.mat(0xcfc8b8), 0.3, i % 2 ? 0.35 : -0.35);
    k.box(0.088, 0.013, 0.15, 0, 0.0, -0.072, sole); if (loose) k.box(0.088, 0.011, 0.16, 0, -0.022, 0.075, sole, 0.3); else k.box(0.088, 0.013, 0.15, 0, 0.0, 0.072, sole); });
  const shoeA = shoe(true), shoeB = shoe(false); shoeA.position.copy(S(-1.72, 5.02, 0.095)); shoeA.rotation.y = 1.9; shoeB.position.copy(S(-1.5, 4.8, 0.085)); shoeB.rotation.set(0, 1.5, 1.5);

  // the envelope
  const note = b.picture(0.3, 0.17, 512, 290, (g, w, h) => { g.fillStyle = '#efe9da'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c0aa'; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4); g.fillStyle = '#b9b09b'; for (let i = 0; i < 3; i++) g.fillRect(40, 210 + i * 18, 150, 6);
    g.save(); g.translate(w / 2, 120); g.rotate(-0.09); g.strokeStyle = g.fillStyle = '#c3161c'; g.lineWidth = 9; g.strokeRect(-215, -52, 430, 104); g.font = 'bold 66px Impact, sans-serif'; g.textAlign = 'center'; g.fillText('FINAL NOTICE', 0, 25, 400); g.restore(); });
  place(note, S(-1.78, 5.62, 0.05), -Math.PI / 2, 0.15);

  // the cupboard on the bedroom wall, its door open, and the food in it
  const wood = mat(0x8a6a4a), inner = mat(0x5f4630), at = (u, v, h) => S(u, v, h);
  const slab = (u0, u1, v0, v1, h0, h1, m) => { const p = at((u0 + u1) / 2, (v0 + v1) / 2, (h0 + h1) / 2); box(u1 - u0, h1 - h0, v1 - v0, p.x, p.y, p.z, m); };
  slab(-3.9, -2.9, 4.06, 4.08, 1.12, 1.82, inner); slab(-3.92, -3.89, 4.06, 4.4, 1.1, 1.84, wood); slab(-2.91, -2.88, 4.06, 4.4, 1.1, 1.84, wood); slab(-3.92, -2.88, 4.06, 4.4, 1.09, 1.12, wood); slab(-3.92, -2.88, 4.06, 4.4, 1.82, 1.85, wood); slab(-3.89, -2.91, 4.06, 4.34, 1.5, 1.515, wood);
  { const p = at(-4.07, 4.72, 1.47); box(0.02, 0.72, 0.62, p.x, p.y, p.z, wood, 0, -0.42); }
  const rice = thing(k => { const cloth = k.mat(0xe6dcc2, { rough: 1 }); const pts = [[0, 0], [0.1, 0.004], [0.125, 0.03], [0.128, 0.09], [0.11, 0.15], [0.075, 0.178], [0.05, 0.2], [0.07, 0.235], [0.085, 0.25]].map(([x, y]) => new THREE.Vector2(x, y)); k.put(new THREE.LatheGeometry(pts, 20).scale(1, 1, 0.72), cloth, 0, 0, 0); k.put(new THREE.TorusGeometry(0.05, 0.007, 6, 16).scale(1, 0.75, 1), k.mat(0x7a5a3a), 0, 0.2, 0, Math.PI / 2);
    const l = k.picture(0.15, 0.085, 256, 144, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#a8322a'; g.font = 'bold 92px Georgia'; g.textAlign = 'center'; g.fillText('RICE', w / 2, 104, w - 10); }, { cut: true }); l.position.set(0, 0.082, 0.094); });
  rice.position.copy(at(-3.6, 4.24, 1.125));
  const tin = thing(k => { const m = k.mat(0xb9bec2, { metal: 0.75, rough: 0.35 }); k.cyl(0.042, 0.042, 0.115, 0, 0.0575, 0, m); for (const y of [0.004, 0.111]) k.cyl(0.045, 0.045, 0.008, 0, y, 0, m); for (let i = 0; i < 4; i++) k.cyl(0.0432, 0.0432, 0.004, 0, 0.036 + i * 0.014, 0, k.mat(0x9da3a8, { metal: 0.75, rough: 0.4 })); });
  tin.position.copy(at(-3.2, 4.26, 1.125));

  // the wallet, open on the bed, and its coins
  const wallet = thing(k => { const l = k.mat(0x5a3a22, { rough: 0.6 }), d = k.mat(0x3a2413, { rough: 0.7 }); k.box(0.11, 0.012, 0.09, -0.056, 0.01, 0, l, 0, 0, 0.1); k.box(0.11, 0.012, 0.09, 0.056, 0.01, 0, l, 0, 0, -0.1); k.box(0.1, 0.004, 0.05, -0.056, 0.02, 0.015, d, 0, 0, 0.1); k.box(0.1, 0.004, 0.05, 0.056, 0.02, 0.015, d, 0, 0, -0.1);
    const gold = k.mat(0xe2b53a, { metal: 0.65, rough: 0.3, glow: 0x6a4a08, power: 0.35 }); for (let i = 0; i < 12; i++) { const r = i % 6, c = Math.floor(i / 6); k.cyl(0.0125, 0.0125, 0.0028, -0.085 + r * 0.034 + c * 0.012, 0.0035, 0.085 + c * 0.034, gold, 0.03 * (i % 3), 0, 0.04 * (i % 2)); } });
  wallet.position.copy(at(-2.5, 6.75, 0.625)); wallet.rotation.y = Math.PI / 2 - 0.2;

  // the tap over the basin, and the drop that falls from it
  { const p = at(1.16, 4.43, 0.9), chrome = mat(0xc6ccd0, { metal: 0.25, rough: 0.25 }); b.cyl(0.018, 0.022, 0.13, p.x, p.y + 0.065, p.z, chrome); box(0.15, 0.022, 0.024, p.x + 0.07, p.y + 0.125, p.z, chrome); b.cyl(0.011, 0.011, 0.03, p.x + 0.137, p.y + 0.105, p.z, chrome); for (const s of [-1, 1]) { b.cyl(0.02, 0.024, 0.035, p.x, p.y + 0.02, p.z + s * 0.1, chrome); box(0.05, 0.012, 0.012, p.x, p.y + 0.042, p.z + s * 0.1, chrome); }
    // the bowl of the basin: a darker hollow with a plughole
    const bowl = mat(0xcdd3d4, { rough: 0.3 }); put(new THREE.CircleGeometry(1, 28).scale(0.14, 0.2, 1), bowl, p.x + 0.155, p.y + 0.004, p.z, -Math.PI / 2); put(new THREE.CircleGeometry(0.02, 14), mat(0x2c3032), p.x + 0.155, p.y + 0.006, p.z, -Math.PI / 2); put(new THREE.TorusGeometry(1, 0.05, 8, 32).scale(0.145, 0.205, 0.145), mat(0xf7f8f6, { rough: 0.25 }), p.x + 0.155, p.y + 0.004, p.z, -Math.PI / 2); }
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 10, 8).scale(1, 1.5, 1), mat(0xdff2ff, { rough: 0.05, glow: 0x6a8a9a, power: 0.5 })); b.g.add(drop);
  const tap = at(1.297, 4.43, 0.985);

  b.done();
  return { ...b, blazer, shoeA, note, rice, tin, wallet, drop, tap, dispose() { drop.geometry.dispose(); for (const k of extra) k.dispose(); b.dispose(); } };
}

// ---- the phone: a cracked screen with the page's own messages on it -----------------------------------------
// `msgs`: [[who, words]...], read from the story page while it plays (none found: three grey bubbles)
export function crackedPhone(makeTex, msgs) {
  const b = builder(makeTex), list = msgs.length ? msgs : [['', ''], ['', ''], ['', '']];
  b.box(0.078, 0.162, 0.009, 0, 0, 0, b.mat(0x17191d, { rough: 0.4, metal: 0.4 })); b.done();
  const W = 540, H = 1140; let lit = -1, t = null;
  const draw = (g, upTo) => {
    g.fillStyle = '#10151d'; g.fillRect(0, 0, W, H); g.fillStyle = '#dfe6ef'; g.font = '600 30px system-ui'; g.textAlign = 'left'; g.fillText('06:12', 34, 48); g.textAlign = 'right'; g.fillText('9%', W - 34, 48);
    g.textAlign = 'left'; g.font = '700 44px system-ui'; g.fillText('Messages', 34, 118);
    let y = 150; const room = (H - 190) / list.length;
    list.forEach(([who, words], i) => {
      // the biggest lettering the longest message still fits in
      let size = 33, lines = []; const wrap = () => { g.font = `${size}px system-ui`; lines = []; let line = ''; for (const w of words.split(/\s+/)) { if (g.measureText(line + w).width > W - 108) { lines.push(line); line = ''; } line += w + ' '; } lines.push(line); };
      for (wrap(); lines.length * size * 1.25 > room - 84 && size > 16; size -= 2) wrap();
      const on = i === upTo, h = Math.min(room - 14, 74 + lines.length * size * 1.25); g.fillStyle = on ? '#2c4a78' : i < upTo ? '#223048' : '#1b2533'; g.beginPath(); g.roundRect?.(24, y, W - 48, h, 24); g.fill();
      g.fillStyle = on ? '#9fc4ff' : '#7f93ad'; g.font = '700 28px system-ui'; g.fillText(who, 50, y + 42, W - 100); g.fillStyle = on ? '#fff' : '#b9c3d0'; g.font = `${size}px system-ui`; lines.forEach((l, k) => g.fillText(l, 50, y + 84 + k * size * 1.25)); y += room; });
    // the star of cracks from the top right corner
    let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.lineCap = 'round';
    for (let i = 0; i < 13; i++) { let a = Math.PI * (0.5 + 0.5 * i / 12) + (r() - 0.5) * 0.1, x = W - 46, yy = 66; const n = 5 + Math.floor(r() * 7); g.beginPath(); g.moveTo(x, yy); for (let k = 0; k < n; k++) { a += (r() - 0.5) * 0.35; const l = 40 + r() * 70; x += Math.cos(a) * l; yy += Math.sin(a) * l; g.lineTo(x, yy); } g.strokeStyle = 'rgba(235,245,255,.75)'; g.lineWidth = 1.5 + r() * 2; g.stroke(); }
    for (const R of [60, 120, 200]) { g.beginPath(); for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.5 + 0.5 * i / 12), q = R * (0.85 + r() * 0.3); g[i ? 'lineTo' : 'moveTo'](W - 46 + Math.cos(a) * q, 66 + Math.sin(a) * q); } g.strokeStyle = 'rgba(235,245,255,.5)'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(W - 46, 66, 11, 0, 7); g.fill();
  };
  const screen = b.picture(0.071, 0.15, W, H, g => draw(g, -1), { flat: true }); screen.position.z = 0.0048; t = screen.material.map;
  return { ...b, count: list.length, light(i) { if (i === lit) return; lit = i; draw(t.image.getContext('2d'), i); t.needsUpdate = true; } };
}

// ---- the System's window: a glowing pane with the page's [ lines ] on it --------------------
export function systemWindow(makeTex) {
  const b = builder(makeTex), W = 1024, H = 640;
  const pane = b.picture(0.62, 0.3875, W, H, () => {}, { flat: true, cut: true, seg: 18 }), m = pane.material, flatZ = pane.geometry.attributes.position, tex = m.map;
  m.depthWrite = false; m.alphaTest = 0; b.g.renderOrder = 5; pane.renderOrder = 5;
  let shown = null;
  return { ...b, pane,
    // the lines it says, one more each time `n` grows
    say(lines, n) {
      const key = lines.join('|') + n; if (key === shown) return; shown = key;
      const g = tex.image.getContext('2d'); g.clearRect(0, 0, W, H); const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, 'rgba(52,112,208,.9)'); f.addColorStop(1, 'rgba(20,50,122,.86)'); g.fillStyle = f; g.fillRect(10, 10, W - 20, H - 20);
      g.strokeStyle = '#bfe0ff'; g.lineWidth = 6; g.shadowColor = '#7cc0ff'; g.shadowBlur = 24; g.strokeRect(14, 14, W - 28, H - 28); g.lineWidth = 12; for (const [x, y, a, c] of [[14, 14, 1, 1], [W - 14, 14, -1, 1], [14, H - 14, 1, -1], [W - 14, H - 14, -1, -1]]) { g.beginPath(); g.moveTo(x + a * 90, y); g.lineTo(x, y); g.lineTo(x, y + c * 90); g.stroke(); }
      g.fillStyle = '#eaf6ff'; g.textAlign = 'center'; g.font = '700 50px ui-monospace, Menlo, monospace'; g.fillText('SYSTEM', W / 2, 98); g.fillRect(W / 2 - 220, 122, 440, 3);
      const rows = []; g.font = '42px ui-monospace, Menlo, monospace'; for (const l of lines.slice(0, n)) { let line = ''; for (const w of l.split(/\s+/)) { if (g.measureText(line + w).width > W - 130) { rows.push(line); line = ''; } line += w + ' '; } rows.push(line.trim()); }
      rows.forEach((r, i) => g.fillText(r, W / 2, 210 + i * 66)); tex.needsUpdate = true;
    },
    // it shivers where a hand goes through it (k: how much), and opens from a line of light (open: 0…1)
    stir(life, k, open, glow = 1) { for (let i = 0; i < flatZ.count; i++) { const x = flatZ.getX(i), y = flatZ.getY(i); flatZ.setZ(i, Math.sin(x * 46 + life * 17) * Math.cos(y * 38 - life * 13) * 0.016 * k); } flatZ.needsUpdate = true; pane.scale.set(Math.min(1, open * 2.2), Math.max(0.01, Math.min(1, open * 2 - 1)), 1); m.opacity = Math.min(1, open * 3) * glow; } };
}
