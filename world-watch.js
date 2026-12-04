// WORLD WATCH — the residents notice when the world doesn't make sense, and say so.
//
// The people of this world know that the laws of nature and of the city were written by THE LAWGIVER
// (the AI that builds this world). They also believe in a SUPREME BEING above even the Lawgiver, though
// they know nothing about it except that it exists.
//
// When a resident sees something wrong, they report it:
//  • Things that break the laws of nature are put right on the spot by the RULE KEEPERS (the world's
//    own enforcement bots): a car driving on the sea is towed back to land, a car stuck inside a
//    building is pulled out, a person floating in the air or sunk into the ground is set back on their
//    feet, and someone stuck against a wall is moved on.
//  • Things only the Lawgiver can change, such as a building standing in the road or a run-down eyesore,
//    become PETITIONS TO THE LAWGIVER.
// Every report (fixed or not) is kept in the City Hall panel and sent to /api/world-report, so the
// Lawgiver can read them and fix the causes. You can add your own note there too.
import * as THREE from 'three';

const KEY = 'aw.petitions.v1';
const LAND_KINDS = new Set(['car', 'police', 'bus', 'ambulance', 'tank', 'bicycle', 'motorcycle', 'truck', 'lorry', 'fire', 'van']);
const WORDS = {
  'car-on-water': ['A car was driving on the water! Cars sink, everyone knows that. The Lawgiver must hear of this.', 'I saw a car cross the sea like it was a road. That breaks the laws of nature.'],
  'car-in-building': ['A car was stuck right inside a building. Walls are walls! I hope the Lawgiver sees.', 'There is a car half inside that wall. The Rule Keepers had to pull it out.'],
  'person-floating': ['Someone was floating in the air, feet off the ground. That is not how the world works.'],
  'person-underground': ['A person was sunk into the ground up to the waist! The Rule Keepers lifted them out.'],
  'person-stuck': ['Someone kept walking into a wall, going nowhere. The Rule Keepers moved them on.'],
  'building-on-road': ['A building stands right across the road here. Who builds on a road? I petition the Lawgiver to move it.', 'The road runs straight into a building. It makes no sense. Lawgiver, please fix it.'],
  'shabby-building': ["This building doesn't look nice: it is falling apart. I ask the Lawgiver to have it rebuilt.", 'What an eyesore. Peeling, cracked, run-down. Surely the Lawgiver meant better for this street.'],
  'note': [''],
  'person-invisible': ['I can hear someone right here, but I can\'t see them. People don\'t just vanish. The Lawgiver must hear of this.', 'Someone walked past me and there was nobody there. That breaks the laws of nature.'],
  'people-piled': ['Several people are standing inside one another, all on one spot. Two people can\'t be in the same place!'],
  'grass-on-road': ['Grass is growing straight through the road.'], 'grass-in-building': ['Grass is growing inside a building.'],
  'surface-overlap': ['Two floors lie on top of each other and flicker.'], 'building-overlap': ['Two buildings stand inside each other.'],
};
const TITLES = { 'person-invisible': 'Person invisible', 'people-piled': 'People standing inside each other', 'car-on-water': 'Car driving on water', 'car-in-building': 'Car inside a building', 'person-floating': 'Person floating', 'person-underground': 'Person in the ground', 'person-stuck': 'Person stuck', 'building-on-road': 'Building across a road', 'shabby-building': "Building doesn't look nice", note: 'Note from the newcomer', 'grass-on-road': 'Grass on a road', 'grass-in-building': 'Grass inside a building', 'surface-overlap': 'Overlapping surfaces', 'building-overlap': 'Buildings inside each other' };

export function createWorldWatch(ctx) {
  let list = []; try { list = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 200))); } catch { } };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function report(cat, pos, { who = null, fixed = false, words = null, subject = null, ids = null } = {}) {
    const key = cat + ':' + Math.round(pos.x / 25) + ',' + Math.round(pos.z / 25);
    let r = list.find(x => x.key === key);
    const name = who ? (ctx.nameOf(who) || 'A resident') : 'A resident';
    if (!r) { r = { key, cat, title: TITLES[cat], x: Math.round(pos.x), z: Math.round(pos.z), first: Date.now(), count: 0, fixed: 0, who: [], words: words || pick(WORDS[cat]), sent: false }; list.unshift(r); ctx.onNew?.(r, name); }
    // the IDs of what was seen and who saw it, so the Lawgiver knows exactly which thing it is
    const sid = subject ? ctx.idOf?.(subject) : /building/.test(cat) ? ctx.nearestId?.(pos, ['BLD-']) : null, wid = who ? ctx.idOf?.(who) : ctx.playerId?.();
    r.ids ||= []; for (const i of [sid, ...(ids || [])]) if (i && !r.ids.includes(i) && r.ids.length < 6) r.ids.push(i); r.reporters ||= []; if (wid && !r.reporters.includes(wid) && r.reporters.length < 6) r.reporters.push(wid);
    r.count++; r.last = Date.now(); if (fixed) r.fixed++; if (!r.who.includes(name) && r.who.length < 6) r.who.push(name);
    r.status = fixed ? 'Put right by the Rule Keepers (the cause is with the Lawgiver)' : 'Awaiting the Lawgiver';
    r.sent = false; save();
    if (who && who.alive && !who.hidden) ctx.say?.(who, fixed ? 'That breaks the laws! Rule Keepers!' : 'The Lawgiver should see this…');
    return r;
  }
  // ---- a Rule Keeper's mark: a brief ring of light where the world was put right ------------------
  const ringGeo = new THREE.TorusGeometry(1.2, .06, 8, 40), marks = [];
  function mark(pos, what) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: .9 }));
    m.position.set(pos.x, pos.y + .2, pos.z); m.rotation.x = Math.PI / 2; ctx.scene.add(m); marks.push({ m, t: 1.6 });
    if (pos.distanceTo(ctx.playerPosition()) < 80) ctx.toast('⚖️ The Rule Keepers set it right: ' + what + '.');
  }
  const witness = pos => ctx.peds().find(e => e.alive && !e.hidden && e.root.position.distanceTo(pos) < 35);

  // ---- the laws of nature, checked around you -------------------------------------------------------
  const lastOk = new WeakMap(), still = new WeakMap(), odd = new WeakMap();
  function checkVehicles() {
    const pp = ctx.playerPosition();
    for (const v of ctx.vehicles()) {
      if (!LAND_KINDS.has(v.kind) || v === ctx.driving() || v.amphibious) continue;
      const p = v.group.position; if (p.distanceTo(pp) > 150) continue;
      const wet = ctx.isWater(p.x, p.z, p.y) && p.y < 1.5, inside = ctx.blockedAt(p.x, p.z, .9);
      if (!wet && !inside) { lastOk.set(v, p.clone()); still.set(v, 0); continue; }
      const back = lastOk.get(v);
      if (wet) {
        report('car-on-water', p, { who: witness(p), fixed: !!back, subject: v });
        if (back) { p.copy(back); v.speed = 0; mark(p, 'a vehicle was driving on the water'); }
      } else {
        const n = (still.get(v) || 0) + 1; still.set(v, n);
        if (n >= 3) { report('car-in-building', p, { who: witness(p), fixed: !!back, subject: v }); if (back) { p.copy(back); v.speed = 0; mark(p, 'a vehicle was stuck inside a building'); } still.set(v, 0); }
      }
    }
  }
  function checkPeople() {
    const pp = ctx.playerPosition();
    for (const e of ctx.peds()) {
      if (!e.alive || e.hidden || e.root.position.distanceTo(pp) > 90 || !e.ped) continue;
      const p = e.root.position, g = ctx.groundY(p.x, p.z, p.y), o = odd.get(e) || { f: 0, at: p.clone(), t: 0 };
      if (p.y - g > 1.6 && e.onGround !== false && !['riding', 'boarding'].includes(e.ped.state)) o.f++; else if (g - p.y > .9) o.f--; else o.f = 0;
      if (o.f >= 3) { report('person-floating', p, { who: witness(p), fixed: true, subject: e }); p.y = g; mark(p, 'someone was floating in the air'); o.f = 0; }
      if (o.f <= -3) { report('person-underground', p, { who: witness(p), fixed: true, subject: e }); p.y = g; mark(p, 'someone was sunk into the ground'); o.f = 0; }
      if (e.ped.state === 'wander') {
        if (p.distanceTo(o.at) > .6) { o.at.copy(p); o.t = 0; }
        else if ((o.t += 2) >= 24) { report('person-stuck', p, { who: witness(p), fixed: true, subject: e }); ctx.unstick(e); mark(e.root.position, 'someone was stuck against a wall'); o.t = 0; o.at.copy(e.root.position); }
      } else o.t = 0;
      odd.set(e, o);
    }
    // a person who is out and about must be seen; and no two people stand in exactly the same spot
    const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, spots = new Map();
    for (const e of ctx.peds()) {
      // (only people walking about: drivers, people indoors or asleep and the dead are out of sight on purpose)
      if (!e.alive || e.hidden || e.adminGone || !e.root?.parent || !['wander', 'toStop'].includes(e.ped?.state) || e.root.position.distanceTo(pp) > 60) continue;
      const p = e.root.position;
      if (!vis(e.root)) { report('person-invisible', p, { who: witness(p), fixed: true, subject: e }); for (let q = e.root; q && q.parent; q = q.parent) q.visible = true; mark(p, 'someone had turned invisible'); }
      if (e.ped?.state === 'wander') { const k = Math.round(p.x * 4) + ',' + Math.round(p.z * 4), l = spots.get(k) || []; l.push(e); spots.set(k, l); }
    }
    for (const l of spots.values()) if (l.length >= 3) { const p = l[0].root.position; report('people-piled', p, { who: witness(p), fixed: true, subject: l[0] }); l.slice(1).forEach((e, i) => { e.root.position.x += Math.cos(i * 2.1) * 0.9; e.root.position.z += Math.sin(i * 2.1) * 0.9; }); mark(p, 'people were standing inside one another'); }
  }
  // ---- things only the Lawgiver can change: found once, reported when someone walks past ----------------
  let flaws = null;
  function findFlaws() {
    flaws = [];
    const roads = ctx.roadRects();
    for (const b of ctx.buildings()) {
      if (!b.alive || !b.w) continue;
      const bx0 = b.x - b.w / 2, bx1 = b.x + b.w / 2, bz0 = b.z - b.d / 2, bz1 = b.z + b.d / 2;
      for (const r of roads) {
        const ox = Math.min(bx1, r.maxX) - Math.max(bx0, r.minX), oz = Math.min(bz1, r.maxZ) - Math.max(bz0, r.minZ);
        if (!(ox > 1.5 && oz > 1.5)) continue;
        // (dark squares of ground, plazas and car parks under a building aren't roads: a road is a long, narrow strip,
        // and a building is only "across" it when it blocks most of its width, kerb to kerb)
        const rw = Math.min(r.maxX - r.minX, r.maxZ - r.minZ), rl = Math.max(r.maxX - r.minX, r.maxZ - r.minZ), along = r.maxX - r.minX >= r.maxZ - r.minZ ? 'x' : 'z';
        if (rw > 18 || rl < rw * 2.5) continue;
        if ((along === 'x' ? oz : ox) < rw * 0.6) continue;
        { flaws.push({ cat: 'building-on-road', pos: new THREE.Vector3((Math.max(bx0, r.minX) + Math.min(bx1, r.maxX)) / 2, 0, (Math.max(bz0, r.minZ) + Math.min(bz1, r.maxZ)) / 2) }); break; }
      }
      if ((ctx.condition?.(b) ?? 100) < 35) flaws.push({ cat: 'shabby-building', pos: new THREE.Vector3(b.x, 0, b.z), b });
    }
  }
  function checkFlaws() {
    if (!flaws) return;
    const pp = ctx.playerPosition();
    for (const f of flaws) {
      if (f.done || f.pos.distanceTo(pp) > 120) continue;
      if (f.b && (ctx.condition?.(f.b) ?? 100) >= 35) { f.done = true; continue; }   // since repaired
      const who = witness(f.pos); if (who && Math.random() < .25) { report(f.cat, f.pos, { who, subject: f.b || null }); f.done = true; }
    }
  }
  // ---- sending reports to the Lawgiver ------------------------------------------------------------------
  let sending = false;
  // (a report's pictures go only to the Lawgiver's store (ctx.keep), one report with pictures at a time; once they're
  // kept, only small thumbnails stay on this device)
  const waitingPics = r => r.photos?.length && !r.photosKept;
  async function upload() {
    const fresh = list.filter(r => !r.sent && !waitingPics(r)).slice(0, 20), withPics = list.find(waitingPics);
    const batch = withPics ? [...fresh.slice(0, 19), withPics] : fresh, post = batch.filter(r => !r.sent);
    if (!batch.length || sending || !navigator.onLine) return;
    sending = true;
    try {
      let ok = false;
      if (post.length) { try { ok = (await fetch('/api/world-report', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ reports: post.map(({ key, cat, title, x, z, count, fixed, who, words, status, first, last, ids, reporters, photos }) => ({ key, cat, title, x, z, count, fixed, who, words, status, first, last, ids, reporters, pictures: photos?.length || 0 })) }) })).ok; } catch { } }
      let kept = false; try { kept = !!(await ctx.keep?.(batch)); } catch { }
      if (ok || kept) for (const r of post) r.sent = true;
      if (kept) for (const r of batch) if (waitingPics(r)) { r.photosKept = true; r.sent = true; delete r.photos; }
      save();
    } catch { } finally { sending = false; }
  }
  // a small copy of a picture, for your own list of reports
  function thumbOf(src, done) { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 128; c.height = Math.round(128 * im.naturalHeight / im.naturalWidth) || 84; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); done(c.toDataURL('image/jpeg', 0.6)); }; im.onerror = () => done(null); im.src = src; }
  let t = 0, slow = 0, up = 30;
  setTimeout(findFlaws, 6000);
  return {
    list, report,
    note(text, kind = 'note', photos = []) {
      const r = report('note', ctx.playerPosition(), { words: String(text).slice(0, 500) }); r.key += ':' + Date.now(); r.title = kind && kind !== 'note' ? 'Player report: ' + kind : 'Player report'; r.who = [ctx.playerName?.() || 'The newcomer'];
      const pics = (photos || []).filter(p => typeof p === 'string' && p.startsWith('data:image/jpeg;base64,') && p.length < 200000).slice(0, 3);
      if (pics.length) { r.photos = pics; r.thumbs = []; pics.forEach((p, i) => thumbOf(p, t => { if (t) { r.thumbs[i] = t; save(); } })); }
      save(); upload(); return r;
    },
    get flawCount() { return flaws ? flaws.length : null; },
    update(dt) {
      for (const k of [...marks]) { k.t -= dt; k.m.scale.setScalar(1 + (1.6 - k.t)); k.m.material.opacity = Math.max(0, k.t / 1.6); if (k.t <= 0) { ctx.scene.remove(k.m); k.m.material.dispose(); marks.splice(marks.indexOf(k), 1); } }
      t -= dt; slow -= dt; up -= dt;
      if (t <= 0) { t = 1; checkVehicles(); }
      if (slow <= 0) { slow = 2; checkPeople(); checkFlaws(); }
      if (up <= 0) { up = 90; upload(); }
    },
  };
}
