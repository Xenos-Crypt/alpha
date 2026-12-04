// ROOM DOORS: real hinged doors for the doorways inside houses (mansions, their basement): E opens and closes
// them, a shut door is solid, and it swings round on its hinge. A doorway wider than 1.6 m gets a pair of doors.
// add({ a: [x, z], b: [x, z], y, h, color, glass }) puts a door in the gap from a to b (world coordinates, on the
// floor at height y). Each door belongs to its floor: a door upstairs doesn't block you downstairs.
import * as THREE from 'three';

export function createRoomDoors({ scene, colliders, interactables }) {
  const geo = new THREE.BoxGeometry(1, 1, 1), mats = new Map();
  const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) { const m = new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? 0.6, metalness: o.metal ?? 0 }); if (o.opacity != null) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; } mats.set(k, m); } return mats.get(k); };
  const brass = mat(0xd4af37, { metal: 0.8, rough: 0.3 });
  const doors = [];
  function add({ a, b, y = 0, h = 2.2, color = 0x6b4a2f, glass = false, open = false, panels = true }) {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), ang = Math.atan2(-dz, dx);   // the leaf runs along +x of its hinge group
    const pair = len > 1.6, leafLen = pair ? len / 2 : len;
    const leaves = [];
    const hinge = (hx, hz, dir) => {
      const g = new THREE.Group(); g.position.set(hx, y, hz); g.rotation.y = ang + (dir < 0 ? Math.PI : 0); scene.add(g);
      const leafM = glass ? mat(0x9fd3ff, { opacity: 0.4, rough: 0.05, metal: 0.3 }) : mat(color);
      const leaf = new THREE.Mesh(geo, leafM); leaf.scale.set(leafLen - 0.04, h - 0.03, 0.05); leaf.position.set(leafLen / 2, h / 2, 0); leaf.castShadow = true; g.add(leaf);
      if (glass) { const fr = new THREE.Mesh(geo, mat(0x2a2e33, { metal: 0.6 })); fr.scale.set(leafLen - 0.02, 0.06, 0.06); fr.position.set(leafLen / 2, 0.03, 0); g.add(fr); }
      else if (panels) for (const [py, ph] of [[h * 0.27, h * 0.36], [h * 0.72, h * 0.36]]) { const p = new THREE.Mesh(geo, mat(new THREE.Color(color).multiplyScalar(0.8).getHex())); p.scale.set(leafLen * 0.7, ph, 0.07); p.position.set(leafLen / 2, py, 0); g.add(p); }   // panels
      const handle = new THREE.Mesh(geo, brass); handle.scale.set(0.12, 0.03, 0.12); handle.position.set(leafLen - 0.1, 1.0, 0); g.add(handle);
      leaves.push({ g, base: g.rotation.y });
    };
    if (pair) { hinge(a[0], a[1], 1); hinge(b[0], b[1], -1); } else hinge(a[0], a[1], 1);
    const col = { minX: Math.min(a[0], b[0]) - (Math.abs(dz) > Math.abs(dx) ? 0.12 : 0), maxX: Math.max(a[0], b[0]) + (Math.abs(dz) > Math.abs(dx) ? 0.12 : 0), minZ: Math.min(a[1], b[1]) - (Math.abs(dx) >= Math.abs(dz) ? 0.12 : 0), maxZ: Math.max(a[1], b[1]) + (Math.abs(dx) >= Math.abs(dz) ? 0.12 : 0), baseYAt: () => y };
    // swing: 1 opens one way, -1 the other (the admin's Edit > Working sets it: inwards or outwards); by: what opens it
    // ('press' = E, 'auto' = it opens as you come up to it, 'locked' = it doesn't)
    const d = { leaves, col, t: open ? 1 : 0, target: open ? 1 : 0, swing: 1, by: 'press', at: { x: (a[0] + b[0]) / 2, y, z: (a[1] + b[1]) / 2 }, dirX: dx / (len || 1), dirZ: dz / (len || 1) };
    if (!open) colliders.push(col);
    const it = { pos: new THREE.Vector3((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2), r: 1.6, door: true, get label() { return d.by === 'locked' ? 'The door is locked' : d.target ? 'Close the door' : 'Open the door'; }, action: () => { if (d.by !== 'locked') toggle(d); } };
    interactables.push(it);
    doors.push(d); return d;
  }
  function setOpen(d, on) { if (!!d.target !== on) toggle(d); }
  function toggle(d) {
    d.target = d.target ? 0 : 1;
    const i = colliders.indexOf(d.col);
    if (d.target && i >= 0) colliders.splice(i, 1); else if (!d.target && i < 0) colliders.push(d.col);
  }
  function update(dt, p) {
    for (const d of doors) {
      // an automatic door opens as you come up to it (from either side) and shuts behind you; a locked one stays shut
      if (p && d.by !== 'press') { const near = d.by === 'auto' && Math.abs(p.y - d.at.y) < 2 && Math.hypot(p.x - d.at.x, p.z - d.at.z) < 2.6; setOpen(d, near); }
      if (d.t === d.target) continue;
      d.t += Math.sign(d.target - d.t) * Math.min(Math.abs(d.target - d.t), dt * 2.2);
      d.leaves.forEach((l, k) => { l.g.rotation.y = l.base + (k ? -1 : 1) * d.swing * 1.45 * d.t; });   // a pair opens both ways
    }
  }
  // which side of the doorway a point is on (+1 or -1): the side a door opening "outwards" swings to
  const sideOf = (d, x, z) => Math.sign((x - d.at.x) * -d.dirZ + (z - d.at.z) * d.dirX) || 1;
  // set how a door works: { swing: 1 | -1, by: 'press' | 'auto' | 'locked' }; returns how it worked before
  function setWorking(d, how) {
    const was = { swing: d.swing, by: d.by };
    if (how.swing) { const t = d.t; d.swing = how.swing; d.leaves.forEach((l, k) => { l.g.rotation.y = l.base + (k ? -1 : 1) * d.swing * 1.45 * t; }); }
    if (how.by) { d.by = how.by; if (d.by === 'locked') setOpen(d, false); }
    return was;
  }
  // a leaf pivots away from its own side of the wall when swing is 1: the side it swings towards, for "opens towards x, z"
  function swingFor(d, x, z) { const l = d.leaves[0], a = l.base + 0.6, e = { x: Math.cos(a), z: -Math.sin(a) }; const ex = Math.cos(l.base), ez = -Math.sin(l.base); const side = Math.sign((e.x - ex) * -d.dirZ + (e.z - ez) * d.dirX) || 1; return side === sideOf(d, x, z) ? 1 : -1; }
  const doorOf = g => doors.find(d => d.leaves.some(l => l.g === g));
  return { add, update, doors, setWorking, swingFor, doorOf };
}
