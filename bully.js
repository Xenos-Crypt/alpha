// THE CINDER ROW BULLY: the second step of the opening (system.js: work out, then beat the bully).
// He hangs about on the main lane a few doors from your flat. He leaves you alone until you stand up to him:
// either you hit him, or the System has told you to beat him and you walk up to him. Then it's a fist fight.
// He's a street thug, not a killer: if he has you on the ropes he shoves you away and leaves it there, and you can try
// again (a Story Mode death costs a whole life, and the opening must never take one). Put him on the ground once
// and he's beaten for good; he gets up again later but won't start on you. Hit him again and he will fight back.
// The fighting itself is the game's own fighter (main.js updateFighter); this file only places him and keeps his temper.
import * as THREE from 'three';

export const BULLY_SPOT = { x: 716, z: 497.6 };   // the main lane (z 500), just east of your tenement (x 700)
// What Mike looks like: the same lad on the lane and in the opening film (opening-acts.js)
export const MIKE = { look: { sex: 'm', tone: 0.45, height: 1.12, build: 1.1, hair: 1, hairColour: 0, beard: false }, outfit: 0x3a2f2a, pants: 0x1e272e };
const CHALLENGE_R = 7;                            // how close you must come before he takes you up on it

export function createBully(ctx) {
  // ctx: { makeHumanoid, makeEnemy, groundY, scene, toast, playerPos, wanted: () => the System says his quest is open, beaten: () => tell the System }
  const h = ctx.makeHumanoid({ outfit: MIKE.outfit, hair: 0x111111, skin: 0xc68642, pants: MIKE.pants, look: MIKE.look });
  h.rig.scale.setScalar(1.12);                    // a big lad: that's the point of him
  const spot = new THREE.Vector3(BULLY_SPOT.x, ctx.groundY(BULLY_SPOT.x, BULLY_SPOT.z), BULLY_SPOT.z);
  h.root.position.copy(spot); h.root.rotation.y = Math.PI;   // facing the lane
  if (!h.root.parent) ctx.scene.add(h.root);
  const e = ctx.makeEnemy({ kind: 'fighter', bully: true, calm: true, whoName: 'Mike', h, root: h.root, radius: 0.45, height: 2.1, maxHp: 120,
    hitScale: 0.6, spot: spot.clone(), flashMats: h.flashMats, ai: { state: 'idle', t: 0, combo: 0, cd: 1.2, dashCd: 3, hitDone: false } });
  let warned = false, spared = false;   // (after he's beaten you he leaves you be until you've walked away and come back)

  return {
    entity: e,
    spot: () => ({ x: spot.x, z: spot.z }),
    // every frame: the quest is open and you've walked up to him: he steps into your way
    update() {
      if (!e.alive || !e.calm || !ctx.wanted()) return;
      const p = ctx.playerPos(), d = Math.hypot(p.x - spot.x, p.z - spot.z);
      if (d > CHALLENGE_R + 6) { warned = spared = false; return; }
      if (d > CHALLENGE_R || spared) return;
      e.calm = false;
      if (!warned) { warned = true; ctx.toast('👊 The bully steps into your way and raises his fists.'); }
    },
    // you hit him: whatever the quest says, he hits back
    provoked() { e.calm = false; },
    // one more punch from him would put you down: he shoves you away instead (main.js pushes you back)
    spare() { e.calm = true; spared = true; e.ai.state = 'idle'; ctx.toast('The bully shoves you away and laughs. He has had his fun. Get your breath back and try again.'); },
    // knocked out: beaten for good
    knockedOut() { e.calm = true; ctx.beaten(); },
  };
}
