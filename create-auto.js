// CREATE MODE: Auto create. Pick what kind of world you want and how big, and it lays one out for you from the
// same catalogue you build with (so you can change anything afterwards):
//   - Gun fighting: a walled arena of concrete and paving with warehouses you can go into, containers, crates,
//     barriers and sandbags for cover, a weapon stand of every kind at your end, a few soldiers on your side, and
//     gangsters, raiders and blaster troopers dug in at the far end.
//   - Town: a grid of streets, houses and terraces, shops and a café, a school, a police station, a hospital and
//     a fire station, parked cars, and people who work in them.
//   - City: wider streets, office towers and blocks of flats, a supermarket, more cars and office workers.
//   - Village: one crossroads, cottages and bungalows among lawns, trees, ponds and hedges, a shop and a café.
// Everything goes through the same checks as placing by hand: nothing ends up inside anything else.
export const THEMES = {
  fight: { name: 'Gun fighting', icon: '🔫' },
  town: { name: 'Town', icon: '🏘️' },
  city: { name: 'City', icon: '🏙️' },
  village: { name: 'Village', icon: '🌳' },
};
export const SIZES = { small: { name: 'Small', n: 2 }, medium: { name: 'Medium', n: 3 }, large: { name: 'Large', n: 4 } };

export function autoCreate({ theme = 'town', size = 'medium', people = true, cars = true, weapons = true, seed = Date.now() }, api) {
  const { BY_ID, blocked, add } = api;
  let s = (seed % 2147483646) + 1; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const pick = a => a[Math.floor(r() * a.length)];
  const N = SIZES[size]?.n ?? 3;
  const put = (id, x, z, rot = 0, extra = {}) => { const def = BY_ID[id]; if (!def) return false; if (blocked(def, x, z, rot)) return false; add({ p: id, x, z, r: rot, ...extra }); return true; };
  // try a few spots near (x, z)
  const near = (id, x, z, rad, rot = 0, tries = 12) => { for (let i = 0; i < tries; i++) if (put(id, Math.round(x + (r() - .5) * 2 * rad), Math.round(z + (r() - .5) * 2 * rad), rot)) return true; return false; };
  const cars_ = ['car-hatch', 'car-saloon', 'car-suv', 'car-sports', 'car-taxi', 'car-van'];
  let start = { x: 0, z: 0 };

  if (theme === 'fight') {
    const L = 30 + N * 15, half = L / 2;   // the arena: L metres square, centred on 0, 0; you start at +z
    for (let x = -half + 5; x < half; x += 10) for (let z = -half + 5; z < half; z += 10) put(r() < .7 ? 'plaza' : 'pavement', x, z);
    for (let x = -half + 2; x < half; x += 4) { put('railing', x, -half - .5); put('railing', x, half + .5); }
    for (let z = -half + 2; z < half; z += 4) { put('railing', -half - .5, z, 1); put('railing', half + .5, z, 1); }
    // warehouses in the middle band, doors facing each way
    const nW = 1 + N; for (let i = 0; i < nW; i++) near('warehouse', (i - (nW - 1) / 2) * (L / nW), (r() - .5) * L * .2, 4, r() < .5 ? 0 : 2, 20);
    // cover everywhere else
    for (let i = 0; i < N * 9; i++) near(pick(['crates', 'barrier', 'sandbags', 'barrier', 'container', 'crates']), (r() - .5) * L * .9, (r() - .5) * L * .9, 1, Math.floor(r() * 4), 4);
    if (cars) for (let i = 0; i < N * 2; i++) near(pick(cars_), (r() - .5) * L * .8, (r() - .5) * L * .6, 3, Math.floor(r() * 4), 6);
    // your end: weapons on stands, and soldiers on your side
    const yz = half - 6;
    if (weapons) ['wpn-pistol', 'wpn-rifle', 'wpn-shotgun', 'wpn-blaster', 'wpn-plasma', 'wpn-rocket'].forEach((id, i) => near(id, -7.5 + i * 3, yz, .5, 0, 8));
    if (people) {
      for (let i = 0; i < N + 1; i++) near('person-soldier', (r() - .5) * L * .5, yz - 4, 3);
      // the enemy, dug in at the far end and in the middle
      const foes = ['person-gangster', 'person-gangster', 'person-raider', 'person-blasterman'];
      for (let i = 0; i < N * 5; i++) near(pick(foes), (r() - .5) * L * .85, -half + 4 + r() * L * .45, 3);
    }
    start = { x: 0, z: half - 2 };
  } else {
    const city = theme === 'city', village = theme === 'village';
    const B = village ? 50 : city ? 50 : 40, blocks = village ? Math.max(1, N - 1) : N;   // block pitch and how many blocks each way
    const W = blocks * B;
    // roads: a grid of 10 m tiles on lines every B metres (a village gets just its crossroads' worth)
    const lines = []; for (let k = 0; k <= blocks; k++) lines.push(k * B - W / 2);
    for (const lx of lines) for (const lz of lines) put('cross', lx + 5, lz + 5);
    for (const lx of lines) for (const lz of lines.slice(0, -1)) for (let z = lz + 15; z < lz + B; z += 10) put(village ? 'road' : (r() < .12 ? 'zebra' : 'road'), lx + 5, z, 0);
    for (const lz of lines) for (const lx of lines.slice(0, -1)) for (let x = lx + 15; x < lx + B; x += 10) put('road', x, lz + 5, 1);
    // the mix of buildings
    const homes = village ? ['cottage', 'bungalow', 'cottage', 'house'] : city ? ['flats', 'flats', 'office', 'terrace'] : ['house', 'cottage', 'terrace', 'bungalow', 'house'];
    const civic = village ? ['shop', 'cafe'] : city ? ['supermarket', 'hospital', 'police', 'fire', 'school', 'shop', 'cafe', 'cafe', 'office'] : ['shop', 'cafe', 'school', 'police', 'hospital', 'fire', 'supermarket'];
    let civicLeft = [...civic];
    for (let bx = 0; bx < blocks; bx++) for (let bz = 0; bz < blocks; bz++) {
      const x0 = lines[bx] + 10, x1 = lines[bx + 1], z0 = lines[bz] + 10, z1 = lines[bz + 1];
      // two rows: one facing the road to the south (+z), one facing north (turned round)
      for (const [face, rot] of [[1, 0], [-1, 2]]) {
        let x = x0 + 1;
        while (x < x1 - 6) {
          const id = civicLeft.length && r() < .45 ? civicLeft.shift() : pick(homes), def = BY_ID[id];
          const w = def.w, d = def.d;
          if (x + w > x1 - 1) { if (id !== homes[0]) civicLeft.unshift(id); break; }
          const zc = face > 0 ? z1 - 1.5 - d / 2 : z0 + 1.5 + d / 2;
          if (put(id, x + w / 2, zc, rot)) x += w + (village ? 4 + Math.floor(r() * 6) : 2); else { if (civic.includes(id)) civicLeft.push(id); x += 3; }
        }
      }
      // what's left in the middle of the block: lawn, trees, and in a village a pond, beds and hedges
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      put('lawn', Math.floor(mx / 10) * 10 + 5, Math.floor(mz / 10) * 10 + 5);
      for (let i = 0; i < (village ? 8 : 3); i++) near(pick(['tree-oak', 'tree-birch', 'tree-maple', 'tree-pine', 'tree-cherry', 'tree-willow', 'tree-beech']), mx, mz, (x1 - x0) / 2 - 3, 0, 6);
      if (village) { near('pond', mx, mz, 6); near('bench', mx, mz, 6); near(pick(['bed-tApeldoorn', 'bed-rIngrid', 'bed-lavender']), mx, mz, 8); }
      else near(pick(['bench', 'fountain', 'picnic']), mx, mz, 4);
    }
    // street things along the roads
    for (const lx of lines) for (let z = -W / 2 + 12; z < W / 2; z += 14) { put('lamp', lx + 5 + 4.5, z); }
    // parked cars, on the left of the road
    if (cars) for (let i = 0; i < (city ? 6 : 3) * blocks * blocks; i++) { const lx = pick(lines); near(pick(cars_), lx + 5 + 1.6, -W / 2 + r() * W, 0, r() < .5 ? 0 : 2, 3); }
    // people with jobs, near the buildings they'll go to
    if (people) {
      const jobs = village ? ['resident', 'resident', 'resident', 'shopkeeper', 'waiter', 'jogger', 'builder'] : city ? ['office', 'office', 'resident', 'shopkeeper', 'waiter', 'police', 'police', 'doctor', 'jogger', 'teacher', 'firefighter', 'builder'] : ['resident', 'resident', 'resident', 'shopkeeper', 'waiter', 'teacher', 'police', 'doctor', 'firefighter', 'jogger', 'builder'];
      for (let i = 0; i < (city ? 10 : 6) * blocks * blocks; i++) near('person-' + pick(jobs), pick(lines) + 5 + (r() < .5 ? 4 : -4), -W / 2 + r() * W, 1, 0, 6);
      if (weapons) for (let i = 0; i < blocks; i++) near('person-gangster', (r() - .5) * W, (r() - .5) * W, 6);
    }
    if (weapons) ['wpn-pistol', 'wpn-rifle', 'wpn-blaster'].forEach((id, i) => near(id, lines[0] + 5 - 4, lines[0] + 15 + i * 3, 1));
    start = { x: lines[0] + 5, z: lines[0] + 12 };
  }
  return { start, name: `${THEMES[theme]?.name || 'My'} world (${SIZES[size]?.name.toLowerCase() || size})` };
}
