// WHERE THE COUNTRY IS BARE: the open land inside the dome that woodland.js covers with forest.
//
// Worked out once from the finished world (20 Dec 2026), not at every load: everything that stands or lies on the ground was
// drawn onto a 2 m map (buildings, roads, floors, fences, walls, water, hills, rails, trees), and a 10 m square is bare if it is
// 8.5 m or more from all of it and from every map pin. Left out on purpose: the raceway's infield, the airport and both ends of
// its runway, the missile base, Skyhaven's port and the houses round the driving school, the parks, Fort Halberd and the space
// centre. Anything built later is respected when the game loads: no tree is planted on it (woodland.js, ctx.free).
//
// One row of squares per line of z, from north to south, rows split by "|". In a row: how many squares are not bare, then how
// many are, and so on, in base 36.
export const LAND = { x0: -1190, z0: -1210, cell: 10, n: 272 };
const ROWS = (
  '||||3h.m|38.14|33.1e|2y.1h|2u.i|2r.l|2n.p|2k.s|2i.u|2f.x.1p.4|2d.z.1p.6|2a.12.1p.9|28.14.1p.b|26.16.1p.d|24.17.1q.f|22.19.1q.h|20.1b.23.6|1z.1c.23.7|1x.2.14.9.22.9|1v.4.15.8.22.b|1u.5.15.8.22.c|1s.7.1' +
  '5.8.22.e|1r.8.15.8.22.f|1p.a.15.8.22.h|1o.b.15.8.22.i|1m.d.15.8.22.k|1l.e.15.8.22.l|1k.f.15.8.22.m|1i.h.15.f.u.2.4.3.k.w|1h.i.15.f.u.9.k.x|1g.j.15.f.1n.y|1f.k.15.f.1n.z|1e.l.15.f.1n.10|1c.n.15.f.1n.12' +
  '|1b.o.15.f.1n.13|1a.p.15.f.h.4.4.4.u.14|19.q.15.f.h.4.4.4.t.16|18.r.15.g.g.g.l.1b|17.s.3b.13|16.t.3b.14|15.u.3b.15|14.v.3b.16|13.2n.r.5.i.1d|12.2o.r.5.i.1e|11.6.11.1h.1f.1f|11.6.11.1h.18.1.6.1f|10.7.1' +
  '1.1h.17.1o|z.8.11.1i.16.1p|y.9.11.1i.16.1q|x.a.11.1i.16.1r|w.b.11.1i.16.1s|28.1c.1z.15|28.1c.20.15|28.1a.22.16|28.19.10.1.12.17|28.19.w.7.10.17|s.1.1f.19.10.3.10.18|r.2.1f.h.5.n.10.3.10.19|r.2.1o.7.6.' +
  'm.v.1.5.3.10.19|q.3.1r.4.6.5.3.e.q.1.4.1.5.3.10.1a|p.4.1r.4.6.4.5.d.3.2.f.7.4.1.5.3.10.1b|p.4.1f.7.5.4.6.4.5.d.3.2.f.7.4.9.10.1b|o.5.1f.7.5.4.6.4.5.d.z.5.10.1c|n.6.1f.9.2.6.4.6.3.e.10.4.10.1d|n.6.1f.h' +
  '.4.n.10.4.10.1d|m.7.1f.h.4.n.10.4.10.1e|m.7.1f.f.9.f.15.4.10.1e|l.8.1f.7.5.3.9.2.5.2.4.2.15.4.10.1f|k.a.1e.7.5.3.8.3.5.2.4.2.e.7.k.4.10.1g|k.n.11.4.8.3.8.3.5.2.5.1.15.4.10.1g|j.o.1d.3.9.1.6.2.5.1.15.4' +
  '.10.1h|j.o.4d.1h|i.p.4c.1j|i.p.3x.1y|h.q.3x.1z|h.q.11.3.q.8.d.1.5.1.5.2.7.q.5.21|g.r.11.3.q.8.d.1.5.1.5.2.7.q.5.22|g.r.11.3.m.c.9.i.7.q.5.22|f.v.a.1.c.f.3.2.4.2.3.1.9.7.b.i.7.q.5.23|f.v.a.1.c.w.7.6.b.' +
  '1h.3.24|f.v.a.1.c.w.7.6.c.3n|e.w.a.1.c.w.7.6.c.3o|e.17.c.w.7.7.b.3o|d.18.c.w.7.9.8.2g.s.i|d.18.c.w.7.9.8.2g.s.i|d.18.c.1c.9.2f.s.i|c.19.c.1c.9.2f.s.j|c.19.c.1c.9.2f.s.j|b.w.z.13.9.2f.s.k|b.w.z.13.4.1.' +
  '3.d.6.2.6.1p.s.k|b.w.z.13.4.h.e.w.f.e.s.k|a.x.z.i.6.f.a.b.e.w.f.e.s.l|a.x.z.g.9.e.b.6.3.1.e.w.f.e.s.3|a.x.z.6.6.4.a.d.b.5.j.w.f.e.s.3|a.x.z.6.k.d.b.5.i.x.f.e.s.3|9.y.z.6.l.c.b.5.i.x.f.e.s.3|9.y.z.6.l.' +
  'c.b.5.i.4.18.8.4.2.t.2|9.b.4.j.z.6.l.6.5.1.b.5.7.f.18.8.4.2.t.2|8.b.6.i.z.6.1k.f.18.8.4.2.t.2|8.b.6.i.z.6.1k.f.18.8.4.2.s.3|t.e.z.6.1k.f.18.7.5.2.s.3|t.e.z.b.1f.f.18.7.5.2.s.3|t.e.z.b.1e.g.18.6.6.2.s.' +
  '3.k.1|t.e.z.b.1e.g.18.6.6.2.s.3.k.1|t.e.z.b.1g.e.18.7.5.2.s.3.k.1|t.e.z.m.18.8.1b.8.4.2.s.3.k.1|t.e.z.m.18.2.2n.3.k.1|6.1.m.e.z.m.18.2.2n.3.k.2|6.1.m.e.z.m.18.2.8.1.2e.3.k.2|6.1.m.e.z.m.12.8.8.1.2e.3.' +
  'k.2|6.1.m.e.z.m.12.8.8.1.2e.3.k.2|6.1.m.e.z.m.12.8.8.1.10.g.a.2.2.2.2.2.2.2.2.2.2.2.2.3.k.2|5.2.m.e.z.m.12.a.4.3.10.g.9.s.k.3|5.2.m.e.z.m.12.4.5.1.5.2.10.g.9.s.k.3|5.2.m.e.z.m.13.2.6.1.17.g.9.s.k.3|5.' +
  '2.m.e.z.m.2j.g.9.s.k.3|5.2.m.e.z.m.2j.g.9.s.k.3|5.2.m.e.z.m.2j.g.9.s.k.3|5.2.m.e.z.m.2j.g.9.s.k.3|5.2.m.e.z.m.12.1.1g.g.9.s.k.3|5.2.m.e.z.m.12.4.1d.g.4.1.4.s.k.3|4.3.m.e.z.m.12.4.1d.g.4.1.c.k.k.4|4.3.' +
  'm.e.z.m.12.4.1d.g.4.1.c.k.k.4|4.3.m.e.z.m.2j.g.4.1.c.k.k.4|4.3.m.e.z.m.23.2.9.l.4.1.c.k.k.4|4.3.m.e.z.m.23.2.9.l.4.1.4.4.4.k.k.4|4.3.m.e.z.m.1m.2.f.2.9.l.4.1.4.4.4.i.m.4|4.3.m.e.z.6.1i.1.j.3.e.2.9.l.1' +
  'l.4|4.3.m.e.z.6.1i.1.j.3.f.1.9.l.1l.4|4.3.m.e.z.6.1i.1.4.4.6.8.f.1.9.l.1l.4|4.3.m.e.z.6.1i.1.4.5.4.9.f.v.1l.4|4.3.m.e.z.6.4.6.18.1.4.2.1.f.f.v.4.2.4.3.i.4.m.4|4.3.m.e.z.6.1u.b.f.v.4.2.4.3.i.6.k.4|4.3.' +
  'm.e.z.6.1u.l.4.w.4.2.4.3.i.6.k.4|4.3.m.e.z.6.1u.l.4.w.4.2.4.3.i.6.k.4|4.3.m.e.z.6.1u.l.4.2.s.2.4.2.4.3.i.6.k.4|4.3.m.e.z.6.1u.l.4.2.s.2.4.2.4.3.i.6.k.4|4.3.m.e.z.6.1u.l.4.2.s.2.4.2.4.3.i.6.k.4|4.3.m.e' +
  '.z.6.1u.l.4.2.s.2.4.2.4.3.i.6.k.4|4.3.m.e.z.6.1u.a.19.2.4.2.4.3.i.6.k.4|4.3.m.e.10.5.1u.a.19.2.4.2.4.3.i.6.k.4|4.3.m.e.2z.a.1f.2.4.3.i.6.k.4|4.3.m.e.2z.a.1f.2.4.3.i.6.k.4|5.2.m.e.2z.a.3.6.16.2.4.3.i.6' +
  '.k.3|5.d.3.m.2z.a.3.5.5.2.10.2.5.2.i.6.k.3|5.d.3.n.2y.a.3.4.5.3.10.2.p.6.k.3|5.d.3.o.2x.a.3.3.5.4.u.2.5.1.p.6.k.3|5.d.3.o.2x.a.3.2.5.5.u.3.u.6.k.3|5.d.3.o.2x.a.3.1.5.6.u.4.t.6.k.3|5.d.3.o.2x.a.8.7.u.5' +
  '.8.2.i.6.k.3|5.d.3.o.2x.a.7.8.u.6.6.3.i.6.k.3|5.d.3.o.2x.8.8.8.v.7.5.3.i.6.k.3|6.c.3.o.2x.8.7.6.y.8.4.3.i.6.k.2|6.c.3.o.2x.8.7.6.y.8.4.3.i.6.k.2|6.c.3.o.2x.8.6.7.y.8.5.2.i.6.k.2|6.c.3.o.2x.8.6.7.y.7.6' +
  '.2.i.6.k.2|6.c.3.o.2x.8.6.7.y.7.6.2.i.6.k.2|7.b.3.g.4.4.2x.8.5.9.x.7.7.1.i.6.k.1|7.b.3.g.4.4.2x.8.5.c.u.7.7.1.i.6.k.1|7.b.3.f.6.3.2x.8.6.b.u.7.7.1.i.6.k.1|7.b.3.f.6.3.2x.8.6.b.u.7.q.6.k.1|7.b.3.f.6.3.' +
  '2x.8.6.b.u.7.q.6.k.1|8.a.3.g.4.4.2x.8.6.b.u.7.q.6|8.a.3.o.2x.8.5.c.u.7.q.6|8.a.p.2.2x.8.6.b.u.7.q.6|8.a.q.1.2x.8.6.b.u.8.p.6|9.9.p.2.2x.8.6.b.u.8.p.p|9.9.q.1.2x.4.a.b.u.8.p.p|9.9.q.1.2x.4.a.b.u.8.p.p|' +
  'a.8.q.1.u.d.1q.4.9.c.u.8.p.o|a.8.p.2.u.d.1q.4.a.b.u.8.p.o|a.8.p.2.u.2.7.4.1q.4.a.b.u.8.p.o|a.8.p.2.14.3.1q.4.a.b.u.8.p.o|b.7.p.q.h.2.1q.4.a.b.u.8.p.n|b.7.q.l.m.1.1q.4.9.c.u.5.s.n|b.7.q.l.2d.4.8.d.u.5.' +
  's.n|c.6.q.l.2d.4.3.2.4.c.u.2.v.m|c.6.q.l.2d.4.3.3.3.c.u.2.v.m|d.5.q.k.2e.4.3.3.4.b.4.l.6.1.v.l|d.5.q.k.2e.4.3.3.4.b.4.4.1j.l|d.5.p.l.2e.4.6.1.4.a.4.4.1j.l|e.4.p.l.2e.4.6.1.4.a.4.4.1j.k|e.4.p.k.2f.4.6.' +
  '2.4.9.4.4.1j.k|f.3.p.k.2v.9.4.4.1j.j|f.3.q.b.4.4.2w.8.4.4.1j.j|f.3.p.b.6.4.37.4.1j.j|g.2.f.7.4.a.6.4.37.4.1j.i|g.2.f.7.4.9.8.3.37.4.1j.i|h.1.4.8.3.7.4.9.8.3.36.5.1j.h|h.2.2.9.3.8.2.a.8.3.4u.h|i.c.3.a.' +
  'i.3.4u.g|i.c.u.4.4u.g|j.b.t.5.4u.f|j.b.o.a.4u.f|k.n.b.a.4u.e|k.n.b.a.4u.e|l.m.b.a.4u.d|m.m.a.a.4g.q|m.n.4.1.4.9.4g.r|n.r.4.9.4g.q|n.r.6.7.4g.q|o.q.7.6.2w.4.1g.p|p.p.7.6.2w.4.1g.o|p.p.8.5.2w.4.4.2.4.2.' +
  '14.o|q.o.8.5.2w.4.4.2.4.2.14.n|r.n.8.5.2w.4.4.2.4.2.14.m|r.n.8.6.2v.4.4.2.4.2.14.m|s.n.6.7.33.1.6.1.14.l|t.n.4.9.q.x.2r.k|t.x.s.y.2r.k|u.s.u.10.1v.g.g.j|v.q.v.10.1w.f.g.i|w.o.v.16.1r.f.g.h|w.n.s.1b.1q' +
  '.f.g.h|x.j.v.1q.4.h.q.f.g.g|y.h.x.1p.4.h.q.f.g.f|z.f.x.1q.4.h.q.f.g.e|10.d.11.1n.4.h.q.f.g.d|11.b.12.1n.4.h.p.j.c.d|11.b.12.1n.4.h.p.j.c.d|12.a.z.1q.4.i.o.m.e.7|13.a.13.1l.4.i.o.m.e.6|14.9.13.2.5.6.6.' +
  '8.5.7.5.7.5.1.4.2.5.7.s.8.4.8.g.5|15.8.13.2.5.6.6.8.5.7.5.7.5.1.4.2.5.7.5.7.5.7.4.8.4.8.g.4|16.7.13.1.6.2.2.1.7.7.6.6.6.6.6.1.4.1.6.6.6.6.6.6.6.6.6.6.h.3|17.8.4x.1|18.6|19.5|1a.3|1b.2.y.5.7.2.2.2.6.7.' +
  '6.6.b.1.6.2.2.2.6.6.6.6.b.1.6.6.6.6.6.9|1c.2.w.8.5.6.6.8.5.7.a.2.5.7.5.7.5.7.a.2.4.8.4.8.4.9|2a.8.5.6.6.8.5.7.a.2.5.7.5.7.5.1.4.2.a.2.4.8.4.8.4.7|2a.o.36.1|2a.o|2a.o|2a.o|2a.r.1h.5.7.n.7.c|28.t.1h.6.6' +
  '.o.6.b|26.p.2.4.r.2.o.6.6.o.6.a|23.q.5.3.r.3.n.7.5.12|23.q.6.2.r.5.l.7.5.11|23.g.2d.x|22.h.2d.w|20.j.2d.u|1y.l.2d.t|1x.m.2d.r|1z.k.2d.p|20.j.2d.o|22.h.2d.m|24.f.2d.k|26.d.2d.i|28.b.2d.g|2a.9.2d.e|2d.6' +
  '.2d.b|2f.4.2d.9|2i.1.2d.6|4w.4|4w.1||||||||||').split('|');
export const bare = (() => {
  const m = new Uint8Array(LAND.n * LAND.n);
  ROWS.forEach((r, k) => { if (!r) return; let i = 0, on = false; for (const s of r.split('.')) { const len = parseInt(s, 36); if (on) m.fill(1, k * LAND.n + i, k * LAND.n + i + len); i += len; on = !on; } });
  return m;
})();
export function isBare(x, z) { const i = Math.floor((x - LAND.x0) / LAND.cell), k = Math.floor((z - LAND.z0) / LAND.cell); return i >= 0 && k >= 0 && i < LAND.n && k < LAND.n && bare[k * LAND.n + i] === 1; }
