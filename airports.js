// AIRPORTS FOR THE CITIES: Ashford Regional (places.js) serves the town; these two serve the others, so planes have somewhere
// else to land and the scheduled flight goes round all three (transport.js).
//   Capital Airport (Ashford Capital and Riverside): on the open land south of Riverside station, runway 09/27, in from the
//     south road (z 1100).
//   Northhaven Airport: south of Northhaven (beside the admin's estate), in from Northhaven's south road (z -320). Planes come in
//     over the town and land away from it: from the other end they would have to come through the shield.
// Each has a runway with its markings and lights, a taxiway, an apron with a plane you can fly, a terminal (open at the front,
// with a flight desk), a control tower, a windsock, a car park and a road in. Sites were checked clear of everything first.
import * as THREE from 'three';
import { DOME } from './border.js';

// apron: [x0, x1, z0, z1]. It meets the taxiway edge to edge and ends at the terminal's front, never under
// the taxiway or the access road: two flat surfaces at one height flicker through each other.
// a: the runway's two ends (x, z); the plane lands at a[0] and rolls towards a[1]. stand: where it parks. taxi: from the
// end of the runway to the stand. W: runway width
export const AIRPORTS = [
  { name: 'Capital Airport', code: 'CAP', W: 30, a: [[30, 950], [-265, 950]], taxiZ: 978, apron: [-200, -40, 988, 1035], stand: [-150, 1010], terminal: [-95, 1022, 50, 26],
    tower: [-30, 1000], road: [-119, -112, 1035, 1100], car: [-140, 1048, 30, 16], plane: [-180, 1010] },
  { name: 'Northhaven Airport', code: 'NHV', W: 30, a: [[1135, -380], [1135, -672]], taxiX: 1163, apron: [1170, 1230, -560, -405], stand: [1200, -470], terminal: [1212, -398, 40, 22],
    tower: [1195, -575], road: [1196, 1203, -386, -318], car: [1180, -372, 24, 18], plane: [1200, -520] },
];
// the ground each airport takes (no trees, no grass)
export const airportLand = A => { const xs = [A.a[0][0], A.a[1][0], A.apron[0], A.apron[1], A.tower[0]], zs = [A.a[0][1], A.a[1][1], A.apron[2], A.apron[3], A.tower[1]]; return { minX: Math.min(...xs) - A.W / 2 - 12, maxX: Math.max(...xs) + A.W / 2 + 12, minZ: Math.min(...zs) - A.W / 2 - 12, maxZ: Math.max(...zs) + A.W / 2 + 12 }; };
// the scheduled flight's way in and out of each: approach from `from` (in the air), touch down at a[0], roll to the far end,
// taxi to the stand; leaving, it backs out the same way and takes off from a[0] towards a[1]
// as far as `far` metres on from (x, z), but no nearer than 90 m to the shield
const inDome = (x, z, dx, dz, far) => { let d = far; while (d > 0 && Math.hypot(x + dx * d - DOME.x, z + dz * d - DOME.z) > DOME.r - 90) d -= 10; return [x + dx * d, z + dz * d]; };
export function flightPlan(A) {
  const [p, q] = A.a, dx = Math.sign(q[0] - p[0]), dz = Math.sign(q[1] - p[1]), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const exitAt = A.taxiZ != null ? [A.stand[0], A.a[1][1]] : [A.a[1][0], A.stand[1]];
  const taxi = A.taxiZ != null ? [V(A.stand[0], 0, A.a[0][1]), V(A.stand[0], 0, A.taxiZ), V(...[A.stand[0], 0, A.stand[1]])] : [V(A.a[0][0], 0, A.stand[1]), V(A.taxiX, 0, A.stand[1]), V(A.stand[0], 0, A.stand[1])];
  void exitAt;
  return { name: A.name, from: V(p[0] - dx * 420, 55, p[1] - dz * 420), touch: V(p[0] + dx * 25, 0, p[1] + dz * 25), roll: taxi[0], taxi, up: (([ux, uz]) => V(ux, 70, uz))(inDome(q[0], q[1], dx, dz, 300)), stand: taxi[taxi.length - 1] };
}

export function buildAirports(ctx) {
  const { scene, colliders, planeBlocks, interactables, destinations, makeTex, toast } = ctx;
  const root = new THREE.Group(); root.name = 'airports'; scene.add(root);
  const geo = new THREE.BoxGeometry(1, 1, 1), mats = new Map();
  const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, emissive: o.em ?? 0, emissiveIntensity: o.ei ?? 1, transparent: o.op != null, opacity: o.op ?? 1 })); return mats.get(k); };
  const B = (w, h, d, x, y, z, m, shadow = true) => { const o = new THREE.Mesh(geo, m instanceof THREE.Material ? m : mat(m)); o.scale.set(w, h, d); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; root.add(o); return o; };
  const solid = (x0, x1, z0, z1, top) => { colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 }); if (top) planeBlocks.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, top }); };
  const label = (text, sub, w, bg = '#163a5c') => new THREE.MeshBasicMaterial({ map: makeTex(1024, 256, g => { g.fillStyle = bg; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 92px sans-serif'; g.fillText(text, 512, sub ? 118 : 160, 980); if (sub) { g.font = '48px sans-serif'; g.fillStyle = '#cfe3f5'; g.fillText(sub, 512, 200, 980); } }) });
  const sign = (text, sub, w, x, y, z, ry, bg) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), label(text, sub, w, bg)); m.position.set(x, y, z); m.rotation.y = ry; root.add(m); const n = m.clone(); n.rotation.y = ry + Math.PI; n.position.add(new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)).multiplyScalar(-0.03)); root.add(n); return m; };
  const asphalt = mat(0x34383d, { rough: 0.95 }), paint = mat(0xf2f2ee), yellow = mat(0xe0b93a), apronM = mat(0x8e918e, { rough: 0.9 }), glass = mat(0x86b4cc, { op: 0.55, rough: 0.1 }), wall = mat(0xd9dde0), dark = mat(0x2d3a46);
  const lit = mat(0xfff2c0, { em: 0xfff2c0, ei: 1.5 }), green = mat(0x30ff7a, { em: 0x30ff7a, ei: 1.5 }), red = mat(0xff3b30, { em: 0xff3b30, ei: 1.5 });
  const out = [];
  for (const A of AIRPORTS) {
    const [[x0, z0], [x1, z1]] = A.a, alongX = z0 === z1, L = Math.hypot(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W = A.W;
    // the runway, its centre line, threshold bars, numbers and edge lights
    B(alongX ? L : W, 0.06, alongX ? W : L, cx, 0.04, cz, asphalt, false);
    for (let s = 30; s < L - 30; s += 18) { const t = s / L, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; B(alongX ? 9 : 0.5, 0.01, alongX ? 0.5 : 9, x, 0.075, z, paint, false); }
    for (const [ex, ez, k] of [[x0, z0, 1], [x1, z1, -1]]) {
      const ux = alongX ? Math.sign(x1 - x0) * k : 0, uz = alongX ? 0 : Math.sign(z1 - z0) * k;
      for (let i = -5; i <= 5; i++) if (i) B(alongX ? 14 : 1.2, 0.01, alongX ? 1.2 : 14, ex + ux * 10 + (alongX ? 0 : i * 2.4), 0.075, ez + uz * 10 + (alongX ? i * 2.4 : 0), paint, false);
      const hd = Math.round(((Math.atan2(ux, -uz) * 180 / Math.PI + 360) % 360) / 10) || 36, num = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: makeTex(256, 256, g => { g.fillStyle = '#34383d'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#f2f2ee'; g.font = 'bold 170px sans-serif'; g.textAlign = 'center'; g.fillText(String(hd).padStart(2, '0'), 128, 196); }) }));
      num.rotation.set(-Math.PI / 2, 0, Math.atan2(ux, uz) + Math.PI); num.position.set(ex + ux * 30, 0.08, ez + uz * 30); root.add(num);
      for (let i = -6; i <= 6; i++) B(0.35, 0.3, 0.35, ex - ux * 1 + (alongX ? 0 : i * W / 12), 0.15, ez - uz * 1 + (alongX ? i * W / 12 : 0), k > 0 ? green : red, false);
    }
    for (let s = 0; s <= L; s += 30) for (const sd of [-1, 1]) { const t = s / L; B(0.3, 0.3, 0.3, x0 + (x1 - x0) * t + (alongX ? 0 : sd * (W / 2 + 1)), 0.15, z0 + (z1 - z0) * t + (alongX ? sd * (W / 2 + 1) : 0), lit, false); }
    // taxiway, apron and the stand
    const [ax0, ax1, az0, az1] = A.apron;
    if (alongX) { B(L - 40, 0.05, 14, cx, 0.035, A.taxiZ, asphalt, false); for (let x = Math.min(x0, x1) + 30; x < Math.max(x0, x1) - 30; x += 10) B(4, 0.01, 0.3, x, 0.065, A.taxiZ, yellow, false); B(14, 0.05, A.taxiZ - z0, A.stand[0], 0.035, (z0 + A.taxiZ) / 2, asphalt, false); }
    else { B(14, 0.05, L - 40, A.taxiX, 0.035, cz, asphalt, false); for (let z = Math.min(z0, z1) + 30; z < Math.max(z0, z1) - 30; z += 10) B(0.3, 0.01, 4, A.taxiX, 0.065, z, yellow, false); B(A.taxiX - x0, 0.05, 14, (x0 + A.taxiX) / 2, 0.035, A.stand[1], asphalt, false); }
    B(ax1 - ax0, 0.05, az1 - az0, (ax0 + ax1) / 2, 0.03, (az0 + az1) / 2, apronM, false);
    B(alongX ? 0.3 : 26, 0.01, alongX ? 26 : 0.3, A.stand[0], 0.065, A.stand[1], yellow, false);
    // terminal: a hall open at the front, towards the road and the car park (+z), a flight desk inside
    const [tx, tz, tw, td] = A.terminal, H = 9, fz = tz + td / 2;
    B(tw, 0.2, td, tx, 0.1, tz, mat(0xc9ccc8), false); B(tw + 1, 0.4, td + 1, tx, H, tz, dark);
    for (const [w, d, x, z, m] of [[tw, 0.3, tx, tz - td / 2, glass], [0.3, td, tx - tw / 2, tz, wall], [0.3, td, tx + tw / 2, tz, wall]]) { B(w, H, d, x, H / 2, z, m); colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 }); }
    for (const x of [tx - tw / 2 + 0.3, tx + tw / 2 - 0.3]) B(0.4, H, 0.4, x, H / 2, fz - 0.2, dark);
    planeBlocks.push({ minX: tx - tw / 2, maxX: tx + tw / 2, minZ: tz - td / 2, maxZ: tz + td / 2, top: H + 0.4 });
    sign(A.name.toUpperCase(), 'departures · arrivals', 14, tx, H - 1.5, fz + 0.3, 0);
    const dz = tz - td / 2 + 6; B(12, 1.1, 1.2, tx, 0.55, dz, mat(0x567889)); colliders.push({ minX: tx - 6, maxX: tx + 6, minZ: dz - 0.6, maxZ: dz + 0.6 });
    sign('FLIGHTS', 'check in here', 5, tx, 2.6, dz - 0.7, 0, '#634f24');
    const desk = { pos: new THREE.Vector3(tx, 0, dz + 1.8), r: 2.6, label: `${A.name}: flight desk`, action: () => toast(ctx.flightInfo?.(A) || `✈️ ${A.name}. The scheduled flight calls here on its way round the country's airports.`) };
    interactables.push(desk);
    // control tower, windsock
    const [ox, oz] = A.tower; B(5, 18, 5, ox, 9, oz, wall); B(8, 3.5, 8, ox, 19.8, oz, glass); B(8.6, 0.4, 8.6, ox, 21.7, oz, dark); solid(ox - 2.5, ox + 2.5, oz - 2.5, oz + 2.5, 22);
    sign('CONTROL', null, 6, ox, 15, oz + 2.55, 0); 
    { const sx = alongX ? cx : x0 - W / 2 - 14, sz = alongX ? z0 - W / 2 - 14 : cz; B(0.15, 6, 0.15, sx, 3, sz, mat(0x777777)); const sock = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3, 10, 1, true), mat(0xff7a1a)); sock.rotation.z = Math.PI / 2; sock.position.set(sx + 1.6, 5.7, sz); root.add(sock); }
    // the road in, the car park beside it
    const [rx0, rx1, rz0] = A.road, [px, pz, pw, pd] = A.car;
    B(pw, 0.05, pd, px, 0.03, pz, mat(0x3a3e43), false);
    for (let k = 1; k < pw / 3; k++) B(0.15, 0.01, pd * 0.4, px - pw / 2 + k * 3, 0.06, pz - pd * 0.28, paint, false);
    destinations.push({ name: A.name, x: (rx0 + rx1) / 2, z: rz0 + 6 });
    const plane = ctx.makeAircraft?.({ name: A.name + ' charter plane', color: 0xf4f6f8, accent: 0x2b6cb0, maxSpeed: 55, takeoff: 24, turn: 0.9, jet: false, home: A.plane });
    out.push({ A, plan: flightPlan(A), land: airportLand(A), desk, plane });
  }
  return { airports: out, root };
}
