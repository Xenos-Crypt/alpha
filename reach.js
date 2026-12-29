// What you can reach with E (main.js nearestInteractable).
// You reach a thing, you don't reach through a wall to it: a straight line from you to it must not pass through a wall
// on the way. (The reach used to be a plain circle, so the mansions' "Start a film" worked from the games room through
// the cinema wall, a shop counter from behind its back wall, the intercity train from beyond the platform railing...)
// What the thing itself stands in or on (a counter, a desk, a door leaf, its kiosk) doesn't count: it is what you reach
// for. Round posts and trunks don't either: you reach round them. Walls on other storeys are skipped, as collide() does.
export function wallBetween(p, q, collidersAround) {
  const dx = q.x - p.x, dz = q.z - p.z, len = Math.hypot(dx, dz);
  if (len < 0.3) return false;
  for (const c of collidersAround((p.x + q.x) / 2, (p.z + q.z) / 2, len / 2 + 0.5)) {
    if (c.circleRadius != null) continue;
    if (c.baseYAt) { const base = c.baseYAt(p.x, p.z); if (p.y < base - 0.8 || p.y > base + 2) continue; }
    if (q.x > c.minX - 0.45 && q.x < c.maxX + 0.45 && q.z > c.minZ - 0.45 && q.z < c.maxZ + 0.45) continue;   // what it stands in
    if (p.x > c.minX - 0.05 && p.x < c.maxX + 0.05 && p.z > c.minZ - 0.05 && p.z < c.maxZ + 0.05) continue;   // what you stand in (a ramp, a pushed edge)
    let t0 = 0, t1 = 1;   // does the line from you to it cross the box (a hair inside its faces, so grazing a corner is fine)?
    if (Math.abs(dx) < 1e-9) { if (p.x <= c.minX + 0.02 || p.x >= c.maxX - 0.02) continue; }
    else { let a = (c.minX + 0.02 - p.x) / dx, b = (c.maxX - 0.02 - p.x) / dx; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 >= t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (p.z <= c.minZ + 0.02 || p.z >= c.maxZ - 0.02) continue; }
    else { let a = (c.minZ + 0.02 - p.z) / dz, b = (c.maxZ - 0.02 - p.z) / dz; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 >= t1) continue; }
    return true;
  }
  return false;
}
