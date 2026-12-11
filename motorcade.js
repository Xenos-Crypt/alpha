// THE PRESIDENTIAL MOTORCADE: the President doesn't drive alone.
//
// Real heads of state travel in a motorcade: police motorbikes and a police car clear the way, the President rides in
// an armoured limousine with an identical decoy limousine next to it (so nobody outside the security detail knows
// which car to go for), armed agents ride in black SUVs in front and behind, an ambulance follows, and another police
// car closes the line. Here it's nine vehicles in that order.
//
// It lives at the Presidential Residence (parked in a line on the forecourt) and drives the President to the Capitol
// and back on a schedule (every 20 minutes of real time: out, about eight minutes at the Capitol, back). The route
// is all on real roads: down the Residence's drive, west along the road at z 843, up x 540, west at z 916 to the
// Capital, down its east street (x 440), west along z 760, and in through the Capitol precinct's north gate, whose
// bollards drop and barrier lifts for it (guarded-sites.js). At the Capitol the limousines and SUVs pull up inside
// the precinct, by the steps, and the escorts stop out on the closed street; the President stands on the steps.
// While it's parked, agents in dark suits stand guard round the cars; when it drives they're in the SUVs.
//
// Which limousine the President is in changes every trip. Ask an agent and they won't say.
// If YOU are the President (or the admin), you ride: at either end, "Ride in the motorcade" puts you in the
// limousine and the whole motorcade drives you to the other end.
import * as THREE from 'three';

const CYCLE = 1200, OUT_AT = 0, BACK_AT = 600, WINDOW = 150;   // seconds (real time): leave home at 0, the Capitol at 600
const GAP = 8.5, CRUISE = 12;

// the route from the Residence's forecourt to the Capitol's ring street (x, z), corners rounded below
const MAIN = [[680, 972], [600, 972], [600, 935], [600, 915], [600, 843], [540, 843], [540, 916], [440, 916], [440, 760], [238, 760]];
const TURN = [280, 760];   // where the cars that go inside the precinct turn in, through the north gate (280, 768)

function rounded(pts, r = 6) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i], [cx, cz] = pts[i + 1];
    const l1 = Math.hypot(bx - ax, bz - az), l2 = Math.hypot(cx - bx, cz - bz), rr = Math.min(r, l1 / 2, l2 / 2);
    const p0 = [bx - (bx - ax) / l1 * rr, bz - (bz - az) / l1 * rr], p2 = [bx + (cx - bx) / l2 * rr, bz + (cz - bz) / l2 * rr];
    for (let k = 0; k <= 6; k++) { const t = k / 6, u = 1 - t; out.push([u * u * p0[0] + 2 * u * t * bx + t * t * p2[0], u * u * p0[1] + 2 * u * t * bz + t * t * p2[1]]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
// a polyline you can sample by distance
function track(pts) {
  const seg = [], len = [0];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); len.push(len[i - 1] + d); }
  const total = len[len.length - 1];
  function at(s, out = { x: 0, z: 0, yaw: 0 }) {
    s = Math.max(0, Math.min(total, s)); let i = 1; while (i < len.length - 1 && len[i] < s) i++;
    const a = pts[i - 1], b = pts[i], t = seg[i - 1] ? (s - len[i - 1]) / seg[i - 1] : 0;
    out.x = a[0] + (b[0] - a[0]) * t; out.z = a[1] + (b[1] - a[1]) * t; out.yaw = Math.atan2(b[0] - a[0], b[1] - a[1]); return out;
  }
  // how far along the track a point is (the nearest point on it)
  function along(x, z) { let best = 1e9, bs = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1; const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L2)); const d = Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z); if (d < best) { best = d; bs = len[i - 1] + seg[i - 1] * t; } } return bs; }
  return { pts, total, at, along };
}

export function buildMotorcade(ctx) {
  const { makeVehicle, makePerson, K, toast, groundY } = ctx;
  let state = 'home', dir = 0, realCar = 4, rider = false, stepsPrompt = null, turnDt = null;
  const main = track(rounded(MAIN)), sTurn = main.along(...TURN);
  // the nine vehicles, front to back: [kind, colour, style, name, where it parks at the Capitol]
  // (inside the precinct the first car in goes deepest, so nobody drives through a parked car)
  const LINE = [
    ['motorcycle', 0xf5f6fa, null, 'Motorcade police motorbike', { s: main.along(246, 760) }],
    ['motorcycle', 0xf5f6fa, null, 'Motorcade police motorbike', { s: main.along(253, 760) }],
    ['police', 0xf5f6fa, null, 'Motorcade lead police car', { s: main.along(262, 760) }],
    ['car', 0x0b0b0d, 'suv', 'Motorcade SUV (agents)', { slot: [275, 782] }],
    ['limo', 0x0b0b0d, 'saloon', 'Presidential limousine', { slot: [285, 782] }],
    ['limo', 0x0b0b0d, 'saloon', 'Presidential limousine', { slot: [275, 773.5] }],
    ['car', 0x0b0b0d, 'suv', 'Motorcade SUV (agents)', { slot: [285, 773.5] }],
    ['ambulance', 0xf5f6fa, null, 'Motorcade ambulance', { s: main.along(291, 760) }],
    ['police', 0xf5f6fa, null, 'Motorcade police car (tail)', { s: main.along(300, 760) }],
  ];
  const homeS = i => main.along(606, 972) - i * GAP;   // parked at home: in a line along the forecourt, the motorbikes in front
  const cars = LINE.map(([kind, colour, style, name, park], i) => {
    const v = makeVehicle(kind === 'limo' ? 'car' : kind, colour, style); if (!v) return null;
    if (kind === 'limo') { v.group.scale.set(1.08, 1.06, 1.34); v.limo = true; }   // a stretched, heavy saloon
    v.name = name; v.routeTraffic = true; v.ai = { cruise: 0, stopTimer: 0 }; v.speed = 0; v.motorcade = true; v.noSteal = true;
    if (kind === 'motorcycle') {   // a police rider
      const h = makePerson({ outfit: 0x1c2541, hair: 0x111111, pants: 0x161c30 }); (v.hoverBody || v.group).add(h.root);
      h.root.position.set(0, 0.13, -0.27); h.rig?.scale.setScalar(0.82);
      if (h.armL) { h.armL.pivot.rotation.x = h.armR.pivot.rotation.x = -1.03; h.legL.pivot.rotation.x = h.legR.pivot.rotation.x = -0.76; }
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.205, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.4 })); helmet.position.set(0, 1.86, -0.02); h.rig?.add(helmet);
      v.bikeRider = h;
    }
    // its own path to the Capitol: along the main route, and the ones that go inside turn in at the gate
    const s0 = homeS(i);
    let pts;
    if (park.slot) { const head = []; for (let s = s0; s < sTurn; s += 4) { const q = main.at(s); head.push([q.x, q.z]); } pts = rounded([...head, TURN, [280, 768], [park.slot[0], Math.min(park.slot[1] - 4, 772)], park.slot], 3); }
    else { const pts0 = []; for (let s = s0; s < park.s; s += 4) { const q = main.at(s); pts0.push([q.x, q.z]); } const q = main.at(park.s); pts0.push([q.x, q.z]); pts = pts0; }
    const c = { v, i, path: track(pts), s: 0, blockedFor: 0 };
    place(c, 0);
    return c;
  }).filter(Boolean);

  // ---- people: agents round the cars when it's parked, the President on the Capitol steps while there
  const agent = { outfit: 0x111214, pants: 0x111214, hair: 0x111111 };
  const AGENTS = { home: [[632, 967.5, Math.PI], [641, 967.5, Math.PI], [650, 967.5, Math.PI], [659, 967.5, Math.PI]], capitol: [[271.5, 784, -Math.PI / 2], [288.5, 784, Math.PI / 2], [271.5, 774, -Math.PI / 2], [288.5, 774, Math.PI / 2]] };
  const agents = { home: AGENTS.home.map(([x, z, y]) => K.stander(x, z, y, { ...agent, y: groundY(x, z, 5) + 0.05 })), capitol: AGENTS.capitol.map(([x, z, y]) => K.stander(x, z, y, { ...agent, y: groundY(x, z, 1) + 0.05 })) };
  const atSteps = K.stander(280, 788.4, Math.PI, { outfit: 0x1b2433, pants: 0x1b2433, hair: 0x2b1d14, y: groundY(280, 788.4, 1) + 0.05 });

  const nowPhase = () => (Date.now() / 1000) % CYCLE;
  const npcPresident = () => !ctx.playerIsPresident?.() && !!ctx.presidentName?.();
  // on load: wherever the schedule says it is
  if (npcPresident() && nowPhase() < BACK_AT) { state = 'capitol'; for (const c of cars) place(c, c.path.total); }

  function place(c, s) {
    c.s = s; const q = c.path.at(s), p = c.v.group.position;
    p.set(q.x, groundY(q.x, q.z, p.y + 3), q.z);
    // its heading: from a little behind to a little ahead (smooth through the bends)
    const a = c.path.at(s - 1.5), b = c.path.at(s + 1.5); if (Math.hypot(b.x - a.x, b.z - a.z) > 0.2) c.yaw = Math.atan2(b.x - a.x, b.z - a.z) + (dir < 0 ? Math.PI : 0);
    if (turnDt == null || c.v.group.rotation.y == null) c.v.group.rotation.y = c.yaw;
    else { const r = c.v.group.rotation, d = Math.atan2(Math.sin(c.yaw - r.y), Math.cos(c.yaw - r.y)); r.y += Math.sign(d) * Math.min(Math.abs(d), turnDt * 1.8); }
  }
  // how far off the way it's going a car still faces (it turns round slowly where it starts back)
  const facingOff = c => Math.abs(Math.atan2(Math.sin(c.yaw - c.v.group.rotation.y), Math.cos(c.yaw - c.v.group.rotation.y)));
  function setPeople() {
    const parked = state === 'home' || state === 'capitol';
    for (const h of agents.home) if (h) h.root.visible = parked && state === 'home';
    for (const h of agents.capitol) if (h) h.root.visible = parked && state === 'capitol';
    if (atSteps) atSteps.root.visible = state === 'capitol' && npcPresident() && !rider;
    const study = ctx.residencePresident?.(); if (study) study.root.visible = !(npcPresident() && state !== 'home');
  }
  function depart() {
    dir = state === 'home' ? 1 : -1; state = dir > 0 ? 'out' : 'back'; realCar = Math.random() < 0.5 ? 4 : 5;
    for (const c of cars) { c.blockedFor = 0; c.v.speed = 0; }
    setPeople();
    if (rider) toast('🚓 The motorcade moves off: motorbikes and a police car in front, agents in the SUVs, the decoy limousine beside yours, an ambulance and a police car behind.');
  }
  function arrive() {
    state = dir > 0 ? 'capitol' : 'home'; dir = 0;
    for (const c of cars) c.v.speed = 0;
    setPeople();
    if (rider) toast(state === 'capitol' ? '🏛 The motorcade pulls up at the Capitol. The agents open your door.' : '🏠 Home: the motorcade pulls up at the Residence.');
  }
  setPeople();

  // ---- what you can do there
  const limoOf = () => cars.find(c => c.i === realCar)?.v || cars[4]?.v;
  const may = () => !!ctx.playerIsPresident?.() || !!ctx.isAdmin?.();
  for (const [where, x, z] of [['home', 646, 968], ['capitol', 280, 778]]) {
    K.spot(x, z, 6, () => state !== where ? '' : may() ? `Ride in the motorcade to ${where === 'home' ? 'the Capitol' : 'the Residence'}` : 'Ask the agent which car the President is in', () => {
      if (state !== where) return;
      if (!may()) return toast('🕶 The agent doesn\'t even look at you: "Two limousines, identical down to the paint. Which one the President is in? Nobody outside the detail knows. That\'s the point."');
      if (rider) return;
      if (ctx.canBoard && !ctx.canBoard()) return;
      rider = true; ctx.board?.(); depart();
    });
  }
  if (atSteps) stepsPrompt = K.spot(280, 786.5, 2.6, () => state === 'capitol' && npcPresident() ? `Speak to President ${ctx.presidentName?.() || ''}`.trim() : '', () => {
    if (!(state === 'capitol' && npcPresident())) return;
    toast(`🏛 President ${ctx.presidentName?.() || ''} nods from the steps; an agent steps between you. "Not today."`);
  });

  function leave() {
    if (!rider) return;
    if (state !== 'home' && state !== 'capitol') { toast('Wait until the motorcade stops.'); return; }
    rider = false; const v = limoOf(), p = v.group.position, side = new THREE.Vector3(Math.cos(v.group.rotation.y), 0, -Math.sin(v.group.rotation.y)).multiplyScalar(-2.2);
    ctx.leave?.(new THREE.Vector3(p.x + side.x, p.y, p.z + side.z)); setPeople();
  }

  const tmp = new THREE.Vector3();
  function update(dt, p) {
    K.update(dt, p);
    // the schedule (only when someone else is President: if it's you, the motorcade waits for you)
    if (!rider && npcPresident() && (state === 'home' || state === 'capitol')) {
      const ph = nowPhase();
      if (state === 'home' && ph >= OUT_AT && ph < OUT_AT + WINDOW) depart();
      else if (state === 'capitol' && ph >= BACK_AT && ph < BACK_AT + WINDOW) depart();
    }
    if (state === 'out' || state === 'back') {
      // forward the leader is the first in the line; back it's the last; each one keeps its distance from the one in
      // front of it (in the order it's driving), and stops for you or anything else right in its way
      let done = true;
      const order = dir > 0 ? cars : [...cars].reverse();
      order.forEach((c, k) => {
        const end = dir > 0 ? c.path.total : 0, left = Math.abs(end - c.s);
        if (left < 0.05) { c.v.speed = 0; return; }
        done = false;
        let want = Math.min(CRUISE, 2 + left * 0.5);
        const here = c.v.group.position, fwd = tmp.set(Math.sin(c.v.group.rotation.y), 0, Math.cos(c.v.group.rotation.y));
        const ahead = (q, gap) => { const dx = q.x - here.x, dz = q.z - here.z, f = dx * fwd.x + dz * fwd.z, lat = Math.abs(dx * fwd.z - dz * fwd.x); return f > 0 && f < gap && lat < 2.4 && Math.abs(q.y - here.y) < 3; };
        let stop = false;
        for (let j = 0; j < k; j++) if (ahead(order[j].v.group.position, GAP - 1)) { stop = true; break; }
        if (!stop && ahead(p, 6)) stop = true;   // you, on foot or in a car, in its way
        // other traffic in the way: it waits a moment, then the police wave it aside and the motorcade goes by
        c.passFor = Math.max(0, (c.passFor || 0) - dt);
        if (!stop && !c.passFor) { let traffic = false; for (const o of ctx.vehicles) if (!o.motorcade && !o.disabled && ahead(o.group.position, 7)) { traffic = true; break; } if (traffic) { c.blockedFor += dt; if (c.blockedFor > 3) { c.passFor = 10; c.blockedFor = 0; } else stop = true; } else c.blockedFor = 0; }
        if (c.yaw != null && facingOff(c) > 0.5) want = facingOff(c) > 1.6 ? 0 : Math.min(want, 1.2);   // still turning round: it turns on the spot first, then creeps
        c.v.speed = THREE.MathUtils.lerp(c.v.speed, stop ? 0 : want, Math.min(1, dt * (stop ? 6 : 1.6)));
        turnDt = dt; place(c, Math.max(0, Math.min(c.path.total, c.s + dir * c.v.speed * dt))); turnDt = null;
        if (c.v.bikeRider) c.v.bikeRider.root.visible = true;
      });
      if (done) arrive();
      if (rider) { const v = limoOf(); ctx.carry?.(v.group.position.clone().add(new THREE.Vector3(0, 0.35, 0))); }
    } else if (rider) { const v = limoOf(); ctx.carry?.(v.group.position.clone().add(new THREE.Vector3(0, 0.35, 0))); }
  }
  // the motorcade's cars, for the gates that open for it
  const positions = () => (state === 'out' || state === 'back') ? cars.map(c => c.v.group.position) : [];
  return { cars, update, positions, leave, get rider() { return rider; }, get state() { return state; }, get realCar() { return realCar; }, away: () => state !== 'home', depart: () => { if (state === 'home' || state === 'capitol') depart(); } };
}
