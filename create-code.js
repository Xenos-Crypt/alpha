// CREATE MODE: code. You can write how a thing behaves (a lift that goes sideways, a door that slides, a platform
// that spins), or code for the whole world that runs when you play (build a tower out of blocks, place things, make
// things happen on a timer).
//
// The code runs in a sealed box: a Worker inside a sandboxed iframe with no access to your account, your saves or
// the page, so a mistake (or someone else's world) can't do anything but move its own things. If it gets stuck in a
// loop it's stopped and you're told.
//
// What your code can use:
//   me             the thing it belongs to: me.x, me.y, me.z (metres; y is height), me.turn (radians), me.name,
//                  me.base and me.top (the lowest and highest floor it serves, for a lift), me.data (yours to use).
//                  Change them and the thing moves (and carries whoever stands on it).
//   on(event, fn)  'start' once; 'tick' every frame with (dt, time); 'use' when you press E by it; 'touch' when
//                  you step on or into it.
//   player         where you are: player.x, player.y, player.z, player.health
//   say(text)      show a message
//   find(name)     another thing by its name, to move it too
//   build          world code only: build.box({ x, y, z, w, h, d, colour, solid }) makes a block and gives back its
//                  handle; build.place('chair-office', { x, z, storey, turn }) places a catalogue thing; build.remove(h)
export const EXAMPLES = {
  lift: { name: 'Lift: up and down', code: null },   // (filled in from create-inside.js)
  sideways: { name: 'Lift: sideways', code: null },
  spin: { name: 'Spin round', code: `// Turns round and round.\non('tick', dt => { me.turn += dt * 1.5; });` },
  bob: { name: 'Float up and down', code: `// Bobs up and down.\nconst base = me.y;\non('tick', (dt, t) => { me.y = base + 0.5 + Math.sin(t * 2) * 0.5; });` },
  patrol: { name: 'Move back and forth', code: `// Slides 5 metres one way and back.\nconst start = me.z;\non('tick', (dt, t) => { me.z = start + Math.sin(t) * 5; });` },
  greet: { name: 'Say hello when used', code: `// Press E by it and it says hello.\nlet count = 0;\non('use', () => { count++; say('Hello! You have pressed me ' + count + ' time' + (count > 1 ? 's' : '') + '.'); });` },
  tower: { name: 'World: build a tower', world: true, code: `// World code runs when you press Play.\n// This builds a tower of blocks next to where you start, and a staircase of blocks up it.\non('start', () => {\n  const x = player.x + 8, z = player.z;\n  for (let i = 0; i < 12; i++) {\n    build.box({ x, y: i * 1.5 + 0.75, z, w: 4, h: 1.5, d: 4, colour: i % 2 ? '#e76f51' : '#2a9d8f' });\n    build.box({ x: x - 3, y: i * 1.5 + 0.2, z: z - 3 + (i % 4) * 2, w: 2, h: 0.4, d: 2, colour: '#f4f1ea' });\n  }\n  say('A tower, built by code.');\n});` },
  rain: { name: 'World: falling blocks', world: true, code: `// Every second a block drops out of the sky somewhere near you.\nconst blocks = [];\nlet clock = 0;\non('tick', dt => {\n  clock += dt;\n  if (clock > 1) { clock = 0; blocks.push({ h: build.box({ x: player.x + (Math.random() - .5) * 20, y: 20, z: player.z + (Math.random() - .5) * 20, w: 1, h: 1, d: 1, colour: '#ffd166', solid: false }), y: 20 }); }\n  for (const b of blocks) if (b.y > 0.5) { b.y -= dt * 6; build.move(b.h, { y: b.y }); }\n});` },
};

// the sandbox: an iframe with no origin of its own, which runs the code in a Worker it can stop
const SANDBOX = `<!doctype html><script>
let worker = null, src = null;
const engine = ${JSON.stringify(engineSource())};
function startWorker() { worker = new Worker(URL.createObjectURL(new Blob([engine], { type: 'text/javascript' }))); worker.onmessage = e => parent.postMessage(e.data, '*'); worker.onerror = e => parent.postMessage({ type: 'error', id: null, message: e.message }, '*'); }
addEventListener('message', e => { const m = e.data; if (m.type === 'kill') { worker?.terminate(); worker = null; return; } if (m.type === 'load') { worker?.terminate(); startWorker(); } worker?.postMessage(m); });
<\/script>`;

function engineSource() {
  // (this runs inside the Worker)
  return `
let units = [], player = {}, time = 0, out = null, byName = {};
function reply(r) { postMessage(r); }
function makeUnit(spec) {
  const handlers = {}, me = Object.assign({ data: {} }, spec.me);
  const on = (ev, fn) => { (handlers[ev] = handlers[ev] || []).push(fn); };
  const say = t => out.says.push(String(t).slice(0, 300));
  const find = n => byName[n] || null;
  let handles = 0;
  const build = spec.world ? {
    box: o => { const h = 'b' + (++handles) + ':' + spec.id; out.builds.push({ op: 'box', h, o: JSON.parse(JSON.stringify(o || {})) }); return h; },
    place: (id, o) => { const h = 'p' + (++handles) + ':' + spec.id; out.builds.push({ op: 'place', h, id: String(id), o: JSON.parse(JSON.stringify(o || {})) }); return h; },
    move: (h, o) => { out.builds.push({ op: 'move', h, o: JSON.parse(JSON.stringify(o || {})) }); },
    remove: h => { out.builds.push({ op: 'remove', h }); },
  } : undefined;
  const u = { id: spec.id, me, handlers, last: JSON.stringify([me.x, me.y, me.z, me.turn]) };
  try { new Function('me', 'on', 'player', 'say', 'find', 'build', 'Math', spec.code)(me, on, player, say, find, build, Math); }
  catch (e) { out.errors.push({ id: spec.id, message: e.message }); }
  if (spec.me.name) byName[spec.me.name] = me;
  return u;
}
function fire(u, ev, ...a) { for (const fn of u.handlers[ev] || []) { try { fn(...a); } catch (e) { out.errors.push({ id: u.id, message: e.message }); } } }
function collect() {
  out.moves = [];
  for (const u of units) { const k = JSON.stringify([u.me.x, u.me.y, u.me.z, u.me.turn]); if (k !== u.last) { u.last = k; const n = v => (typeof v === 'number' && isFinite(v) ? v : 0); out.moves.push({ id: u.id, x: n(u.me.x), y: n(u.me.y), z: n(u.me.z), turn: n(u.me.turn) }); } }
}
onmessage = e => {
  const m = e.data; out = { type: 'frame', says: [], builds: [], errors: [], moves: [] };
  if (m.type === 'load') { Object.assign(player, m.player); units = []; byName = {}; for (const s of m.units) units.push(makeUnit(s)); for (const u of units) fire(u, 'start'); collect(); out.uses = units.filter(u => u.handlers.use).map(u => u.id); }
  else if (m.type === 'tick') { Object.assign(player, m.player); time += m.dt; for (const u of units) fire(u, 'tick', m.dt, time); collect(); }
  else if (m.type === 'event') { const u = units.find(u => u.id === m.id); if (u) fire(u, m.event); collect(); }
  reply(out);
};`;
}

export function createScripts({ onFrame, onError }) {
  let frame = null, ready = false, queue = [], waiting = 0, lastReply = 0, alive = false;
  function ensure() {
    if (frame) return;
    frame = document.createElement('iframe'); frame.setAttribute('sandbox', 'allow-scripts'); frame.style.display = 'none'; frame.srcdoc = SANDBOX;
    frame.onload = () => { ready = true; for (const m of queue) frame.contentWindow.postMessage(m, '*'); queue = []; };
    document.body.append(frame);
    addEventListener('message', e => {
      if (!frame || e.source !== frame.contentWindow) return;
      const m = e.data; waiting = Math.max(0, waiting - 1); lastReply = performance.now();
      if (m.type === 'error') { onError?.({ id: m.id, message: m.message }); return; }
      if (m.type === 'frame') { for (const er of m.errors || []) onError?.(er); onFrame?.(m); }
    });
  }
  const send = m => { ensure(); if (!ready) queue.push(m); else frame.contentWindow.postMessage(m, '*'); };
  return {
    // units: [{ id, code, world, me: { x, y, z, turn, name, base, top } }]
    load(units, player) { alive = true; waiting = 1; lastReply = performance.now(); send({ type: 'load', units, player }); },
    tick(dt, player) {
      if (!alive) return;
      // stuck (an endless loop?): stop it
      if (waiting > 0 && performance.now() - lastReply > 2500) { send({ type: 'kill' }); alive = false; onError?.({ id: null, message: 'Your code stopped answering (an endless loop?), so it was stopped.' }); return; }
      if (waiting > 2) return;   // don't pile up frames if it's slow
      waiting++; send({ type: 'tick', dt, player });
    },
    event(id, event) { if (alive) { waiting++; send({ type: 'event', id, event }); } },
    stop() { alive = false; waiting = 0; if (frame) send({ type: 'kill' }); },
  };
}
