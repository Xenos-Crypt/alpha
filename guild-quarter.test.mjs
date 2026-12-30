// The streets of the new districts lead somewhere: no branch shop stands on one, and the Guild Quarter's street is
// clear from the north road to the Hunter Association's door. (The Northfield shop stood across it, and the contract
// board's obelisk in the middle of it.)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BRANCHES, branchFrame } from './branches.js';
import { ACCESS_ROADS } from './access-roads.js';

const src = readFileSync(new URL('./frontier-world.js', import.meta.url), 'utf8');
const n = '(-?[\\d.]+)', roads = [...src.matchAll(new RegExp(`\\broad\\(${n}, ${n}, ${n}, ${n}, ${n}`, 'g'))].map(m => {
  const [x0, z0, x1, z1, w] = m.slice(1).map(Number), alongX = z0 === z1;
  return { minX: Math.min(x0, x1) - (alongX ? 0 : w / 2), maxX: Math.max(x0, x1) + (alongX ? 0 : w / 2), minZ: Math.min(z0, z1) - (alongX ? w / 2 : 0), maxZ: Math.max(z0, z1) + (alongX ? w / 2 : 0) }; });
const hits = (a, b) => a.maxX > b.minX && a.minX < b.maxX && a.maxZ > b.minZ && a.minZ < b.maxZ;

test('no branch building stands on a road', () => {
  assert(roads.length >= 5, 'the frontier roads were found');
  const all = [...roads, ...ACCESS_ROADS.map(([minX, maxX, minZ, maxZ]) => ({ minX, maxX, minZ, maxZ }))];
  for (const b of BRANCHES) for (const r of all) assert(!hits(branchFrame(b).rect(0), r), `${b.name} stands on the road ${JSON.stringify(r)}`);
});

test('the contract board stands beside the street, and is read where it stands', () => {
  const street = roads.find(r => r.minX === -204 && r.maxX === -196), [, w, x, z] = src.match(/box\(([\d.]+), 7, 2\.4, (-?[\d.]+), 3\.5, (-?[\d.]+), C\.darkStone/).map(Number);
  assert(x - w / 2 > street.maxX + 2 || x + w / 2 < street.minX - 2, 'clear of the carriageway');
  const main = readFileSync(new URL('./main.js', import.meta.url), 'utf8'), desk = main.match(/Vector3\((-?[\d.]+),\.2,(-?[\d.]+)\),'board'/).map(Number);
  assert.equal(desk[1], x); assert(Math.abs(desk[2] - z) < 5);
});
