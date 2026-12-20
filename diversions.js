// DIVERSIONS: what you see where a road is being dug up (which roads, and what the traffic does about it: traffic-roam.js).
//   closed road    a red and white barrier across it at both ends, ROAD CLOSED, and a yellow DIVERSION sign at the junction
//                  pointing the way round
//   one lane open  temporary traffic lights before the works at both ends; the two directions take turns
// The barriers are solid but soft: a car that runs into one just stops.
import * as THREE from 'three';

// which way a driver going along `e` has to turn to take `via`: 'left', 'right', 'ahead' or 'back'
export function turnOf(e, via) {
  const dx = (e.to.x - e.from.x) / e.len, dz = (e.to.z - e.from.z) / e.len, vx = (via.to.x - via.from.x) / via.len, vz = (via.to.z - via.from.z) / via.len;
  const on = dx * vx + dz * vz, right = -dz * vx + dx * vz;
  return on > 0.7 ? 'ahead' : on < -0.7 ? 'back' : right > 0 ? 'right' : 'left';
}

export function createDiversions({ scene, colliders, groundY, makeTex, traffic }) {
  const root = new THREE.Group(); root.name = 'diversions'; scene.add(root);
  const box = new THREE.BoxGeometry(1, 1, 1), mats = new Map(), mat = (c, em = 0) => { const k = c + ':' + em; if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, emissive: em ? c : 0, emissiveIntensity: em })); return mats.get(k); };
  const B = (p, w, h, d, x, y, z, m) => { const o = new THREE.Mesh(box, m); o.scale.set(w, h, d); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };
  const stripes = makeTex(512, 32, g => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#f4f4f4' : '#d5281f'; g.fillRect(i * 32, 0, 32, 32); } }), stripe = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.6 });
  const board = (bg, fg, lines, turn = null) => new THREE.MeshStandardMaterial({ roughness: 0.6, map: makeTex(512, 256, g => { g.fillStyle = bg; g.fillRect(0, 0, 512, 256); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, 492, 236); g.fillStyle = fg; g.textAlign = 'center'; lines.forEach(([t, size, y]) => { g.font = `bold ${size}px sans-serif`; g.fillText(t, 256, y, 470); });
    if (turn != null) { g.translate(256, 172); g.rotate(turn); g.fillRect(-62, -14, 80, 28); g.beginPath(); g.moveTo(78, 0); g.lineTo(8, -54); g.lineTo(8, 54); g.fill(); } }) });   // (the arrow, drawn: not every device has one among its letters)
  const closed = board('#c8201a', '#ffffff', [['ROAD', 92, 112], ['CLOSED', 92, 208]]);
  const ARROW = { right: 0, back: Math.PI / 2, left: Math.PI, ahead: -Math.PI / 2 }, way = {}; for (const k in ARROW) way[k] = board('#ffd21f', '#111111', [['DIVERSION', 74, 96]], ARROW[k]);
  const face = new THREE.PlaneGeometry(1, 1);
  const sign = (p, m, w, h, x, y, z) => { const o = new THREE.Mesh(face, m); o.scale.set(w, h, 1); o.position.set(x, y, z); p.add(o); return o; };
  let key = null, walls = [], lights = [];
  // a group standing on e, s metres along it, `side` metres to the right of its middle; its front (+z) faces the cars coming along e
  function spot(e, s, side) {
    const dx = (e.to.x - e.from.x) / e.len, dz = (e.to.z - e.from.z) / e.len, x = e.from.x + dx * s - dz * side, z = e.from.z + dz * s + dx * side, g = new THREE.Group();
    g.position.set(x, Math.max(0, groundY(x, z, 0)), z); g.rotation.y = Math.atan2(-dx, -dz); root.add(g); return g;
  }
  function rebuild() {
    root.clear(); for (const c of walls) { const i = colliders.indexOf(c); if (i >= 0) colliders.splice(i, 1); } walls = []; lights = [];
    for (const e of traffic.shut) {
      if (e.len < traffic.BAR * 2 + 4) continue;
      const g = spot(e, traffic.BAR, 0), w = e.w - 1.4;
      for (const y of [0.55, 1]) B(g, w, 0.24, 0.08, 0, y, 0, stripe);
      for (const x of [-w / 2 + 0.2, 0, w / 2 - 0.2]) { B(g, 0.1, 1.15, 0.1, x, 0.57, -0.06, mat(0x3a3a3a)); B(g, 0.5, 0.12, 0.7, x, 0.06, 0, mat(0x222222)); }
      for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) B(g, 0.16, 0.16, 0.16, x, 1.24, 0, mat(0xff9a1a, 1.6));
      sign(g, closed, 2, 1, 0, 1.75, 0.05); B(g, 2, 1, 0.04, 0, 1.75, 0.02, mat(0x555555));
      const alongX = Math.abs(e.to.x - e.from.x) > Math.abs(e.to.z - e.from.z), p = g.position, c = { minX: p.x - (alongX ? 0.2 : w / 2), maxX: p.x + (alongX ? 0.2 : w / 2), minZ: p.z - (alongX ? w / 2 : 0.2), maxZ: p.z + (alongX ? w / 2 : 0.2), soft: true }; colliders.push(c); walls.push(c);
      const d = spot(e, traffic.BAR - 3, -(e.w / 2 + 1.3)); B(d, 0.09, 2.4, 0.09, 0, 1.2, -0.04, mat(0x777777)); sign(d, way[turnOf(e, e.shut.via)], 1.8, 0.9, 0, 2.1, 0.03); B(d, 1.8, 0.9, 0.03, 0, 2.1, 0, mat(0x555555));
    }
    for (const e of traffic.single) {
      const g = spot(e, Math.max(1, e.one.a - traffic.LINE + 1), -(e.w / 2 + 0.7));
      B(g, 0.7, 0.35, 0.5, 0, 0.18, 0, mat(0xf2b705)); B(g, 0.1, 2.2, 0.1, 0, 1.3, 0, mat(0x2b2f33)); B(g, 0.42, 1.1, 0.25, 0, 2.6, 0, mat(0x15181a));
      const lamp = (y, c) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), new THREE.MeshStandardMaterial({ color: 0x222222, emissive: c, emissiveIntensity: 0 })); m.position.set(0, y, 0.135); g.add(m); return m.material; };
      lights.push({ e, red: lamp(2.93, 0xff2a1a), green: lamp(2.27, 0x21e06a) });
    }
  }
  return { root, get lights() { return lights; }, get walls() { return walls; }, update() {
    if (traffic.worksKey !== key) { key = traffic.worksKey; rebuild(); }
    for (const l of lights) { const go = traffic.mayGo(l.e); l.red.emissiveIntensity = go ? 0.05 : 2.4; l.green.emissiveIntensity = go ? 2.4 : 0.05; }
  } };
}
