// THE OPENING FILM, ACTED. system.js plays the story's pages as subtitles; this file says what happens on screen while
// each one is read: who stands where, what they do, where the camera is. The words are not here (they live in the locked
// story table): a page is found by its node's key and its number, and the moments inside it by how far through the
// page the reader is (0 … 1). A page this file doesn't know, or one that goes wrong, falls back to the plain camera
// marks of house-rooms.js, so the film always plays.
//
// The film has its own actors (puppet.js: the game's real people, posed) and its own sets (opening-sets.js). You are
// never moved and nothing of yours is changed: a stand-in with your looks and clothes plays you, and at the end it all goes.
import * as THREE from 'three';
import { createPuppet } from './puppet.js';
import { createInjuries } from './injuries.js';
import { atAge } from './looks.js';
import { FAR, HALL_W, schoolCorridor, headOffice, snowfield, flatProps, crackedPhone, systemWindow } from './opening-sets.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const ease = (t, from = 0, len = 1) => { const k = clamp((t - from) / len); return k * k * (3 - 2 * k); };   // 0 before `from`, 1 after from + len
const bump = (t, from, len) => Math.sin(PI * clamp((t - from) / len));                                        // up and back down
const SPEECH = /^\s*([^\n:“”]{2,40}):\s*“([^”]+)”/;

// The messages on a page ("who: “words”", one to a paragraph), for the phone's screen
export function messagesOn(text) {
  return String(text || '').split(/\n\s*\n/).map(p => p.match(SPEECH)).filter(Boolean).map(m => { const w = m[1].trim().replace(/^and one from\s+/i, '').replace(/^(the|an?)\s+/i, ''); return [w[0].toUpperCase() + w.slice(1), m[2].trim()]; });
}
// The System's own lines on a page: "[ ... ]"
export const systemLines = text => (String(text || '').match(/\[[^\]]+\]/g) || []).map(l => l.replace(/\s+/g, ' '));

export function createOpeningActs(ctx) {
  // ctx: { scene, camera, canvas, makeTex, kit: () => the people kit, loadKit, look: () => the player's look, clothes: () => colours,
  //        home, homeY, spots, openDoor, light: the flat's lamp, cut: () => the camera has jumped, glassX: where the mirror's glass is, mike: his looks and clothes, glowShield, volume, small: a phone or a weak device }
  const { scene, camera, makeTex } = ctx;
  const S = (u, v, h) => V(ctx.home.x + u, ctx.homeY + h, ctx.home.minZ + v);          // a spot in the flat
  const F = (x, y, z) => V(FAR.x + x, y, FAR.z + z), O = (x, y, z) => V(FAR.x + 60 + x, y, FAR.z + z), N = (x, y, z) => V(FAR.x + 300 + x, y, FAR.z + z);   // in the school, the office, the snow
  let st = null, page = null, sound = null, veil = null;

  // ---- sound: a few plain notes and knocks, made here ----
  function tone(from, to, len, gain, type = 'sine', wait = 0) {
    const vol = ctx.volume?.() ?? 1; if (!(vol > 0)) return;
    try { sound ||= new (window.AudioContext || window.webkitAudioContext)(); if (sound.state === 'suspended') sound.resume().catch(() => {}); const o = sound.createOscillator(), g = sound.createGain(), t = sound.currentTime + wait;
      o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain * vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(sound.destination); o.start(t); o.stop(t + len + 0.05); } catch { }
  }
  const drip = () => tone(1250, 520, 0.09, 0.05), thud = () => { tone(150, 42, 0.2, 0.22, 'triangle'); tone(420, 90, 0.07, 0.08, 'square'); }, note = () => { for (const [f, g] of [[659, 0.14], [1318, 0.05], [1976, 0.025]]) tone(f, f * 0.998, 3.2, g); }, buzz = () => { tone(165, 160, 0.16, 0.05, 'square'); tone(165, 160, 0.16, 0.05, 'square', 0.26); };

  // ---- the company: everybody and everything the film needs, built before it starts ----
  function build() {
    const kit = ctx.kit(), look = atAge(ctx.look(), 30), made = [], all = {}, trash = [];
    const person = (set, l, dress) => { const a = createPuppet(kit, l.size ? l : atAge(l, 30), dress); a.set = set; a.g.visible = false; scene.add(a.g); made.push(a); return a; };
    const BLAZER = { outfit: 0x243257, pants: 0x3d4048, shoes: 0x161412, jacket: { crest: true } };
    const hurt = a => { a.marks = createInjuries({ root: a.g, get real() { return a.body; } }); a.marks.update(1); a.marks.update(0); return a; };
    // you, at home; and you, at school that day
    all.you = hurt(person('home', look, ctx.clothes()));
    all.boy = hurt(person('hall', look, BLAZER));
    all.mike = person('hall', ctx.mike.look, { ...BLAZER, outfit: 0x2b2f3a });
    // the students who film it
    const phoneBody = new THREE.BoxGeometry(0.078, 0.155, 0.01), phoneGlow = new THREE.PlaneGeometry(0.068, 0.14), caseMat = new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.4 }), screenMat = new THREE.MeshBasicMaterial({ color: 0xbfe2ff }), lensMat = new THREE.MeshBasicMaterial({ color: 0xffffff }), lensGeo = new THREE.CircleGeometry(0.008, 10);
    trash.push(phoneBody, phoneGlow, caseMat, screenMat, lensMat, lensGeo);
    const handset = () => { const h = new THREE.Group(); h.userData.noCull = true; h.add(new THREE.Mesh(phoneBody, caseMat)); const s = new THREE.Mesh(phoneGlow, screenMat); s.position.z = 0.0056; h.add(s); const l = new THREE.Mesh(lensGeo, lensMat); l.position.set(0.022, 0.058, -0.0056); l.rotation.y = PI; h.add(l); return h; };   // (its screen faces +z, its camera -z)
    const n = ctx.small ? 7 : 12; all.ring = [];
    for (let i = 0; i < n; i++) { const r = k => ((i * 7919 + k * 104729) % 1000) / 1000, sex = i % 2 ? 'f' : 'm';
      const a = person('hall', { sex, tone: r(1), height: 0.95 + r(2) * 0.08, build: 0.95 + r(3) * 0.1, hair: Math.floor(r(4) * 5), hairColour: Math.floor(r(5) * 7), beard: false }, BLAZER);
      a.phone = handset(); a.phone.visible = false; scene.add(a.phone); a.angle = (i + 0.5) / n * PI * 2; a.off = r(6); all.ring.push(a); }
    all.teachers = [person('hall', { sex: 'm', tone: 0.25, height: 1.03, build: 1.05, hair: 1, hairColour: 4, beard: true }, { outfit: 0x6b7a5a, pants: 0x3a342c }), person('hall', { sex: 'f', tone: 0.6, height: 1.0, build: 1, hair: 1, hairColour: 1, beard: false }, { outfit: 0x8a3f4a, pants: 0x23262e })];
    // the headmaster: grey, bearded, in a dark suit; and the two who stand in his office that day
    all.head = person('office', { ...atAge({ sex: 'm', tone: 0.18, height: 1.02, build: 1.08, hair: 0, hairColour: 2, beard: true }, 72) }, { outfit: 0x26262c, pants: 0x26262c, shoes: 0x111111, jacket: { tie: 0x3a3f4a } });
    // the walkers in the snow
    all.shields = Array.from({ length: 6 }, (_, i) => person('snow', { sex: i % 3 === 1 ? 'f' : 'm', tone: (i * 37 % 100) / 100, height: 0.96 + (i * 13 % 10) / 100, build: 1, hair: i, hairColour: i % 6, beard: i % 2 === 0 }, { outfit: [0x5a5348, 0x3f4a52, 0x6a4a3a, 0x4a4f3c, 0x59505f, 0x3d3d42][i], pants: 0x2b2a2c }));
    const sets = { hall: schoolCorridor(makeTex), office: headOffice(makeTex), snow: snowfield(makeTex), home: flatProps(makeTex, S) };
    sets.hall.g.position.copy(F(0, 0, 0)); sets.office.g.position.copy(O(0, 0, 0)); sets.snow.g.position.copy(N(0, 0, 0));
    for (const s of Object.values(sets)) { s.g.visible = false; scene.add(s.g); }
    const win = systemWindow(makeTex); win.g.position.copy(S(1.36, 4.43, 1.5)); win.g.rotation.y = PI / 2; win.g.visible = false; scene.add(win.g);   // over the basin, facing you
    // the pen in the headmaster's hand
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.003, 0.15, 8), new THREE.MeshStandardMaterial({ color: 0x1b2a5a, roughness: 0.3 })); pen.visible = false; pen.userData.noCull = true; scene.add(pen); trash.push(pen.geometry, pen.material);
    return { ...all, made, sets, win, pen, trash, phone: null, set: null };
  }

  // ---- staging helpers ----
  const at = (a, p, yaw) => { a.g.visible = true; a.at(p.x, p.y, p.z, yaw); return a; };
  const local = (a, x, y, z) => V(x, y, z).multiplyScalar(a.size).applyAxisAngle(V(0, 1, 0), a.g.rotation.y).add(a.g.position);   // a spot in a person's own frame: left, up, ahead
  const guard = (a, s) => local(a, s * 0.13, 1.42, 0.3);                                     // a fist held up before the chin
  // a punch: from the guard, drawn back, out to `to`, and back. Gives the hand and how far it is out (0…1)
  function punch(a, s, t, t0, to) { const k = (t - t0) / 0.6; if (k < 0 || k > 1) return { to: guard(a, s), out: 0 }; const back = bump(k, 0, 0.4), out = ease(k, 0.28, 0.17) * (1 - ease(k, 0.6, 0.35)); return { to: guard(a, s).lerp(local(a, s * 0.24, 1.34, 0.02), back * 0.8).lerp(to, out), out }; }
  const knock = (t, hits, each) => { for (const h of hits) if (t >= h && !each.done.has(h)) { each.done.add(h); if (t - h < 0.4) each.go(); } };   // something that happens once, at a moment (not when the film jumps past it)
  const faceOf = a => a.where('Head').add(V(0, 0.07 * a.size, 0));

  const you = () => faceOf(st.you), inGlass = () => { const p = faceOf(st.you); p.x = 2 * ctx.glassX - p.x; return p; };   // your face; your face in the mirror

  // at the basin, holding on to it, bent over, breathing hard
  const LOOK_IN = -PI / 2, ASIDE = 4.3, LEFT = 4.17;   // facing the mirror; a little to one side of its middle, so that from behind your shoulder the crack crosses your reflection (and further, to leave the System's window in view)
  function atSink(o = {}) {
    const u = at(st.you, S(o.u ?? 1.93, o.v ?? 4.43, 0), LOOK_IN);
    u.pose({ clip: 'Idle_Loop', back: 0.42, nod: 0.25, breath: 0.035, breathRate: 2.6, fistL: 0.35, fistR: 0.35, sink: 0.05, ...o,
      handL: o.handL || { to: S(1.5, 4.67, 0.945), point: V(-1, -0.25, 0).normalize() }, handR: o.handR || { to: S(1.5, 4.19, 0.945), point: V(-1, -0.25, 0).normalize() } });
    u.marks.update(1); return u;
  }
  const dripping = (life, every = 1.7) => { const k = (life % every) / every, d = st.sets.home.drop, fall = clamp((k - 0.62) / 0.13); d.visible = k < 0.76; d.position.copy(st.sets.home.tap); d.position.y -= fall * fall * 0.082; d.scale.setScalar(clamp(k / 0.55, 0.15)); const n = Math.floor(life / every - 0.75); if (n !== st.drips) { if (st.drips != null) drip(); st.drips = n; } };
  const shake = (life, k) => (Math.sin(life * 17) * 0.6 + Math.sin(life * 11.3)) * k;

  // the corridor: you and Mike in the middle, the ring of students filming. gap: how far they've been pushed
  // apart on the far side (the teachers come through there)
  function circle(t, life, { boyZ = -0.55, mikeZ = 0.55, gap = 0, laugh = 0 } = {}) {
    for (const a of st.ring) {
      const c = Math.sin(a.angle), s = Math.cos(a.angle), far = s > 0.3 ? gap * (1 - Math.abs(c) * 0.5) : 0, x = clamp(c * 1.95 + Math.sign(c || 1) * far * 0.85, -HALL_W / 2 + 0.72, HALL_W / 2 - 0.72), z = s * 2.35 + far * 0.3, p = F(x, 0, z);
      at(a, p, Math.atan2(FAR.x - p.x, FAR.z - p.z));
      const up = 1.5 + a.off * 0.12 + Math.sin(life * 1.3 + a.off * 9) * 0.015, hand = a.angle % 2 > 1 ? -1 : 1, grab = local(a, hand * 0.09, up, 0.36), jolt = gap ? Math.sin(life * 9 + a.off * 20) * 0.05 * gap : 0;
      a.pose({ clip: 'Idle_Loop', speed: 0.9 + a.off * 0.4, nod: 0.1, lean: jolt + Math.sin(life * 1.1 + a.off * 12) * 0.03, twist: gap && s > 0.3 ? 0.5 * Math.sign(c) * gap : 0, back: laugh ? -0.05 + 0.05 * Math.abs(Math.sin(life * 8 + a.off * 9)) * laugh : 0,
        [hand > 0 ? 'handL' : 'handR']: { to: grab, point: V(0, 1, 0) }, [hand > 0 ? 'fistL' : 'fistR']: 0.55 });
      a.phone.visible = true; a.phoneAt = hand;
    }
    at(st.boy, F(0, 0, boyZ), 0); at(st.mike, F(0, 0, mikeZ), PI);
  }
  const laughing = (life, k = 1) => ({ clip: 'Idle_Loop', back: -0.24 * k + Math.abs(Math.sin(life * 7.5)) * 0.13 * k, nod: -0.3 * k + Math.sin(life * 7.5) * 0.09 * k, lean: Math.sin(life * 2) * 0.05 });
  const reel = k => ({ nod: -0.35 * k, turn: 0.55 * k, back: -0.14 * k, twist: 0.25 * k });
  const teachersAt = (t, life, z0, z1, len) => st.teachers.forEach((a, i) => { const k = ease(t, i * 0.25, len), z = mix(z0 + i * 0.9, z1 + i * 0.35, k), run = k > 0.02 && k < 0.97; at(a, F(i ? 0.42 : -0.42, 0, z), PI);
    const near = ease(3.6 - z, 0, 1); a.pose({ clip: run ? 'Jog_Fwd_Loop' : 'Idle_Loop', back: 0.14, handL: { to: local(a, 0.4, 1.16, 0.45), w: near, point: local(a, 0.6, 1.3, 0.7).sub(local(a, 0, 1.3, 0.3)).normalize() }, handR: { to: local(a, -0.4, 1.16, 0.45), w: near, point: local(a, -0.6, 1.3, 0.7).sub(local(a, 0, 1.3, 0.3)).normalize() } }); });
  // on the floor, flat on your back, fists still going
  function floored(t, life, swing = 1) { const b = at(st.boy, F(0, 0, -0.1), 0), l = Math.sin(life * 5.2), r = Math.sin(life * 5.2 + PI), up = (s, k) => F(s * 0.2 + s * 0.1 * k, 0.42 + Math.max(0, k) * 0.36 * swing, -0.72 + Math.max(0, k) * 0.34 * swing);
    b.pose({ clip: 'Idle_Loop', lie: 1, sink: 0.26, sinkBack: 0, nod: 0.45, twist: l * 0.14 * swing, turn: l * 0.1, breath: 0.05, breathRate: 5, fistL: 1, fistR: 1, handL: { to: up(1, l), pole: V(1, -0.2, 0) }, handR: { to: up(-1, r), pole: V(-1, -0.2, 0) } }); b.marks.update(1); return b; }

  // the headmaster at his form; `s`: has he reached for the stamp
  function inOffice(t, life, stamp = 0, boyX = -0.1) {
    const h = at(st.head, O(0, 0.03, -0.72), 0), w = life * 6, write = O(-0.06 + Math.sin(life * 0.9) * 0.05 + Math.sin(w) * 0.008, 0.845 + Math.abs(Math.sin(w * 0.7)) * 0.006, -0.24 + Math.cos(w * 1.3) * 0.006), press = O(-0.03, 0.83 + 0.24 * (1 - stamp), -0.2);
    h.pose({ clip: 'Sitting_Idle_Loop', back: 0.3, nod: 0.5, turn: 0.04, breath: 0.01, fistR: 0.75, fistL: 0.15, handR: { to: stamp ? press : write, pole: V(-1, -0.6, -0.4), point: V(0.25, -0.35, 0.9).normalize() }, handL: { to: O(0.24, 0.83, -0.3), pole: V(1, -0.6, -0.4), point: V(-0.5, -0.1, 0.85).normalize() } });
    st.pen.visible = true;
    const b = at(st.boy, O(boyX, 0, 1.5), PI); b.marks.update(1); b.pose({ clip: 'Idle_Loop', back: 0.12, nod: 0.38, lean: -0.05, breath: 0.03, breathRate: 2.4, handR: { to: local(b, -0.02, 1.08, 0.2), pole: V(1, -0.5, 0.3) } });
    const m = at(st.mike, O(0.9, 0, 3.95), PI); m.pose({ clip: 'Idle_FoldArms_Loop', nod: -0.05, tilt: 0.1, back: -0.04 });
  }
  // the System's window over the basin
  function window_(life, { open = 1, stir = 0, glow = 1, lines = 99 } = {}) { st.win.g.visible = true; st.win.say(page.lines, lines); st.win.stir(life, 0.12 + stir, open, glow); }
  const BLUE = { at: [1.75, 4.6, 1.75], colour: 0x6aaaff, power: 1.3 }, BATH = { at: [1.75, 5.15, 2.3], colour: 0xffe2b0, power: 3.2 }, BED = { at: [-2.6, 5.6, 2.55], colour: 0xffe2b0, power: 4.5 };

  // ---- the shots --------------------------------------------------------------------------------------------
  // For each page: how long it lasts at least (seconds), and its shots in order. A shot: `from` (how far through the
  // page it starts), `set`, `cam` [from, to] as [position, looking at, field of view], `light` (in the flat where the lamp is moved to; in the corridor how far along it), `grade` (the
  // picture's colours), `flash` (a white flash as it starts) or `dip` (out of black), and `play(t, life, k)`: t seconds into it, k 0…1 through it.
  const MEMORY = 'saturate(.62) contrast(1.06) sepia(.16)';
  const ACTS = {
    'ch1.start': [
      { shots: [   // the dripping tap, you at the basin, your reflection
        { from: 0, set: 'home', light: BATH, dip: 1.6, cam: [[S(1.62, 4.86, 1.12), S(1.27, 4.42, 0.93), 30], [S(1.66, 4.8, 1.1), S(1.27, 4.43, 0.93), 27]], play(t, life) { dripping(life); atSink(); } },
        { from: 0.17, set: 'home', light: BATH, cam: [[S(2.55, 6.0, 1.45), S(1.7, 4.45, 1.12), 38], [S(2.3, 5.75, 1.38), S(1.65, 4.45, 1.18), 34]], play(t, life) { dripping(life); atSink({ back: 0.5, nod: 0.5 + Math.sin(life * 0.7) * 0.06, lean: Math.sin(life * 0.6) * 0.03 }); } },
        { from: 0.61, set: 'home', light: BATH, flash: 0.9, cam: [[S(2.72, 4.84, 1.84), inGlass, 34], [S(2.5, 4.76, 1.76), inGlass, 27]], play(t, life) { dripping(life); const up = ease(t, 1.2, 3); atSink({ v: ASIDE, back: mix(0.5, 0.3, up), nod: mix(0.55, -0.24, up), turn: shake(life, 0.02) }); } },
      ] },
      { shots: [   // your reflection, your face from the mirror's side, a hand to your side
        { from: 0, set: 'home', light: BATH, cam: [[S(2.5, 4.76, 1.76), inGlass, 27], [S(2.42, 4.74, 1.72), inGlass, 19]], play(t, life) { dripping(life, 2.3); atSink({ v: ASIDE, back: 0.3, nod: -0.24, turn: Math.sin(life * 0.5) * 0.12 }); } },
        { from: 0.3, set: 'home', light: BATH, cam: [[S(1.14, 4.6, 1.46), you, 34], [S(1.16, 4.52, 1.45), you, 27]], play(t, life, k) { st.sets.home.g.visible = false; const u = atSink({ back: 0.3, nod: -0.2, turn: mix(0.28, -0.3, ease(k, 0.3, 0.5)), breath: 0.03 }); u.marks.update(1, ease(k, 0.3, 0.6)); } },
        { from: 0.76, set: 'home', light: BATH, cam: [[S(3.3, 5.75, 1.5), S(1.8, 4.45, 1.2), 32], [S(3.0, 5.5, 1.42), S(1.8, 4.45, 1.25), 27]], play(t, life, k) { const hold = ease(t, 1.4, 1); dripping(life, 2.3); const u = S(1.93, 4.43, 0); atSink({ back: 0.34 + hold * 0.12, nod: 0.2 + hold * 0.25, lean: hold * 0.16, breath: 0.06, breathRate: 4.2, handR: { to: S(1.5, 4.19, 0.945).lerp(V(u.x - 0.14, u.y + 1.03, u.z - 0.15), hold), pole: V(0.4, -0.4, -1), point: V(-0.4, 0, 0.9).normalize() } }); } },
      ] },
      { seconds: 44, shots: [   // flashback: you, your street, the school, Mike, the crowd, the fight, the teachers
        { from: 0, set: 'home', light: BATH, cam: [[S(2.42, 4.74, 1.72), inGlass, 19], [S(2.2, 4.68, 1.66), inGlass, 13]], play(t, life) { dripping(life, 2.3); atSink({ v: ASIDE, back: 0.3, nod: -0.25, turn: shake(life, 0.03) }); } },
        { from: 0.155, set: 'hall', light: [0.5, 1.6], grade: MEMORY, flash: 0.7, cam: [[F(0.5, 1.5, 1.1), F(0, 1.52, -1.4), 32], [F(0.35, 1.5, 0.8), F(0, 1.54, -1.2), 30]], play(t, life) { const b = at(st.boy, F(0, 0, mix(-2.2, -0.9, clamp(t / 2.4))), 0); b.marks.update(0); b.pose({ clip: 'Walk_Loop', speed: 0.9, nod: 0.16, back: 0.06 }); passers(t, life); } },
        { from: 0.2, set: 'street', grade: MEMORY, cam: [[V(ctx.home.x - 9, 3.2, ctx.home.minZ - 15), V(ctx.home.x, 5.2, ctx.home.minZ), 48], [V(ctx.home.x - 6, 4.2, ctx.home.minZ - 15), V(ctx.home.x, 6.6, ctx.home.minZ), 42]], play() {} },
        { from: 0.25, set: 'hall', light: [0.5, 9.3], grade: MEMORY, cam: [[F(0.6, 1.65, 8.9), F(-2.68, 1.7, 10.5), 42], [F(-0.9, 1.66, 9.9), F(-2.68, 1.62, 10.4), 34]], play(t, life) { passers(t, life, 3); } },
        { from: 0.345, set: 'hall', light: [0.5, -1.5], grade: MEMORY, flash: 0.3, cam: [[F(0.35, 1.25, -1.5), F(0, 1.72, 0.6), 34], [F(0.28, 1.3, -1.15), F(0, 1.76, 0.6), 28]], play(t, life) { circle(t, life); st.boy.g.visible = false; st.mike.pose({ clip: 'Idle_Loop', nod: 0.06, tilt: 0.12, back: -0.05 }); } },
        { from: 0.385, set: 'hall', light: [0.5, -0.8], grade: MEMORY, cam: [[F(-1.7, 2.75, -5.4), F(0, 1.15, 0), 50], [F(0.9, 2.7, -4.6), F(0, 1.15, 0.1), 46]], play(t, life) { circle(t, life); st.boy.marks.update(0); st.boy.pose({ clip: 'Idle_Loop', back: 0.1, turn: Math.sin(t * 1.6) * 0.7, twist: Math.sin(t * 1.6) * 0.25 }); st.mike.pose({ clip: 'Idle_Loop', handL: { to: local(st.mike, 0.55, 1.15, 0.3) }, handR: { to: local(st.mike, -0.55, 1.15, 0.3) } }); } },
        { from: 0.455, set: 'hall', light: [0.5, 0], grade: MEMORY, cam: [[F(-0.5, 1.5, 0.15), F(1.9, 1.5, 1.2), 42], [F(-0.5, 1.5, 0.15), F(1.9, 1.5, -1.2), 42]], play(t, life) { circle(t, life, { laugh: 1 }); st.boy.g.visible = st.mike.g.visible = false; } },
        { from: 0.5, set: 'hall', light: [0.5, -1.3], grade: MEMORY, cam: [[F(-0.45, 1.5, -1.25), F(0.05, 1.68, 0.6), 38], [F(-0.3, 1.52, -1.0), F(0.02, 1.72, 0.6), 30]], play(t, life) { circle(t, life, { laugh: 1, boyZ: -0.7 }); st.boy.marks.update(0); st.boy.pose({ clip: 'Idle_Loop', nod: 0.2, fistL: ease(t, 1, 1), fistR: ease(t, 1, 1) }); st.mike.pose({ ...laughing(life), handR: { to: local(st.mike, -0.1, 1.5, 0.72), w: ease(t, 0.5, 0.6), point: V(0, -0.05, -1).normalize() }, handL: { to: local(st.mike, 0.05, 1.08, 0.2) } }); } },
        { from: 0.583, set: 'hall', light: [0.5, 0], grade: MEMORY, cam: [[F(2.05, 1.5, 0.1), F(0, 1.42, 0), 42], [F(1.85, 1.48, -0.1), F(0, 1.44, 0.05), 39]], play(t, life) {   // two punches land on Mike
          const go = ease(t, 0.1, 0.5) * 0.46; circle(t, life, { boyZ: -0.55 + go, mikeZ: 0.5 + ease(t, 1.2, 0.3) * 0.12 + ease(t, 2.6, 0.3) * 0.14 }); const b = st.boy, m = st.mike, face = F(0, 1.62 * m.size, m.g.position.z - FAR.z - 0.1), a = punch(b, -1, t, 0.9, face), c = punch(b, 1, t, 2.3, face); b.marks.update(0);
          b.pose({ clip: 'Idle_Loop', back: 0.14 + 0.1 * (a.out + c.out), twist: 0.5 * a.out - 0.5 * c.out, sink: 0.07, fistL: 1, fistR: 1, handR: { to: a.to }, handL: { to: c.to } });
          const r = bump(t, 1.15, 0.9) - 0.9 * bump(t, 2.55, 1.1), k = Math.abs(r); m.pose({ clip: 'Idle_Loop', ...(k > 0.02 ? { nod: -0.3 * k, turn: 0.6 * r, back: -0.2 * k, twist: 0.3 * r } : laughing(life, 1 - ease(t, 0.9, 0.2))), handL: { to: local(m, 0.42, 1.02, 0.12) }, handR: { to: local(m, -0.42, 1.02, 0.12) } }); knock(t, [1.16, 2.56], { done: page.once, go: thud }); } },
        { from: 0.675, set: 'hall', light: [-1.3, -0.9], grade: MEMORY, cam: [[F(-1.85, 1.6, -1.75), F(0, 1.25, -0.05), 48], [F(-1.8, 1.5, -1.9), F(0, 0.75, -0.25), 54]], play(t, life) { beating(t, life); } },
        { from: 0.765, set: 'hall', light: [0.3, -0.9], grade: MEMORY, cam: [[F(-0.75, 1.72, -3.5), F(0.1, 1.35, 3), 44], [F(-0.5, 1.72, -3.1), F(0.1, 1.3, 2.4), 40]], play(t, life) { circle(t, life, { gap: ease(t, 1.1, 0.8) }); floored(t, life, 0.8); st.ring.forEach(a => { if (Math.cos(a.angle) < -0.6 && Math.abs(Math.sin(a.angle)) < 0.75) a.g.visible = false; }); st.mike.pose({ clip: 'Idle_Loop', nod: 0.4, back: 0.12, fistL: 1, fistR: 1, breath: 0.05, breathRate: 5 }); at(st.mike, F(0.55, 0, 0.5), PI + 0.5); teachersAt(t, life, 10, 2.1, 2.6); } },
        { from: 0.855, set: 'hall', light: [0.5, -1], grade: MEMORY, cam: [[F(-0.5, 0.42, -1.25), F(0.1, 1.5, 0.8), 52], [F(-0.42, 0.45, -1.1), F(0.08, 1.58, 0.8), 46]], play(t, life) { circle(t, life, { gap: 1 }); floored(t, life); st.boy.g.visible = false; at(st.mike, F(0.05, 0, 0.75), PI); st.mike.pose({ clip: 'Idle_Loop', nod: 0.3, back: 0.02, fistL: 0.8, fistR: 0.8, breath: 0.05, breathRate: 4 }); teachersAt(9, life, 10, 2.0, 2); } },
        { from: 0.92, set: 'hall', light: [0.5, 0.2], grade: MEMORY, cam: [[F(1.0, 2.35, 0.35), F(0, 0.25, -0.5), 46], [F(0.75, 2.0, 0.2), F(0, 0.25, -0.55), 42]], play(t, life) { circle(t, life, { gap: 1 }); floored(t, life); at(st.mike, F(-0.35, 0, 1.15), PI); st.mike.pose({ clip: 'Idle_Loop', nod: 0.35 }); teachersAt(9, life, 10, 2.0, 2); } },
      ] },
    ],
    'ch1.expelled': [
      { seconds: 19, shots: [   // the headmaster writing, the picture on his wall, you, Mike outside the door
        { from: 0, set: 'office', grade: MEMORY, flash: 0.6, cam: [[O(0.75, 1.62, 2.5), O(-0.02, 1.0, -0.5), 42], [O(0.6, 1.55, 2.2), O(0, 1.02, -0.6), 38]], play(t, life) { inOffice(t, life); } },
        { from: 0.22, set: 'office', grade: MEMORY, cam: [[O(0.45, 1.25, 0.75), O(0, 1.05, -0.6), 36], [O(0.34, 1.2, 0.55), O(0, 1.06, -0.6), 32]], play(t, life) { const s = ease(t, 2.2, 0.35); inOffice(t, life, t > 1.7 ? s * (1 - ease(t, 3, 0.5)) || 0.001 : 0); st.sets.office.stamp.visible = t > 2.5; st.boy.g.visible = false; knock(t, [2.5], { done: page.once, go: thud }); } },
        { from: 0.44, set: 'office', grade: MEMORY, cam: [[O(0.9, 1.7, -0.7), O(1.35, 1.82, -2.69), 42], [O(1.15, 1.76, -1.15), O(1.35, 1.8, -2.69), 38]], play(t, life) { inOffice(t, life); st.sets.office.stamp.visible = true; } },
        { from: 0.66, set: 'office', grade: MEMORY, cam: [[O(0.5, 1.3, 0.35), O(-0.08, 1.45, 1.5), 36], [O(0.38, 1.35, 0.45), O(-0.08, 1.5, 1.5), 30]], play(t, life) { inOffice(t, life); st.sets.office.stamp.visible = true; } },
        { from: 0.84, set: 'office', grade: MEMORY, cam: [[O(-1.35, 1.75, -1.9), O(0.35, 1.3, 2.4), 48], [O(-1.25, 1.75, -1.75), O(0.45, 1.35, 2.6), 42]], play(t, life) { inOffice(t, life, 0, -0.75); st.sets.office.stamp.visible = true; } },
      ] },
      { shots: [   // you drop, holding on to the basin, with the camera tipping; then the reflection
        { from: 0, set: 'home', light: BATH, flash: 0.5, cam: [[S(3.5, 5.7, 1.35), S(1.8, 4.45, 1.05), 38], [S(3.3, 5.55, 1.1), S(1.8, 4.45, 0.9), 36]], roll: k => 0.2 * ease(k, 0.12, 0.5), play(t, life) { dripping(life); const d = ease(t, 0.25, 0.55), up = ease(t, 4.2, 2.2), s = d * (1 - 0.35 * up); knock(t, [0.75], { done: page.once, go: thud }); atSink({ u: 1.93 + 0.1 * d, sink: 0.05 + 0.3 * s, sinkBack: 0.1, back: 0.42 + 0.3 * d, nod: 0.3 + 0.35 * d, lean: shake(life, 0.02) + 0.1 * d }); } },
        { from: 0.33, set: 'home', light: BATH, cam: [[S(1.12, 4.95, 1.22), you, 46], [S(1.14, 4.85, 1.24), you, 38]], roll: k => 0.2 - 0.06 * k, play(t, life) { st.sets.home.g.visible = false; atSink({ sink: 0.26, sinkBack: 0.1, back: 0.46, nod: -0.22 + Math.sin(life * 1.1) * 0.12, turn: 0.1, lean: shake(life, 0.02), breath: 0.07, breathRate: 4.5 }); } },
        { from: 0.57, set: 'home', light: BATH, cam: [[S(2.5, 4.78, 1.74), inGlass, 30], [S(2.36, 4.74, 1.68), inGlass, 22]], roll: k => 0.14 * (1 - ease(k, 0, 0.5)), play(t, life) { dripping(life); const ha = bump(t, 1.2, 3.6), hurt = ease(t, 4.4, 0.8); atSink({ v: ASIDE, sink: 0.1, back: 0.34 - 0.08 * ha + 0.1 * hurt, nod: -0.2 - 0.14 * ha + Math.abs(Math.sin(life * 9)) * 0.1 * ha + 0.16 * hurt, lean: 0.1 * hurt, breath: 0.03 + 0.05 * ha, breathRate: mix(3, 9, ha) }); } },
      ] },
    ],
    'ch1.system': [
      { shots: [   // the note, then the System's window opens
        { from: 0, set: 'home', light: BATH, cam: [[S(3.0, 5.2, 1.7), S(1.3, 4.43, 1.35), 38], [S(2.95, 5.1, 1.68), S(1.3, 4.43, 1.4), 34]], play(t, life) { knock(t, [0.15], { done: page.once, go: note }); st.sets.home.drop.visible = false; atSink({ back: 0.36 - 0.1 * ease(t, 0.3, 0.5), nod: 0.35 - 0.4 * ease(t, 0.3, 0.5) }); } },
        { from: 0.2, set: 'home', light: BLUE, cam: [[S(3.0, 4.95, 1.72), S(1.35, 4.43, 1.48), 36], [S(2.75, 4.83, 1.7), S(1.35, 4.43, 1.5), 32]], play(t, life) { window_(life, { open: ease(t, 0.3, 1.2), stir: 1 - ease(t, 0.4, 2), lines: 0 }); atSink({ back: 0.22, nod: -0.12, v: LEFT, u: 1.93 + 0.08 * ease(t, 0.4, 0.6) }); } },
        { from: 0.57, set: 'home', light: BLUE, cam: [[S(2.72, 4.72, 1.68), S(1.36, 4.43, 1.53), 30], [S(2.6, 4.68, 1.66), S(1.36, 4.43, 1.53), 27]], play(t, life) { window_(life, { lines: 1 + Math.floor(t / 1.6) }); atSink({ back: 0.2, nod: -0.14, v: LEFT, u: 2.06 }); } },
      ] },
      { shots: [   // waving at the window, touching your mouth, the window again
        { from: 0, set: 'home', light: BLUE, cam: [[S(2.35, 5.55, 1.62), S(1.5, 4.45, 1.42), 38], [S(2.3, 5.45, 1.6), S(1.5, 4.45, 1.44), 35]], play(t, life) { const k = ease(t, 0.4, 0.7), z = Math.sin((t - 1.1) * 2.5) * 0.24 * k, to = S(1.5, 4.19, 0.945).lerp(S(1.32, 4.43 + z, 1.45), k); window_(life, { stir: k * (0.5 + Math.abs(z) * 3), lines: 0 }); atSink({ u: 1.95, back: 0.16, nod: 0, turn: z * 0.6, handR: { to, pole: V(0.4, -1, -0.5), point: V(-1, 0.25, 0).normalize() }, fistR: 0 }); } },
        { from: 0.31, set: 'home', light: BLUE, cam: [[S(1.2, 4.72, 1.5), you, 38], [S(1.2, 4.66, 1.5), you, 32]], play(t, life) { st.sets.home.g.visible = false; const k = ease(t, 0.3, 0.7) * (1 - ease(t, 4.2, 0.9)), face = faceOf(st.you); atSink({ u: 1.97, back: 0.18, nod: 0.1 * k, handR: { to: S(1.5, 4.19, 0.945).lerp(face.add(V(-0.13, -0.16, -0.04)), k), pole: V(0.3, -1, -0.6), point: V(0.35, 0.75, 0.55).normalize() } }); } },
        { from: 0.66, set: 'home', light: BLUE, cam: [[S(2.72, 4.72, 1.68), S(1.36, 4.43, 1.53), 30], [S(2.6, 4.68, 1.66), S(1.36, 4.43, 1.53), 27]], play(t, life) { window_(life); atSink({ back: 0.2, nod: -0.14, v: LEFT, u: 2.06 }); } },
      ] },
    ],
    'ch1.vow': [
      { shots: [   // the reflection, straightening up, fists, the reflection closer
        { from: 0, set: 'home', light: BATH, cam: [[S(2.5, 4.76, 1.76), inGlass, 28], [S(2.38, 4.72, 1.72), inGlass, 19]], play(t, life, k) { dripping(life, 3.1); atSink({ v: ASIDE, back: mix(0.36, 0.26, ease(k)), nod: mix(0.3, -0.22, ease(k, 0, 0.6)) }); } },
        { from: 0.29, set: 'home', light: BATH, cam: [[S(1.13, 4.68, 1.44), you, 34], [S(1.14, 4.6, 1.46), you, 28]], play(t, life, k) { st.sets.home.g.visible = false; const up = ease(t, 0.5, 2.5); atSink({ back: mix(0.28, 0.1, up), nod: mix(-0.1, -0.12, up) + Math.abs(Math.sin(life * 3)) * 0.02, sink: 0.02 }); } },
        { from: 0.62, set: 'home', light: BATH, cam: [[S(2.3, 5.35, 1.15), S(1.5, 4.45, 0.98), 30], [S(2.2, 5.2, 1.12), S(1.5, 4.5, 1.0), 26]], play(t, life) { dripping(life, 3.1); const f = ease(t, 0.5, 1); atSink({ back: 0.2, nod: -0.02, fistL: 0.35 + 0.65 * f, fistR: 0.35 + 0.65 * f, handL: { to: S(1.5, 4.67, 0.945 + 0.03 * f) }, handR: { to: S(1.5, 4.19, 0.945 + 0.03 * f) } }); } },
        { from: 0.84, set: 'home', light: BATH, cam: [[S(2.34, 4.72, 1.71), inGlass, 21], [S(2.26, 4.69, 1.69), inGlass, 16]], play(t, life) { dripping(life, 3.1); atSink({ v: ASIDE, back: 0.14, nod: -0.12 + 0.06 * Math.abs(Math.sin(t * 3)) * (1 - ease(t, 2, 1)), fistL: 1, fistR: 1 }); } },
      ] },
      { shots: [   // the window flickers, then its lines
        { from: 0, set: 'home', light: BLUE, cam: [[S(3.0, 5.0, 1.72), S(1.36, 4.43, 1.48), 36], [S(2.85, 4.9, 1.7), S(1.36, 4.43, 1.5), 32]], play(t, life) { const f = t < 2.6 && Math.sin(t * 31) * Math.sin(t * 13) > 0.1 ? 0.25 : 1; if (f < 1) page.dim = 0.35; window_(life, { stir: 0.5 * (1 - ease(t, 2, 1)), glow: f, lines: 0 }); atSink({ back: 0.14, nod: -0.14, v: LEFT, u: 2.06 }); } },
        { from: 0.37, set: 'home', light: BLUE, cam: [[S(2.72, 4.72, 1.68), S(1.36, 4.43, 1.53), 30], [S(2.55, 4.66, 1.65), S(1.36, 4.43, 1.53), 26]], play(t, life) { window_(life, { lines: 1 + Math.floor(t / 1.7) }); atSink({ back: 0.12, nod: -0.1, v: LEFT, u: 2.08 }); } },
      ] },
    ],
    'ch1.room': [
      { shots: [   // limping down the hall, holding your side, then the things on the floor one by one
        { from: 0, set: 'home', light: { at: [0, 5.2, 2.5], colour: 0xffe2b0, power: 4.5 }, dip: 0.6, cam: [[S(0.35, 2.3, 1.5), S(-0.45, 6.4, 1.15), 40], [S(0.35, 2.5, 1.45), S(-0.5, 5.6, 1.15), 40]], play(t, life) { doors(); limp(t, life); } },
        { from: 0.25, set: 'home', light: BED, cam: [[S(-3.3, 5.75, 1.5), S(-1.9, 4.9, 1.25), 38], [S(-3.1, 5.6, 1.35), S(-1.95, 4.9, 1.12), 30]], play(t, life) { const y = at(st.you, S(-1.95, 4.9, 0), -2.3), h = ease(t, 0.8, 0.9); y.marks.update(1); y.pose({ clip: 'Idle_Loop', back: 0.16, nod: 0.3 + 0.2 * h, lean: 0.1 + 0.05 * h, breath: 0.05, breathRate: 3.6, handR: { to: local(y, -0.13, 1.1, 0.15), w: h, pole: local(y, -1, 0.9, -0.3).sub(local(y, 0, 1.1, 0)), point: local(y, 0.9, 1.1, 0.35).sub(local(y, 0, 1.1, 0)).normalize() } }); } },
        { from: 0.435, set: 'home', light: BED, cam: [[S(-2.35, 5.95, 1.15), S(-2.15, 5.1, 0.02), 42], [S(-2.3, 5.7, 0.95), S(-2.2, 5.15, 0.02), 38]], play() {} },
        { from: 0.69, set: 'home', light: BED, cam: [[S(-1.66, 5.6, 0.3), S(-1.66, 5.0, 0.07), 38], [S(-1.6, 5.52, 0.22), S(-1.66, 5.0, 0.07), 32]], play() {} },
        { from: 0.83, set: 'home', light: BED, cam: [[S(-1.84, 6.0, 0.62), S(-1.78, 5.63, 0.04), 34], [S(-1.82, 5.88, 0.5), S(-1.78, 5.63, 0.04), 29]], play() {} },
      ] },
      { seconds: 15, shots: [   // the open cupboard, what is in it, the wallet and coins
        { from: 0, set: 'home', light: BED, cam: [[S(-2.5, 5.75, 1.72), S(-3.4, 4.1, 1.45), 42], [S(-2.75, 5.35, 1.62), S(-3.4, 4.1, 1.42), 36]], play(t, life) { const y = at(st.you, S(-3.95, 5.05, 0), PI - 0.5), k = ease(t, 0.2, 0.8); y.marks.update(1); y.pose({ clip: 'Idle_Loop', back: 0.1, nod: 0.12, lean: 0.06, handL: { to: S(-4.05, 4.93, 1.3), w: 1 - k * 0.2 }, breath: 0.03 }); } },
        { from: 0.27, set: 'home', light: BED, cam: [[S(-3.2, 5.0, 1.42), S(-3.4, 4.2, 1.25), 36], [S(-3.3, 4.9, 1.36), S(-3.4, 4.2, 1.24), 32]], play() {} },
        { from: 0.53, set: 'home', light: BED, cam: [[S(-1.95, 6.45, 1.05), S(-2.52, 6.75, 0.63), 30], [S(-2.08, 6.52, 0.98), S(-2.52, 6.75, 0.63), 25]], play() {} },
        { from: 0.76, set: 'home', light: BED, cam: [[S(-1.2, 7.75, 1.35), S(-2.05, 6.72, 0.95), 38], [S(-1.25, 7.65, 1.3), S(-2.05, 6.72, 0.98), 33]], play(t, life) { sitting(life, { nod: 0.42, turn: -0.85, twist: -0.45, back: 0.24 }); } },
      ] },
      { shots: [   // at the window, the Dome over the city, your face, the beasts in the snow
        { from: 0, set: 'home', light: BED, cam: [[S(-2.55, 5.9, 1.72), S(-5, 6.7, 1.62), 46], [S(-3.0, 6.1, 1.7), S(-5, 6.7, 1.66), 42]], play(t, life) { shield(0.25); const y = at(st.you, S(-4.42, 6.42, 0), -PI / 2); y.marks.update(1); y.pose({ clip: 'Idle_Loop', back: 0.08, nod: -0.08, lean: 0.06, breath: 0.03, handR: { to: S(-4.82, 6.2, 1.42), pole: V(0.3, -1, -0.4), point: V(-0.5, 0.8, 0).normalize() } }); } },
        { from: 0.17, set: 'street', cam: [[V(ctx.home.x + 6, 12.5, ctx.home.minZ + 5), V(ctx.home.x - 120, 26, ctx.home.minZ + 26), 52], [V(ctx.home.x + 2, 14.5, ctx.home.minZ + 5), V(ctx.home.x - 120, 40, ctx.home.minZ + 26), 50]], play(t, life, k) { shield(0.25 + 0.45 * bump(k, 0.15, 0.8)); } },
        { from: 0.545, set: 'home', light: BED, cam: [[S(-4.6, 7.65, 1.6), you, 36], [S(-4.72, 7.45, 1.58), you, 29]], play(t, life) { shield(0.3); const y = at(st.you, S(-4.55, 6.42, 0), -PI / 2); y.marks.update(1); y.pose({ clip: 'Idle_Loop', back: 0.08, nod: -0.2, turn: 0.4 + Math.sin(life * 0.5) * 0.1, breath: 0.03 }); } },
        { from: 0.84, set: 'snow', dip: 0.5, cam: [[N(0, 2.4, 13), N(0, 3.2, -10), 46], [N(0, 2.1, 11.5), N(0, 3, -10), 42]], play(t, life) { beasts(t, life); } },
      ] },
    ],
    'ch1.phone': [
      { shots: [   // sitting on the bed, then the phone's screen, each message lit as it is read
        { from: 0, set: 'home', light: BED, dip: 0.5, cam: [[S(-0.95 - 0.35, 5.85, 1.55), S(-1.9, 6.75, 0.95), 36], [S(-1.35, 6.0, 1.45), S(-1.88, 6.75, 0.95), 30]], play(t, life) { knock(t, [0.4], { done: page.once, go: buzz }); sitting(life, { phone: 1, light: -1 }); } },
        { from: 0.15, set: 'home', light: BED, cam: 'phone', play(t, life, k, u) { const n = st.phone.count, i = u < 0.185 ? -1 : u < 0.37 ? 0 : u < 0.738 ? 1 : 2; if (i !== page.msg) { if (i >= 0 && page.msg != null) buzz(); page.msg = i; } sitting(life, { phone: 1, light: Math.min(i, n - 1) }); st.you.g.visible = true; } },
      ] },
      { shots: [   // six walk out into the snow, four walk back
        { from: 0, set: 'home', light: BED, cam: [[S(-1.2, 6.2, 1.35), S(-1.95, 6.75, 1.15), 36], [S(-1.25, 6.3, 1.32), S(-1.95, 6.75, 1.18), 30]], play(t, life) { sitting(life, { phone: 1, light: 1, nod: 0.45 - 0.35 * ease(t, 1, 1.2) }); } },
        { from: 0.24, set: 'snow', grade: MEMORY, flash: 0.6, cam: [[N(1.7, 1.6, 6.6), N(0, 1.1, -3), 38], [N(1.2, 1.7, 3.4), N(0, 1.1, -6), 36]], play(t, life) { st.shields.forEach((a, i) => { at(a, N((i % 2 ? 0.55 : -0.55) + Math.sin(i * 3) * 0.2, 0, 3.6 - i * 1.2 - t * 0.95), PI); a.pose({ clip: 'Walk_Loop', speed: 0.75, back: 0.16, nod: 0.18, fistL: 0.7, fistR: 0.7 }); }); } },
        { from: 0.7, set: 'snow', grade: MEMORY, dip: 0.35, cam: [[N(1.3, 1.6, 7), N(0, 1.1, -4), 40], [N(1.2, 1.6, 6.6), N(0, 1.1, -4), 38]], play(t, life) { [0, 2, 3, 5].forEach((j, i) => { const a = at(st.shields[j], N((i % 2 ? 0.6 : -0.5), 0, -2.2 - i * 1.5 + t * 0.85), 0); a.pose({ clip: 'Walk_Loop', speed: 0.7, back: 0.3, nod: 0.4, lean: (i % 2 ? 1 : -1) * 0.12 + Math.sin(life * 4 + i) * 0.06 }); }); } },
        { from: 0.86, set: 'home', light: BED, cam: [[S(-1.3, 7.3, 1.2), S(-1.98, 6.75, 1.12), 36], [S(-1.38, 7.2, 1.2), S(-1.98, 6.75, 1.15), 30]], play(t, life) { sitting(life, { phone: 1, light: -2, nod: 0.05, turn: 0.1 }); } },
      ] },
    ],
  };

  // ---- pieces of action used above ----
  // students going by in the corridor before anything starts
  function passers(t, life, z = 0) { st.ring.forEach((a, i) => { if (i > 5) return; const away = i % 2; at(a, F(away ? 1.35 + a.off * 0.3 : -1.35 - a.off * 0.3, 0, z + (away ? -4 + i * 1.5 + t * 0.9 : 4 - i * 1.5 - t * 0.9)), away ? 0 : PI); a.pose({ clip: 'Walk_Loop', speed: 0.8 }); a.phoneAt = 0; }); }
  // Mike's run of punches, and you go down
  function beating(t, life) {
    const down = ease(t, 1.9, 0.6); circle(t, life, { boyZ: -0.5 - 0.1 * ease(t, 0, 2), mikeZ: 0.3 - 0.15 * ease(t, 0, 2) });
    const b = st.boy, m = st.mike, face = F(0, 1.5 * b.size, b.g.position.z - FAR.z + 0.1), hits = [0.15, 0.6, 1.05, 1.5]; let out = 0, R = { to: guard(m, -1) }, L = { to: guard(m, 1) }, r = 0;
    hits.forEach((h, i) => { const p = punch(m, i % 2 ? 1 : -1, t, h, face); if (p.out) { if (i % 2) L = p; else R = p; out = (i % 2 ? -1 : 1) * p.out; } r += (i % 2 ? -1 : 1) * bump(t, h + 0.24, 0.5); });
    knock(t, hits.map(h => h + 0.26), { done: page.once, go: thud });
    m.pose({ clip: 'Idle_Loop', back: 0.2, twist: 0.55 * out, sink: 0.06, fistL: 1, fistR: 1, handR: { to: R.to }, handL: { to: L.to }, nod: 0.1 + 0.25 * down });
    b.marks.update(clamp(0.45 + t * 0.35, 0, 1));
    if (down >= 1) return floored(t, life);
    b.g.position.z += 0.5 * down;
    b.pose({ clip: 'Idle_Loop', lie: down * down, sink: 0.05 + 0.1 * ease(t, 0, 1.8), ...reel(Math.abs(r)), turn: 0.6 * r, twist: 0.3 * r, fistL: 1, fistR: 1, handL: { to: local(b, 0.14, 1.45, 0.2), w: 1 - down }, handR: { to: local(b, -0.14, 1.4, 0.2), w: 1 - down } });
  }
  function doors() { for (const s of ctx.spots.tobedroom) if (s.open) ctx.openDoor(s.open); }
  // limping along the hall, steadying yourself
  function limp(t, life) {
    const v = Math.max(5.0, 7.1 - t * 0.42), y = at(st.you, S(-0.52, v, 0), PI), step = Math.sin(life * 4.2); y.marks.update(1);
    y.pose({ clip: 'Walk_Loop', speed: 0.55, back: 0.26 + 0.05 * step, nod: 0.24, lean: -0.14 - 0.07 * step, sink: 0.05, handL: { to: S(-0.93, v - 0.34 - 0.06 * step, 1.3), pole: V(-0.2, -1, 0.5), point: V(-0.15, 0.75, -0.6).normalize() }, handR: { to: local(y, -0.1, 1.05, 0.17), pole: V(1, -0.5, 0.4) } });
  }
  // on the edge of the bed, by the door; with the phone in both hands when there is one
  function sitting(life, { phone = 0, light = -1, nod = 0.5, turn = 0, twist = 0, back = 0.24 } = {}) {
    const y = at(st.you, S(-1.82, 6.75, 0.09), PI / 2), ph = S(-1.49, 6.75, 1.0); y.marks.update(1);
    // the hands hold it from behind and below, so they never cover the screen
    const hold = () => { const o = st.phone.g; o.position.copy(ph); o.lookAt(S(-1.95, 6.75, 1.45)); const axis = (x, y, z) => V(x, y, z).applyQuaternion(o.quaternion); return s => ({ to: ph.clone().add(axis(s * 0.064, -0.19, -0.05)), pole: V(0, -1, s * 0.7), point: axis(-s * 0.22, 0.95, 0.02).normalize() }); };
    y.pose({ clip: 'Sitting_Idle_Loop', back: phone ? 0.1 : back, nod, turn, twist, breath: 0.03, ...(phone && st.phone ? (h => ({ fistL: 0.3, fistR: 0.3, handL: h(-1), handR: h(1) }))(hold()) : { handL: { to: S(-1.5, 6.6, 0.6) }, handR: { to: S(-2.3, 6.95, 0.72), pole: V(-0.5, 0, 1) } }) });
    if (!phone || !st.phone) return;
    st.phone.g.visible = light !== -2; if (light > -2) st.phone.light(light);
  }
  // shapes in the mist past the Dome: big, low, and moving
  function beasts(t, life) { if (!st.beasts) { const m = new THREE.MeshBasicMaterial({ color: 0x8596a8, toneMapped: false }), eye = new THREE.MeshBasicMaterial({ color: 0xf2f7ff, toneMapped: false }); st.trash.push(m, eye); st.beasts = [0, 1, 2].map(i => { const g = new THREE.Group(), add = (geo, x, y, z, mm = m) => { st.trash.push(geo); const o = new THREE.Mesh(geo, mm); o.position.set(x, y, z); g.add(o); return o; };
      add(new THREE.SphereGeometry(1, 14, 10).scale(1.5, 0.72, 0.6), 0, 1.75, 0); add(new THREE.SphereGeometry(1, 12, 10).scale(0.85, 0.85, 0.62), 0.95, 2.05, 0); add(new THREE.SphereGeometry(1, 12, 8).scale(0.6, 0.42, 0.4), 1.85, 2.1, 0); add(new THREE.ConeGeometry(0.2, 0.75, 7), 2.45, 1.98, 0).rotation.z = -PI / 2; for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.11, 0.42, 6), 1.62, 2.55, s * 0.2); add(new THREE.ConeGeometry(0.2, 1.5, 7), -1.9, 1.75, 0).rotation.z = 1.9; for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.06, 8, 6), 2.1, 2.24, s * 0.3, eye);
      g.legs = [[1, 0.28], [0.85, -0.28], [-0.95, 0.28], [-1.1, -0.28]].map(([x, z]) => { const geo = new THREE.CylinderGeometry(0.2, 0.11, 1.5, 8).translate(0, -0.72, 0), o = add(geo, x, 1.5, z); return o; }); st.sets.snow.g.add(g); return g; }); }
    st.beasts.forEach((g, i) => { g.visible = true; g.scale.setScalar([1.25, 0.9, 0.8][i]); g.position.set([-6, 3.5, -9][i] + t * [0.9, 0.75, 0.8][i], 0, [-11.5, -7, -16.5][i]); g.legs.forEach((l, k) => { l.rotation.z = Math.sin(life * 3.4 + k * PI * 0.5 + i) * 0.35; }); }); }
  const shield = v => { page.shield = v; };

  // ---- running it ----
  const LIGHT0 = ctx.light && { pos: ctx.light.position.clone(), colour: ctx.light.color.clone(), power: ctx.light.intensity };
  function lamp(l, set) {
    if (!ctx.light) return; const L = ctx.light;   // (the flat's own lamp is moved about: one light more or fewer would make every material compile again)
    if (set === 'hall') { L.position.copy(F(l[0], 2.3, l[1])); L.color.set(0xf2f6ff); L.intensity = 9; } else if (set === 'office') { L.position.copy(O(-0.4, 2.3, 0.6)); L.color.set(0xffe8c8); L.intensity = 7; } else if (set === 'snow') { L.position.copy(N(1.5, 3.5, 3)); L.color.set(0xdfeaff); L.intensity = 16; } else if (l) { L.position.copy(S(...l.at)); L.color.set(l.colour); L.intensity = l.power * (page?.dim ?? 1); } else { L.position.copy(LIGHT0.pos); L.color.copy(LIGHT0.colour); L.intensity = LIGHT0.power; }
  }
  const grade = f => { if (ctx.canvas && ctx.canvas.style.filter !== f) ctx.canvas.style.filter = f; };
  function curtain(colour, k) { if (!veil) { veil = document.createElement('div'); veil.style.cssText = 'position:fixed;inset:0;z-index:59;pointer-events:none;opacity:0'; document.body.append(veil); } veil.style.background = colour; veil.style.opacity = k > 0.004 ? k.toFixed(3) : 0; }
  function clear() { for (const a of st.made) { a.g.visible = false; if (a.phone) a.phone.visible = false; a.phoneAt = 0; } for (const s of Object.values(st.sets)) s.g.visible = false; st.win.g.visible = st.pen.visible = false; st.sets.office.stamp.visible = false; if (st.phone) st.phone.g.visible = false; for (const b of st.beasts || []) b.visible = false; }

  const PA = V(0, 0, 0), LA = V(0, 0, 0), q = new THREE.Quaternion(), UP = V(0, 1, 0);
  function update(real) {
    if (!st || !page) return;
    page.life = st.life += real; page.clock = Math.min(page.until, page.clock + real); page.dim = 1; page.shield = 0;
    const u = page.clock / page.length, shots = page.act.shots; let i = shots.length - 1; while (i > 0 && u < shots[i].from) i--;
    const s = shots[i], start = s.from * page.length, len = ((shots[i + 1]?.from ?? 1) - s.from) * page.length, t = page.clock - start, k = clamp(t / len);
    clear(); st.sets[s.set] && (st.sets[s.set].g.visible = true); st.set = s.set;
    s.play(t, st.life, k, u);
    for (const a of st.made) if (a.g.visible) a.update(Math.min(0.1, real), st.life);
    afterPose(); lamp(s.light, s.set); grade(s.grade || '');
    const white = s.flash ? 1 - ease(t, 0, s.flash) : 0, black = s.dip ? 1 - ease(t, 0, s.dip) : 0; curtain(white ? '#fff' : '#000', Math.max(white, black));
    // the camera
    let roll = s.roll ? s.roll(k) : 0, fov;
    if (s.cam === 'phone') { const p = st.phone.g, n = V(0, 0, 1).applyQuaternion(p.quaternion); PA.copy(p.position).addScaledVector(n, mix(0.27, 0.25, k)); LA.copy(p.position).addScaledVector(V(0, 1, 0).applyQuaternion(p.quaternion), -0.014); fov = 47; }
    else { const e = k * k * (3 - 2 * k) * 0.5 + k * 0.5, [a, b] = s.cam; PA.lerpVectors(a[0], b[0], e);
      const to = V(0, 0, 0).lerpVectors(typeof a[1] === 'function' ? a[1]() : a[1], typeof b[1] === 'function' ? b[1]() : b[1], e); if (page.shot === s) LA.lerp(to, 1 - Math.exp(-5 * real)); else LA.copy(to); page.shot = s; fov = mix(a[2], b[2], e); }
    PA.x += Math.sin(st.life * 0.9) * 0.004; PA.y += Math.sin(st.life * 1.3) * 0.004;   // (held in someone's hands, not on a stand)
    camera.position.copy(PA); camera.up.copy(UP); camera.lookAt(LA); if (roll) camera.quaternion.multiply(q.setFromAxisAngle(V(0, 0, 1), roll));
    for (const a of st.ring) if (a.g.visible && Math.hypot(a.g.position.x - PA.x, a.g.position.z - PA.z) < 1.2) a.g.visible = a.phone.visible = false;   // nobody stands in the lens
    ctx.glowShield?.(page.shield, real);   // (after the camera: the Dome is drawn round it)
    // a tall phone screen sees as much from side to side as a wide one would, as far as it can
    const wide = camera.aspect < 1.2 && s.cam !== 'phone' ? Math.min(75, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * 1.2 / camera.aspect))) : fov;
    if (Math.abs(camera.fov - wide) > 0.01 || camera.near !== 0.05) { camera.fov = wide; camera.near = 0.05; camera.updateProjectionMatrix(); }
    if (page.cutTo !== s) { page.cutTo = s; ctx.cut?.(); }
  }
  // what people hold goes where their hands ended up
  const hv = V(0, 0, 0), fv = V(0, 0, 0);
  function afterPose() {
    for (const a of st.ring) if (a.phoneAt && a.g.visible) { const s = a.phoneAt > 0 ? 'l' : 'r'; a.where('hand_' + s, hv); a.where('middle_01_' + s, fv); a.phone.visible = true; a.phone.position.copy(fv).addScaledVector(fv.clone().sub(hv), 0.25).add(local(a, 0, 0, 0.035).sub(a.g.position)); a.phone.position.y += 0.03; a.phone.rotation.set(0.12, a.g.rotation.y + PI, 0, 'YXZ'); } else if (a.phone) a.phone.visible = false;
    if (st.pen.visible) { st.head.where('index_02_r', hv); st.pen.position.copy(hv).add(V(0.01, -0.012, 0.012)); st.pen.rotation.set(-0.5, 0, 0.35); }
  }
  function drop() {
    if (!st) return; for (const a of st.made) { a.dispose(); a.phone?.removeFromParent(); } for (const s of Object.values(st.sets)) s.dispose(); st.win.dispose(); st.phone?.dispose(); st.pen.removeFromParent(); for (const t of st.trash) t.dispose(); st = null;
  }
  function leave() { page = null; grade(''); curtain('#000', 0); camera.near = 0.1; if (LIGHT0) lamp(null, null); ctx.glowShield?.(0, 0); if (st) clear(); }

  return {
    script: () => ACTS,   // (for the tests)
    // get everybody ready (waits for the people to download, but never for long). False: the film plays with plain camera marks.
    async prepare(wait = 8000) {
      if (st) return true;
      try { if (!ctx.kit()) await Promise.race([ctx.loadKit(), new Promise(r => setTimeout(r, wait))]); if (!ctx.kit()) return false; st = build(); st.life = 0; return true; }
      catch (e) { console.warn('[opening] the cast could not be made, playing it with the camera alone', e); try { drop(); } catch { } st = null; return false; }
    },
    // a page begins: gives how many seconds it lasts, or 0 when it isn't acted
    play(key, i, { text = '', seconds = 10 } = {}) {
      const act = ACTS[key]?.[i]; if (!act || !st) { if (page) leave(); return 0; }
      const length = Math.max(seconds, act.seconds || 0); page = { act, length, clock: 0, until: length, lines: systemLines(text), once: new Set(), msg: null };
      if (key === 'ch1.phone') { const m = messagesOn(text); if (m.length || !st.phone) { st.phone?.dispose(); st.phone = crackedPhone(makeTex, m); st.phone.g.visible = false; scene.add(st.phone.g); } }
      return length;
    },
    // the subtitle now showing covers the page from `from` to `to` (0…1): the picture keeps step with it
    beat(from, to) { if (!page) return; const a = from * page.length; if (a > page.clock) page.clock = a; page.until = to >= 1 ? page.length * 1.5 : to * page.length + 0.2; },
    acting: () => !!page,
    atHome: () => !!page && st?.set === 'home',
    update(real) { try { update(real); } catch (e) { console.warn('[opening] a scene went wrong, back to the camera alone', e); leave(); drop(); } },
    leave,
    end() { if (page) leave(); drop(); veil?.remove(); veil = null; sound?.close?.().catch?.(() => {}); sound = null; },
  };
}
