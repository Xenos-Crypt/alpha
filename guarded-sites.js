// GUARDED SITES: the places that would be protected in real life now are.
//
// The Ashford Capitol stood in the middle of a road junction with traffic driving straight at it. Real seats of
// government aren't left like that: after the 1995 Oklahoma City bombing the road in front of the White House was
// closed to vehicles, and Downing Street and the like sit behind gates, bollards and armed officers. So the four
// blocks round the Capitol (x 248-312, z 768-832) are now a security precinct:
//   - a tall steel railing fence along the outer kerbs (it isn't chain-link: a car can't knock it down);
//   - the four streets that led in are closed: a row of bollards across each (a person walks between them, a car
//     can't), a guard booth and two armed officers at each, and the street inside paved over as a plaza;
//   - traffic no longer drives in (main.js leaves the precinct out of the road network: isRoadAt and the roaming
//     traffic's skipArea);
//   - officers at the Capitol's steps and two on patrol;
//   - the government helicopter lands on the Capitol's lawn inside the precinct (like the real Marine One on the
//     South Lawn) instead of on a pad at the side of a street.
// The Air Force Space Wing's strike ships sat on open pads that anyone could walk or drive up to: their flight line
// now has its own fence, a guarded entry and a sentry at each ship. The space centre's gates get guard posts with
// barriers that lift for you.
import * as THREE from 'three';

export const CAPITOL_PRECINCT = { minX: 248, maxX: 312, minZ: 768, maxZ: 832 };
export const inPrecinct = (x, z, m = 0) => x > CAPITOL_PRECINCT.minX - m && x < CAPITOL_PRECINCT.maxX + m && z > CAPITOL_PRECINCT.minZ - m && z < CAPITOL_PRECINCT.maxZ + m;
// the government helicopter's pad, on the lawn east of the Capitol (clear of its walls, the relics and the subway)
export const GOV_HELIPAD = { x: 300, z: 821 };

export function buildGuardedSites(ctx) {
  const { scene, K, colliders, groundY, makeTex, toast, fenceRect } = ctx;
  const gy = (x, z) => Math.max(0, groundY?.(x, z, 0) ?? 0);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? 0.6, metalness: o.metal ?? 0.3, emissive: o.em ?? 0, emissiveIntensity: o.ei ?? 1 });
  const steel = M(0x1d2024, { metal: 0.7, rough: 0.4 }), yellow = M(0xf2c230, { em: 0x3a2c00 }), white = M(0xeeeeee), red = M(0xc0392b);
  const box = (w, h, d, x, y, z, m, solid = false) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; scene.add(o); if (solid) colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 }); return o; };
  const cyl = (r, h, x, y, z, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12), m); o.position.set(x, y, z); o.castShadow = true; scene.add(o); return o; };
  const guards = [];

  // ---- an armed guard: a person with a rifle held across the chest
  const rifleMat = M(0x16181b, { metal: 0.6 });
  function guard(x, z, yaw, look, y) {
    const h = K.stander(x, z, yaw, { ...look, y: y ?? gy(x, z) + 0.05 });
    if (!h) return null;
    const r = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.85), rifleMat); r.add(body);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.08), rifleMat); mag.position.set(0, -0.12, 0.05); r.add(mag);
    r.position.set(0.05, 1.15, 0.28); r.rotation.set(0.15, 0.75, 0); h.root.add(r);
    guards.push(h); return h;
  }
  function patrol(pts, look, y) {
    const a = K.walker(pts, { ...look, speed: 1.1, y });
    if (a?.h) { const r = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.85), rifleMat); r.add(b); r.position.set(0.05, 1.15, 0.28); r.rotation.set(0.15, 0.75, 0); a.h.root.add(r); guards.push(a.h); }
    return a;
  }
  const police = { outfit: 0x1c2541, pants: 0x161c30, hair: 0x111111 };
  const soldier = { outfit: 0x4b5320, pants: 0x3b3f2a, hair: 0x111111 };

  // ---- a guard booth (solid), with a window band and a light on top
  function booth(x, z, yaw, label) {
    const y = gy(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = yaw; scene.add(g);
    const add = (w, h, d, px, py, pz, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(px, py, pz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    add(2.4, 1.1, 2.4, 0, 0.55, 0, M(0xd8d4c8, { metal: 0 }));
    add(2.42, 1.1, 2.42, 0, 1.65, 0, M(0x2c4a63, { metal: 0.6, rough: 0.15 }));
    add(2.8, 0.25, 2.8, 0, 2.33, 0, M(0x2b2e33));
    const lamp = add(0.3, 0.2, 0.3, 0, 2.56, 0, M(0xffe9a8, { em: 0xffd25a, ei: 1.2 }));
    const s = K.sign(label, null, 2.3, '#1c2541', '#ffffff', 'sans-serif'); s.position.set(0, 2.05, -1.22); s.rotation.y = Math.PI; g.add(s);
    colliders.push({ minX: x - 1.3, maxX: x + 1.3, minZ: z - 1.3, maxZ: z + 1.3 });
    return lamp;
  }
  // ---- a row of bollards across an opening (a person fits between them, a car doesn't)
  // (they're rising bollards: they sink into the road for the President's motorcade, and come up again behind it)
  const rows = [];
  function bollards(x0, z0, x1, z1) {
    const len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 1.55)), row = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, posts: [], down: 0, cols: [] };
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n, y = gy(x, z);
      const a = cyl(0.18, 1.0, x, y + 0.5, z, steel), b = cyl(0.185, 0.1, x, y + 0.82, z, yellow);
      const c = { circleX: x, circleZ: z, circleRadius: 0.2, minX: x - 0.2, maxX: x + 0.2, minZ: z - 0.2, maxZ: z + 0.2 }; colliders.push(c);
      row.posts.push([a, a.position.y], [b, b.position.y]); row.cols.push(c);
    }
    rows.push(row); return row;
  }
  // ---- a tall steel railing (see-through bars, solid: a car can't break it)
  const barTex = makeTex(256, 256, g => { g.clearRect(0, 0, 256, 256); g.fillStyle = '#16181b'; for (let x = 6; x < 256; x += 32) { g.fillRect(x, 10, 6, 246); g.beginPath(); g.moveTo(x - 4, 14); g.lineTo(x + 3, 0); g.lineTo(x + 10, 14); g.fill(); } g.fillRect(0, 24, 256, 7); g.fillRect(0, 226, 256, 7); });
  barTex.wrapS = THREE.RepeatWrapping;
  function railing(x0, z0, x1, z1, h = 3.2) {
    const len = Math.hypot(x1 - x0, z1 - z0); if (len < 0.3) return;
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, y = gy(mx, mz), alongX = Math.abs(x1 - x0) > 0.1;
    const t = barTex.clone(); t.needsUpdate = true; t.repeat.set(len / 2, 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, metalness: 0.5, roughness: 0.5 }));
    m.position.set(mx, y + h / 2, mz); if (!alongX) m.rotation.y = Math.PI / 2; m.castShadow = true; scene.add(m);
    for (let d = 0; d <= len + 1e-6; d += len / Math.max(1, Math.ceil(len / 3))) { const px = x0 + (x1 - x0) * d / len, pz = z0 + (z1 - z0) * d / len; box(0.22, h + 0.3, 0.22, px, y + (h + 0.3) / 2, pz, steel); cyl(0.16, 0.12, px, y + h + 0.36, pz, yellow); }
    box(alongX ? len : 0.08, 0.08, alongX ? 0.08 : len, mx, y + 0.25, mz, steel);
    colliders.push({ minX: Math.min(x0, x1) - 0.15, maxX: Math.max(x0, x1) + 0.15, minZ: Math.min(z0, z1) - 0.15, maxZ: Math.max(z0, z1) + 0.15 });
  }
  // ---- a barrier arm that lifts when you come up to it (no collider: it's the bollards/fence that stop cars)
  const arms = [];
  function barrierArm(px, pz, len, yaw) {
    const y = gy(px, pz), g = new THREE.Group(); g.position.set(px, y, pz); g.rotation.y = yaw; scene.add(g);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.1, 0.4), M(0x3a3f45)); post.position.y = 0.55; g.add(post);
    const pivot = new THREE.Group(); pivot.position.y = 1.0; g.add(pivot);
    for (let i = 0; i < Math.ceil(len / 0.8); i++) { const seg = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.8, len - i * 0.8), 0.12, 0.12), i % 2 ? red : white); seg.position.x = i * 0.8 + Math.min(0.8, len - i * 0.8) / 2; pivot.add(seg); }
    arms.push({ pivot, x: px + Math.cos(yaw) * len / 2, z: pz - Math.sin(yaw) * len / 2, open: 0 });
  }
  const say = (who, line) => () => toast(`${who}: "${line}"`);

  // =================================================== the Capitol precinct
  {
    const P = CAPITOL_PRECINCT, gates = [
      { side: 'n', a: [272, P.minZ], b: [288, P.minZ] }, { side: 's', a: [272, P.maxZ], b: [288, P.maxZ] },
      { side: 'w', a: [P.minX, 792], b: [P.minX, 808] }, { side: 'e', a: [P.maxX, 792], b: [P.maxX, 808] },
    ];
    // the railing, along the outer kerbs, open only where the four streets came in
    railing(P.minX, P.minZ, 272, P.minZ); railing(288, P.minZ, P.maxX, P.minZ);
    // (the National Museum sticks out past the west kerb, x 243-265, z 812-828: the railing steps out round it so the
    // museum is inside the precinct and nothing cuts through it)
    railing(242.5, P.maxZ, 272, P.maxZ); railing(288, P.maxZ, P.maxX, P.maxZ);
    railing(P.minX, P.minZ, P.minX, 792); railing(P.minX, 808, P.minX, 811.5); railing(P.minX, 811.5, 242.5, 811.5); railing(242.5, 811.5, 242.5, P.maxZ);
    railing(P.maxX, P.minZ, P.maxX, 792); railing(P.maxX, 808, P.maxX, P.maxZ);
    // the streets inside, paved over as a plaza (laid over the old road and its markings)
    const paveTex = makeTex(256, 256, g => { g.fillStyle = '#cfc7b4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b3aa95'; g.lineWidth = 3; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } });
    paveTex.wrapS = paveTex.wrapT = THREE.RepeatWrapping;
    for (const [x0, x1, z0, z1] of [[272, 288, P.minZ, P.maxZ], [P.minX, 272, 792, 808], [288, P.maxX, 792, 808]]) {
      const t = paveTex.clone(); t.needsUpdate = true; t.repeat.set((x1 - x0) / 4, (z1 - z0) / 4);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
      m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, gy((x0 + x1) / 2, (z0 + z1) / 2) + 0.035, (z0 + z1) / 2); m.receiveShadow = true; scene.add(m);
    }
    for (const gt of gates) {
      const [ax, az] = gt.a, [bx, bz] = gt.b, ns = gt.side === 'n' || gt.side === 's', inward = gt.side === 'n' || gt.side === 'w' ? 1 : -1;
      bollards(ax, az, bx, bz);
      // the booth just inside, at one side of the opening; two officers at the line
      const bxp = ns ? ax + 1.6 : ax + inward * 3.2, bzp = ns ? az + inward * 3.2 : az + 1.6;
      const yawOut = ns ? (inward > 0 ? Math.PI : 0) : (inward > 0 ? -Math.PI / 2 : Math.PI / 2);
      booth(bxp, bzp, yawOut + Math.PI, 'SECURITY');
      for (const f of [0.08, 0.92]) guard(ns ? ax + (bx - ax) * f : ax + inward * 1.4, ns ? az + inward * 1.4 : az + (bz - az) * f, yawOut, police);
      // a sign facing the street outside
      const s = K.sign('SECURITY PERIMETER', 'No vehicles · pedestrians only', 6, '#1c2541', '#ffffff', 'sans-serif');
      const sx = ns ? ax - 1.2 : ax - inward * 0.6, sz = ns ? az - inward * 0.6 : az - 1.2, sy = gy(sx, sz);
      box(0.12, 2.6, 0.12, sx, sy + 1.3, sz, steel);
      s.position.set(sx, sy + 2.9, sz); s.rotation.y = yawOut; scene.add(s);
      K.spot((ax + bx) / 2, (az + bz) / 2, 4.5, 'Talk to the security officer', say('Security officer', 'Capitol security perimeter. Vehicles stopped at the bollards; you can walk through. The streets round the Capitol are closed to traffic, the way the road in front of the White House has been since 1995: a vehicle bomb can\'t get close if no vehicle can.'));
    }
    // the north gate is also the vehicle checkpoint for officials' cars: a barrier in front of the bollards
    barrierArm(272, P.minZ - 3, 16, 0);
    // officers on the Capitol's steps, and two on patrol round the plaza
    const cx = 280, stepsZ = 787.5, sy = gy(cx, stepsZ) + 0.05;
    for (const dx of [-6, 6]) guard(cx + dx, stepsZ, Math.PI, police, sy);
    K.spot(cx, stepsZ - 1, 4, 'Talk to the officer on the steps', say('Officer', 'The Capitol is protected round the clock. Fence, bollards, armed officers, and no traffic: the same layers real capitals use.'));
    patrol([[294, 796], [308, 796], [308, 804], [294, 804]], police, gy(301, 800) + 0.05);
    patrol([[252, 796], [266, 796], [266, 804], [252, 804]], police, gy(259, 800) + 0.05);
    // two officers at the government helicopter's pad on the lawn
    for (const [dx, dz] of [[7.6, 0], [0, 7.6]]) guard(GOV_HELIPAD.x + dx, GOV_HELIPAD.z + dz, Math.atan2(-dx, -dz) + Math.PI, police);
  }

  // =================================================== the Space Wing flight line (Eastern Command)
  if (fenceRect) {
    const x0 = 1281, x1 = 1369, z0 = -68, z1 = -42, gx = 1340;
    fenceRect(x0, x1, z0, z1, { h: 3, gate: { side: 'z1', from: gx - 3, to: gx + 3 } });
    booth(gx + 5.5, z1 + 2.5, Math.PI, 'FLIGHT LINE');
    for (const dx of [-2, 2]) guard(gx + dx, z1 + 1.5, 0, soldier);
    barrierArm(gx - 3, z1 + 0.8, 6, 0);
    // a sentry by each strike ship, and one walking the fence inside
    for (const px of [1295, 1325, 1355]) guard(px + 10.5, -55, -Math.PI / 2, soldier);
    patrol([[x0 + 2, z1 - 2], [x1 - 2, z1 - 2], [x1 - 2, z0 + 2], [x0 + 2, z0 + 2]], soldier);
    const s = K.sign('RESTRICTED · FLIGHT LINE', 'Air Force Space Wing · authorised personnel', 7, '#1d2a1d', '#e8d38a', 'sans-serif');
    s.position.set(gx - 8, 3.4, z1 + 0.2); s.rotation.y = 0; scene.add(s); box(0.12, 3.4, 0.12, gx - 8, 1.7, z1 + 0.1, steel);
    K.spot(gx, z1 + 2, 4.5, 'Talk to the sentry', say('Sentry', 'Flight line. The strike ships are guarded day and night. Walk in if you must look; touch one and the whole base comes after you.'));
  }

  // =================================================== the space centre's gates (world coordinates)
  {
    // the main gate (west side, x 658, z 835-851): a guard post, a barrier that lifts, two guards
    booth(654.5, 832, Math.PI / 2, 'SPACE CENTRE');
    barrierArm(657, 835, 16, -Math.PI / 2);
    for (const dz of [-1.5, 17.5]) guard(656, 835 + dz, -Math.PI / 2, { outfit: 0x2f3b4c, pants: 0x1f2630, hair: 0x111111 });
    K.spot(655, 843, 5, 'Talk to the gate guard', say('Gate guard', 'Space centre. The barrier lifts for you; the launch pad has its own fence and its own guards.'));
    // the launch pad's fence gate (z 716, x 770-786)
    booth(791, 719, Math.PI, 'LAUNCH PAD');
    for (const dx of [2, 14]) guard(770 + dx, 717.5, 0, { outfit: 0x2f3b4c, pants: 0x1f2630, hair: 0x111111 });
    barrierArm(770, 717, 16, 0);
  }

  // cleared: the vehicles the gates open for (the President's motorcade, while it's driving)
  function update(dt, p, cleared = []) {
    const near = (x, z, r) => cleared.some(q => Math.hypot(q.x - x, q.z - z) < r);
    for (const a of arms) { const open = Math.hypot(p.x - a.x, p.z - a.z) < 14 || near(a.x, a.z, 26); a.open += ((open ? 1 : 0) - a.open) * Math.min(1, dt * 2.5); a.pivot.rotation.z = a.open * 1.35; }
    for (const r of rows) {
      const want = near(r.x, r.z, 24) ? 1 : 0; if (want === r.down && (want === 0 || want === 1) && r.settled === want) continue;
      r.down += (want - r.down) * Math.min(1, dt * 3); if (Math.abs(want - r.down) < 0.01) { r.down = want; r.settled = want; } else r.settled = null;
      for (const [m, y] of r.posts) m.position.y = y - r.down * 1.02;
      const blocking = r.down < 0.5;
      for (const c of r.cols) { const i = colliders.indexOf(c); if (blocking && i < 0) colliders.push(c); else if (!blocking && i >= 0) colliders.splice(i, 1); }
    }
  }
  return { update, guards, inPrecinct };
}
