// Marks of a beating on your face: a swollen, bruised eye, a cut over the other eyebrow, dried blood from the nose
// to the chin, a split lip and a bruised cheek. The Story Mode opening starts you like this (you were expelled for
// fighting back); `update(severity)` takes 1 for fresh and fades them down to nothing at 0.
//
// They hang off the head bone of your real body, placed from where its eyes actually are (so they sit on the face
// whatever its size or build), and turn with the head.
import * as THREE from 'three';

export function createInjuries(P) {
  let group = null, built = null, last = -1;
  const v = new THREE.Vector3(), q = new THREE.Quaternion(), qi = new THREE.Quaternion(), sc = new THREE.Vector3();
  const mat = (c, o = 1) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, transparent: true, opacity: o, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const swell = mat(0x5a2e4a), bruise = mat(0x6b3b55, 0.8), blood = mat(0x5e0e0e, 0.95), cut = mat(0x8c1414), lip = mat(0x9a1f22);

  // the eyes' vertices as posed now (with the bones applied), in world space: both eyes may be one mesh
  function verts(mesh, out) {
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 2) { mesh.getVertexPosition ? mesh.getVertexPosition(i, v) : v.fromBufferAttribute(pos, i); out.push(v.clone().applyMatrix4(mesh.matrixWorld)); }
  }
  function build(real) {
    const head = real.bones?.Head; if (!head) return null;
    const eyes = []; real.root.traverse(o => { if (o.isMesh && (/Eye/i.test(o.name) || /Eye/i.test(o.material?.name || '') || (o.material?.map && o.material.roughness === 0.2 && !o.geometry.attributes.cover))) eyes.push(o); });
    P.root.updateMatrixWorld(true);
    const all = []; for (const e of eyes) verts(e, all);
    // the body's own axes: x across, y up, z out of the face
    const rootQ = P.root.getWorldQuaternion(new THREE.Quaternion()), inv = rootQ.clone().invert();
    const hp = head.getWorldPosition(new THREE.Vector3());
    const toBody = p => p.clone().sub(hp).applyQuaternion(inv);
    let eL, eR;
    const bv = all.map(toBody);
    if (bv.length > 20) {   // split the eye vertices into the two eyes by which side of the face they're on
      const mx = bv.reduce((a, p) => a + p.x, 0) / bv.length, avg = list => list.reduce((a, p) => a.add(p), new THREE.Vector3()).divideScalar(list.length);
      const l = bv.filter(p => p.x > mx), r = bv.filter(p => p.x <= mx);
      if (l.length && r.length) { eL = avg(l); eR = avg(r); }
    }
    if (!eL) { eL = new THREE.Vector3(0.032, 0.09, 0.085); eR = new THREE.Vector3(-0.032, 0.09, 0.085); }   // a typical head, if the eyes can't be found
    const mid = eL.clone().add(eR).multiplyScalar(0.5), span = Math.max(0.04, eL.distanceTo(eR)), k = span / 0.064;
    const g = new THREE.Group();
    // in the head bone's space, turned so the group's axes are the body's and sized in metres
    head.getWorldQuaternion(q); head.getWorldScale(sc);
    g.quaternion.copy(q.invert().multiply(rootQ)); g.scale.set(1 / sc.x, 1 / sc.y, 1 / sc.z);
    head.add(g);
    const put = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx * k, sy * k, sz * k); o.rotation.z = rz; g.add(o); return o; };
    const ball = new THREE.SphereGeometry(1, 14, 10), slab = new THREE.BoxGeometry(1, 1, 1);
    const parts = {
      // the left eye swollen almost shut: a puffed, dark lid over it and a bruise round it
      swell: put(ball, swell, eL.x, eL.y - 0.001 * k, eL.z + 0.004 * k, 0.015, 0.009, 0.006),
      ring: put(ball, bruise, eL.x + 0.002 * k, eL.y - 0.004 * k, eL.z - 0.001 * k, 0.021, 0.016, 0.008),
      // a cut over the right eyebrow
      cut: put(slab, cut, eR.x - 0.002 * k, eR.y + 0.022 * k, eR.z + 0.011 * k, 0.017, 0.0028, 0.003, 0.25),
      // dried blood from under the nose to the lip, and down the chin
      nose: put(slab, blood, mid.x + 0.002 * k, mid.y - 0.058 * k, mid.z + 0.013 * k, 0.0045, 0.022, 0.002),
      chin: put(slab, blood, mid.x + 0.003 * k, mid.y - 0.104 * k, mid.z + 0.006 * k, 0.004, 0.024, 0.002, -0.06),
      // a split lip, and a bruise on the right cheek
      lip: put(ball, lip, mid.x - 0.007 * k, mid.y - 0.074 * k, mid.z + 0.015 * k, 0.005, 0.003, 0.003),
      cheek: put(ball, bruise, eR.x - 0.006 * k, eR.y - 0.028 * k, eR.z - 0.009 * k, 0.013, 0.01, 0.011),
      // fresh blood from the cut, down past the outside of the eye (only while the opening film says it's running)
      run: put(slab, cut, eR.x - 0.011 * k, eR.y + 0.002 * k, eR.z + 0.009 * k, 0.0024, 0.036, 0.003, -0.1),
    };
    parts.run.visible = false;
    return { g, parts, real, k, eyes: [eL, eR], found: all.length };
  }
  // `running`: how far the cut over the eyebrow is bleeding again, 0 … 1
  function update(sev, running = 0) {
    const real = P.real;
    if (!(sev > 0.001)) { if (group) group.visible = false; return; }
    if (!real) return;   // (the stand-in figure while the real bodies load: no marks on that)
    if (!built || built.real !== real) { if (built) built.g.parent?.remove(built.g); built = build(real); group = built?.g; last = -1; }
    if (!built) return;
    group.visible = true;
    { const r = built.parts.run, k = built.k; r.visible = running > 0.02; r.scale.y = 0.036 * k * running; r.position.y = built.eyes[1].y + (0.02 - 0.018 * running) * k; }
    if (Math.abs(sev - last) < 0.01) return; last = sev;
    // they fade: the blood is washed off first, the cut and the lip close, the swelling and bruises go last
    const p = built.parts;
    p.nose.visible = p.chin.visible = sev > 0.75;
    p.cut.visible = p.lip.visible = sev > 0.4;
    p.swell.scale.y = 0.009 * Math.max(0.35, sev) * (span(built) / 0.064);
    swell.opacity = 0.35 + 0.6 * sev; bruise.opacity = 0.2 + 0.45 * sev;
  }
  const span = b => b.parts.ring.scale.x / 0.021 * 0.064;   // (the eye span the marks were sized for)
  return { update, info: () => built && { found: built.found, eyes: built.eyes.map(e => e.toArray().map(n => +n.toFixed(3))) } };
}
