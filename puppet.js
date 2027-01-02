// A PUPPET: one of the game's real people (people.js) that a cut-scene can pose. The body plays one of the usual
// clips (stand, walk, sit...), and on top of it the scene says where the hands go, how far the back bends, how deep
// the knees give, where the head looks. Hands and feet are placed with two-bone reaching (shoulder, elbow, wrist),
// so a hand can hold on to something and stay there while the body moves.
// Used by the opening film (opening-acts.js). Nothing here touches the player or the city's residents.
import * as THREE from 'three';
import { buildBody, play } from './people.js';

const UP = new THREE.Vector3(0, 1, 0), FINGER = /^(thumb|index|middle|ring|pinky)_0[123]_([lr])$/;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// A jacket worn open over a white shirt and a tie (and a school's crest on the pocket), painted onto the clothes by
// where each point sits on the chest, so it moves with the body.
function jacket(mat, { tie = 0x8e1f2f, crest = false }) {
  const before = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  const u = { tieColour: { value: new THREE.Color(tie) }, crest: { value: crest ? 1 : 0 } };
  mat.onBeforeCompile = s => {
    before(s); Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('varying float vShoe;', 'varying float vShoe; varying vec3 vChest;').replace('#include <skinning_vertex>', 'vChest = transformed;\n#include <skinning_vertex>');
    s.fragmentShader = s.fragmentShader.replace('varying float vShoe;', 'varying float vShoe; varying vec3 vChest; uniform vec3 tieColour; uniform float crest;')
      .replace('garment *= 1. - hem * .35;', `garment *= 1. - hem * .35;
        if (vChest.z > 0.) {
          float down = clamp((.72 - vChest.y) / .4, 0., 1.), ax = abs(vChest.x), vee = mix(.088, .004, down) - ax, lapel = mix(.05, .022, down);
          float below = step(.3, vChest.y);
          garment = mix(garment, garment * .55, smoothstep(-lapel - .004, -lapel, vee) * (1. - smoothstep(-lapel, -lapel + .004, vee)) * below);   // the lapel's edge
          garment = mix(garment, vec3(.86, .85, .82), smoothstep(-.002, .002, vee) * below);
          float w = mix(.011, .021, (1. - smoothstep(.42, .62, vChest.y))) + .008 * smoothstep(.6, .63, vChest.y);
          garment = mix(garment, tieColour, (1. - smoothstep(-.002, .002, ax - w)) * smoothstep(-.002, .002, vee) * below);
          garment = mix(garment, garment * .5, (1. - smoothstep(0., .003, ax)) * step(vChest.y, .32));   // where it buttons
          vec2 p = vec2(vChest.x - .095, vChest.y - .47); float badge = (1. - smoothstep(-.001, .003, max(abs(p.x) - .019, abs(p.y) - .022 + .5 * abs(p.x)))) * crest;
          garment = mix(garment, mix(vec3(.75, .55, .16), tieColour, step(max(abs(p.x), abs(p.y)), .011)), badge);
        }`);
  };
  mat.customProgramCacheKey = () => key + '-jacket';
}

export function createPuppet(kit, look, dress) {
  const p = buildBody(kit, look, dress); if (dress.jacket) jacket(p.mat, dress.jacket); const B = p.bones, g = new THREE.Group(); g.add(p.holder); g.userData.noCull = true;
  for (const h of p.hairMeshes) { h.material.polygonOffset = true; h.material.polygonOffsetFactor = -2; h.material.polygonOffsetUnits = -6; }   // (seen this close, the scalp would show through the hair in patches)
  // the mixer only writes a bone when its clip changes it, so each frame starts from what the clip last said
  const bones = Object.values(B), base = bones.map(b => b.quaternion.clone());
  // a closed hand: the fingers as they are in the running clip
  const grip = new Map();
  for (const t of kit.clips.get('Sprint_Loop').tracks) { const [name, prop] = t.name.split('.'); if (prop === 'quaternion' && FINGER.test(name) && B[name]) grip.set(B[name], [new THREE.Quaternion().fromArray(t.values), name.at(-1)]); }

  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3(), e = new THREE.Vector3();
  // a bone's turn in the world, from the turns alone (the body's scale isn't the same on every axis)
  const turnOf = (o, out) => { out.copy(o.quaternion); for (let n = o.parent; n; n = n.parent) out.premultiply(n.quaternion); return out; };
  // turn a bone by `r` (a turn in the world)
  function turn(bone, r) { turnOf(bone.parent, q3); bone.quaternion.premultiply(q3).premultiply(r).premultiply(q3.invert()); bone.updateMatrixWorld(true); }
  const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();   // the body's own axes: its left, up, ahead
  const bend = (bone, axis, angle) => { if (bone && angle) turn(bone, q1.setFromAxisAngle(axis, angle)); };
  // point a bone so that `child` lies in direction `dir` from it
  function aim(bone, child, dir) { a.setFromMatrixPosition(bone.matrixWorld); b.setFromMatrixPosition(child.matrixWorld).sub(a); if (b.lengthSq() < 1e-9) return; turn(bone, q1.setFromUnitVectors(b.normalize(), dir)); }
  // shoulder-elbow-wrist (or hip-knee-ankle): put the end at `to`, the joint bending towards `pole`
  function reach(up, low, end, to, pole) {
    const A = new THREE.Vector3().setFromMatrixPosition(up.matrixWorld), L1 = A.distanceTo(c.setFromMatrixPosition(low.matrixWorld)), L2 = c.distanceTo(d.setFromMatrixPosition(end.matrixWorld));
    const dir = new THREE.Vector3().subVectors(to, A), len = clamp(dir.length(), Math.abs(L1 - L2) + 0.01, L1 + L2 - 0.004); dir.normalize();
    const side = new THREE.Vector3().copy(pole).addScaledVector(dir, -pole.dot(dir)); if (side.lengthSq() < 1e-6) side.copy(UP).addScaledVector(dir, -dir.y); side.normalize();
    const k = clamp((L1 * L1 + len * len - L2 * L2) / (2 * L1 * len), -1, 1);
    const elbow = A.clone().addScaledVector(dir, L1 * k).addScaledVector(side, L1 * Math.sqrt(1 - k * k));
    aim(up, low, e.subVectors(elbow, A).normalize().clone());
    c.setFromMatrixPosition(low.matrixWorld); aim(low, end, e.copy(A).addScaledVector(dir, len).sub(c).normalize().clone());
  }

  let now = {};
  const me = {
    g, body: p, bones: B, size: look.size,
    // stand at (x, y, z) facing `yaw` (0 looks along +z)
    at(x, y, z, yaw) { g.position.set(x, y, z); if (yaw != null) g.rotation.y = yaw; return me; },
    // What the body does this moment. clip, speed: the clip under it. back: bends forward (radians), twist: turns the
    // chest to its left, lean: sideways to its right. nod, turn, tilt: the head. sink: metres the hips drop (the feet stay).
    // lie: 0 standing … 1 flat on its back. handL / handR: { to: world position, pole?, w? (0…1), point?: direction of the
    // fingers }. fistL / fistR: 0 open … 1 closed. breath: how deep.
    pose(o) { now = o; if (o.clip) play(kit, p, o.clip, o.fade ?? 0.25, o.speed ?? 1); return me; },
    where(bone, out = new THREE.Vector3()) { return out.setFromMatrixPosition(B[bone].matrixWorld); },
    update(dt, life = 0) {
      bones.forEach((x, i) => x.quaternion.copy(base[i]));
      p.mixer.update(dt);
      bones.forEach((x, i) => base[i].copy(x.quaternion));
      const o = now, lie = o.lie || 0;
      p.holder.position.set(0, 0, 0); p.holder.rotation.x = -lie * Math.PI / 2;
      if (lie) p.holder.position.set(0, 0.13 * lie, 0.5 * lie);   // (it falls back about its heels)
      g.updateMatrixWorld(true);
      // the feet stay where the clip put them while the hips drop
      const feet = o.sink ? ['l', 'r'].map(s => ({ s, at: new THREE.Vector3().setFromMatrixPosition(B['foot_' + s].matrixWorld), q: turnOf(B['foot_' + s], new THREE.Quaternion()) })) : null;
      turnOf(p.holder, q2); X.set(1, 0, 0).applyQuaternion(q2); Y.set(0, 1, 0).applyQuaternion(q2); Z.set(0, 0, 1).applyQuaternion(q2);
      if (feet) {
        const down = lie * Math.PI / 2, back = (o.sinkBack ?? 0.15) * o.sink; p.holder.position.y -= o.sink * Math.cos(down) + back * Math.sin(down); p.holder.position.z += o.sink * Math.sin(down) - back * Math.cos(down); p.holder.updateMatrixWorld(true);
        for (const f of feet) { reach(B['thigh_' + f.s], B['calf_' + f.s], B['foot_' + f.s], f.at, Z); const ft = B['foot_' + f.s]; turnOf(ft.parent, q3); ft.quaternion.copy(q3.invert().multiply(f.q)); ft.updateMatrixWorld(true); }
      }
      const breath = Math.sin(life * (o.breathRate || 2)) * (o.breath ?? 0.012);
      for (const [n, k] of [['spine_01', 0.3], ['spine_02', 0.35], ['spine_03', 0.35]]) { bend(B[n], X, ((o.back || 0) - breath) * k); bend(B[n], Y, (o.twist || 0) * k); bend(B[n], Z, (o.lean || 0) * k); }
      for (const [n, k] of [['neck_01', 0.4], ['Head', 0.6]]) { bend(B[n], Y, (o.turn || 0) * k); bend(B[n], X, (o.nod || 0) * k); bend(B[n], Z, (o.tilt || 0) * k); }
      for (const [s, h, sx] of [['l', o.handL, 1], ['r', o.handR, -1]]) if (h && (h.w ?? 1) > 0.001) {
        const wrist = new THREE.Vector3().setFromMatrixPosition(B['hand_' + s].matrixWorld).lerp(h.to, h.w ?? 1);
        reach(B['upperarm_' + s], B['lowerarm_' + s], B['hand_' + s], wrist, h.pole || new THREE.Vector3().addScaledVector(X, sx * 0.5).addScaledVector(Y, -1).addScaledVector(Z, -0.5));
        if (h.point) aim(B['hand_' + s], B['middle_01_' + s], h.point);
      }
      for (const [bone, [q, s]] of grip) { const k = s === 'l' ? o.fistL : o.fistR; if (k) bone.quaternion.slerp(q, k); }
      g.updateMatrixWorld(true);
    },
    dispose() { g.removeFromParent(); p.mixer.stopAllAction(); p.mat.dispose(); p.root.traverse(x => x.isSkinnedMesh && x.skeleton.dispose()); for (const h of p.hairMeshes) h.material.dispose(); },
  };
  me.pose({ clip: 'Idle_Loop', fade: 0 });
  return me;
}
