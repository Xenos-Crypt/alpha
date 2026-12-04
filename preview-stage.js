// PREVIEW STAGE: a small live 3D view of one thing (the car you're choosing, in the colour you picked), turning slowly
// on a turntable. Drag it to turn it yourself. It has its own little renderer, so it works while the game is paused
// behind a shop panel, and it lets go of everything when it's hidden.
import * as THREE from 'three';

export function createPreviewStage() {
  let renderer = null, scene, cam, holder, canvas, raf = 0, yaw = 0.7, spin = true, drag = null, last = 0, dist = 8, lookY = 1;
  function ensure() {
    if (renderer) return;
    canvas = document.createElement('canvas'); canvas.className = 'previewStage';
    canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:grab;touch-action:none;border-radius:12px';
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene(); scene.background = new THREE.Color(0x1b2733);
    scene.add(new THREE.HemisphereLight(0xdfefff, 0x2a2f36, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(6, 10, 7); scene.add(sun);
    const rim = new THREE.DirectionalLight(0x9fc4ff, 0.8); rim.position.set(-8, 4, -6); scene.add(rim);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: 0x2c3a47, roughness: 0.9 }));
    floor.rotation.x = -Math.PI / 2; floor.name = 'turntable'; scene.add(floor);
    holder = new THREE.Group(); scene.add(holder);
    cam = new THREE.PerspectiveCamera(32, 1, 0.1, 2000);
    // drag to turn it (it stops turning on its own once you've touched it)
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw }; spin = false; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; e.stopPropagation(); });
    canvas.addEventListener('pointermove', e => { if (drag) yaw = drag.yaw + (e.clientX - drag.x) * 0.012; });
    canvas.addEventListener('pointerup', () => { drag = null; canvas.style.cursor = 'grab'; });
    canvas.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(dist * 0.4, Math.min(dist * 2.5, dist * (1 + Math.sign(e.deltaY) * 0.1))); }, { passive: false });
  }
  // show one object (or nothing), sitting on the turntable and filling the view
  function show(obj) {
    ensure();
    holder.clear(); holder.rotation.set(0, 0, 0); holder.position.set(0, 0, 0);
    if (!obj) return;
    obj.position.set(0, 0, 0); obj.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    obj.position.set(-c.x, -box.min.y, -c.z); holder.add(obj);
    const r = Math.max(size.x, size.z, size.y * 1.2, 0.5);
    scene.getObjectByName('turntable').scale.setScalar(r * 0.75);
    dist = r * 1.25 + 0.6; lookY = size.y * 0.45;
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (!canvas.isConnected || canvas.offsetParent === null) return;
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) { renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t;
    if (spin) yaw += dt * 0.45;
    holder.rotation.y = yaw;
    cam.position.set(Math.sin(0.5) * dist, lookY + dist * 0.32, Math.cos(0.5) * dist); cam.lookAt(0, lookY, 0);
    renderer.render(scene, cam);
  }
  // put the stage in a box on the page and start it
  function attach(parent) { ensure(); spin = true; parent.replaceChildren(canvas); if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  // stop and free the graphics memory (the next attach builds a fresh one)
  function release() {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    if (!renderer) return;
    holder.clear(); renderer.dispose(); renderer.forceContextLoss?.(); canvas.remove(); renderer = null;
  }
  return { show, attach, release, get canvas() { return canvas; } };
}
