// NUMBER PLATES: every road vehicle carries its world ID (world-ids.js) on a number plate at the back, so a car can be
// told apart and looked up ("VEH-CAR-STL.GLS-CIV-4F2K9A"). The plate is yellow like a real rear plate: the last part
// of the ID (its serial) big, the rest above it small. When the ID changes (the car is stolen, bought or seized and
// gets a new owner code) the plate is printed again. Boats, planes, helicopters, trains, trams, bicycles and tanks
// have none.
export const PLATED = new Set(['CAR', 'POL', 'AMB', 'BUS', 'MOT', 'TRK', 'FIR', 'VAN', 'TXI']);

// the two lines on the plate: everything but the serial, and the serial
export function plateLines(id) { const i = id.lastIndexOf('-'); return [id.slice(0, i), id.slice(i + 1)]; }

export function createNumberPlates(THREE) {
  const box = new THREE.Box3(), tmp = new THREE.Box3(), inv = new THREE.Matrix4(), m = new THREE.Matrix4();
  // the vehicle's shape in its own space (forward is +z): its back is the lowest z
  function shapeOf(g) {
    g.updateMatrixWorld(true); inv.copy(g.matrixWorld).invert(); box.makeEmpty();
    g.traverse(o => { if (!o.isMesh || !o.geometry || o.userData.numberPlate || o === g) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tmp.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld)); if (tmp.max.y - tmp.min.y < 0.03) return; box.union(tmp); });   // (not the flat shadow under it, which reaches past the bumper)
    return box.isEmpty() ? null : box.clone();
  }
  // the blank plate it already has at the back (car-styles.js and the base car have one), if any: the new one goes over it
  function oldPlate(g, back) {
    let best = null;
    g.traverse(o => { if (!o.isMesh || o.userData.numberPlate || !o.geometry) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tmp.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld)); const s = tmp.getSize(new THREE.Vector3());
      if (s.x > 0.3 && s.x < 0.8 && s.y > 0.05 && s.y < 0.25 && s.z < 0.08 && tmp.min.z < back + 0.15) best = tmp.clone(); });
    return best;
  }
  function draw(id) {
    const [top, serial] = plateLines(id), cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
    const g = cv.getContext('2d');
    g.fillStyle = '#f4cf2f'; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.strokeRect(5, 5, 502, 118);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 26px ui-monospace,Menlo,Consolas,monospace'; g.fillText(top, 256, 30, 480);
    g.font = '700 70px ui-monospace,Menlo,Consolas,monospace'; g.fillText(serial, 256, 86, 470);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    return tex;
  }
  // put the ID on the vehicle's back plate (or print it again if it changed)
  function set(v, id) {
    const g = v?.group; if (!g || !id) return null;
    let p = g.children.find(c => c.userData.numberPlate);
    if (p?.userData.id === id) return p;
    if (p) { p.material.map?.dispose(); p.material.map = draw(id); p.material.needsUpdate = true; p.userData.id = id; return p; }
    const s = shapeOf(g); if (!s) return null;
    const old = oldPlate(g, s.min.z), w = 0.56, h = 0.14;
    p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: draw(id), roughness: 0.5, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2 }));
    p.name = 'number plate'; p.userData = { numberPlate: true, id, noEdit: true };
    const y = old ? (old.min.y + old.max.y) / 2 : Math.min(0.85, Math.max(0.35, s.min.y + (s.max.y - s.min.y) * 0.32));
    const x = old ? (old.min.x + old.max.x) / 2 : (s.min.x + s.max.x) / 2;
    // on the rearmost surface at that height (a bumper that sticks out past the old blank plate would hide half of it)
    let back = old ? old.min.z : s.min.z;
    g.traverse(o => { if (!o.isMesh || !o.geometry || o.userData.numberPlate) return; tmp.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld));
      if (tmp.max.y - tmp.min.y < 0.03 || tmp.max.y < y - h / 2 || tmp.min.y > y + h / 2 || tmp.max.x < x - w / 2 || tmp.min.x > x + w / 2) return; back = Math.min(back, tmp.min.z); });
    p.position.set(x, y, back - 0.012);
    p.rotation.y = Math.PI;   // (facing backwards, out of the back of the car)
    g.add(p); return p;
  }
  return { set };
}
