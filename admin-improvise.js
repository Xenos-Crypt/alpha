// IMPROVISE (Edit > Improvise): work on one wall (or any solid piece shaped like a box: a railing, a beam, a slab, a
// kerb) full screen, by its measurements.
//   - the piece drawn side-on, with its measurements marked along it every 0.1, 0.25, 0.5, 1, 2, 5, 10 or 20 m
//   - its details: length, height, thickness, area, volume, what it's made of and its colour, where it is, its ID
//   - a 3D view of it you can turn
//   - pick a section (drag along the drawing, or type "from" and "to" in metres), then:
//       Cut out:  the section becomes a piece of its own, left standing where it was
//       Remove:   the section is taken away (a gap, a doorway)
//       Dissect:  split it into pieces at every mark
//   - make it longer or shorter at either end, higher or lower, thicker or thinner
//   - every piece is listed: "Show as main view" brings that piece up to work on, measured from its own start
//   - Apply puts the result in the world: each piece becomes a thing of its own (move it, delete it, copy it), with its
//     own invisible wall. It is saved, shared and undone like every other edit.
// Pieces are measured along the original's length, from its start: { a0, a1, h, t } in metres.
import { createPreviewStage } from './preview-stage.js';
import { materialOf, MATERIALS, colourCode } from './world-ids.js';

const STEPS = [0.1, 0.25, 0.5, 1, 2, 5, 10, 20];
const MIN = 0.05;   // the shortest piece (m)
const r3 = v => Math.round(v * 1000) / 1000;
export const fmt = v => `${+(+v).toFixed(2)} m`;

// what a box-shaped mesh measures, in metres: its length runs along its longer side (local x or z)
export function boxInfo(m) {
  const p = m.geometry.parameters, s = m.scale;
  const X = p.width * Math.abs(s.x), Y = p.height * Math.abs(s.y), Z = p.depth * Math.abs(s.z);
  const axis = X >= Z ? 'x' : 'z';
  return { axis, L: axis === 'x' ? X : Z, H: Y, T: axis === 'x' ? Z : X };
}
export const canShape = m => !!m?.isMesh && m.geometry?.type === 'BoxGeometry' && !!m.geometry.parameters && !m.isInstancedMesh && !m.isSkinnedMesh;

// ---- the operations, on a list of pieces (pure: each returns a new list) ----------------------------------------
const clampR = (P, r0, r1) => { const a = Math.max(P.a0, Math.min(P.a1, P.a0 + Math.min(r0, r1))), b = Math.max(P.a0, Math.min(P.a1, P.a0 + Math.max(r0, r1))); return [r3(a), r3(b)]; };
const keep = list => list.filter(p => p.a1 - p.a0 >= MIN - 1e-9);
// r0, r1: metres from the start of piece i
export function cutOut(pieces, i, r0, r1) {
  const P = pieces[i], [a, b] = clampR(P, r0, r1); if (b - a < MIN) return pieces;
  const parts = keep([{ ...P, a1: a }, { ...P, a0: a, a1: b, cut: true }, { ...P, a0: b }]);
  return [...pieces.slice(0, i), ...parts, ...pieces.slice(i + 1)];
}
export function removeSection(pieces, i, r0, r1) {
  const P = pieces[i], [a, b] = clampR(P, r0, r1); if (b - a < MIN) return pieces;
  const parts = keep([{ ...P, a1: a }, { ...P, a0: b }]);
  return [...pieces.slice(0, i), ...parts, ...pieces.slice(i + 1)];
}
export function dissect(pieces, i, step) {
  const P = pieces[i], parts = []; if (!(step > 0)) return pieces;
  for (let a = P.a0; a < P.a1 - 1e-9; a += step) parts.push({ ...P, a0: r3(a), a1: r3(Math.min(P.a1, a + step)) });
  const out = keep(parts); if (out.length < 2) return pieces;
  if (out.length > 200) return pieces;   // (too many pieces: choose a bigger mark)
  return [...pieces.slice(0, i), ...out, ...pieces.slice(i + 1)];
}
// longer (n > 0) or shorter (n < 0) at 'end' or 'start'
export function extend(pieces, i, n, at = 'end') {
  const P = { ...pieces[i] };
  if (at === 'start') P.a0 = r3(Math.min(P.a1 - MIN, P.a0 - n)); else P.a1 = r3(Math.max(P.a0 + MIN, P.a1 + n));
  return pieces.map((q, k) => k === i ? P : q);
}
export const setSize = (pieces, i, what, v) => pieces.map((q, k) => k === i ? { ...q, [what]: r3(Math.max(MIN, v)) } : q);
export const dropPiece = (pieces, i) => pieces.filter((_, k) => k !== i);
export const sameAs = (pieces, info) => pieces.length === 1 && Math.abs(pieces[0].a0) < 1e-6 && Math.abs(pieces[0].a1 - info.L) < 1e-6 && Math.abs(pieces[0].h - info.H) < 1e-6 && Math.abs(pieces[0].t - info.T) < 1e-6;

// ---- pieces as meshes: copies of the original, cut to size, standing where that part of it stood ----------------
// (the height changes from the bottom up; the thickness stays centred)
// (a picture on it, such as a building's windows, keeps its size: a cut piece shows its own part of it, not all of it
// squeezed in; onMaterial is told about each new material, so the windows still light up at night)
export function pieceMesh(THREE, orig, info, P, onMaterial) {
  const m = orig.clone(false); m.children.length = 0;
  const along = P.a1 - P.a0, dims = info.axis === 'x' ? [along, P.h, P.t] : [P.t, P.h, along];
  m.geometry = new THREE.BoxGeometry(...dims); m.scale.set(1, 1, 1);
  const fx = along / info.L, fy = P.h / info.H;
  if (Math.abs(fx - 1) > 1e-6 || Math.abs(fy - 1) > 1e-6 || Math.abs(P.a0) > 1e-6) {
    // each face of a box runs its picture its own way (faces +x, -x, +y, -y, +z, -z): +1 along the length, -1 against
    // it, 0 across it; and whether its picture stands up (v along the height)
    const U = info.axis === 'x' ? [0, 0, 1, 1, 1, -1] : [-1, 1, 0, 0, 0, 0], V = [1, 1, 0, 0, 1, 1];
    const made = new Map(), fix = (mat, f) => {
      if (!mat || !(mat.map || mat.emissiveMap)) return mat;
      const key = mat.uuid + ':' + U[f] + V[f]; if (made.has(key)) return made.get(key);
      const c = mat.clone();
      for (const k of ['map', 'emissiveMap']) if (mat[k]) {
        const t = mat[k].clone(), r = mat[k].repeat.x;
        if (U[f]) { t.repeat.x = r * fx; t.offset.x = mat[k].offset.x + r * (U[f] > 0 ? P.a0 / info.L : (info.L - P.a1) / info.L); }
        if (V[f]) t.repeat.y = mat[k].repeat.y * fy;
        t.needsUpdate = true; c[k] = t;
      }
      made.set(key, c); onMaterial?.(c); return c;
    };
    const src = Array.isArray(orig.material) ? orig.material : Array(6).fill(orig.material);
    if (src.some(m => m?.map || m?.emissiveMap)) m.material = src.map((mat, f) => fix(mat, f));
  }
  const off = (P.a0 + P.a1) / 2 - info.L / 2, local = new THREE.Vector3(info.axis === 'x' ? off : 0, (P.h - info.H) / 2, info.axis === 'z' ? off : 0);
  m.position.copy(orig.position).add(local.applyQuaternion(orig.quaternion));
  m.userData = { ...orig.userData, improvised: true };
  m.updateMatrix(); m.updateMatrixWorld(true);
  return m;
}

// ---- the full-screen view -----------------------------------------------------------------------------------------
const COLOURS = { r: 'red', o: 'orange', y: 'yellow', g: 'green', b: 'blue', p: 'purple', pk: 'pink', br: 'brown', k: 'black', w: 'white', gy: 'grey', bg: 'beige', tl: 'teal', bw: 'black and white' };
export function createImprovise({ THREE, toast, idOf }) {
  const root = document.createElement('section'); root.id = 'editImprov'; root.hidden = true;
  root.innerHTML = `<style>
  #editImprov{position:fixed;inset:0;z-index:70;background:#0d1319;color:#e8edf2;font:14px system-ui,sans-serif;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:1fr 340px}
  #editImprov[hidden]{display:none}
  #editImprov header{grid-column:1/3;display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #26313d}
  #editImprov h2{margin:0;font-size:18px;flex:1}#editImprov h2 small{font-weight:400;opacity:.6;font-size:13px;margin-left:8px}
  #editImprov .left{display:flex;flex-direction:column;min-width:0;min-height:0;padding:10px 14px;gap:8px}
  #editImprov canvas.draw{flex:1;min-height:200px;width:100%;background:#111a22;border:1px solid #26313d;border-radius:10px;cursor:crosshair;touch-action:none}
  #editImprov .tools{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}
  #editImprov .tools .grp{display:flex;gap:6px;align-items:center;padding:6px 8px;border:1px solid #26313d;border-radius:9px}
  #editImprov .tools .grp b{color:#ffd43b;font-size:12px;font-weight:600}
  #editImprov input[type=number]{width:70px;background:#0b1117;color:#fff;border:1px solid #3a5069;border-radius:6px;padding:4px 6px;font:inherit}
  #editImprov select{background:#0b1117;color:#fff;border:1px solid #3a5069;border-radius:6px;padding:4px;font:inherit}
  #editImprov button{background:#22344a;border:1px solid #3a5069;color:#fff;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer}
  #editImprov button:hover:not(:disabled){background:#2d4561}#editImprov button:disabled{opacity:.4;cursor:default}
  #editImprov button.go{background:#2f8f5a;border-color:#3fae6a}#editImprov button.warn{color:#ff9b9b}
  #editImprov aside{grid-row:2/3;grid-column:2;border-left:1px solid #26313d;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:10px}
  #editImprov .view3d{height:210px;border-radius:12px;overflow:hidden;background:#1b2733}
  #editImprov table{width:100%;border-collapse:collapse;font-size:13px}#editImprov td{padding:3px 4px;border-bottom:1px solid #1c252f;vertical-align:top}#editImprov td:first-child{opacity:.65;white-space:nowrap}
  #editImprov .pieces{display:flex;flex-direction:column;gap:4px}
  #editImprov .piece{display:flex;gap:6px;align-items:center;padding:5px 6px;border:1px solid #26313d;border-radius:8px;font-size:13px}
  #editImprov .piece.main{border-color:#ffd43b;background:#2a2610}#editImprov .piece span{flex:1}
  #editImprov .piece button{padding:3px 7px;font-size:12px}
  #editImprov footer{grid-column:1/3;display:flex;gap:8px;justify-content:flex-end;align-items:center;padding:10px 14px;border-top:1px solid #26313d}
  #editImprov footer .msg{flex:1;opacity:.8;font-size:13px}
  #editImprov h4{margin:0 0 4px;color:#ffd43b;font-size:13px}
  </style>
  <header><h2>✏️ Improvise <small class="what"></small></h2><button type="button" data-a="undo">↶ Step back</button><button type="button" data-a="reset">Start again</button><button type="button" data-a="close">Close (Esc)</button></header>
  <div class="left">
    <canvas class="draw"></canvas>
    <div class="tools">
      <div class="grp"><b>Marks every</b><select data-f="step">${STEPS.map(s => `<option value="${s}">${s} m</option>`).join('')}</select></div>
      <div class="grp"><b>Section</b> from <input type="number" data-f="r0" step="0.1" min="0"> m to <input type="number" data-f="r1" step="0.1" min="0"> m
        <button type="button" data-a="cut" title="The section becomes a piece of its own, left standing where it was">✂️ Cut out</button>
        <button type="button" data-a="remove" title="Take the section away, leaving a gap">🗑 Remove</button></div>
      <div class="grp"><button type="button" data-a="dissect" title="Split it into pieces at every mark">🔪 Dissect at every mark</button></div>
      <div class="grp"><b>Length</b><input type="number" data-f="n" step="0.5" value="1"> m at the <select data-f="at"><option value="end">end</option><option value="start">start</option></select>
        <button type="button" data-a="add">➕ Add</button><button type="button" data-a="shorten">➖ Take off</button></div>
      <div class="grp"><b>Height</b><input type="number" data-f="h" step="0.1" min="0.05"> m <b>Thickness</b><input type="number" data-f="t" step="0.05" min="0.05"> m<button type="button" data-a="size">Set</button></div>
    </div>
  </div>
  <aside><div class="view3d"></div><div><h4>Details</h4><table class="details"></table></div><div><h4>Pieces</h4><div class="pieces"></div></div></aside>
  <footer><span class="msg" role="status"></span><button type="button" data-a="close">Cancel</button><button type="button" class="go" data-a="apply">Apply to the world</button></footer>`;
  document.body.append(root);
  const $ = s => root.querySelector(s), canvas = $('canvas.draw'), g = canvas.getContext('2d'), stage = createPreviewStage();
  let S = null;   // { u, orig, info, pieces, main, r0, r1, step, history, onApply, matName }
  const say = t => { $('.msg').textContent = t || ''; };

  function open(u, { onApply, matName } = {}) {
    const orig = u.objs[0], info = boxInfo(orig);
    S = { u, orig, info, matName, onApply, pieces: [{ a0: 0, a1: r3(info.L), h: r3(info.H), t: r3(info.T) }], main: 0, r0: 0, r1: Math.min(1, r3(info.L)), step: info.L > 60 ? 10 : info.L > 20 ? 2 : info.L > 4 ? 1 : info.L > 1 ? 0.25 : 0.1, history: [] };
    $('[data-f=step]').value = String(S.step);
    root.hidden = false; stage.attach($('.view3d')); say('Drag along the drawing to pick a section, or type it in. Click a piece to work on it.');
    refresh(); requestAnimationFrame(draw);
  }
  function close() { if (root.hidden) return; root.hidden = true; stage.release(); S = null; }
  const main = () => S.pieces[S.main];
  function change(next, msg) {
    if (next === S.pieces) { say('Nothing to do there: check the section is inside the piece.'); return; }
    S.history.push({ pieces: S.pieces, main: S.main }); S.pieces = next; S.main = Math.min(S.main, next.length - 1);
    say(msg); refresh();
  }

  // ---- the drawing ----
  let view = { x0: 0, scale: 1, base: 0, top: 0 };
  function draw() {
    if (!S) return;
    const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(r.width * dpr) || canvas.height !== Math.round(r.height * dpr)) { canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); const W = r.width, H = r.height; g.clearRect(0, 0, W, H);
    const P = main(), lo = Math.min(...S.pieces.map(p => p.a0)), hi = Math.max(...S.pieces.map(p => p.a1)), maxH = Math.max(...S.pieces.map(p => p.h));
    // the main piece fills the drawing; the others are drawn beside it as far as they fit
    const span = P.a1 - P.a0, padX = 50, availW = W - padX * 2, availH = H - 120;
    const scale = Math.min(availW / span, availH / Math.max(P.h, 0.2), 4000);
    const x0 = padX + (availW - span * scale) / 2 - P.a0 * scale, base = 40 + Math.min(availH, P.h * scale) + (availH - Math.min(availH, P.h * scale)) / 2 + 10;
    view = { x0, scale, base };
    const X = a => x0 + a * scale;
    g.fillStyle = '#0b1117'; g.fillRect(0, base, W, H - base);
    g.strokeStyle = '#3a4a5a'; g.beginPath(); g.moveTo(0, base + 0.5); g.lineTo(W, base + 0.5); g.stroke();
    const col = S.orig.material?.color ? '#' + S.orig.material.color.getHexString() : '#888';
    S.pieces.forEach((p, i) => {
      const x = X(p.a0), w = (p.a1 - p.a0) * scale, h = Math.min(p.h * scale, base - 6);
      if (x > W || x + w < 0) return;
      g.globalAlpha = i === S.main ? 1 : 0.55; g.fillStyle = col; g.fillRect(x + 1, base - h, Math.max(1, w - 2), h);
      g.globalAlpha = 1; g.lineWidth = i === S.main ? 2 : 1; g.strokeStyle = i === S.main ? '#ffd43b' : p.cut ? '#74c0fc' : '#8899aa'; g.strokeRect(x + 1, base - h, Math.max(1, w - 2), h);
      if (w > 40) { g.fillStyle = '#e8edf2'; g.font = '12px system-ui'; g.textAlign = 'center'; g.fillText(`${i + 1}: ${fmt(p.a1 - p.a0)}`, x + w / 2, base - h - 6); }
    });
    // the section picked
    const s0 = P.a0 + Math.min(S.r0, S.r1), s1 = P.a0 + Math.max(S.r0, S.r1);
    if (s1 > s0) { g.fillStyle = 'rgba(255,90,90,.28)'; g.fillRect(X(s0), base - Math.min(P.h * scale, base - 6) - 4, (s1 - s0) * scale, Math.min(P.h * scale, base - 6) + 8); g.strokeStyle = '#ff6b6b'; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.strokeRect(X(s0), base - Math.min(P.h * scale, base - 6) - 4, (s1 - s0) * scale, Math.min(P.h * scale, base - 6) + 8); g.setLineDash([]); }
    // the measurements: marks every step along the main piece, from its start
    const step = S.step, every = Math.max(1, Math.ceil(46 / (step * scale)));
    g.strokeStyle = '#c9d4df'; g.fillStyle = '#c9d4df'; g.font = '11px system-ui'; g.textAlign = 'center'; g.lineWidth = 1;
    for (let k = 0, a = 0; a <= span + 1e-6 && k < 5000; k++, a = k * step) {
      const x = X(P.a0 + a), big = k % every === 0;
      g.beginPath(); g.moveTo(x, base + 2); g.lineTo(x, base + (big ? 14 : 8)); g.stroke();
      if (big) g.fillText(`${+a.toFixed(2)}`, x, base + 26);
      // and on the wall itself
      if (big && k) { g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - Math.min(P.h * scale, base - 6)); g.stroke(); g.restore(); }
    }
    g.textAlign = 'left'; g.fillText('m', X(P.a1) + 8, base + 26);
    // the length and the height, dimensioned
    const y = base + 44; g.strokeStyle = '#ffd43b'; g.fillStyle = '#ffd43b'; g.font = '600 12px system-ui'; g.textAlign = 'center';
    g.beginPath(); g.moveTo(X(P.a0), y); g.lineTo(X(P.a1), y); g.moveTo(X(P.a0), y - 5); g.lineTo(X(P.a0), y + 5); g.moveTo(X(P.a1), y - 5); g.lineTo(X(P.a1), y + 5); g.stroke();
    g.fillText(`length ${fmt(span)}`, (X(P.a0) + X(P.a1)) / 2, y + 16);
    const hx = X(P.a0) - 18, ht = Math.min(P.h * scale, base - 6);
    g.beginPath(); g.moveTo(hx, base); g.lineTo(hx, base - ht); g.moveTo(hx - 5, base); g.lineTo(hx + 5, base); g.moveTo(hx - 5, base - ht); g.lineTo(hx + 5, base - ht); g.stroke();
    g.save(); g.translate(hx - 8, base - ht / 2); g.rotate(-Math.PI / 2); g.fillText(`height ${fmt(P.h)}`, 0, 0); g.restore();
    if (s1 > s0) { g.fillStyle = '#ff8787'; g.fillText(`section ${fmt(s0 - P.a0)} – ${fmt(s1 - P.a0)} (${fmt(s1 - s0)})`, (X(s0) + X(s1)) / 2, 22); }
    if (lo < P.a0 || hi > P.a1) { g.fillStyle = '#8899aa'; g.font = '12px system-ui'; g.textAlign = 'left'; g.fillText(`${S.pieces.length} pieces · whole run ${fmt(hi - lo)}, tallest ${fmt(maxH)}`, 12, H - 10); }
  }
  // drag along it to pick a section; a click on a piece brings it up
  let drag = null;
  const at = e => { const r = canvas.getBoundingClientRect(); return (e.clientX - r.left - view.x0) / view.scale; };
  const snap = a => Math.round(a * 10) / 10;
  canvas.addEventListener('pointerdown', e => { if (!S) return; canvas.setPointerCapture(e.pointerId); drag = { a: at(e), moved: false }; });
  canvas.addEventListener('pointermove', e => {
    if (!S || !drag) return; const a = at(e); if (Math.abs(a - drag.a) * view.scale > 4) drag.moved = true;
    if (drag.moved) { const P = main(); S.r0 = Math.max(0, snap(Math.min(drag.a, a) - P.a0)); S.r1 = Math.min(r3(P.a1 - P.a0), snap(Math.max(drag.a, a) - P.a0)); syncInputs(); draw(); }
  });
  canvas.addEventListener('pointerup', e => {
    if (!S || !drag) return; const d = drag; drag = null; if (d.moved) return;
    const a = at(e), i = S.pieces.findIndex(p => a >= p.a0 && a <= p.a1); if (i >= 0 && i !== S.main) showMain(i);
  });
  canvas.addEventListener('wheel', e => { if (!S) return; e.preventDefault(); const k = STEPS.indexOf(S.step), n = STEPS[Math.max(0, Math.min(STEPS.length - 1, k + (e.deltaY > 0 ? 1 : -1)))]; S.step = n; $('[data-f=step]').value = String(n); draw(); }, { passive: false });
  addEventListener('resize', () => { if (S) draw(); });

  function showMain(i) { S.main = i; const P = main(); S.r0 = 0; S.r1 = Math.min(1, r3(P.a1 - P.a0)); say(`Piece ${i + 1} is the main view now: measured from its own start.`); refresh(); }
  function syncInputs() { const P = main(); $('[data-f=r0]').value = +S.r0.toFixed(2); $('[data-f=r1]').value = +S.r1.toFixed(2); $('[data-f=h]').value = P.h; $('[data-f=t]').value = P.t; }

  // ---- the details, the pieces and the 3D view ----
  function refresh() {
    const P = main(), o = S.orig, m = o.material || {}, L = P.a1 - P.a0;
    // (judged from how it looks, so only when the look says it clearly: a dark colour alone isn't "roof shingle")
    const code = materialOf(m), made = S.matName || (code && !['sht', 'pls'].includes(code) ? MATERIALS[code] : null) || 'not known (painted)';
    const cc = m.color ? colourCode(m.color) : '', finish = m.metalness >= 0.5 ? 'metal' : m.roughness < 0.35 ? 'shiny' : 'matte';
    const wp = new THREE.Vector3(); S.orig.getWorldPosition(wp);
    const dir = new THREE.Vector3(S.info.axis === 'x' ? 1 : 0, 0, S.info.axis === 'z' ? 1 : 0).applyQuaternion(S.orig.getWorldQuaternion(new THREE.Quaternion()));
    const bearing = (Math.round(Math.atan2(dir.x, dir.z) * 180 / Math.PI) + 360) % 180;
    $('.what').textContent = `${o.name || 'piece'} · ${fmt(S.info.L)} long, ${fmt(S.info.H)} high, ${fmt(S.info.T)} thick`;
    const rows = [
      ['Main view', `piece ${S.main + 1} of ${S.pieces.length}${P.cut ? ' (cut out)' : ''}`],
      ['Length', fmt(L)], ['Height', fmt(P.h)], ['Thickness', fmt(P.t)],
      ['Face area', `${+(L * P.h).toFixed(2)} m²`], ['Volume', `${+(L * P.h * P.t).toFixed(3)} m³`],
      ['Made of', made], ['Colour', `${COLOURS[cc] || '—'} <span style="display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-2px;background:#${m.color?.getHexString?.() || '888'}"></span> #${m.color?.getHexString?.() || '—'}`],
      ['Finish', `${finish}${m.map ? ', with a texture' : ', plain'}${m.transparent && m.opacity < 1 ? ', see-through' : ''}`],
      ['Where', `${wp.x.toFixed(1)}, ${wp.z.toFixed(1)} (height ${wp.y.toFixed(1)})`], ['Runs', `${bearing}° (0° = along z)`],
      ['Whole run', `${fmt(Math.max(...S.pieces.map(p => p.a1)) - Math.min(...S.pieces.map(p => p.a0)))} in ${S.pieces.length} piece${S.pieces.length > 1 ? 's' : ''}`],
      ['ID', idOf?.(o) || '—'],
    ];
    $('.details').innerHTML = rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
    const list = $('.pieces'); list.replaceChildren(...S.pieces.map((p, i) => {
      const el = document.createElement('div'); el.className = 'piece' + (i === S.main ? ' main' : '');
      el.innerHTML = `<span><b>${i + 1}</b> · ${fmt(p.a0 - S.pieces[0].a0)} – ${fmt(p.a1 - S.pieces[0].a0)} · ${fmt(p.a1 - p.a0)} long${p.cut ? ' · cut out' : ''}${Math.abs(p.h - S.info.H) > 1e-6 ? ` · ${fmt(p.h)} high` : ''}</span>`;
      const show = document.createElement('button'); show.type = 'button'; show.textContent = i === S.main ? 'Main view' : 'Show as main view'; show.disabled = i === S.main; show.onclick = () => showMain(i);
      const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'warn'; rm.textContent = '✕'; rm.title = 'Take this piece away'; rm.disabled = S.pieces.length < 2;
      rm.onclick = () => { const was = S.main; change(dropPiece(S.pieces, i), `Piece ${i + 1} taken away.`); if (i < was) S.main = was - 1; refresh(); };
      el.append(show, rm); return el;
    }));
    // 3D: all the pieces as they'll stand, the main one lit up
    const grp = new THREE.Group();
    const at0 = S.orig.clone(false); at0.children.length = 0; at0.position.set(0, 0, 0); at0.quaternion.identity();
    S.pieces.forEach((p, i) => { const pm = pieceMesh(THREE, at0, S.info, p); pm.material = (Array.isArray(o.material) ? o.material[0] : o.material).clone(); if (i === S.main) { pm.material.emissive = new THREE.Color(0x6a5200); pm.material.emissiveIntensity = 0.6; } grp.add(pm); });
    stage.show(grp);
    syncInputs(); draw();
  }

  // ---- the buttons ----
  const num = f => +$(`[data-f=${f}]`).value;
  root.addEventListener('change', e => { const f = e.target.dataset?.f; if (!S || !f) return; if (f === 'step') { S.step = +e.target.value; draw(); } if (f === 'r0' || f === 'r1') { S[f] = Math.max(0, num(f)); draw(); } });
  root.addEventListener('click', e => {
    const a = e.target.closest('button[data-a]')?.dataset.a; if (!a || !S) return;
    const i = S.main, r0 = Math.min(num('r0'), num('r1')), r1 = Math.max(num('r0'), num('r1'));
    if (a === 'close') return close();
    if (a === 'undo') { const h = S.history.pop(); if (!h) return say('Nothing to step back from.'); S.pieces = h.pieces; S.main = h.main; say('Stepped back.'); return refresh(); }
    if (a === 'reset') { S.history.push({ pieces: S.pieces, main: S.main }); S.pieces = [{ a0: 0, a1: r3(S.info.L), h: r3(S.info.H), t: r3(S.info.T) }]; S.main = 0; say('Back to how it is now.'); return refresh(); }
    if (a === 'cut') { const n = cutOut(S.pieces, i, r0, r1); change(n, n === S.pieces ? '' : `Cut out ${fmt(r0)} – ${fmt(r1)}: it's a piece of its own now (piece ${i + 2}), left where it was. "Show as main view" to work on it.`); }
    else if (a === 'remove') { const n = removeSection(S.pieces, i, r0, r1); change(n, n === S.pieces ? '' : `Removed ${fmt(r0)} – ${fmt(r1)}: a ${fmt(r1 - r0)} gap.`); }
    else if (a === 'dissect') { const n = dissect(S.pieces, i, S.step); change(n, n === S.pieces ? `Can't split it at every ${S.step} m (it would make no pieces, or more than 200): choose another mark.` : `Split into ${n.length - S.pieces.length + 1} pieces of ${fmt(S.step)}.`); }
    else if (a === 'add' || a === 'shorten') { const n = Math.abs(num('n')) * (a === 'add' ? 1 : -1), at = $('[data-f=at]').value; if (!n) return say('Type how many metres first.'); change(extend(S.pieces, i, n, at), `${a === 'add' ? 'Added' : 'Took off'} ${fmt(Math.abs(n))} at the ${at}.`); }
    else if (a === 'size') { let n = setSize(S.pieces, i, 'h', num('h')); n = setSize(n, i, 't', num('t')); change(n, `Now ${fmt(n[i].h)} high and ${fmt(n[i].t)} thick.`); }
    else if (a === 'apply') {
      if (sameAs(S.pieces, S.info)) return say('Nothing has changed yet.');
      const pieces = S.pieces.map(({ a0, a1, h, t }) => ({ a0: r3(a0), a1: r3(a1), h: r3(h), t: r3(t) }));
      const n = pieces.length, done = S.onApply; close(); done?.(pieces); toast?.(`✏️ Improvised: ${n} piece${n > 1 ? 's' : ''} in the world now.`);
    }
  });
  // (typing here doesn't drive the game, and Esc closes it)
  for (const ev of ['keydown', 'keyup']) root.addEventListener(ev, e => { if (ev === 'keydown' && e.code === 'Escape') { e.preventDefault(); close(); } e.stopPropagation(); });
  return { open, close, get isOpen() { return !root.hidden; } };
}
