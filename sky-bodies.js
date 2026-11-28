import { SPACE_CENTRE } from './space-centre.js';
// THE SKY'S BODIES: the sun with its glow, the moon with its craters and its real phase, the stars and the Milky Way
// at night, the planets you can see with the naked eye, and in space the Moon, Mars, Jupiter and Saturn as worlds.
// - The moon's phase is tonight's real one (worked out from the date, like the seasons): its place in the sky lags
//   the sun's by its age, so a new moon sits with the sun, a full moon rises at sunset, a half moon is up at
//   midday. It's lit from the sun's side, so you see the phase; the dark side keeps a faint earthshine.
// - Stars and the Milky Way come out as the sky darkens, turn slowly through the night, and hide behind rain.
// - Venus, Mars, Jupiter and Saturn are bright points among the stars (Venus near the sun, at dawn or dusk).
// - From space (y > 250) there are no clouds or blue sky: the sun is a white-hot ball, the stars are sharp, and the
//   Moon, Mars, Jupiter (with its bands) and Saturn (with its rings) hang out there as real spheres.
const SYNODIC = 29.530588, NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
export const moonAge = (d = new Date()) => (((d.getTime() - NEW_MOON) / 864e5) % SYNODIC + SYNODIC) % SYNODIC;   // days since new moon
export const moonIllumination = age => (1 - Math.cos(age / SYNODIC * Math.PI * 2)) / 2;   // 0 new … 1 full
export function moonPhaseName(age) {
  const f = age / SYNODIC;
  return f < 0.03 || f > 0.97 ? 'New moon' : f < 0.22 ? 'Waxing crescent' : f < 0.28 ? 'First quarter' : f < 0.47 ? 'Waxing gibbous' : f < 0.53 ? 'Full moon' : f < 0.72 ? 'Waning gibbous' : f < 0.78 ? 'Last quarter' : 'Waning crescent';
}

export function createSkyBodies({ THREE, scene, makeTex }) {
  const rng = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(91);
  const root = new THREE.Group(); root.name = 'sky bodies'; root.userData.noCull = true; scene.add(root);   // (never culled for performance: they're the sky)

  // ---- the sun: a bright disc with a soft glow and a wide halo --------------------------------------------------
  const glowTex = makeTex(256, 256, g => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,250,235,1)'); r.addColorStop(0.12, 'rgba(255,240,200,.9)'); r.addColorStop(0.3, 'rgba(255,215,150,.35)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  sunGlow.scale.set(95, 95, 1); sunGlow.renderOrder = -1; root.add(sunGlow);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.25, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(260, 260, 1); halo.renderOrder = -2; root.add(halo);

  // ---- the moon: a cratered sphere, lit from the sun's side --------------------------------------------------------
  const moonTex = makeTex(512, 256, g => {
    g.fillStyle = '#d9d8d2'; g.fillRect(0, 0, 512, 256);
    g.filter = 'blur(6px)';
    for (let i = 0; i < 22; i++) { const x = rng() * 512, y = 50 + rng() * 156, r = 16 + rng() * 44; g.fillStyle = `rgba(120,122,128,${0.22 + rng() * 0.18})`; g.beginPath(); g.ellipse(x, y, r, r * 0.8, rng(), 0, 7); g.fill(); }   // the dark seas (maria)
    g.filter = 'none';
    for (let i = 0; i < 260; i++) { const x = rng() * 512, y = rng() * 256, r = 0.8 + rng() ** 3 * 9;
      g.fillStyle = `rgba(150,150,150,${0.18 + rng() * 0.15})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.strokeStyle = `rgba(250,250,245,${0.2 + rng() * 0.2})`; g.lineWidth = Math.max(0.5, r * 0.22); g.beginPath(); g.arc(x - r * 0.12, y - r * 0.12, r, 3.4, 5.6); g.stroke(); }   // small craters with lit rims
  });
  const moonMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: moonTex }, sunDir: { value: new THREE.Vector3(1, 0, 0) }, fade: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec2 vUv; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 sunDir; uniform float fade; varying vec3 vN; varying vec2 vUv; void main(){ vec3 c = texture2D(map, vUv).rgb; float lit = smoothstep(-0.06, 0.12, dot(normalize(vN), sunDir)); vec3 col = c * (0.04 + 1.5 * lit) + vec3(0.015, 0.02, 0.035); gl_FragColor = vec4(col, fade * (0.15 + 0.85 * max(lit, 0.08))); }',
    transparent: true, depthWrite: false, fog: false,
  });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(11, 40, 24), moonMat); moon.renderOrder = -1; root.add(moon);
  const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xbfd0ff, transparent: true, opacity: 0.3, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  moonGlow.scale.set(60, 60, 1); moonGlow.renderOrder = -2; root.add(moonGlow);

  // ---- stars and the Milky Way -----------------------------------------------------------------------------------
  const starMat = new THREE.ShaderMaterial({
    uniforms: { fade: { value: 0 }, time: { value: 0 } },
    vertexShader: 'attribute float size; attribute vec3 tint; attribute float tw; varying vec3 vC; varying float vT; uniform float time; void main(){ vC = tint; vT = 0.75 + 0.25 * sin(time * (1.5 + tw * 3.0) + tw * 40.0); gl_PointSize = size; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float fade; varying vec3 vC; varying float vT; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); gl_FragColor = vec4(vC, a * fade * vT); }',
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
  });
  function starfield(n, pick) {
    const pos = new Float32Array(n * 3), size = new Float32Array(n), tint = new Float32Array(n * 3), tw = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const [x, y, z, s] = pick(i); pos.set([x * 380, y * 380, z * 380], i * 3); size[i] = s;
      const t = rng(); tint.set(t < 0.15 ? [0.75, 0.82, 1] : t < 0.25 ? [1, 0.86, 0.7] : [1, 1, 1], i * 3); tw[i] = rng();
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('size', new THREE.BufferAttribute(size, 1)); g.setAttribute('tint', new THREE.BufferAttribute(tint, 3)); g.setAttribute('tw', new THREE.BufferAttribute(tw, 1));
    const p = new THREE.Points(g, starMat); p.renderOrder = -3; p.frustumCulled = false; return p;
  }
  const onSphere = () => { const z = rng() * 2 - 1, a = rng() * Math.PI * 2, r = Math.sqrt(1 - z * z); return [Math.cos(a) * r, z, Math.sin(a) * r]; };
  const stars = starfield(2600, () => { const v = onSphere(), b = rng(); return [...v, b > 0.985 ? 5 : b > 0.9 ? 3.2 : 1.7 + rng() * 1.2]; });
  // the Milky Way: a band of faint, packed stars tilted across the sky
  const band = new THREE.Vector3(0.3, 0.2, 1).normalize(), u = new THREE.Vector3(1, 0, 0).cross(band).normalize(), w2 = band.clone().cross(u).normalize();
  const milky = starfield(9000, () => { const a = rng() * Math.PI * 2, off = (rng() + rng() + rng() - 1.5) * 0.16; const v = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w2, Math.sin(a)).addScaledVector(band, off).normalize(); return [v.x, v.y, v.z, 1.1 + rng() * 1.1]; });
  const sky = new THREE.Group(); sky.add(stars, milky); root.add(sky);

  // ---- the planets you can see: bright, steady points (they don't twinkle) -----------------------------------------
  const dotTex = makeTex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const PLANETS = [
    { name: 'Venus', color: 0xfff6dc, size: 7, lag: 0.55 },     // close to the sun: the morning or evening star
    { name: 'Jupiter', color: 0xfff0d6, size: 5.5, lag: 2.3 },
    { name: 'Mars', color: 0xff9a6a, size: 4.2, lag: 3.4 },
    { name: 'Saturn', color: 0xffe6a8, size: 4, lag: 1.6 },
  ].map(p => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: p.color, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); s.scale.set(p.size, p.size, 1); s.renderOrder = -2; root.add(s); return { ...p, s }; });

  // ---- out in space: the worlds themselves ---------------------------------------------------------------------------
  const space = new THREE.Group(); space.visible = false; root.add(space);
  const bandsTex = (cols, n, spot) => makeTex(512, 256, g => { for (let y = 0; y < 256; y++) { const t = y / 256, k = Math.floor((Math.sin(t * n * 3.1 + Math.sin(t * 9) * 1.5) * 0.5 + 0.5) * (cols.length - 1)); g.fillStyle = cols[k]; g.fillRect(0, y, 512, 1); } if (spot) { g.fillStyle = 'rgba(190,90,60,.7)'; g.beginPath(); g.ellipse(330, 165, 28, 14, 0, 0, 7); g.fill(); } });   // (only Jupiter has the Great Red Spot)
  const marsTex = makeTex(512, 256, g => { g.fillStyle = '#b5563a'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${90 + rng() * 60},${30 + rng() * 25},20,${0.15 + rng() * 0.25})`; g.beginPath(); g.ellipse(rng() * 512, 30 + rng() * 196, 6 + rng() * 40, 4 + rng() * 18, rng() * 3, 0, 7); g.fill(); } g.fillStyle = '#f2ebe4'; g.fillRect(0, 0, 512, 12); g.fillRect(0, 246, 512, 10); });
  const C = new THREE.Vector3(595 + SPACE_CENTRE.x - 420, 1200, 710 + SPACE_CENTRE.z - 720); space.position.copy(C);   // (the middle of the mission platforms, which move with the space centre)
  const world = (r, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat); m.position.set(x - C.x, y - C.y, z - C.z); space.add(m); return m; };
  const lit = map => new THREE.MeshStandardMaterial({ map, roughness: 1, metalness: 0, fog: false });
  // (around the mission platforms at x 420-770, y 1200, z 710, and all within the camera's reach out there)
  const spaceMoon = world(60, lit(moonTex), 380, 1260, 420);
  const spaceMars = world(48, lit(marsTex), 860, 1235, 470);
  const jupiter = world(160, lit(bandsTex(['#c9b08f', '#e8dcc6', '#a9805e', '#efe6d6', '#b8946c'], 7, true)), 1050, 1330, 1150);
  const saturn = world(105, lit(bandsTex(['#e3cf9c', '#d8bd84', '#efe2bd', '#c7a96e'], 5)), 250, 1300, 1150);
  const ringTex = makeTex(512, 8, g => { for (let x = 0; x < 512; x++) { const t = x / 512; g.fillStyle = `rgba(222,205,160,${t < 0.08 || (t > 0.55 && t < 0.6) ? 0 : 0.35 + 0.5 * Math.abs(Math.sin(t * 40))})`; g.fillRect(x, 0, 1, 8); } });
  const ringGeo = new THREE.RingGeometry(130, 235, 96, 1); { const p = ringGeo.attributes.position, uv = ringGeo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - 130) / 105, 0.5); }
  const rings = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false }));
  rings.rotation.x = -Math.PI / 2 + 0.45; rings.rotation.y = 0.2; saturn.add(rings);
  const earthTex = makeTex(1024, 512, g => { g.fillStyle = '#1a4f93'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 26; i++) { g.fillStyle = rng() < 0.65 ? '#3b7d45' : '#b49761'; g.beginPath(); const cx = rng() * 1024, cy = 90 + rng() * 330; for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, r = 30 + rng() * 70; k ? g.lineTo(cx + Math.cos(a) * r * 1.4, cy + Math.sin(a) * r) : g.moveTo(cx + r * 1.4, cy); } g.closePath(); g.fill(); }
    g.filter = 'blur(3px)'; for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + rng() * 0.3})`; g.beginPath(); g.ellipse(rng() * 1024, 30 + rng() * 452, 6 + rng() * 26, 1.5 + rng() * 4, rng() * 0.4 - 0.2, 0, 7); g.fill(); } g.filter = 'none'; /* soft streaks of cloud */ g.fillStyle = '#f4f8fb'; g.fillRect(0, 0, 1024, 24); g.fillRect(0, 488, 1024, 24); });
  const earth = world(300, lit(earthTex), 600, 690, 700); earth.rotation.z = 0.4;   // home, far below the platforms
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(309, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6fb2ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false, fog: false })); earth.add(atmo);   // the thin blue edge of the air
  const spaceSun = new THREE.Mesh(new THREE.SphereGeometry(22, 32, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.8, 4.4), fog: false })); spaceSun.position.set(1, 0.55, -0.9).normalize().multiplyScalar(800); space.add(spaceSun);   // (no day and night up there: the sun stays put)
  const spaceGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); spaceGlow.scale.set(260, 260, 1); spaceGlow.position.copy(spaceSun.position); space.add(spaceGlow);
  const spaceLight = new THREE.PointLight(0xffffff, 2.6, 0, 0); spaceLight.position.copy(spaceSun.position); space.add(spaceLight); space.add(new THREE.HemisphereLight(0x8899bb, 0x111118, 0.35));

  const v = new THREE.Vector3(), q = new THREE.Vector3();
  let age = moonAge(), ageT = 0, t = 0;
  // o: { camera, dayTime (0 sunrise … 0.5 sunset), sunDir, weather, inSpace, distance, oldSun, oldMoon, dt }
  function update(o) {
    t += o.dt || 0; ageT -= o.dt || 0; if (ageT <= 0) { ageT = 60; age = moonAge(); }
    const cam = o.camera.position, D = o.distance, elev = o.sunDir.y, rain = o.weather === 'rain' || o.weather === 'storm';
    root.position.set(0, 0, 0);
    // in space: the worlds, a white sun, sharp stars; no moon or planets dots
    space.visible = !!o.inSpace;
    if (o.inSpace) {
      { const far = o.camera.far * 0.9, reach = 830; const k = Math.min(1, far / (reach + cam.distanceTo(C))); space.scale.setScalar(k); }   // (fits inside the camera's reach)
      sky.position.copy(cam); sky.scale.setScalar(Math.min(1, D / 380)); sky.visible = true; starMat.uniforms.fade.value = 1; starMat.uniforms.time.value = t;
      sunGlow.visible = halo.visible = moon.visible = moonGlow.visible = false; for (const p of PLANETS) p.s.visible = false;
      jupiter.rotation.y += (o.dt || 0) * 0.02; saturn.rotation.y += (o.dt || 0) * 0.015; spaceMars.rotation.y += (o.dt || 0) * 0.01; earth.rotation.y += (o.dt || 0) * 0.005;
      if (o.oldSun) o.oldSun.visible = false; if (o.oldMoon) o.oldMoon.visible = false;
      return;
    }
    // the sun's glow
    sunGlow.position.copy(cam).addScaledVector(o.sunDir, D * 0.98); halo.position.copy(sunGlow.position);
    sunGlow.visible = halo.visible = elev > -0.12 && !rain;
    const low = 1 - Math.min(1, Math.max(0, elev * 3));   // redder and bigger near the horizon
    sunGlow.material.color.setRGB(1, 0.92 - 0.25 * low, 0.85 - 0.45 * low); halo.material.opacity = 0.18 + 0.2 * low; sunGlow.scale.setScalar(90 + 40 * low);
    if (o.oldSun) { o.oldSun.visible = sunGlow.visible; o.oldSun.material.color.setRGB(6, 5.7 - 1.6 * low, 5 - 2.8 * low); }   // (over-bright: tone mapping turns it white-hot)
    // the moon: lags the sun around the sky by its age; lit from the sun's side (that's the phase)
    const a = o.dayTime * Math.PI * 2 - age / SYNODIC * Math.PI * 2;
    v.set(Math.cos(a), Math.sin(a), 0.2).normalize();
    moon.position.copy(cam).addScaledVector(v, D * 0.9); moonGlow.position.copy(moon.position);
    moonMat.uniforms.sunDir.value.copy(o.sunDir);
    moon.lookAt(cam); moon.rotateY(Math.PI);   // (always the same face towards us, as the real one)
    const dayFade = Math.max(0, Math.min(1, 1 - elev * 2.2)), illum = moonIllumination(age);   // pale by day, bright by night
    moon.visible = v.y > -0.05 && !rain && illum > 0.02; moonMat.uniforms.fade.value = 0.35 + 0.65 * dayFade;
    moonGlow.visible = moon.visible && elev < 0.05; moonGlow.material.opacity = 0.32 * illum * dayFade;
    if (o.oldMoon) o.oldMoon.visible = false;
    // stars and the Milky Way: out after dusk, turning slowly with the night
    const night = Math.max(0, Math.min(1, (-elev - 0.02) * 6)) * (rain ? 0 : o.weather === 'snow' ? 0.35 : 1);
    sky.position.copy(cam); sky.scale.setScalar(Math.min(1, D / 380)); sky.rotation.set(0.5, 0, -o.dayTime * Math.PI * 2); starMat.uniforms.fade.value = night; starMat.uniforms.time.value = t; sky.visible = night > 0.01;
    // the planets: steady bright points, Venus never far from the sun
    for (const p of PLANETS) {
      const pa = o.dayTime * Math.PI * 2 - p.lag; q.set(Math.cos(pa), Math.sin(pa) * 0.95, 0.25 + 0.1 * Math.sin(p.lag * 3)).normalize();
      p.s.position.copy(cam).addScaledVector(q, D * 0.95);
      const vis = p.name === 'Venus' ? Math.max(0, Math.min(1, (0.12 - Math.abs(elev)) * 8)) : night;   // Venus: at twilight
      p.s.visible = q.y > 0.02 && vis > 0.02 && !rain; p.s.material.opacity = vis;
    }
  }
  return { update, get moonAge() { return age; }, get moonPhase() { return moonPhaseName(age); }, get moonLight() { return 0.25 + 0.75 * moonIllumination(age); } };
}
