// THE PRESIDENTIAL RESIDENCE: the home of the President of A.T. (government.js), not an office.
//
// It stands on a rocky outcrop south of the Capital: a plateau of rock 3 m above the land, ringed by crags and
// boulders, reached by one guarded drive that climbs up from the road. A security fence runs round the top; soldiers
// patrol inside it and guard the gate, the front door and the stairs.
//
// The house is far bigger than the mansions (80 x 44 m against their 50 x 30), two tall storeys of white stone with a
// columned portico:
//   ground floor (the state rooms): the entrance hall with the grand staircase, the State Dining Room (a table for 24),
//     the Reception Hall, the kitchen with its cooks, the staff hall where the butlers wait, and the security office.
//   upper floor (the private quarters, guarded): the President's suite, the family lounge and the President's study.
//   underground, 14 m below (where the most important rooms are, safe from anything): the bunker, reached by the
//     secure lift in the security office: the Situation Room, communications, the President's safe quarters, the
//     mess, a medical bay, the armoury and the generators.
// The cooks, butlers, drivers (by the motorcade in the motor pool) and soldiers all work here. The private quarters and
// the bunker are for the President only (and the admin); the guards turn anyone else back.
import * as THREE from 'three';

export const RES = { PX0: 500, PX1: 700, PZ0: 935, PZ1: 1040, PY: 3, X: 600, Z: 997, HW: 40, HD: 22, FH: 6, DRIVE_X: 600, ROAD_Z: 845, RAMP_Z0: 915 };
const U = RES.PY + RES.FH, BY = RES.PY - 14, BH = 4.5;   // the upper floor, the bunker floor and its height
const HX0 = RES.X - RES.HW, HX1 = RES.X + RES.HW, HZ0 = RES.Z - RES.HD, HZ1 = RES.Z + RES.HD;
const STAIR = { x0: 597, x1: 603, z0: 985, z1: 999 };   // the grand staircase: from the hall floor (z0) up to the landing (z1)
const BUNKER = { x0: 565, x1: 635, z0: 977, z1: 1017 };
const LIFT_UP = { x: 630, z: 1012 }, LIFT_DOWN = { x: 628, z: 988 };

// where you stand (or a car drives) on the residence's land; null if it's not this place
export function residenceGround(x, z, bodyY = 0) {
  const { PX0, PX1, PZ0, PZ1, PY, DRIVE_X, RAMP_Z0 } = RES;
  if (Math.abs(x - DRIVE_X) <= 4.2 && z >= RAMP_Z0 && z < PZ0) return 0.15 + (z - RAMP_Z0) / (PZ0 - RAMP_Z0) * (PY - 0.15);   // the drive climbing the rock
  if (x < PX0 || x > PX1 || z < PZ0 || z > PZ1) return null;
  if (bodyY < PY - 5 && x >= BUNKER.x0 && x <= BUNKER.x1 && z >= BUNKER.z0 && z <= BUNKER.z1) return BY;   // the bunker, far below
  if (x >= HX0 && x <= HX1 && z >= HZ0 && z <= HZ1) {
    if (x >= STAIR.x0 && x <= STAIR.x1 && z >= STAIR.z0 && z <= STAIR.z1 && bodyY > PY - 1 && bodyY < U + 1) return PY + (z - STAIR.z0) / (STAIR.z1 - STAIR.z0) * RES.FH;
    if (bodyY >= U - 1.2) return U;
  }
  return PY;
}

export function buildPresidentialResidence(ctx) {
  // ctx: { scene, K (leisure-kit), makeTex, toast, doors (room-doors), interactables, sitSpots, colliders, camBlockers,
  //        planeBlocks, makeVehicle, teleport(x, y, z, yaw), allowed(), presidentName(), playerIsPresident(), destinations, tag }
  const { K, toast } = ctx, { PX0, PX1, PZ0, PZ1, PY, FH } = RES;
  const root = new THREE.Group(); root.name = 'Presidential Residence'; ctx.scene.add(root);
  const { mat, B, C, S, sign, place } = K;
  const at = y => () => y;   // a collider that only counts on that storey
  const solidAt = (y, x0, x1, z0, z1) => { const c = { minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minZ: Math.min(z0, z1), maxZ: Math.max(z0, z1), baseYAt: at(y) }; ctx.colliders.push(c); return c; };
  const spotAt = (y, x, z, r, label, action) => { const it = K.spot(x, z, r, label, action); it.pos.y = y; return it; };
  const tag = (kind, mat3, name, x, z) => ctx.tag?.('BLD', kind, mat3, name, x, z);

  // ---------------- the rock ----------------
  const rockM = mat(0x7a7064, { rough: 1 }), rockD = mat(0x5f574e, { rough: 1 }), rockL = mat(0x8f857a, { rough: 1 });
  B(root, PX1 - PX0, PY, PZ1 - PZ0, (PX0 + PX1) / 2, PY / 2, (PZ0 + PZ1) / 2, rockM);
  // crags and boulders all round the edge, half buried in the cliff, and a few out on the land
  const rockGeo = new THREE.DodecahedronGeometry(1, 0); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rock = (x, y, z, s, m = rockM) => { const r = new THREE.Mesh(rockGeo, m); r.position.set(x, y, z); r.scale.set(s * (0.8 + rnd() * 0.6), s * (0.6 + rnd() * 0.7), s * (0.8 + rnd() * 0.6)); r.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); r.castShadow = r.receiveShadow = true; root.add(r); return r; };
  for (let x = PX0; x <= PX1; x += 5.5) for (const z of [PZ0, PZ1]) { if (z === PZ0 && Math.abs(x - RES.DRIVE_X) < 9) continue; rock(x + rnd() * 3, 1 + rnd() * 1.6, z + (z === PZ0 ? -1 : 1) * (0.6 + rnd() * 1.4), 2 + rnd() * 1.8, rnd() < 0.5 ? rockM : rockD); }
  for (let z = PZ0; z <= PZ1; z += 5.5) for (const x of [PX0, PX1]) rock(x + (x === PX0 ? -1 : 1) * (0.6 + rnd() * 1.4), 1 + rnd() * 1.6, z + rnd() * 3, 2 + rnd() * 1.8, rnd() < 0.5 ? rockM : rockD);
  for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, d = 8 + rnd() * 22; const x = Math.max(482, Math.min(718, (PX0 + PX1) / 2 + Math.cos(a) * (110 + d))), z = (PZ0 + PZ1) / 2 + Math.sin(a) * (58 + d * 0.5); if (z < 918 || z > 1046 || (Math.abs(x - RES.DRIVE_X) < 8 && z < PZ0)) continue; rock(x, 0.4, z, 0.8 + rnd() * 1.6, rockL); }
  for (const [x, z] of [[508, 944], [692, 944], [508, 1032], [692, 1032], [520, 1036], [680, 1036]]) rock(x, PY + 0.8, z, 2.4 + rnd(), rockD);   // crags on the top's corners
  // nobody walks or drives into the cliff from below, or off it from above (the drive is the only way up)
  solidAt(0, PX0 - 0.4, PX0, PZ0, PZ1); solidAt(0, PX1, PX1 + 0.4, PZ0, PZ1); solidAt(0, PX0, PX1, PZ1, PZ1 + 0.4);
  solidAt(0, PX0, RES.DRIVE_X - 4.2, PZ0 - 0.4, PZ0); solidAt(0, RES.DRIVE_X + 4.2, PX1, PZ0 - 0.4, PZ0);
  // the drive: from the road up the rock, between rock walls
  const tarmac = mat(0x2f3438, { rough: 0.9 });
  B(root, 8.4, 0.06, RES.RAMP_Z0 - RES.ROAD_Z, RES.DRIVE_X, 0.04, (RES.ROAD_Z + RES.RAMP_Z0) / 2, tarmac, false);
  { const L = PZ0 - RES.RAMP_Z0, len = Math.hypot(L, PY), ramp = B(root, 8.4, 0.3, len, RES.DRIVE_X, PY / 2, (RES.RAMP_Z0 + PZ0) / 2, tarmac); ramp.rotation.x = -Math.atan2(PY, L); ramp.userData.walkable = true; }
  for (const sd of [-1, 1]) { const w = B(root, 1.2, PY + 1, PZ0 - RES.RAMP_Z0, RES.DRIVE_X + sd * 4.8, (PY + 1) / 2 - 0.5, (RES.RAMP_Z0 + PZ0) / 2, rockD); solidAt(0, RES.DRIVE_X + sd * 4.8 - 0.6, RES.DRIVE_X + sd * 4.8 + 0.6, RES.RAMP_Z0, PZ0); void w; }
  // the top: lawn, the drive on to a forecourt with a fountain, and the flag
  const lawn = mat(0x5d8a3e, { rough: 1 }), paving = mat(0xd9d2c2, { rough: 0.8 });
  B(root, PX1 - PX0 - 1, 0.04, PZ1 - PZ0 - 1, (PX0 + PX1) / 2, PY + 0.02, (PZ0 + PZ1) / 2, lawn, false);
  B(root, 8.4, 0.05, 946 - PZ0, RES.DRIVE_X, PY + 0.05, (PZ0 + 946) / 2, tarmac, false);
  B(root, 70, 0.05, HZ0 - 946, RES.X, PY + 0.06, (946 + HZ0) / 2, paving, false);
  C(root, 4.5, 4.8, 0.7, RES.X, PY + 0.4, 958, mat(0xe7e1d4)); C(root, 4.1, 4.1, 0.1, RES.X, PY + 0.72, 958, mat(0x3f8fc0, { rough: 0.1, metal: 0.3 })); C(root, 0.5, 0.7, 2.6, RES.X, PY + 1.6, 958, mat(0xe7e1d4));
  ctx.colliders.push({ circleX: RES.X, circleZ: 958, circleRadius: 4.8, minX: RES.X - 4.8, maxX: RES.X + 4.8, minZ: 953.2, maxZ: 962.8, baseYAt: at(PY) });
  C(root, 0.12, 0.15, 14, RES.X - 22, PY + 7, 952, mat(0xdddddd, { metal: 0.6 }));
  { const flag = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), mat(0x1d3f8f, { side: THREE.DoubleSide })); flag.position.set(RES.X - 20, PY + 12.6, 952); root.add(flag); }
  // the security fence round the top, with the gate where the drive arrives
  const fenceM = mat(0x23302a, { metal: 0.4, rough: 0.5 });
  const fence = (x0, x1, z0, z1) => { const w = Math.max(0.15, x1 - x0), d = Math.max(0.15, z1 - z0); B(root, w, 2.8, d, (x0 + x1) / 2, PY + 1.4, (z0 + z1) / 2, fenceM); solidAt(PY, x0 - 0.1, x1 + 0.1, z0 - 0.1, z1 + 0.1); };
  fence(PX0 + 1, RES.DRIVE_X - 6, PZ0 + 1, PZ0 + 1); fence(RES.DRIVE_X + 6, PX1 - 1, PZ0 + 1, PZ0 + 1); fence(PX0 + 1, PX1 - 1, PZ1 - 1, PZ1 - 1); fence(PX0 + 1, PX0 + 1, PZ0 + 1, PZ1 - 1); fence(PX1 - 1, PX1 - 1, PZ0 + 1, PZ1 - 1);
  for (const sd of [-1, 1]) { B(root, 3, 3.6, 3, RES.DRIVE_X + sd * 7.8, PY + 1.8, PZ0 + 2.5, mat(0xe7e1d4)); solidAt(PY, RES.DRIVE_X + sd * 7.8 - 1.5, RES.DRIVE_X + sd * 7.8 + 1.5, PZ0 + 1, PZ0 + 4); }   // the guard posts
  // the name, beside the foot of the drive (on two posts), read from the road
  { const sx = RES.DRIVE_X + 12; place(sign('PRESIDENTIAL RESIDENCE', 'The Home of the President of A.T.', 10, '#0d1f3c', '#e8c766'), sx, 2.6, RES.RAMP_Z0 - 4, Math.PI); for (const d of [-4.6, 4.6]) C(root, 0.12, 0.12, 2.6, sx + d, 1.3, RES.RAMP_Z0 - 4, mat(0x2a2f36)); }

  // ---------------- the house ----------------
  const stone = mat(0xf2eee6, { rough: 0.85 }), trim = mat(0xd8d0bf), roofM = mat(0x3c4650), glassM = mat(0x2c4a63, { rough: 0.1, metal: 0.4 });
  const marble = mat(0xf4f1ea, { rough: 0.25 }), carpet = mat(0x7a1e2a, { rough: 1 }), wood = mat(0x6b4a2f, { rough: 0.6 }), gold = mat(0xd4af37, { metal: 0.8, rough: 0.3 });
  const glow = mat(0xffffff, { emissive: 0xfff1d6, ei: 1.3 });
  // walls on a storey: a straight run with doorway gaps; solid on that storey only
  const wallX = (y, h, z, x0, x1, gaps = [], m = stone) => { let a = x0; for (const [g0, g1] of [...gaps, [x1, x1]]) { if (g0 - a > 0.05) { const w = B(root, g0 - a, h, 0.35, (a + g0) / 2, y + h / 2, z, m); ctx.camBlockers?.push(w); solidAt(y, a, g0, z - 0.18, z + 0.18); } a = g1; } };
  const wallZ = (y, h, x, z0, z1, gaps = [], m = stone) => { let a = z0; for (const [g0, g1] of [...gaps, [z1, z1]]) { if (g0 - a > 0.05) { const w = B(root, 0.35, h, g0 - a, x, y + h / 2, (a + g0) / 2, m); ctx.camBlockers?.push(w); solidAt(y, x - 0.18, x + 0.18, a, g0); } a = g1; } };
  // floors and ceilings
  B(root, HX1 - HX0, 0.12, HZ1 - HZ0, RES.X, PY + 0.06, RES.Z, marble, false);
  const upper = [[HX0, STAIR.x0, HZ0, HZ1], [STAIR.x1, HX1, HZ0, HZ1], [STAIR.x0, STAIR.x1, HZ0, STAIR.z0], [STAIR.x0, STAIR.x1, STAIR.z1, HZ1]];   // (open over the staircase)
  for (const [x0, x1, z0, z1] of upper) { B(root, x1 - x0, 0.4, z1 - z0, (x0 + x1) / 2, U - 0.2, (z0 + z1) / 2, trim, false); B(root, x1 - x0, 0.04, z1 - z0, (x0 + x1) / 2, U + 0.02, (z0 + z1) / 2, carpet, false); }
  const roof = B(root, HX1 - HX0 + 2, 0.6, HZ1 - HZ0 + 2, RES.X, U + FH + 0.3, RES.Z, roofM); ctx.camBlockers?.push(roof);
  ctx.planeBlocks?.push({ minX: HX0, maxX: HX1, minZ: HZ0, maxZ: HZ1, top: U + FH + 2 });
  for (const y of [PY + FH - 0.06, U + FH - 0.06]) for (let x = HX0 + 6; x < HX1 - 3; x += 10) for (let z = HZ0 + 5; z < HZ1 - 3; z += 8) B(root, 3, 0.06, 0.9, x, y, z, glow, false);   // ceiling lights
  // the outside walls: the front door in the middle, a service door at the back, the motor pool door on the east side
  for (const [y, front, back, east] of [[PY, [[598, 602]], [[575, 578]], [[1000, 1003]]], [U, [], [], []]]) { wallX(y, FH, HZ0, HX0, HX1, front); wallX(y, FH, HZ1, HX0, HX1, back); wallZ(y, FH, HX0, HZ0, HZ1); wallZ(y, FH, HX1, HZ0, HZ1, east); }
  // tall windows all round, both storeys, and a cornice
  for (const y of [PY + 3.2, U + 3.1]) { for (let x = HX0 + 4; x < HX1 - 2; x += 6) { if (y < U && Math.abs(x - RES.X) < 6) continue; for (const z of [HZ0 - 0.2, HZ1 + 0.2]) B(root, 2, 3.2, 0.1, x, y, z, glassM, false); } for (let z = HZ0 + 4; z < HZ1 - 2; z += 6) for (const x of [HX0 - 0.2, HX1 + 0.2]) B(root, 0.1, 3.2, 2, x, y, z, glassM, false); }
  B(root, HX1 - HX0 + 1.4, 0.6, HZ1 - HZ0 + 1.4, RES.X, U - 0.1, RES.Z, trim); B(root, HX1 - HX0 + 1.4, 0.9, HZ1 - HZ0 + 1.4, RES.X, U + FH + 1, RES.Z, trim);
  // the portico: eight columns, a pediment and steps
  for (let i = 0; i < 8; i++) { const x = RES.X - 17.5 + i * 5; C(root, 0.6, 0.7, FH * 2, x, PY + FH, HZ0 - 5, stone, 18); ctx.colliders.push({ circleX: x, circleZ: HZ0 - 5, circleRadius: 0.7, minX: x - 0.7, maxX: x + 0.7, minZ: HZ0 - 5.7, maxZ: HZ0 - 4.3, baseYAt: at(PY) }); }
  B(root, 40, 1, 7, RES.X, PY + FH * 2 + 0.5, HZ0 - 3.5, trim);
  { // the pediment: a low triangle of stone over the columns
    const sh = new THREE.Shape(); sh.moveTo(-20.5, 0); sh.lineTo(20.5, 0); sh.lineTo(0, 3.4); sh.closePath();
    const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 6.6, bevelEnabled: false }), stone); ped.position.set(RES.X, PY + FH * 2 + 1, HZ0 - 6.8); ped.castShadow = true; root.add(ped); }
  for (let k = 0; k < 3; k++) B(root, 30 - k * 2, 0.15, 2 - k * 0.5, RES.X, PY + 0.07 + k * 0.15, HZ0 - 8 - k * 0.5 + 1.5, stone, false);
  place(sign('THE PRESIDENTIAL RESIDENCE', null, 14, '#f2eee6', '#1d2b44'), RES.X, PY + FH * 2 + 0.5, HZ0 - 7.1, Math.PI);
  ctx.doors?.add({ a: [598, HZ0], b: [602, HZ0], y: PY, h: 4, color: 0x2b1d14 });   // the front doors (E opens them)
  ctx.doors?.add({ a: [575, HZ1], b: [578, HZ1], y: PY, h: 2.4, color: 0x6b4a2f });   // the kitchen's back door
  ctx.doors?.add({ a: [HX1, 1000], b: [HX1, 1003], y: PY, h: 2.6, color: 0x3a3f45 });   // to the motor pool

  // ---- ground floor: the state rooms ----
  const Y = PY;
  wallZ(Y, FH, 590, HZ0, 999, [[983, 987]]); wallZ(Y, FH, 610, HZ0, 999, [[983, 987]]);   // the hall's sides, doors to the dining room and the reception hall
  wallX(Y, FH, 999, HX0, HX1, [[568, 571], [604, 608], [628, 631]]);   // the state rooms / service rooms line
  wallZ(Y, FH, 586, 999, HZ1, [[1005, 1008]]); wallZ(Y, FH, 614, 999, HZ1, [[1005, 1008]]);
  // the entrance hall and the grand staircase (a red runner, gold rails)
  B(root, 19, 0.03, 23, RES.X, Y + 0.13, 987, mat(0xe8e2d4, { rough: 0.2 }), false);
  { const L = STAIR.z1 - STAIR.z0, len = Math.hypot(L, FH), st = B(root, STAIR.x1 - STAIR.x0, 0.35, len, RES.X, Y + FH / 2, (STAIR.z0 + STAIR.z1) / 2, carpet); st.rotation.x = -Math.atan2(FH, L); st.userData.walkable = true;
    for (const x of [STAIR.x0, STAIR.x1]) { const r = B(root, 0.12, 0.12, len, x, Y + FH / 2 + 1, (STAIR.z0 + STAIR.z1) / 2, gold); r.rotation.x = st.rotation.x; r.userData.walkable = true; } }
  for (const x of [STAIR.x0 - 0.2, STAIR.x1 + 0.2]) solidAt(Y, x - 0.12, x + 0.12, STAIR.z0 + 1, STAIR.z1);   // its sides (you go up the front)
  S(root, 0.7, RES.X, Y + FH - 1.1, 980, mat(0xfff3d0, { emissive: 0xffe7a8, ei: 1.6 }), 14);   // the hall chandelier
  // the State Dining Room: a table for 24
  B(root, 22, 0.12, 2.6, 575, Y + 0.95, 987, wood); solidAt(Y, 564, 586, 985.7, 988.3);
  for (let i = 0; i < 12; i++) for (const sd of [-1, 1]) { const x = 565 + i * 1.8, z = 987 + sd * 2.1; B(root, 0.6, 0.06, 0.6, x, Y + 0.5, z, mat(0x8a1f2b)); B(root, 0.6, 0.9, 0.08, x, Y + 0.95, z + sd * 0.28, wood); ctx.sitSpots.push({ x, z, yaw: sd < 0 ? 0 : Math.PI, seatY: Y + 0.55, label: 'Sit at the State Dining table' }); }
  for (const x of [569, 581]) S(root, 0.9, x, Y + FH - 1.3, 987, mat(0xfff3d0, { emissive: 0xffe7a8, ei: 1.4 }), 12);
  B(root, 28, 4, 0.1, 575, Y + 3, HZ0 + 0.25, mat(0x8a1f2b, { rough: 1 }), false);   // curtains on the front windows
  // the Reception Hall: a sprung floor, a piano, gilt chairs round the walls
  B(root, 28, 0.03, 22, 625, Y + 0.13, 987, mat(0xb08a5a, { rough: 0.4 }), false);
  for (let i = 0; i < 9; i++) { const x = 613 + i * 3; B(root, 0.5, 0.9, 0.5, x, Y + 0.45, 997.6, gold); }
  B(root, 2.2, 1, 1.4, 636, Y + 0.5, 980, mat(0x111111, { rough: 0.2 })); solidAt(Y, 634.9, 637.1, 979.3, 980.7);
  S(root, 1.4, 625, Y + FH - 1.6, 987, mat(0xfff3d0, { emissive: 0xffe7a8, ei: 1.6 }), 14);
  // the kitchen: ranges, worktops, an island
  for (let x = 563; x < 584; x += 4) { B(root, 3.2, 0.95, 0.8, x + 1.6, Y + 0.48, HZ1 - 0.7, mat(0xc0c6cc, { metal: 0.6, rough: 0.3 })); }
  solidAt(Y, 561, 585, HZ1 - 1.2, HZ1 - 0.2);
  B(root, 8, 0.95, 2, 573, Y + 0.48, 1009, mat(0xc0c6cc, { metal: 0.6, rough: 0.3 })); solidAt(Y, 569, 577, 1008, 1010);
  // the staff hall: a long table where the butlers wait, and the bell board
  B(root, 10, 0.1, 1.6, 600, Y + 0.9, 1011, wood); solidAt(Y, 595, 605, 1010.2, 1011.8);
  B(root, 4, 1.6, 0.1, 600, Y + 2.4, HZ1 - 0.25, mat(0x3b2a1a), false);
  // the security office: screens, desks, the secure lift
  for (let i = 0; i < 4; i++) B(root, 1.6, 0.9, 0.08, 620 + i * 2, Y + 2, 999.4, mat(0x1a4a6a, { emissive: 0x2a7aa8, ei: 0.8 }), false);
  B(root, 9, 0.8, 1.2, 624, Y + 0.4, 1002, mat(0x2a2f36)); solidAt(Y, 619.5, 628.5, 1001.4, 1002.6);
  B(root, 3.2, FH, 0.3, LIFT_UP.x, Y + FH / 2, HZ1 - 0.4, mat(0x9aa3ad, { metal: 0.7, rough: 0.3 }), false);
  B(root, 2.2, 2.6, 0.1, LIFT_UP.x, Y + 1.3, HZ1 - 0.6, mat(0xb8c0c8, { metal: 0.9, rough: 0.2 }), false);
  // ---- upper floor: the private quarters ----
  wallZ(U, FH, 590, HZ0, HZ1, [[1004, 1007]]); wallZ(U, FH, 610, HZ0, HZ1, [[1004, 1007]]);
  B(root, 2, 1.1, 0.1, RES.X, U + 0.55, STAIR.z0 - 0.05, gold, false); solidAt(U, STAIR.x0, STAIR.x1, STAIR.z0 - 0.2, STAIR.z0 + 0.1);   // a rail round the stairwell
  for (const x of [STAIR.x0 - 0.05, STAIR.x1 + 0.05]) { B(root, 0.1, 1.1, STAIR.z1 - STAIR.z0, x, U + 0.55, (STAIR.z0 + STAIR.z1) / 2, gold, false); solidAt(U, x - 0.12, x + 0.12, STAIR.z0, STAIR.z1); }
  // the President's suite: a great bed, sofas, a dressing room
  B(root, 3.6, 0.7, 4.2, 570, U + 0.35, 1012, mat(0xf4efe2)); B(root, 3.8, 1.6, 0.25, 570, U + 0.8, 1014.2, wood); solidAt(U, 568, 572, 1009.8, 1014.4);
  ctx.sitSpots.push({ x: 570, z: 1011, yaw: Math.PI, seatY: U + 0.75, label: "Lie down on the President's bed" });
  for (const z of [990, 995]) { B(root, 3, 0.8, 1, 575, U + 0.4, z, mat(0x2f4a6b)); ctx.sitSpots.push({ x: 575, z: z - 0.15, yaw: 0, seatY: U + 0.6, label: 'Sit on the sofa' }); }
  // the family lounge
  for (const [x, z, yaw] of [[596, 1012, Math.PI], [604, 1012, Math.PI]]) { B(root, 3, 0.8, 1, x, U + 0.4, z, mat(0x6b5a3a)); ctx.sitSpots.push({ x, z: z - 0.2, yaw, seatY: U + 0.6, label: 'Sit in the family lounge' }); }
  B(root, 4, 2.2, 0.1, RES.X, U + 2, HZ1 - 0.3, mat(0x111111, { emissive: 0x1a2a44, ei: 0.4 }), false);
  // the President's study: a desk, the flags, bookshelves
  B(root, 3.4, 0.9, 1.6, 628, U + 0.45, 1006, wood); solidAt(U, 626.3, 629.7, 1005.2, 1006.8);
  for (let x = 613; x < 640; x += 3.2) B(root, 3, 3.4, 0.5, x + 1.5, U + 1.7, HZ1 - 0.4, wood, false);
  C(root, 0.04, 0.04, 2.6, 624, U + 1.3, 1009, gold); { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), mat(0x1d3f8f, { side: THREE.DoubleSide })); f.position.set(624.6, U + 2.2, 1009); root.add(f); }

  // ---------------- underground: the bunker ----------------
  const conc = mat(0x8b9096, { rough: 0.95 }), concD = mat(0x6d737a, { rough: 0.95 }), strip = mat(0xffffff, { emissive: 0xd8ecff, ei: 1.4 });
  B(root, BUNKER.x1 - BUNKER.x0, 0.2, BUNKER.z1 - BUNKER.z0, RES.X, BY - 0.1, (BUNKER.z0 + BUNKER.z1) / 2, concD, false);
  B(root, BUNKER.x1 - BUNKER.x0, 0.4, BUNKER.z1 - BUNKER.z0, RES.X, BY + BH + 0.2, (BUNKER.z0 + BUNKER.z1) / 2, conc, false);
  for (let x = BUNKER.x0 + 4; x < BUNKER.x1; x += 8) B(root, 0.3, 0.05, BUNKER.z1 - BUNKER.z0 - 2, x, BY + BH - 0.05, (BUNKER.z0 + BUNKER.z1) / 2, strip, false);
  const bwX = (z, x0, x1, gaps) => wallX(BY, BH, z, x0, x1, gaps, conc), bwZ = (x, z0, z1, gaps) => wallZ(BY, BH, x, z0, z1, gaps, conc);
  bwX(BUNKER.z0, BUNKER.x0, BUNKER.x1); bwX(BUNKER.z1, BUNKER.x0, BUNKER.x1); bwZ(BUNKER.x0, BUNKER.z0, BUNKER.z1); bwZ(BUNKER.x1, BUNKER.z0, BUNKER.z1);
  // a corridor through the middle (z 995-999), rooms either side, each with its doorway
  bwX(995, BUNKER.x0, BUNKER.x1, [[570, 573], [588, 592], [610, 613], [624, 628]]);
  bwX(999, BUNKER.x0, BUNKER.x1, [[576, 579], [597, 600], [612, 615], [625, 628]]);
  bwZ(575, BUNKER.z0, 995); bwZ(605, BUNKER.z0, 995); bwZ(620, BUNKER.z0, 995);
  bwZ(590, 999, BUNKER.z1); bwZ(608, 999, BUNKER.z1); bwZ(620, 999, BUNKER.z1);
  const label = (text, x, z, ry = 0) => place(sign(text, null, 5, '#1b2733', '#e8eef4', 'system-ui, sans-serif'), x, BY + 3.4, z, ry);
  label('MEDICAL', 570, 994.7, Math.PI); label('SITUATION ROOM', 590, 994.7, Math.PI); label('COMMUNICATIONS', 612.5, 994.7, Math.PI); label('LIFT', 627.5, 994.7, Math.PI);
  label("PRESIDENT'S QUARTERS", 577.5, 999.3); label('MESS', 598.5, 999.3); label('ARMOURY', 613.5, 999.3); label('GENERATORS', 626.5, 999.3);
  // the Situation Room: a long table, the wall of screens
  B(root, 14, 0.12, 3, 590, BY + 0.85, 985, mat(0x2a2f36)); solidAt(BY, 583, 597, 983.5, 986.5);
  for (let i = 0; i < 7; i++) { const x = 584 + i * 2; for (const sd of [-1, 1]) ctx.sitSpots.push({ x, z: 985 + sd * 2.1, yaw: sd < 0 ? 0 : Math.PI, seatY: BY + 0.5, label: 'Sit at the Situation Room table' }); B(root, 0.6, 1, 0.6, x, BY + 0.5, 987.1, mat(0x1d2228)); B(root, 0.6, 1, 0.6, x, BY + 0.5, 982.9, mat(0x1d2228)); }
  for (let i = 0; i < 5; i++) B(root, 2.6, 1.5, 0.08, 579 + i * 2.8, BY + 2.4, BUNKER.z0 + 0.3, mat(0x0a2a4a, { emissive: [0x2a8ad8, 0x2ad88a, 0xd8a82a, 0x2a8ad8, 0xd82a2a][i], ei: 0.7 }), false);
  // communications: consoles; medical: beds
  for (let x = 607; x < 619; x += 3) { B(root, 2.4, 0.9, 1, x + 1.2, BY + 0.45, 979, mat(0x2a2f36)); B(root, 2.2, 0.8, 0.08, x + 1.2, BY + 1.5, 978.5, mat(0x0a3a2a, { emissive: 0x2ad88a, ei: 0.6 }), false); }
  solidAt(BY, 606, 619, 978.4, 979.6);
  for (const z of [981, 986, 991]) { B(root, 2.2, 0.6, 1, 569, BY + 0.3, z, mat(0xf2f2f2)); ctx.sitSpots.push({ x: 569, z, yaw: Math.PI / 2, seatY: BY + 0.65, label: 'Lie on the medical bed' }); }
  // the President's safe quarters, the mess, the armoury, the generators
  B(root, 3, 0.6, 4, 570, BY + 0.3, 1012, mat(0xe8e2d4)); solidAt(BY, 568.5, 571.5, 1010, 1014); ctx.sitSpots.push({ x: 570, z: 1011, yaw: Math.PI, seatY: BY + 0.65, label: 'Lie down in the safe quarters' });
  B(root, 3, 0.8, 1, 582, BY + 0.4, 1004, mat(0x2f4a6b)); ctx.sitSpots.push({ x: 582, z: 1003.8, yaw: 0, seatY: BY + 0.6, label: 'Sit on the sofa' });
  for (const z of [1004, 1010]) { B(root, 12, 0.08, 1.4, 599, BY + 0.85, z, mat(0x9aa3ad)); solidAt(BY, 593, 605, z - 0.7, z + 0.7); for (let x = 594; x < 605; x += 2) for (const sd of [-1, 1]) ctx.sitSpots.push({ x, z: z + sd, yaw: sd < 0 ? 0 : Math.PI, seatY: BY + 0.5, label: 'Sit in the mess' }); }
  for (let z = 1002; z < 1016; z += 3) { B(root, 0.6, 2.2, 2.4, 618.8, BY + 1.1, z + 1.2, mat(0x3b4a2a)); }
  solidAt(BY, 618.4, 619.6, 1001, 1016);
  for (let i = 0; i < 2; i++) { C(root, 1.4, 1.4, 3, 627, BY + 1.5, 1004 + i * 6, mat(0x6b7d4a, { metal: 0.4 })); ctx.colliders.push({ circleX: 627, circleZ: 1004 + i * 6, circleRadius: 1.5, minX: 625.5, maxX: 628.5, minZ: 1002.5 + i * 6, maxZ: 1005.5 + i * 6, baseYAt: at(BY) }); }
  // the lift, down here
  B(root, 3.2, BH, 0.3, LIFT_DOWN.x, BY + BH / 2, BUNKER.z0 + 0.4, mat(0x9aa3ad, { metal: 0.7, rough: 0.3 }), false);
  B(root, 2.2, 2.6, 0.1, LIFT_DOWN.x, BY + 1.3, BUNKER.z0 + 0.6, mat(0xb8c0c8, { metal: 0.9, rough: 0.2 }), false);

  // ---------------- the motor pool: the motorcade waits with its drivers ----------------
  const MP = { x0: 648, x1: 692, z0: 982, z1: 1016 };
  B(root, MP.x1 - MP.x0, 0.05, MP.z1 - MP.z0, (MP.x0 + MP.x1) / 2, PY + 0.05, (MP.z0 + MP.z1) / 2, tarmac, false);
  B(root, MP.x1 - MP.x0, 0.4, MP.z1 - MP.z0, (MP.x0 + MP.x1) / 2, PY + 4.6, (MP.z0 + MP.z1) / 2, roofM);
  for (let x = MP.x0; x <= MP.x1; x += 11) C(root, 0.25, 0.25, 4.4, x, PY + 2.2, MP.z1, trim);
  wallX(PY, 4.4, MP.z1 + 0.3, MP.x0, MP.x1);
  B(root, 8.4, 0.05, MP.z0 - 976, 672, PY + 0.05, (976 + MP.z0) / 2, tarmac, false);   // out to the forecourt drive
  B(root, 70, 0.05, 8.4, 637, PY + 0.05, 972, tarmac, false);
  const cars = [];
  for (const [i, kind, colour, style] of [[0, 'car', 0x0b0b0d, 'saloon'], [1, 'car', 0x0b0b0d, 'suv'], [2, 'car', 0x0b0b0d, 'suv'], [3, 'police', 0xffffff, null]]) {
    const v = ctx.makeVehicle?.(kind, colour, style); if (!v) continue;
    const x = MP.x0 + 6 + i * 10, z = 999; v.group.position.set(x, PY + (v.group.position.y || 0.45), z); v.group.rotation.y = Math.PI; v.ai = null; v.speed = 0; v.residenceCar = true; v.name = i === 0 ? 'Presidential limousine' : i === 3 ? 'Escort car' : 'Motorcade SUV';
    cars.push(v);
  }

  // ---------------- the people who work here ----------------
  const soldier = { outfit: 0x4b5320, pants: 0x3b3f2a, hair: 0x111111 }, butler = { outfit: 0x111111, pants: 0x111111 }, cook = { outfit: 0xf4f4f4, pants: 0x2d2d2d }, driver = { outfit: 0x1d2b44, pants: 0x1d2b44 };
  // soldiers: two at the gate, two at the door, one at the foot of the stairs, a patrol round the fence, two in the bunker
  for (const sd of [-1, 1]) K.stander(RES.DRIVE_X + sd * 4, PZ0 + 3, Math.PI, { ...soldier, y: PY + 0.05 });
  for (const sd of [-1, 1]) K.stander(RES.X + sd * 3.2, HZ0 - 2.2, Math.PI, { ...soldier, y: PY + 0.05 });
  K.stander(STAIR.x1 + 1.2, STAIR.z0 - 0.6, Math.PI, { ...soldier, y: PY + 0.05 });
  const lap = [[PX0 + 4, PZ0 + 6], [PX1 - 4, PZ0 + 6], [PX1 - 4, PZ1 - 4], [PX0 + 4, PZ1 - 4]];
  for (let i = 0; i < 4; i++) K.walker(lap, { ...soldier, speed: 1.3, t: i * 140, y: PY + 0.05 });
  K.stander(LIFT_DOWN.x - 2.5, BUNKER.z0 + 2, 0, { ...soldier, y: BY + 0.05 }); K.stander(590, 997, Math.PI / 2, { ...soldier, y: BY + 0.05 });
  K.stander(LIFT_UP.x - 2.2, HZ1 - 2, Math.PI, { ...soldier, y: PY + 0.05 });   // the lift is guarded
  // the household: cooks at the ranges, butlers about the state rooms, a maid upstairs, the drivers by the cars
  for (let i = 0; i < 3; i++) K.stander(565 + i * 7, HZ1 - 1.8, Math.PI, { ...cook, task: 'cook', y: PY + 0.05 });
  K.stander(573, 1011, 0, { ...cook, task: 'cook', y: PY + 0.05 });
  K.walker([[596, 979], [588, 985], [570, 983], [570, 991], [588, 985]], { ...butler, speed: 0.9, y: PY + 0.05 });
  K.walker([[604, 979], [612, 985], [628, 983], [628, 991], [612, 985]], { ...butler, speed: 0.9, t: 20, y: PY + 0.05 });
  K.sitter(598, 1009.6, 0, PY + 0.55, { ...butler }); K.sitter(602, 1009.6, 0, PY + 0.55, { ...butler });
  K.walker([[593, 1010], [607, 1010], [607, 1000], [593, 1000]], { outfit: 0x2b2b2b, pants: 0x2b2b2b, speed: 0.8, y: U + 0.05 });
  for (const [i, v] of cars.entries()) if (i < 3) K.stander(v.group.position.x + 1.8, v.group.position.z + 2.6, Math.PI, { ...driver, y: PY + 0.05 });
  // the President (unless the President is you), at the desk in the study
  const pres = ctx.playerIsPresident?.() ? null : K.sitter(628, 1007.3, Math.PI, U + 0.55, { outfit: 0x1b2433, pants: 0x1b2433, task: 'talk' });
  spotAt(U, 628, 1004.5, 2.4, () => ctx.playerIsPresident?.() ? 'Your study' : `Speak to President ${ctx.presidentName?.() || ''}`.trim(), () => {
    if (ctx.playerIsPresident?.()) return toast('🏛 Your study. The country is waiting on your decisions.');
    toast(`🏛 President ${ctx.presidentName?.() || ''} looks up from the papers: "Thank you for coming. Mind the guards on your way out."`);
  });

  // ---------------- who may go where ----------------
  // the private quarters (the stairs) and the bunker (the secure lift) are for the President only, and the admin
  const stairGuard = { minX: STAIR.x0 - 0.3, maxX: STAIR.x1 + 0.3, minZ: STAIR.z0 - 0.3, maxZ: STAIR.z0 + 0.4, baseYAt: at(PY) }; let guardUp = false, warned = 0;
  spotAt(PY, RES.X, STAIR.z0 - 1.2, 2.2, () => ctx.allowed() ? 'Go up to the private quarters' : 'The private quarters (guarded)', () => {
    if (!ctx.allowed()) return toast('🪖 "The private quarters are for the President only. Please turn back."');
    toast('🪖 The soldier steps aside. "Go on up."');
  });
  spotAt(PY, LIFT_UP.x, LIFT_UP.z, 2.2, 'Secure lift: down to the bunker', () => {
    if (!ctx.allowed()) return toast('🪖 "Authorised people only. This lift goes down to the bunker."');
    ctx.teleport(LIFT_DOWN.x, BY + 0.05, LIFT_DOWN.z + 2, 0); toast('⬇️ The lift drops 14 m through the rock. The bunker: situation room, communications, safe quarters.');
  });
  spotAt(BY, LIFT_DOWN.x, LIFT_DOWN.z + 1, 2.2, 'Secure lift: up to the residence', () => { ctx.teleport(LIFT_UP.x, PY + 0.05, LIFT_UP.z - 2, Math.PI); toast('⬆️ Back up in the security office.'); });
  spotAt(PY, RES.DRIVE_X, PZ0 + 4, 3, 'Residence gate (soldiers)', () => toast(ctx.allowed() ? '🪖 "Welcome home." The soldiers salute.' : '🪖 "The grounds and the state rooms are open to visitors. The private quarters and the bunker are not. Stay on the paths."'));

  ctx.destinations?.push({ name: 'Presidential Residence', x: RES.DRIVE_X, z: RES.RAMP_Z0 - 4 });
  tag('GOV', 'STN.MAR', 'The Presidential Residence', RES.X, RES.Z);
  tag('GOV', 'CON.STL', 'The Presidential bunker (14 m underground)', RES.X, (BUNKER.z0 + BUNKER.z1) / 2);

  function update(dt, p) {
    K.update(dt, p);
    // the guard on the stairs: the way up is closed to anyone who isn't allowed
    const ok = ctx.allowed();
    if (!ok && !guardUp) { ctx.colliders.push(stairGuard); guardUp = true; } else if (ok && guardUp) { const i = ctx.colliders.indexOf(stairGuard); if (i >= 0) ctx.colliders.splice(i, 1); guardUp = false; }
    warned -= dt;
    if (!ok && warned <= 0 && p.y > PY - 1 && p.y < PY + 1 && p.x > STAIR.x0 - 1 && p.x < STAIR.x1 + 1 && p.z > STAIR.z0 - 1.6 && p.z < STAIR.z0 + 0.4) { warned = 6; toast('🪖 "The private quarters are for the President only."'); }
  }
  return { root, groundAt: residenceGround, update, cars, president: pres, rect: { minX: PX0, maxX: PX1, minZ: PZ0, maxZ: PZ1 } };
}
