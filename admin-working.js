// WORKING: how a thing works, set with the admin's Edit power (Edit > Working). A thing can be given a movement:
//   rise    it rises up out of the way by its own height (a barrier, a bollard, a garage door, a gate)
//   sink    it sinks down into the ground
//   swing   it swings open on a hinge at one end, a quarter turn, inwards or outwards
//   slide   it slides along its length out of the way, to the left or to the right
//   spin    it turns round and round
//   float   it bobs gently up and down
// and something that sets it going: 'press' (E beside it), 'auto' (it opens as someone walks or drives up, and
// closes behind them) or 'always' (it never stops: spin and float). While it's open its invisible wall is out of the
// way, so you (and cars) can pass. "Inwards", "outwards", "left" and "right" are as seen by the admin when they set it:
// outwards is towards where they stood, left and right as they faced it.
export const MOVES = { none: 'Stays still', rise: 'Rises up', sink: 'Sinks into the ground', swing: 'Swings open', slide: 'Slides open', spin: 'Spins round', float: 'Floats up and down' };
export const TRIGGERS = { press: 'Press E beside it', auto: 'Opens by itself when someone comes near', always: 'Moves all the time' };
export const SPEEDS = { 0.5: 'Slow', 1: 'Normal', 2: 'Fast' };

// the pose of a moving thing at t (0 shut, 1 open), from its shape: { dy, angle, hinge: [x, z], dx, dz }
// box: { x0, x1, z0, z1, y0, y1 }; how: { move, way: 'in'|'out', side: 'left'|'right', ox, oz (outwards, unit) }
export function poseAt(box, how, t) {
  const sx = box.x1 - box.x0, sz = box.z1 - box.z0, h = box.y1 - box.y0, cx = (box.x0 + box.x1) / 2, cz = (box.z0 + box.z1) / 2;
  const alongX = sx >= sz, len = alongX ? sx : sz;
  // left and right as the admin faced it (they looked inwards, against the outward direction)
  const fx = -how.ox, fz = -how.oz, rx = -fz, rz = fx;   // right-hand side when facing (fx, fz)
  const axis = alongX ? { x: 1, z: 0 } : { x: 0, z: 1 }, axR = Math.sign(axis.x * rx + axis.z * rz) || 1;   // +axis points to their right?
  const sideSign = (how.side === 'right' ? 1 : -1) * axR;   // the end on that side, along +axis
  const pose = { dy: 0, angle: 0, hinge: [cx, cz], dx: 0, dz: 0 };
  if (how.move === 'rise') pose.dy = t * (h + 0.05);
  else if (how.move === 'sink') pose.dy = -t * (h + 0.05);
  else if (how.move === 'slide') { const d = t * len * 0.95 * sideSign; pose.dx = axis.x * d; pose.dz = axis.z * d; }
  else if (how.move === 'swing') {
    // the hinge at the chosen end; the free end swings towards (out) or away from (in) where the admin stood
    const hx = cx + axis.x * sideSign * len / 2, hz = cz + axis.z * sideSign * len / 2;
    const ex = -axis.x * sideSign, ez = -axis.z * sideSign;   // from the hinge to the free end
    const wx = how.way === 'in' ? -how.ox : how.ox, wz = how.way === 'in' ? -how.oz : how.oz;
    const s = Math.sign(ez * wx - ex * wz) || 1;   // a Y turn by +a moves (ex, ez) towards (ez, -ex)
    pose.hinge = [hx, hz]; pose.angle = s * t * Math.PI / 2;
  }
  return pose;
}

export function createWorking(ctx) {
  // ctx: { THREE, colliders, interactables, near(x, y, z, r) -> someone or something is that close, changed(objs), toast }
  const { THREE } = ctx, qY = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const all = new Map();   // unit -> its mechanism
  let clock = 0;
  function base(u) { return u.objs.map(o => ({ o, p: o.position.clone(), q: o.quaternion.clone() })); }
  function pose(m) {
    const P = m.how.move === 'spin' ? { dy: 0, angle: m.spinA, hinge: [(m.box.x0 + m.box.x1) / 2, (m.box.z0 + m.box.z1) / 2], dx: 0, dz: 0 }
      : m.how.move === 'float' ? { dy: (Math.sin(clock * 1.6 * m.how.speed) * 0.5 + 0.5) * 0.4, angle: 0, hinge: [0, 0], dx: 0, dz: 0 }
      : poseAt(m.box, m.how, m.t);
    qY.setFromAxisAngle(UP, P.angle);
    const c = Math.cos(P.angle), s = Math.sin(P.angle);
    for (const b of m.base) {
      const x = b.p.x - P.hinge[0], z = b.p.z - P.hinge[1];
      b.o.position.set(P.hinge[0] + x * c + z * s + P.dx, b.p.y + P.dy, P.hinge[1] - x * s + z * c + P.dz);
      b.o.quaternion.copy(qY).multiply(b.q); b.o.updateMatrix(); b.o.updateMatrixWorld(true);
    }
  }
  // its invisible wall is out of the way while it's open (a spinning or floating thing stays solid)
  function walls(m, open) {
    if (m.open === open) return; m.open = open;
    for (const c of m.u.colliders) { const i = ctx.colliders.indexOf(c); if (open && i >= 0) ctx.colliders.splice(i, 1); else if (!open && i < 0) ctx.colliders.push(c); }
    // the small solid shapes (posts, barriers, gates) are worked out again: none while it's open, and from its shut
    // pose when it closes (so a half-shut barrier doesn't leave a wall floating in the air)
    for (const o of m.u.objs) o.userData.workingOpen = open;
    if (open) ctx.changed?.(m.u.objs);
    else { const now = m.base.map(b => [b.o.position.clone(), b.o.quaternion.clone()]); shut(m); ctx.changed?.(m.u.objs); m.base.forEach((b, i) => { b.o.position.copy(now[i][0]); b.o.quaternion.copy(now[i][1]); b.o.updateMatrix(); b.o.updateMatrixWorld(true); }); }
  }
  const nameOf = u => (u.objs?.[0]?.name || '').replace(/[_-]+/g, ' ').trim().toLowerCase() || 'it';
  // give a unit a way of working (how.move 'none' takes it away); returns how it worked before (for undo)
  function set(u, how) {
    const was = all.get(u)?.how || null;
    stop(u);
    if (!how || how.move === 'none' || !u.objs?.length || !u.bbox) return was;
    const b = u.bbox, m = { u, how: { ...how, speed: +how.speed || 1 }, box: { x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z, y0: b.min.y, y1: b.max.y }, base: base(u), t: 0, target: 0, spinA: 0, open: false, settle: 0 };
    if (m.how.move === 'spin' || m.how.move === 'float') m.how.by = 'always';
    if (m.how.by === 'press') {
      const r = Math.max(2.2, Math.max(m.box.x1 - m.box.x0, m.box.z1 - m.box.z0) / 2 + 1.6);
      m.it = { pos: new THREE.Vector3((m.box.x0 + m.box.x1) / 2, m.box.y0 + 0.5, (m.box.z0 + m.box.z1) / 2), r, get label() { return m.target ? `Close ${nameOf(u) === 'it' ? 'it' : 'the ' + nameOf(u)}` : `Open ${nameOf(u) === 'it' ? 'it' : 'the ' + nameOf(u)}`; }, action: () => { m.target = m.target ? 0 : 1; } };
      ctx.interactables.push(m.it);
    }
    all.set(u, m);
    return was;
  }
  // back to how it stood, and no longer moving
  function shut(m) { for (const b of m.base) { b.o.position.copy(b.p); b.o.quaternion.copy(b.q); b.o.updateMatrix(); b.o.updateMatrixWorld(true); } }
  function stop(u) {
    const m = all.get(u); if (!m) return;
    shut(m);
    walls(m, false);
    if (m.it) { const i = ctx.interactables.indexOf(m.it); if (i >= 0) ctx.interactables.splice(i, 1); }
    all.delete(u);
  }
  // the thing is about to be moved (or deleted) by Edit: put it back to its shut pose first, and pick it up again after
  const held = new Map();
  function hold(u) { const m = all.get(u); if (!m) return; held.set(u, m.how); stop(u); }
  function resume(u) { const how = held.get(u); if (!how) return; held.delete(u); if (!u.gone) set(u, how); }
  function update(dt) {
    clock += dt;
    for (const m of all.values()) {
      const c = m.box, cx = (c.x0 + c.x1) / 2, cz = (c.z0 + c.z1) / 2;
      if (m.how.by === 'always') { if (m.how.move === 'spin') m.spinA += dt * 1.2 * m.how.speed; pose(m); continue; }
      if (m.how.by === 'auto') m.target = ctx.near(cx, c.y0, cz, Math.max(c.x1 - c.x0, c.z1 - c.z0) / 2 + 3.5) ? 1 : 0;
      if (m.t === m.target) continue;
      m.t += Math.sign(m.target - m.t) * Math.min(Math.abs(m.target - m.t), dt * 0.8 * m.how.speed);
      pose(m);
      if (m.t > 0.6) walls(m, true); else if (m.t < 0.4) walls(m, false);
    }
  }
  return { set, stop, hold, resume, update, howOf: u => all.get(u)?.how || null, get count() { return all.size; } };
}
