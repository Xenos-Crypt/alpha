// ADMIN TOOLS: the tools used to test the game, for the admin, in the game itself.
// Open with the ` key (above Tab), "Admin: tools" in the System window, or the Admin app on the phone.
//   - Go anywhere: type coordinates, or pick a place from the list.
//   - Make a vehicle: any kind (every car style, police, ambulance, bus, tank, motorbike, bicycle), any colour,
//     in front of you; get straight in if you like.
//   - Wanted level: clear it, or set it to 1, 2 or 3 stars to test the police.
//   - Time of day and weather.
//   - Things happening: a car crash near you (the tow truck comes), a taxi, an ambulance for someone hurt nearby.
//   - You: heal fully, god mode, fly, the Edit power, home.
// Only for accounts the server lists as admins (the same check as the rest of the admin tools).
const CAR_KINDS = [['car:saloon', 'Car: saloon'], ['car:hatch', 'Car: hatchback'], ['car:sports', 'Car: sports car'], ['car:supercar', 'Car: supercar'], ['car:suv', 'Car: SUV'], ['car:electric', 'Car: electric'], ['car:pickup', 'Car: pickup truck'],
  ['police', 'Police car'], ['ambulance', 'Ambulance'], ['bus', 'Bus'], ['tank', 'Tank'], ['motorcycle', 'Motorbike'], ['bicycle', 'Bicycle']];
const WANTED = [[0, 'Clear'], [45, '★'], [120, '★★'], [300, '★★★']];

export function createAdminTools(ctx) {
  const root = document.createElement('section'); root.id = 'adminTools'; root.hidden = true;
  root.innerHTML = `<style>
    #adminTools{position:fixed;inset:0;z-index:66;background:rgba(6,10,16,.7);display:flex;justify-content:center;align-items:flex-start;overflow:auto;font:14px system-ui,sans-serif;color:#eef}
    #adminTools[hidden]{display:none}
    #adminTools .box{margin:24px 12px;width:min(760px,100%);background:#141c25;border:1px solid #2f3d4c;border-radius:14px;padding:14px 16px;box-sizing:border-box}
    #adminTools header{display:flex;align-items:center;gap:10px}#adminTools h2{margin:0;flex:1;font-size:20px}
    #adminTools .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:10px}
    #adminTools fieldset{min-width:0;border:1px solid #2f3d4c;border-radius:10px;padding:8px 10px;margin:0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
    #adminTools legend{padding:0 6px;color:#ffd23f;font-weight:700}
    #adminTools button{background:#24364a;border:1px solid #3a5069;color:#fff;border-radius:8px;padding:7px 10px;font:inherit;cursor:pointer;min-height:34px}
    #adminTools button:hover{background:#2f4660}#adminTools button.on{background:#2f8f5a;border-color:#3fae6a}
    #adminTools input,#adminTools select{background:#0f151c;color:#fff;border:1px solid #3a5069;border-radius:8px;padding:6px;font:inherit;min-height:32px}
    #adminTools input[type=number]{width:90px}#adminTools input[type=range]{flex:1;min-width:120px;accent-color:#ffd23f}
    #adminTools .msg{min-height:1.3em;margin-top:8px;color:#9fe0b0}#adminTools .where{opacity:.75;width:100%;font-size:12px}
  </style><div class="box"><header><h2>🛠 Admin tools</h2><span class="here"></span><button type="button" data-a="close">Close (Esc)</button></header>
  <div class="grid">
    <fieldset><legend>Go anywhere</legend>
      <label>x <input type="number" data-f="x" step="1"></label><label>z <input type="number" data-f="z" step="1"></label><button type="button" data-a="go">Go</button>
      <select data-f="place" style="flex:1;min-width:0;max-width:100%;width:100%"></select><button type="button" data-a="goPlace">Go there</button>
      <span class="where">Coordinates are the same as on the map. You're put on the ground there.</span></fieldset>
    <fieldset><legend>Make a vehicle</legend>
      <select data-f="kind">${CAR_KINDS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <input type="color" data-f="colour" value="#d63031"><label><input type="checkbox" data-f="getIn" checked> get in</label><button type="button" data-a="vehicle">Make it here</button></fieldset>
    <fieldset><legend>Wanted level</legend>${WANTED.map(([v, l]) => `<button type="button" data-a="wanted" data-v="${v}">${l}</button>`).join('')}</fieldset>
    <fieldset><legend>Time and weather</legend>
      <label style="display:flex;gap:6px;align-items:center;flex:1">Time <input type="range" min="0" max="23" step="1" data-f="hour"><b class="hourv"></b></label>
      <button type="button" data-a="weather" data-v="clear">☀️ Clear</button><button type="button" data-a="weather" data-v="rain">🌧️ Rain</button><button type="button" data-a="weather" data-v="snow">❄️ Snow</button></fieldset>
    <fieldset><legend>Make things happen</legend>
      <button type="button" data-a="crash">💥 A car crash near me</button><button type="button" data-a="taxi">🚕 Call a taxi</button><button type="button" data-a="ambulance">🚑 Ambulance for someone hurt</button><button type="button" data-a="tow">🛻 Tow the nearest wreck</button></fieldset>
    <fieldset><legend>You</legend>
      <button type="button" data-a="heal">❤️ Heal fully</button><button type="button" data-a="god"></button><button type="button" data-a="fly"></button><button type="button" data-a="edit">✏️ Edit power</button><button type="button" data-a="home">🏛 Go home</button></fieldset>
  </div><div class="msg" role="status"></div></div>`;
  document.body.append(root);
  const $ = s => root.querySelector(s), say = t => { $('.msg').textContent = t; };
  function paint() {
    const p = ctx.where(); $('.here').textContent = `You: ${Math.round(p.x)}, ${Math.round(p.z)}`;
    if ($('[data-f=x]').value === '') { $('[data-f=x]').value = Math.round(p.x); $('[data-f=z]').value = Math.round(p.z); }
    const places = ctx.places(); $('[data-f=place]').replaceChildren(...places.map((d, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${d.name} (${Math.round(d.x)}, ${Math.round(d.z)})`; return o; }));
    const h = ctx.hour(); $('[data-f=hour]').value = h; $('.hourv').textContent = String(h).padStart(2, '0') + ':00';
    $('[data-a=god]').textContent = ctx.god() ? '🛡 God mode: on' : '🛡 God mode: off'; $('[data-a=god]').classList.toggle('on', ctx.god());
    $('[data-a=fly]').textContent = ctx.flying() ? '🕊️ Flying: on' : '🕊️ Fly'; $('[data-a=fly]').classList.toggle('on', ctx.flying());
    for (const b of root.querySelectorAll('[data-a=wanted]')) b.classList.toggle('on', ctx.wantedLevel() === +b.dataset.v);
    for (const b of root.querySelectorAll('[data-a=weather]')) b.classList.toggle('on', ctx.weather() === b.dataset.v);
  }
  root.addEventListener('input', e => { if (e.target.dataset.f === 'hour') { ctx.setHour(+e.target.value); $('.hourv').textContent = String(e.target.value).padStart(2, '0') + ':00'; say(`🕒 It's ${String(e.target.value).padStart(2, '0')}:00 now.`); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    const a = b.dataset.a, v = b.dataset.v;
    if (a === 'close') return close();
    if (a === 'go') { const x = +$('[data-f=x]').value, z = +$('[data-f=z]').value; if (!Number.isFinite(x) || !Number.isFinite(z)) return say('Type both coordinates.'); ctx.teleport(x, z); say(`📍 You're at ${Math.round(x)}, ${Math.round(z)}.`); }
    else if (a === 'goPlace') { const d = ctx.places()[+$('[data-f=place]').value]; if (!d) return; ctx.teleport(d.x, d.z); say(`📍 ${d.name}.`); }
    else if (a === 'vehicle') { const [kind, style] = $('[data-f=kind]').value.split(':'), col = parseInt($('[data-f=colour]').value.slice(1), 16); const r = ctx.makeVehicleHere(kind, col, style, $('[data-f=getIn]').checked); say(r); if ($('[data-f=getIn]').checked) return close(); }
    else if (a === 'wanted') { ctx.setWanted(+v); say(+v ? `🚨 Wanted: ${WANTED.find(w => w[0] === +v)[1]}.` : '🚨 Wanted level cleared.'); }
    else if (a === 'weather') { ctx.setWeather(v); say(`Weather: ${v}.`); }
    else if (a === 'crash') say(ctx.crash());
    else if (a === 'taxi') { ctx.taxi(); say('🚕 A taxi is on its way to you.'); }
    else if (a === 'ambulance') say(ctx.ambulance());
    else if (a === 'tow') say(ctx.tow());
    else if (a === 'heal') { ctx.heal(); say('❤️ Healed: health, energy, hunger, all full.'); }
    else if (a === 'god') ctx.toggleGod();
    else if (a === 'fly') { ctx.toggleFly(); say(ctx.flying() ? '🕊️ Flying. Space up, Z down, Shift to go fast.' : '🕊️ Landed.'); }
    else if (a === 'edit') { close(); setTimeout(() => ctx.edit(), 0); return; }
    else if (a === 'home') { close(); ctx.home(); return; }
    paint();
  });
  addEventListener('keydown', e => {
    if (root.hidden && e.target?.closest?.('input, textarea, select, [contenteditable]')) return;   // (typing somewhere else)
    if (!root.hidden && e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); return; }
    if (e.code === 'Backquote' && !e.repeat && !e.ctrlKey && !e.metaKey) { if (!root.hidden) { e.preventDefault(); close(); } else if (ctx.canOpen()) { e.preventDefault(); open(); } }
  }, true);
  // (keys typed in the panel don't drive the game behind it)
  for (const ev of ['keydown', 'keyup']) root.addEventListener(ev, e => { if (e.code !== 'Escape' && e.code !== 'Backquote') e.stopPropagation(); });
  function open() { if (!ctx.canOpen()) return ctx.toast('Only the admin has the admin tools.'); $('[data-f=x]').value = ''; say(''); paint(); root.hidden = false; ctx.pause?.(); }
  function close() { if (root.hidden) return; root.hidden = true; ctx.resume?.(); }
  return { open, close, get isOpen() { return !root.hidden; } };
}
