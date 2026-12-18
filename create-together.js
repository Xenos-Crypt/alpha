// CREATE MODE TOGETHER: everyone in the same world shares one live channel (cworld:<world id>).
// - Builders send what they changed (things put, changed or taken away); everyone else applies it straight away.
//   (Saving is separate and checked on the server: see creation_apply in world-mode.sql.)
// - Everyone sends where they are about 7 times a second: walking in Play shows a person, building shows a
//   floating marker over the spot they're looking at, each with their name.
// - Presence says who's here and what they are (creator, admin, builder, visitor), for the creator's settings.
import * as THREE from 'three';

export function createTogether(ctx) {
  // ctx: { supabase, scene, me(): {uid, name, role}, pose(): {x, y, z, yaw, mode}, onEdit(diff, from), onMeta(meta), onPeople(list), onPoke(kind, payload) }
  const clientId = (ctx.me().uid || 'guest') + ':' + Math.random().toString(36).slice(2, 8);
  let ch = null, worldId = null, ready = false, poseT = 0, epoch = 0;
  const others = new Map();   // clientId -> { g, label, target, seen, mode }

  async function join(id) {
    await leave(); worldId = id; const mine = ++epoch;
    try { await ctx.supabase.realtime.setAuth(); } catch { }
    if (mine !== epoch) return;
    ch = ctx.supabase.channel('cworld:' + id, { config: { private: true, presence: { key: clientId }, broadcast: { self: false } } });
    ch.on('broadcast', { event: 'edit' }, ({ payload }) => { if (payload?.from !== clientId) ctx.onEdit?.(payload, payload.from); })
      .on('broadcast', { event: 'meta' }, ({ payload }) => { if (payload?.from !== clientId) ctx.onMeta?.(payload); })
      .on('broadcast', { event: 'pose' }, ({ payload }) => { if (payload?.from && payload.from !== clientId) pose(payload); })
      .on('broadcast', { event: 'poke' }, ({ payload }) => { if (payload?.from !== clientId && (!payload.to || payload.to === ctx.me().uid)) ctx.onPoke?.(payload.kind, payload); })
      .on('presence', { event: 'sync' }, () => { ctx.onPeople?.(people()); for (const k of [...others.keys()]) if (!ch?.presenceState()[k]) drop(k); })
      .subscribe(async st => { if (mine !== epoch) return; ready = st === 'SUBSCRIBED'; if (ready) await track(); });
  }
  async function leave() { epoch++; ready = false; for (const k of [...others.keys()]) drop(k); if (ch) { const c = ch; ch = null; try { await ctx.supabase.removeChannel(c); } catch { } } worldId = null; ctx.onPeople?.([]); }
  function track() { const m = ctx.me(); return ch?.track({ name: m.name, role: m.role, uid: m.uid || null }).catch(() => { }); }
  function send(event, payload) { if (!ready || !ch) return; ch.send({ type: 'broadcast', event, payload: { ...payload, from: clientId } }).catch(() => { }); }
  function people() {
    const st = ch?.presenceState?.() || {}, out = [];
    for (const [k, list] of Object.entries(st)) { const p = list?.[0] || {}; out.push({ key: k, me: k === clientId, name: String(p.name || 'Player').slice(0, 24), role: p.role || 'visitor', uid: p.uid || null }); }
    return out.sort((a, b) => (b.me - a.me) || a.name.localeCompare(b.name));
  }

  // ---- other players in the world
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3867d6, roughness: .6 }), skinMat = new THREE.MeshStandardMaterial({ color: 0xc68642, roughness: .7 });
  const orbMat = new THREE.MeshBasicMaterial({ color: 0xffd43b, transparent: true, opacity: .85 });
  function nameTag(text) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d');
    g.fillStyle = 'rgba(10,16,28,.75)'; g.beginPath(); g.roundRect(4, 8, 248, 48, 14); g.fill();
    g.fillStyle = '#fff'; g.font = '600 26px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text.slice(0, 18), 128, 33);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true })); s.scale.set(2.4, .6, 1); s.renderOrder = 10; return s;
  }
  function figure(name) {
    const g = new THREE.Group();
    const walker = new THREE.Group(); const body = new THREE.Mesh(new THREE.CapsuleGeometry(.3, .8, 4, 10), bodyMat); body.position.y = .85; walker.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), skinMat); head.position.y = 1.62; walker.add(head);
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(.5), orbMat); orb.position.y = 0;
    const label = nameTag(name); g.add(walker, orb, label); g.userData = { walker, orb, label }; ctx.scene.add(g); return g;
  }
  function pose(p) {
    let o = others.get(p.from);
    if (!o) { o = { g: figure(String(p.name || 'Player')), target: new THREE.Vector3(p.x, p.y, p.z), yaw: p.yaw || 0, name: p.name }; o.g.position.copy(o.target); others.set(p.from, o); }
    if (p.name && p.name !== o.name) { o.g.remove(o.g.userData.label); o.g.userData.label = nameTag(p.name); o.g.add(o.g.userData.label); o.name = p.name; }
    o.target.set(+p.x || 0, +p.y || 0, +p.z || 0); o.yaw = +p.yaw || 0; o.mode = p.mode; o.seen = performance.now();
  }
  function drop(k) { const o = others.get(k); if (!o) return; ctx.scene.remove(o.g); others.delete(k); }

  return {
    join, leave, people,
    get live() { return ready; }, get worldId() { return worldId; }, get count() { return others.size; },
    retrack: () => track(),
    edit(diff) { send('edit', diff); },
    meta(m) { send('meta', m); },
    poke(kind, payload = {}) { send('poke', { ...payload, kind }); },
    // where the others are, for tests
    get others() { return [...others.entries()].map(([k, o]) => ({ key: k, name: o.name, mode: o.mode, at: o.g.position.toArray().map(v => +v.toFixed(2)) })); },
    update(dt) {
      poseT += dt;
      if (ready && poseT > .15) { poseT = 0; const p = ctx.pose(); if (p) send('pose', { ...p, name: ctx.me().name }); }
      const now = performance.now(), t = Math.min(1, dt * 10);
      for (const [k, o] of others) {
        if (now - o.seen > 20000) { drop(k); continue; }
        o.g.position.lerp(o.target, t); o.g.rotation.y = o.yaw;
        const playing = o.mode === 'play', U = o.g.userData;
        U.walker.visible = playing; U.orb.visible = !playing; U.orb.rotation.y += dt * 2;
        U.label.position.y = playing ? 2.25 : .9;
      }
    },
  };
}
