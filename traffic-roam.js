// TRAFFIC EVERYWHERE: cars that drive the whole country's roads, not just the town's street grid.
//
// The road network is read from the roads themselves. Every straight road strip in the world (a long, narrow, flat
// dark surface: the same strips that stop grass growing on roads) becomes a stretch of road with a centre line.
// Where two stretches cross or meet, that's a junction; dead ends are where a road stops. Overlapping strips of the
// same road (tarmac, markings, kerbs) are merged into one. Small pieces that join nothing (car parks, yards) are
// dropped. The town centre keeps its own traffic (it has lights and buses), so these cars drive everywhere else.
//
// Each car keeps to the right-hand lane of its road, slows for junctions, picks a way at random at each one (never
// straight back unless it's a dead end), keeps its distance from the car in front, and waits for anything in its
// way (you, your car, other traffic). They are ordinary cars: someone is at the wheel, they can be waved at,
// knocked on, carjacked (the action menu) and hit. How many there are follows the graphics quality and the
// optimiser, and only the ones near you are moved every frame; far ones move a few times a second.
//
// ROAD WORKS (setWorks): where there is another way round, the road is closed and everybody takes the diversion (cars already on
// it turn round). Where it is the only way, one lane stays open and the two directions take turns, at temporary lights.
// The barriers, signs and lights are in diversions.js.
import * as THREE from 'three';

const BAR = 14;   // how far from the junction the barrier across a closed road stands (m)
export function createRoamingTraffic(ctx) {
  // ctx: { rects, makeVehicle, vehicles, groundY(x,z,y), colors, count(), skipArea(x,z), player(), crowd() }
  const segs = [];
  for (const r of ctx.rects) {
    const dx = r.maxX - r.minX, dz = r.maxZ - r.minZ, w = Math.min(dx, dz), len = Math.max(dx, dz);
    if (w < 5 || w > 18 || len < 16 || len / w < 2.5) continue;
    const alongX = dx > dz;
    segs.push(alongX ? { ax: 'x', c: (r.minZ + r.maxZ) / 2, a: r.minX, b: r.maxX, w } : { ax: 'z', c: (r.minX + r.maxX) / 2, a: r.minZ, b: r.maxZ, w });
  }
  // merge strips of the same road (same axis, centre lines within 2.5 m, overlapping)
  const merged = [];
  for (const ax of ['x', 'z']) {
    const list = segs.filter(s => s.ax === ax).sort((p, q) => p.c - q.c || p.a - q.a);
    for (const s of list) {
      const m = merged.find(t => t.ax === ax && Math.abs(t.c - s.c) < 2.5 && s.a < t.b + 1 && s.b > t.a - 1);
      if (m) { m.a = Math.min(m.a, s.a); m.b = Math.max(m.b, s.b); m.w = Math.max(m.w, s.w); } else merged.push({ ...s });
    }
  }
  // junctions: every crossing (and T-junction) of an x-road with a z-road, plus each road's two ends
  const cuts = merged.map(s => new Set([s.a, s.b]));
  merged.forEach((h, i) => { if (h.ax !== 'x') return; merged.forEach((v, j) => {
    if (v.ax !== 'z') return;
    const mh = h.w / 2 + 1.5, mv = v.w / 2 + 1.5;
    if (v.c > h.a - mv && v.c < h.b + mv && h.c > v.a - mh && h.c < v.b + mh) {
      cuts[i].add(Math.min(h.b, Math.max(h.a, v.c))); cuts[j].add(Math.min(v.b, Math.max(v.a, h.c)));
      // a road that stops just short of another (a T-junction) is joined to it
      if (Math.abs(v.c - h.a) < mv) cuts[i].add(h.a); if (Math.abs(v.c - h.b) < mv) cuts[i].add(h.b);
    }
  }); });
  // nodes (snapped to 1 m so meeting roads share them) and edges
  const nodes = new Map(), key = (x, z) => Math.round(x) + ',' + Math.round(z);
  const node = (x, z) => { const k = key(x, z); let n = nodes.get(k); if (!n) nodes.set(k, n = { x, z, out: [] }); return n; };
  merged.forEach((s, i) => {
    const ts = [...cuts[i]].sort((p, q) => p - q);
    // the junction point on a crossing road is at that road's centre: map each cut to a point
    for (let k = 0; k < ts.length - 1; k++) {
      if (ts[k + 1] - ts[k] < 3) continue;
      const P = t => s.ax === 'x' ? node(t, s.c) : node(s.c, t);
      const A = P(ts[k]), B = P(ts[k + 1]);
      const e1 = { from: A, to: B, w: s.w }, e2 = { from: B, to: A, w: s.w };
      e1.back = e2; e2.back = e1; A.out.push(e1); B.out.push(e2);
    }
  });
  // weld nodes that are within a couple of metres (the two ends of a T meet the crossing road's centre line)
  const all = [...nodes.values()];
  for (const n of all) for (const m of all) {
    if (n === m || n.dead || m.dead || Math.abs(n.x - m.x) > 3 || Math.abs(n.z - m.z) > 3) continue;
    if (Math.hypot(n.x - m.x, n.z - m.z) < 3) { for (const e of m.out) { e.from = n; n.out.push(e); e.back.to = n; } m.out = []; m.dead = true; }
  }
  let live = all.filter(n => !n.dead && n.out.length);
  // keep only the big connected networks (drop car parks and yards), and nothing in the town centre
  const comp = new Map(); let best = [];
  for (const n of live) {
    if (comp.has(n)) continue; const q = [n], seen = [n]; comp.set(n, seen);
    while (q.length) { const c = q.pop(); for (const e of c.out) if (!comp.has(e.to)) { comp.set(e.to, seen); seen.push(e.to); q.push(e.to); } }
    if (seen.length >= 6) best.push(...seen);
  }
  live = best.filter(n => !ctx.skipArea(n.x, n.z));
  const usable = new Set(live);
  const edges = []; for (const n of live) { n.out = n.out.filter(e => usable.has(e.to) && Math.hypot(e.to.x - n.x, e.to.z - n.z) > 2); for (const e of n.out) { e.len = Math.hypot(e.to.x - e.from.x, e.to.z - e.from.z); edges.push(e); } }

  // ---- the cars ----
  const cars = [], tmp = new THREE.Vector3();
  const lanePos = (e, s, out) => {
    const dx = (e.to.x - e.from.x) / e.len, dz = (e.to.z - e.from.z) / e.len, lane = Math.min(2.2, e.w / 4);
    return out.set(e.from.x + dx * s + dz * lane, 0, e.from.z + dz * s - dx * lane);   // (the same side as the town's traffic)
  };
  function nextEdge(e) {
    const opts = e.to.out.filter(n => n !== e.back && !n.shut);
    return opts.length ? opts[Math.floor(Math.random() * opts.length)] : e.back;   // dead end: turn round
  }
  function spawn() {
    const near = ctx.player(), pool = edges.filter(e => e.len > 12 && !e.shut && !e.one);
    if (!pool.length) return null;
    // somewhere not right in front of you (they drive in from around you)
    let e = null; for (let i = 0; i < 20 && !e; i++) { const c = pool[Math.floor(Math.random() * pool.length)]; const d = Math.hypot(c.from.x - near.x, c.from.z - near.z); if (d > 60 && d < 700) e = c; }
    e ||= pool[Math.floor(Math.random() * pool.length)];
    const v = ctx.makeVehicle('car', ctx.colors[Math.floor(Math.random() * ctx.colors.length)]);
    v.routeTraffic = true; v.roaming = true; v.stealable = true; v.ai = { cruise: 9 + Math.random() * 5, stopTimer: 0 };
    const c = { v, e, s: Math.random() * e.len, speed: 6, acc: 0 };
    place(c); cars.push(c); return c;
  }
  // Where a car is, and which way it faces. Turning onto the next road (or round at a dead end), it doesn't jump into
  // the new lane: it eases across from where it was over the next few metres (c.ox, c.oz, what's left of the way
  // across), and it always faces the way it is actually moving. (It used to jump up to 4 m into the new lane while
  // still facing the old way, so at junctions and dead ends cars looked as if they were reversing or sliding sideways:
  // the junction at the river bridge's Riverside end was the worst.)
  // ---- road works ----
  const DETOUR = 4000, LINE = 22;   // (m: a diversion longer than this isn't worth it; how far before the works you wait: clear of a car coming out)
  let worksKey = '', clock = 0; const shut = [], single = [];
  // is there another way from one end of this stretch to the other? The route planner knows every road and bridge (main.js
  // roadRouter). It takes a moment, so the answer is kept: the crew stays on one road for hours
  const known = new Map();
  function wayRound(e) {
    if (!known.has(e)) { let via = null;
      if (e.len > 2 * BAR + 4) { const pts = ctx.route?.(e.from, e.to, [closedRect(e)]) || null; let len = 0, first = null;
        if (pts) { let q = e.from; for (const p of pts) { len += Math.hypot(p.x - q.x, p.z - q.z); q = p; if (!first && Math.hypot(p.x - e.from.x, p.z - e.from.z) > 15) first = p; } }
        if (first && len < DETOUR) via = { from: e.from, to: first, len: Math.hypot(first.x - e.from.x, first.z - e.from.z) }; }
      known.set(e, via); }
    return known.get(e);
  }
  const closedRect = e => { const alongX = Math.abs(e.to.x - e.from.x) > Math.abs(e.to.z - e.from.z), x = [e.from.x, e.to.x].sort((p, q) => p - q), z = [e.from.z, e.to.z].sort((p, q) => p - q), px = alongX ? -BAR : e.w / 2 + 1, pz = alongX ? e.w / 2 + 1 : -BAR;
    return { minX: x[0] - px, maxX: x[1] + px, minZ: z[0] - pz, maxZ: z[1] + pz }; };
  // list: [{ minX, maxX, minZ, maxZ, alongX, side }]; alongX: which way the road runs; side: which half of the road is dug up (+1 the high x or z side, -1 the low); minor: a pothole being mended, over in a minute, so the road isn't closed for it
  function setWorks(list) {
    const key = list.map(r => [r.minX, r.maxX, r.minZ, r.maxZ, r.side].map(v => Math.round(v || 0)).join()).join('|'); if (key === worksKey) return false; worksKey = key;
    const had = new Set(single);
    for (const e of edges) e.shut = e.one = null; shut.length = single.length = 0;
    const touched = new Map();
    for (const e of edges) for (const r of list) {
      const dx = (e.to.x - e.from.x) / e.len, dz = (e.to.z - e.from.z) / e.len, alongX = Math.abs(dx) > 0.5, c = alongX ? e.from.z : e.from.x;
      if (alongX !== r.alongX) continue;   // (a road that only crosses the works)
      if (c < (alongX ? r.minZ : r.minX) - 2 || c > (alongX ? r.maxZ : r.maxX) + 2) continue;
      const p = alongX ? [(r.minX - e.from.x) / dx, (r.maxX - e.from.x) / dx] : [(r.minZ - e.from.z) / dz, (r.maxZ - e.from.z) / dz], a = Math.max(0, Math.min(...p)), b = Math.min(e.len, Math.max(...p));
      if (b - a < 2) continue;
      touched.set(e, { a, b, minor: r.minor, coned: (alongX ? -dx : dz) * (r.side || 1) > 0 });   // (its own lane is the one dug up: see lanePos)
    }
    for (const [e, w] of touched) {
      const via = !w.minor && e.back && wayRound(e);
      if (via && wayRound(e.back)) { e.shut = { a: w.a, b: w.b, via }; shut.push(e); } else { e.one = w; single.push(e); }
    }
    // cars that are alongside as the crew arrives finish in their own lane: sent across, two of them could meet nose to nose
    // in the one lane that is open, and stand there until the works are over
    for (const c of cars) if (c.e.one && !had.has(c.e) && c.s > c.e.one.a - LINE + 1) c.late = c.let = c.e;
    return true;
  }
  // the temporary lights: one direction, everybody out, the other direction, everybody out
  // (never green while a car from the other side is still in the lane, however long it takes)
  const GREEN = 16;
  const inLane = e => { const w = e?.one; return !!w && cars.some(c => c.let === e && c.e === e && c.s < w.b + 9); };
  function mayGo(e) { if (inLane(e.back)) return false; const w = e.one, clear = (w.b - w.a + 2 * LINE) / 6 + 3, T = 2 * (GREEN + clear), t = clock % T; return w.coned ? t >= GREEN + clear && t < 2 * GREEN + clear : t < GREEN; }
  // how far it may still drive before the stop line (Infinity: nothing to wait for). c.let: the stretch it has been let into. One
  // that slid a few metres over the line stands there until it is green too, still in its own lane
  function waitAt(c) {
    const w = c.e.one; if (!w || c.let === c.e) return Infinity; const left = Math.max(1, w.a - LINE) - c.s;
    if (c.s > w.b) return Infinity;
    if (left < 1 && mayGo(c.e)) { c.let = c.e; return Infinity; }
    if (left > 0 && c.speed * c.speed / 8 > left + 1 && !inLane(c.e.back)) { c.let = c.e; return Infinity; }   // (it has just turned red and it can't stop in time: on through, and the other side waits for it)
    return mayGo(c.e) ? Infinity : Math.max(0, left);
  }
  // past the works in the lane that is open: 0 in its own lane, 1 right across
  const across = c => { const w = c.e.one; if (!w?.coned || c.late === c.e) return 0; const s = c.s; const k = Math.min(1, Math.max(0, (s - (w.a - 9)) / 7), Math.max(0, (w.b + 9 - s) / 7)); return k * k * (3 - 2 * k); };
  // the closed parts of the roads, between the barriers (for the route planner)
  const closedRects = () => shut.map(closedRect);
  function place(c) {
    const { v, e } = c, g = v.group; lanePos(e, c.s, tmp);
    { const k = across(c); if (k) { const lane = Math.min(2.2, e.w / 4) * 2 * k; tmp.x -= (e.to.z - e.from.z) / e.len * lane; tmp.z += (e.to.x - e.from.x) / e.len * lane; } }
    if (c.ox || c.oz) { tmp.x += c.ox; tmp.z += c.oz; }
    const y = ctx.groundY(tmp.x, tmp.z, g.position.y + 1);
    const dx = tmp.x - g.position.x, dz = tmp.z - g.position.z, moved = c.placed && Math.hypot(dx, dz) > 0.03;
    g.position.set(tmp.x, Number.isFinite(y) ? y : 0.15, tmp.z); c.placed = true;
    const want = moved ? Math.atan2(dx, dz) : Math.atan2(e.to.x - e.from.x, e.to.z - e.from.z);
    let d = want - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, c.turnRate ?? 1);
  }
  // onto the next road: start on it level with where the car is, and keep the rest of the way across as an offset
  function onto(c, next, rest) {
    const p = c.v.group.position, L = next.len, fx = (next.to.x - next.from.x) / L, fz = (next.to.z - next.from.z) / L;
    lanePos(next, 0, tmp);
    const along = Math.max(0, Math.min(L * 0.5, (p.x - tmp.x) * fx + (p.z - tmp.z) * fz));
    c.let = c.late = null; c.e = next; c.s = Math.min(L - 0.01, along + rest);
    lanePos(next, c.s, tmp); c.ox = p.x - tmp.x; c.oz = p.z - tmp.z;
    if (Math.hypot(c.ox, c.oz) > 12) c.ox = c.oz = 0;   // (too far to ease across: just be there)
  }
  // Four cars at a junction, each waiting for the next, would stand there for ever. After a while the one that has waited longest
  // edges out past the others that are standing still too (never past you, your car, or anything else that isn't this traffic)
  const PATIENCE = 7, mayEdge = c => !c.e.one && (c.s < 16 || c.e.len - c.s < 16);
  function blocked(c) {
    const mates = c.push > 0 ? new Set(cars.filter(d => d !== c && d.speed < 0.1 && !(d.push > 0)).map(d => d.v.group.position)) : null;
    const p = c.v.group.position, fx = Math.sin(c.v.group.rotation.y), fz = Math.cos(c.v.group.rotation.y);
    for (const o of ctx.obstacles()) {
      if (o === p || mates?.has(o)) continue; const dx = o.x - p.x, dz = o.z - p.z, ahead = dx * fx + dz * fz;
      if (ahead > 0.5 && ahead < 9 + c.speed * 0.6 && Math.abs(dx * fz - dz * fx) < 2.2) return true;
    }
    return false;
  }
  let acc = 0, started = false;
  function update(dt) {
    // keep the numbers up (cars that were stolen, wrecked or driven off leave the list)
    for (let i = cars.length - 1; i >= 0; i--) { const v = cars[i].v; if (!v.routeTraffic || v.disabled || !ctx.vehicles.includes(v)) cars.splice(i, 1); }
    const want = Math.round(ctx.count());
    if (!started) { started = true; while (cars.length < want && spawn()); }   // the roads are already busy when you arrive
    else if (cars.length < want) spawn();
    clock += dt; acc += dt; const far = acc >= 0.25; if (far) acc = 0;
    const me = ctx.player();
    for (const c of cars) {
      const p = c.v.group.position, near = Math.abs(p.x - me.x) < 250 && Math.abs(p.z - me.z) < 250;
      if (!near && !far) continue;
      const step = near ? dt : 0.25;
      // the road has been closed in front of it: turn round here, if it hasn't reached the works yet
      if (c.e.shut && c.s < c.e.shut.a - 6 && c.e.back) { const p0 = p.clone(), L = c.e.len, s = L - c.s; c.e = c.e.back; c.s = Math.min(L - 0.01, s); lanePos(c.e, c.s, tmp); c.ox = p0.x - tmp.x; c.oz = p0.z - tmp.z; c.speed = Math.min(c.speed, 4); }
      const toEnd = c.e.len - c.s, left = waitAt(c), w = c.e.one || c.e.shut, slow = Math.min(toEnd < 12 ? 5 : c.v.ai.cruise, w && c.s > w.a - 22 && c.s < w.b + 9 ? 6 : Infinity, c.push > 0 ? 3 : Infinity, Math.sqrt(5 * left));
      const held = left >= 0.4 && near && blocked(c), stop = left < 0.4 || held;
      // (at a junction only: in a queue at the lights you wait behind the one in front)
      c.push = Math.max(0, (c.push || 0) - step); c.held = held && c.speed < 0.1 ? (c.held || 0) + step : 0;
      if (c.held > PATIENCE && mayEdge(c) && !cars.some(d => d !== c && (d.held > c.held && mayEdge(d) || d.push > 0) && d.v.group.position.distanceTo(p) < 25)) { c.push = 4; c.held = 0; }
      const target = stop ? 0 : slow;
      c.speed += Math.sign(target - c.speed) * Math.min(Math.abs(target - c.speed), (stop ? 14 : 4) * step);
      c.v.speed = c.speed;
      c.s += c.speed * step;
      if (c.ox || c.oz) { const k = Math.exp(-c.speed * step / 3.5); c.ox *= k; c.oz *= k; if (Math.hypot(c.ox, c.oz) < 0.02) c.ox = c.oz = 0; }   // (easing into its lane)
      let hops = 0; while (c.s >= c.e.len && hops++ < 8) onto(c, nextEdge(c.e), c.s - c.e.len);
      c.turnRate = near ? 6 * step : 1;
      place(c);
    }
  }
  return { cars, edges, nodes: live, update, spawn, setWorks, mayGo, closedRects, shut, single, LINE, BAR, get worksKey() { return worksKey; } };
}
