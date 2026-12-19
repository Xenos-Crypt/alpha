// CRYPTIC: the phone (and laptop) everyone carries. Cryptic is the only phone company in Anthos, made by the
// government. Your phone runs the apps: the torch, taxis and the map live on it now, and most other apps are
// downloaded from the Cryptic Store (some free, some paid in gold).
// - Everyone starts with a Cryptic C1 with a cracked screen (the one from the opening); the admin has a Cryptic Prime.
// - Buy a Cryptic Book laptop in the store and the same apps open full-size (switch in Settings).
// The buttons that used to sit on the screen (map, torch, taxi, career, city hall) are apps here now.
// Press H or tap 📱 to open the phone. Photos, installed apps, notes and posts are saved on this device.
import { ADVERTISING_CONFIG } from './advertising-config.js';
import { createVideoRecorder, videoStore } from './phone-video.js';
import { createPhoneSecurity } from './phone-security.js';

// every app: built in (pre) or from the store, with a price in gold (0 = free)
export const APPS = {
  torch:    { name: 'Torch', icon: '🔦', pre: true },
  camera:   { name: 'Camera', icon: '📷', pre: true },
  gallery:  { name: 'Photos', icon: '🖼️', pre: true },
  recorder: { name: 'Screen Recorder', icon: '⏺️', pre: true },
  maps:     { name: 'Maps', icon: '🗺️', pre: true },
  messages: { name: 'Messages', icon: '💬', pre: true },
  music:    { name: 'Music', icon: '🎧', pre: true },
  taxi:     { name: 'Taxi', icon: '🚕', pre: true },
  infohub:  { name: 'Info Hub', icon: 'ℹ️', pre: true },
  career:   { name: 'Career Hub', icon: '💼', pre: true },
  cityhall: { name: 'Anthos Gov', icon: '🏛️', pre: true },
  store:    { name: 'Cryptic Store', icon: '🛍️', pre: true },
  settings: { name: 'Settings', icon: '⚙️', pre: true },
  report:   { name: 'Report', icon: '⚖️', pre: true, about: 'Tell the Lawgiver when something in the world is wrong.' },
  admin:    { name: 'Admin', icon: '🛠', pre: true, when: 'admin' },
  // shown only when they apply (`when`): what used to be a keyboard key only (J, O, K), so a phone can reach it too
  suit:     { name: 'Exosuit', icon: '🦾', pre: true, when: 'suit' },
  system:   { name: 'System', icon: '🔷', pre: true, when: 'system' },
  ids:      { name: 'World IDs', icon: '🆔', pre: true, when: 'owner' },
  news:     { name: 'Anthos News', icon: '📰', price: 0, about: 'Read today\'s news from around the city.' },
  calendar: { name: 'Calendar', icon: '📅', price: 0, about: 'The month at a glance, with holidays and your own events.' },
  tube:     { name: 'CrypticTube', icon: '▶️', price: 0, about: 'Watch videos and programmes.' },
  lumi:     { name: 'Lumi', icon: '📸', price: 0, about: 'Share your photos and see what the city is posting.' },
  weather:  { name: 'Weather', icon: '⛅', price: 0, about: 'Today\'s weather and the season.' },
  notes:    { name: 'Notes', icon: '📝', price: 0, about: 'Write things down.' },
  calc:     { name: 'Calculator', icon: '🧮', price: 0, about: 'Add up your gold.' },
  clock:    { name: 'Clock', icon: '⏰', price: 0, about: 'The time in Anthos and a stopwatch.' },
  bank:     { name: 'Bank', icon: '🏦', pre: true, about: 'Your money: the cash on you and what\'s in the bank.' },
  quests:   { name: 'Quest Log', icon: '📜', price: 10, about: 'Your System quests, on your phone.' },
  security: { name: 'Security', icon: '🛡️', price: 40, about: 'Stops hackers getting into your phone and your bank, shows who tried, and lets you scout them and report them to the police.' },
  fitness:  { name: 'Fit Tracker', icon: '🏃', price: 15, about: 'Steps, distance and training today.' },
  powerbank:{ name: 'Power bank', icon: '🔋', price: 25, device: true, about: 'Charges your phone anywhere, once: a full charge from 0 to 100%. Buy another when it\'s used up.' },
  laptop:   { name: 'Cryptic Book (laptop)', icon: '💻', price: 300, device: true, about: 'A real laptop: the same apps, full-size. Delivered to your home, to the coffee table in the living room.' },
};

// Info Hub filters: what a message is about, from its words. Order is the order of the chips.
export const HUB_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'wanted', label: '🚨 Wanted', re: /wanted|police|pursu|ANPR|tipped off|surrender|security has been alerted|stop for arrest|military police/i },
  { id: 'arrest', label: '🚔 Arrests', re: /arrest|custody|jail|prison|court|sentenc|guilty|convict|charged|impound|\bfined?\b|bail/i },
  { id: 'escape', label: '🏃 Escapes', re: /escap|lost you|lose (them|your trail|interest)|got away|broke out|break(s)? out|on the run/i },
  { id: 'bounty', label: '🎯 Bounties', re: /bount|hunter|guild|reward|wanted poster/i },
  { id: 'money', label: '💰 Money', re: /gold|\bpaid\b|\bpay|bank|salary|wage|bought|\bsold\b|fare|debt|loan|tax|rent/i },
  { id: 'messages', label: '💬 Messages', re: /💬|message|texted|calls? you/i },
  { id: 'work', label: '💼 Work', re: /\bjob\b|shift|career|\bboss\b|hired|fired|promot|delivery|contract/i },
  { id: 'health', label: '❤️ Health', re: /hunger|hungry|health|hurt|injur|hospital|doctor|sleep|tired|energy|sick|ill\b/i },
  { id: 'world', label: '🌍 World', re: /weather|rain|snow|storm|dark|night|morning|sunrise|sunset|holiday|season|festival|destroyed|built|opens?\b/i },
  { id: 'other', label: 'Other' },
];

// What the store shows for each app, like a real app store: a star rating and the download size
const STORE_INFO = { news: [4.3, 18], calendar: [4.6, 9], tube: [4.4, 64], lumi: [4.2, 48], weather: [4.5, 12], notes: [4.7, 4], calc: [4.8, 3], clock: [4.6, 6], bank: [4.1, 35], security: [4.4, 41], quests: [4.0, 7], fitness: [4.3, 22], laptop: [4.7, 0], powerbank: [4.5, 0] };

export function createPhone(ctx) {
  const uid = () => ctx.userId?.() || 'guest';
  const load = () => { try { return JSON.parse(localStorage.getItem('cryptic:' + uid()) || 'null'); } catch { return null; } };
  let S = null;
  const fresh = () => ({ installed: [], photos: [], videos: [], posts: [], notes: '', events: [], laptop: false, steps: 0, msgs: {}, unread: {} });
  const st = () => (S ||= { ...fresh(), ...(load() || {}) });
  const save = () => { try { localStorage.setItem('cryptic:' + uid(), JSON.stringify(S)); } catch { if (S.photos.length > 5) { S.photos.splice(0, 5); save(); } } };
  const has = id => (APPS[id]?.pre || st().installed.includes(id)) && (!APPS[id]?.when || !!ctx.available?.(APPS[id].when));

  // ---------------- the device ----------------
  const css = document.createElement('style');
  css.textContent = `#crypticPhone{position:fixed;right:18px;bottom:18px;z-index:58;width:min(320px,calc(100vw - 24px));height:min(640px,calc(100vh - 24px));border-radius:34px;background:#0c0d10;padding:12px;box-shadow:0 20px 60px #000a,0 0 0 2px #2a2d33;display:flex;flex-direction:column}
@media (max-height:500px){#crypticPhone{width:min(560px,calc(100vw - 24px));height:calc(var(--visible-height,100vh) - 20px);bottom:10px;right:max(10px,env(safe-area-inset-right));border-radius:22px;padding:8px}#crypticPhone .scr{border-radius:16px}#crypticPhone .grid{grid-template-columns:repeat(6,1fr)}}   /* a phone held sideways: use the height there is, and widen instead (the status bar was cut off at the top) */
#crypticPhone[hidden]{display:none}#crypticPhone.laptop{left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:min(980px,calc(100vw - 24px));height:min(620px,calc(100vh - 24px));border-radius:14px;padding:16px 16px 26px}
#crypticPhone .scr{flex:1;border-radius:24px;overflow:hidden;background:linear-gradient(160deg,#16324f,#0b1726 60%,#1d1135);color:#eef3fa;font:14px/1.45 system-ui;position:relative;display:flex;flex-direction:column}
#crypticPhone.laptop .scr{border-radius:6px}
#crypticPhone .bar{display:flex;justify-content:space-between;padding:8px 16px 4px;font:600 12px system-ui;opacity:.9}
#crypticPhone .body{flex:1;overflow:auto;padding:10px 14px 14px}
#crypticPhone .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;padding-top:6px}#crypticPhone.laptop .grid{grid-template-columns:repeat(8,1fr)}
#crypticPhone .app{display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:#fff;font:11px system-ui;cursor:pointer;min-height:44px}
#crypticPhone .app i{font-style:normal;font-size:24px;width:52px;height:52px;border-radius:14px;display:grid;place-items:center;background:#ffffff1c}
#crypticPhone h3{margin:2px 0 10px;font:700 18px system-ui}#crypticPhone .row{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid #ffffff14}
#crypticPhone button.b{font:600 13px system-ui;padding:8px 12px;min-height:36px;border-radius:10px;border:0;background:#2f6fdf;color:#fff;cursor:pointer}#crypticPhone button.g{background:#ffffff22}
#crypticPhone .pbtns{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:8px}#crypticPhone .home{height:5px;width:110px;border:0;padding:0;border-radius:3px;background:#fff9;cursor:pointer}#crypticPhone .pback{background:none;border:0;color:#8ec5ff;font:600 14px system-ui;padding:4px 2px;min-height:32px;cursor:pointer}#crypticPhone .apphead{display:flex;align-items:center;gap:6px;margin:2px 0 4px}#crypticPhone .apphead h3{margin:0;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#crypticPhone .apphead .pback{flex:none}#crypticPhone .body>button.b{margin:6px 8px 4px 0}#crypticPhone .body>input+button.b,#crypticPhone .body>textarea+button.b{margin-top:8px}#crypticPhone .chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}#crypticPhone .chip{font:600 12px system-ui;padding:5px 10px;min-height:30px;border-radius:999px;border:1px solid #ffffff33;background:#ffffff12;color:#fff;cursor:pointer}#crypticPhone .chip.on{background:#2f6fdf;border-color:#2f6fdf}#crypticPhone .app{position:relative}#crypticPhone .app b.n{position:absolute;top:-4px;right:2px;background:#e74c3c;color:#fff;border-radius:9px;padding:0 6px;font:700 11px/18px system-ui;min-width:18px}#crypticPhone .vf{display:block;width:100%;aspect-ratio:3/4;border-radius:14px;background:#000;touch-action:none;cursor:grab}#crypticPhone .vf.flash{animation:camflash .35s}@keyframes camflash{0%{filter:brightness(3)}100%{filter:none}}#crypticPhone .camtools{display:flex;align-items:center;justify-content:space-between;margin:10px 4px 4px}#crypticPhone .shutter{width:62px;height:62px;border-radius:50%;border:4px solid #fff;background:#ffffffd0;cursor:pointer;box-shadow:0 0 0 3px #0006 inset}#crypticPhone .shutter.rec{background:#ff3b30;border-color:#fff}#crypticPhone .cammodes{display:flex;justify-content:center;gap:18px;margin-top:8px}#crypticPhone .cammodes button{background:none;border:0;color:#fff9;font:700 12px system-ui;letter-spacing:.08em;padding:4px 2px;cursor:pointer}#crypticPhone .cammodes button.on{color:#ffd23f}#crypticPhone .vids{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}#crypticPhone .vids button{position:relative;aspect-ratio:3/4;border:0;border-radius:8px;background:#222 center/cover;cursor:pointer;color:#fff;padding:0}#crypticPhone .vids button span{position:absolute;left:4px;bottom:4px;font:600 11px system-ui;background:#0009;border-radius:6px;padding:1px 5px}#crypticPhone .vids button::after{content:'▶';position:absolute;inset:0;display:grid;place-items:center;font-size:22px;text-shadow:0 1px 4px #000}#crypticPhone .recbar{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#ff3b3033;border:1px solid #ff3b30;border-radius:12px;padding:8px 10px;margin-bottom:10px}#crypticPhone .taximap{position:relative;width:100%;aspect-ratio:1;border-radius:14px;overflow:hidden;background:#1b2a1f}#crypticPhone .taximap canvas{position:absolute;inset:0;width:100%;height:100%}#crypticPhone .taxiinfo{margin:8px 0;font-size:13px;line-height:1.4}#crypticPhone .tog{position:relative;display:inline-block;width:44px;height:26px;flex:none}#crypticPhone .tog input{opacity:0;width:0;height:0}#crypticPhone .tog span{position:absolute;inset:0;border-radius:13px;background:#ffffff33;transition:.2s;cursor:pointer}#crypticPhone .tog span::after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}#crypticPhone .tog input:checked+span{background:#34c759}#crypticPhone .tog input:checked+span::after{left:21px}#crypticPhone .bigtime{font:300 32px system-ui;text-align:center;margin:4px 0 8px;font-variant-numeric:tabular-nums}#crypticPhone .wxstrip{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}#crypticPhone .wxstrip div{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;background:#ffffff14;border-radius:10px;padding:6px 8px;min-width:58px}#crypticPhone .wxstrip span{font-size:22px}#crypticPhone .ride{background:#ffffff14;border-radius:12px;padding:10px;margin:8px 0}#crypticPhone .ride b.big{font-size:16px}#crypticPhone select{width:100%;box-sizing:border-box;background:#ffffff14;color:#fff;border:1px solid #ffffff2a;border-radius:10px;padding:8px;font:14px system-ui}#crypticPhone select option{color:#000}#crypticPhone .walls{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#crypticPhone .walls button{position:relative;aspect-ratio:9/16;border-radius:8px;border:2px solid transparent;cursor:pointer;padding:0}#crypticPhone .walls button.on{border-color:#ffd23f}#crypticPhone .walls button span{position:absolute;left:0;right:0;bottom:3px;font:600 9px system-ui;color:#fff;text-shadow:0 1px 2px #000}#crypticPhone .lastpic{width:44px;height:44px;border-radius:10px;border:2px solid #fff8;background:#222 center/cover;cursor:pointer}#crypticPhone .camzoom{display:flex;justify-content:center;gap:6px;margin-top:8px}#crypticPhone .camzoom button.b{margin:0;padding:4px 10px;min-height:30px}#crypticPhone .camhint{opacity:.65;font-size:12px;text-align:center;margin:4px 0 0}#crypticPhone .pclose{background:#ffffff1a;color:#fff;border:1px solid #ffffff33;border-radius:999px;padding:3px 10px;font:12px system-ui;cursor:pointer}
#crypticPhone .crack{position:absolute;inset:0;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 200'%3E%3Cg stroke='white' stroke-opacity='.35' fill='none' stroke-width='.4'%3E%3Cpath d='M0 8 L14 18 L22 15 L35 30 M14 18 L10 34 L18 52 M22 15 L30 4 M35 30 L48 33 M35 30 L37 47'/%3E%3C/g%3E%3C/svg%3E") top left/100% 100% no-repeat}
#crypticPhone img.ph{width:100%;border-radius:10px;display:block}#crypticPhone .pics{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}#crypticPhone .pics img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:4px;cursor:pointer}
#crypticPhone textarea,#crypticPhone input{width:100%;box-sizing:border-box;background:#ffffff14;color:#fff;border:1px solid #ffffff2a;border-radius:10px;padding:8px;font:14px system-ui}
#crypticPhone .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center;font-size:12px}#crypticPhone .cal div{padding:6px 0;border-radius:6px}#crypticPhone .cal .t{background:#2f6fdf}#crypticPhone .cal .h{background:#ffffff1f}
#crypticPhone .post{background:#ffffff10;border-radius:14px;padding:10px;margin-bottom:12px}#crypticPhone .fake{height:150px;border-radius:10px;display:grid;place-items:center;font-size:54px}
#phoneBtn{position:fixed;right:16px;top:136px;z-index:12;color:#fff;font:12px system-ui;background:rgba(10,14,24,.55);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:7px 12px;cursor:pointer}
body.cinema #phoneBtn{visibility:hidden}`;
  document.head.append(css);
  const el = document.createElement('section'); el.id = 'crypticPhone'; el.hidden = true; document.body.append(el);
  { const st2 = document.createElement('style'); st2.textContent = '#phoneBtn[data-unread]:not([data-unread=""])::after{content:attr(data-unread);margin-left:6px;background:#d63031;color:#fff;border-radius:9px;padding:0 6px;font-size:11px;font-weight:700}'; document.head.append(st2); }   // (how many messages wait in the Info Hub)
  const btn = document.createElement('button'); btn.id = 'phoneBtn'; btn.type = 'button'; btn.textContent = '📱 Phone (H)'; btn.onclick = () => toggle(); document.body.append(btn);
  let open = false, app = 'home', laptop = false;
  const cam = { selfie: false, turn: 0, tilt: 0, zoom: 1, video: false }; let camTimer = 0;   // the Camera app's lens
  // BATTERY: a phone runs down. Sitting in your pocket it lasts about 4 hours of play; with the screen on about 1h20;
  // filming, the camera or a live map about 30 minutes. Charge it on the charger at home (stay close by while it
  // charges) or with a power bank from the Cryptic Store. Flat, it won't turn on, and a recording stops.
  let plug = null, warned = 100;
  const DRAIN = { pocket: 100 / (4 * 3600), screen: 100 / (80 * 60), heavy: 100 / (30 * 60) };
  function battery(dt, playerPos) {
    const s = st(); s.battery ??= 100;
    if (ctx.premium?.()) { s.battery = 100; return; }   // (the admin's phone never runs down)
    if (plug && playerPos && Math.hypot(playerPos.x - plug.x, playerPos.z - plug.z) > 3) { plug = null; ctx.toast('🔌 Your phone came off the charger.'); }
    const heavy = rec.recording || (open && (app === 'camera' || app === 'taxi'));
    if (plug) s.battery = Math.min(100, s.battery + dt * 100 / (40 * 60));   // a full charge takes about 40 minutes
    else if (s.battery > 0) s.battery = Math.max(0, s.battery - dt * (heavy ? DRAIN.heavy : open ? DRAIN.screen : DRAIN.pocket));
    if (!plug && s.battery <= 20 && warned > 20) { warned = 20; notify('system', '🪫 Your phone battery is low (20%).'); }
    if (!plug && s.battery <= 5 && warned > 5) { warned = 5; notify('system', '🪫 Battery 5%. Charge your phone soon.'); }
    if (s.battery > 25) warned = 100;
    if (s.battery <= 0 && !plug) { if (rec.recording) rec.stop(); if (open) { toggle(false); ctx.toast('📴 Your phone died: the battery is flat.'); } }
  }
  const batteryText = () => { const b = Math.round(st().battery ?? 100); return `${plug ? '⚡' : b <= 20 ? '🪫' : '🔋'}${b}%`; };
  // NOTIFICATIONS: each app's alerts can be turned off in Settings (the system's own always come through)
  const NOTIFY = { messages: 'Messages', security: 'Security', clock: 'Clock (alarms and timer)' };
  function notify(appId, text) { if (appId !== 'system' && st().mute?.[appId]) return; ctx.toast(text); }
  const sec = createPhoneSecurity({ citizens: () => ctx.citizens?.() || [], where: c => ctx.whereIs?.(c), savings: () => ctx.savings?.() || 0, takeSavings: n => ctx.takeSavings?.(n) || 0,
    report: c => ctx.reportFraud?.(c), notice: t => notify('security', t), mapTo: (p, name) => ctx.waypoint?.({ x: p.x, z: p.z, name }) });
  // VIDEO (phone-video.js): keep up to 12 videos; the oldest goes when there's no room
  const rec = createVideoRecorder({ toast: m => ctx.toast(m), onSaved: meta => { const v = (st().videos ||= []); v.push(meta); while (v.length > 12) videoStore.del(v.shift().id).catch(() => { }); save(); if (open && app === 'gallery') go('gallery'); } });
  const small = (src, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; try { c.getContext('2d').drawImage(src, 0, 0, w, h); return c.toDataURL('image/jpeg', 0.7); } catch { return ''; } };
  function filmWithCamera() {   // record from the phone's camera, then put the phone away so you can move while it films
    const out = document.createElement('canvas'); out.width = 360; out.height = 480;
    ctx.lens?.(cam, out, true); const meta = { thumb: small(out, 120, 160) };
    ctx.lensLive?.(cam, out, 20);   // (20 a second: smooth, and light enough to film while the game runs)
    if (!rec.start({ kind: cam.selfie ? 'selfie' : 'video', canvas: out, thumb: meta.thumb, onStop: () => ctx.lensLive?.(null) })) { ctx.lensLive?.(null); return; }
    toggle(false); ctx.toast(`🎥 Recording${cam.selfie ? ' a selfie video' : ''}. The phone keeps filming in your hand: move about, then tap REC at the top (or open the phone) to stop.`);
  }
  function recordScreen() {   // the screen recorder: the game view as you play
    const shot = ctx.snap?.(); let thumb = '';
    if (shot) { const im = new Image(); im.onload = () => { thumb = small(im, 160, 90); if (curThumb) curThumb.thumb = thumb; }; im.src = shot; }
    const curThumb = { thumb };
    if (!rec.start({ kind: 'screen', canvas: ctx.gameCanvas?.(), get thumb() { return curThumb.thumb; } })) return;
    toggle(false); ctx.toast('⏺️ Screen recording. Tap REC at the top (or open the phone) to stop.');
  }
  // Esc is Back, even while typing a message (the game's own key handler ignores keys typed into a box)
  el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); back(); } });

  const hm = secs => { const m = Math.floor(((secs % 86400) + 86400) % 86400 / 60); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  // alarms ring at their time in Anthos (once each day they're on), the timer at its end, phone in your pocket or not
  const watch = { t0: 0, acc: 0 };
  function clockTick() {
    const s = st(), now = ctx.gameTime?.(); if (!now) return; const day = Math.floor(Date.now() / 3e5);   // (a game day lasts a few real hours: 'rang' stops it ringing twice in a row)
    for (const a of s.alarms || []) if (a.on && a.time === now && a.rang !== now + day) { a.rang = now + day; save(); notify('clock', `⏰ Alarm ${a.time}${a.label ? ': ' + a.label : ''}`); }
    if (s.timerEnd && Date.now() >= s.timerEnd) { s.timerEnd = 0; save(); notify('clock', '⏲️ Timer done!'); }
  }
  // WALLPAPER: a colour of your choice, or one of your own photos (Settings > Wallpaper)
  const WALLS = [
    ['Midnight', 'linear-gradient(160deg,#16324f,#0b1726 60%,#1d1135)'], ['Sunset', 'linear-gradient(160deg,#ff7e5f,#a13b6b 55%,#2b1a4a)'],
    ['Forest', 'linear-gradient(160deg,#1f5f3a,#0f2a1d 60%,#0a1410)'], ['Ocean', 'linear-gradient(160deg,#1fa2c9,#125d8a 55%,#0b2440)'],
    ['Rose', 'linear-gradient(160deg,#f2a7c3,#b05b8c 55%,#3a1838)'], ['Graphite', 'linear-gradient(160deg,#4b4f57,#202328 60%,#0c0d10)'],
    ['Gold', 'linear-gradient(160deg,#e6b54a,#8a5a14 55%,#2a1a06)'], ['Aurora', 'linear-gradient(160deg,#2ee6a6,#1a6f8a 50%,#3b1f6e)'],
  ];
  function paintWallpaper(scr) {
    const w = st().wallpaper;
    if (w?.photo) scr.style.background = `linear-gradient(#0007,#0009), url(${w.photo}) center/cover`;   // (darkened, so the writing stays readable)
    else if (w?.preset != null && WALLS[w.preset]) scr.style.background = WALLS[w.preset][1];
  }
  // the clock on the phone ticks while it's open (the time in Anthos)
  setInterval(() => { if (!open) return; const t = ctx.gameTime?.(); if (!t) return; el.querySelectorAll('.ptime,.hometime').forEach(n => { n.textContent = t; }); const pb = el.querySelector('.pbat'); if (pb) pb.textContent = batteryText(); const w = el.querySelector('.homeweather'); if (w) w.textContent = ctx.weather?.() || ''; }, 1000);

  function frame(title, inner, opts = {}) {
    const d = new Date(), time = d.toTimeString().slice(0, 5);
    const model = ctx.premium?.() ? 'Cryptic Prime' : 'Cryptic C1';
    el.className = laptop ? 'laptop' : '';
    el.innerHTML = `<div class="scr"><div class="bar"><span class="ptime">${ctx.gameTime?.() || time}</span><span>${laptop ? 'Cryptic Book' : model} · 5G · <b class="pbat">${batteryText()}</b></span></div><div class="body"></div>${!laptop && !ctx.premium?.() ? '<div class="crack"></div>' : ''}</div><div class="pbtns"><button type="button" class="home" title="Home"></button><button type="button" class="pclose" title="Put the phone away (H or Esc)">✕ Close</button></div>`;
    const body = el.querySelector('.body'); paintWallpaper(el.querySelector('.scr'));
    if (app !== 'home') {   // every app has a way back
      const head = document.createElement('div'); head.className = 'apphead';
      const bk = document.createElement('button'); bk.type = 'button'; bk.className = 'pback'; bk.textContent = '‹ Back'; bk.onclick = back; head.append(bk);
      if (title) { const h = document.createElement('h3'); h.textContent = title; head.append(h); }
      body.append(head);
    } else if (title) { const h = document.createElement('h3'); h.textContent = title; body.append(h); }
    if (typeof inner === 'string') body.insertAdjacentHTML('beforeend', inner); else if (inner) body.append(inner);
    el.querySelector('.home').onclick = () => go('home'); const pc = el.querySelector('.pclose'); pc.onclick = back; if (app !== 'home') { pc.textContent = '‹ Back'; pc.title = 'Back (Esc). H puts the phone away.'; }
    return body;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const button = (label, fn, cls = 'b') => { const b = document.createElement('button'); b.className = 'b ' + (cls === 'g' ? 'g' : ''); b.type = 'button'; b.textContent = label; b.onclick = fn; return b; };
  const row = (left, right) => { const r = document.createElement('div'); r.className = 'row'; const l = document.createElement('div'); l.innerHTML = left; r.append(l); if (right) r.append(right); return r; };

  // ---------------- screens ----------------
  const screens = {
    home() {
      const body = frame('', '');
      const hello = document.createElement('div'); hello.style.cssText = 'text-align:center;margin:8px 0 14px'; hello.innerHTML = `<div class="hometime" style="font:200 44px system-ui">${esc(ctx.gameTime?.() || new Date().toTimeString().slice(0, 5))}</div><div style="opacity:.75">${new Date().toDateString()}</div><div class="homeweather" style="margin-top:2px">${esc(ctx.weather?.() || '')}</div><div style="opacity:.5;font-size:11px;margin-top:4px">CRYPTIC · made in Anthos by the Government of Anthos</div>`;
      body.append(hello);
      if (rec.recording) { const bar = document.createElement('div'); bar.className = 'recbar'; bar.innerHTML = `<b>● Recording ${rec.fmt(rec.secs)}</b>`; bar.append(button('■ Stop', () => { rec.stop(); setTimeout(() => go('home'), 300); })); body.append(bar); }
      const grid = document.createElement('div'); grid.className = 'grid';
      for (const [id, a] of Object.entries(APPS)) { if (a.device || !has(id)) continue; const b = document.createElement('button'); b.className = 'app'; b.type = 'button'; const n = unreadFor(id); b.innerHTML = `<i>${a.icon}</i>${esc(a.name)}${n ? `<b class="n">${n > 99 ? '99+' : n}</b>` : ''}`; if (n) b.title = `${a.name}: ${n} new`; b.onclick = () => go(id); grid.append(b); }
      body.append(grid);
    },
    torch() {
      const on = ctx.torch.on();
      const body = frame('Torch', `<div style="text-align:center;font-size:90px;margin:30px 0;filter:${on ? 'drop-shadow(0 0 30px #fff7c2)' : 'grayscale(1)'}">🔦</div>`);
      body.append(button(on ? 'Turn the torch off' : 'Turn the torch on', () => { ctx.torch.toggle(); go('torch'); }));
    },
    // The camera shows what it's pointing at before you take the picture: a live viewfinder, rear or selfie.
    camera() {
      const body = frame('Camera', '');
      const vf = document.createElement('canvas'); vf.width = 240; vf.height = 320; vf.className = 'vf';
      vf.title = cam.selfie ? 'Drag to swing the camera round you, or up and down' : 'Drag to aim';
      const tools = document.createElement('div'); tools.className = 'camtools';
      const flip = button(cam.selfie ? '🔄 Rear' : '🤳 Selfie', () => { cam.selfie = !cam.selfie; cam.turn = 0; cam.tilt = 0; cam.zoom = 1; go('camera'); }, 'g');
      const shutter = document.createElement('button'); shutter.type = 'button'; shutter.className = 'shutter'; shutter.title = 'Take the picture';
      const last = document.createElement('button'); last.type = 'button'; last.className = 'lastpic'; last.title = 'Photos';
      const lp = st().photos[st().photos.length - 1]; if (lp) last.style.backgroundImage = `url(${lp.src})`; last.onclick = () => go('gallery');
      if (cam.video) { shutter.classList.add('rec'); shutter.title = 'Start recording'; }
      tools.append(last, shutter, flip);
      const modes = document.createElement('div'); modes.className = 'cammodes';
      for (const [v, label] of [[false, 'PHOTO'], [true, 'VIDEO']]) { const m = document.createElement('button'); m.type = 'button'; m.textContent = label; m.className = cam.video === v ? 'on' : ''; m.onclick = () => { cam.video = v; go('camera'); }; modes.append(m); }
      const zoom = document.createElement('div'); zoom.className = 'camzoom';
      if (!cam.selfie) for (const z of [1, 2, 4]) { const b = button(z + '×', () => { cam.zoom = z; go('camera'); }, cam.zoom === z ? 'b' : 'g'); zoom.append(b); }
      const hint = document.createElement('p'); hint.className = 'camhint'; hint.textContent = cam.selfie ? 'Drag the picture to move the camera round you.' : 'Drag the picture to aim.';
      body.append(vf, modes, zoom, tools, hint);
      // aim by dragging the viewfinder (mouse or finger)
      let drag = null;
      vf.onpointerdown = e => { drag = { x: e.clientX, y: e.clientY }; vf.setPointerCapture(e.pointerId); };
      vf.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY };
        cam.turn -= dx * 0.008 / cam.zoom; cam.tilt = Math.max(-1.2, Math.min(1.2, cam.tilt + dy * (cam.selfie ? -0.006 : 0.006) / cam.zoom)); };
      vf.onpointerup = vf.onpointercancel = () => { drag = null; };
      const live = () => { if (!open || app !== 'camera' || !vf.isConnected) return; ctx.lens?.(cam, vf); camTimer = setTimeout(live, 150); };   // about 7 times a second
      clearTimeout(camTimer); live();
      shutter.onclick = () => {
        if (cam.video) return rec.recording ? rec.stop() : filmWithCamera();
        const c = document.createElement('canvas'); c.width = 480; c.height = 640;
        if (!ctx.lens?.(cam, c, true)) return ctx.toast('The camera could not take the picture.');
        const src = c.toDataURL('image/jpeg', 0.85);
        st().photos.push({ src, at: Date.now(), selfie: cam.selfie }); if (S.photos.length > 30) S.photos.shift(); save();
        vf.classList.remove('flash'); void vf.offsetWidth; vf.classList.add('flash');   // the flash
        last.style.backgroundImage = `url(${src})`; ctx.toast(cam.selfie ? '🤳 Selfie saved to Photos.' : '📸 Saved to Photos.');
      };
    },
    gallery() {
      const vids = st().videos || [];
      const body = frame('Photos', st().photos.length || vids.length ? '' : '<p style="opacity:.7">No photos or videos yet. Use the Camera or the Screen Recorder.</p>');
      if (vids.length) {
        body.append(Object.assign(document.createElement('h3'), { textContent: 'Videos' }));
        const vg = document.createElement('div'); vg.className = 'vids';
        [...vids].reverse().forEach(v => { const b = document.createElement('button'); b.type = 'button'; if (v.thumb) b.style.backgroundImage = `url(${v.thumb})`; b.title = (v.kind === 'screen' ? 'Screen recording' : v.kind === 'selfie' ? 'Selfie video' : 'Video') + ', ' + new Date(v.at).toLocaleString();
          b.innerHTML = `<span>${v.kind === 'screen' ? '⏺️ ' : v.kind === 'selfie' ? '🤳 ' : ''}${rec.fmt(v.secs || 0)}</span>`; b.onclick = () => viewVideo(v.id); vg.append(b); });
        body.append(vg);
        if (st().photos.length) body.append(Object.assign(document.createElement('h3'), { textContent: 'Photos' }));
      }
      const g = document.createElement('div'); g.className = 'pics';
      [...S.photos].reverse().forEach((p, i) => { const im = document.createElement('img'); im.src = p.src; im.onclick = () => viewPhoto(S.photos.length - 1 - i); g.append(im); });
      body.append(g);
    },
    recorder() {
      const body = frame('Screen Recorder', '<p style="opacity:.8">Records the game as you play: the view on your screen, for as long as you like (up to 3 minutes). The phone goes away while it records.</p>');
      if (rec.recording) body.append(button(`■ Stop recording (${rec.fmt(rec.secs)})`, () => { rec.stop(); go('recorder'); }));
      else body.append(button('⏺️ Start recording', recordScreen));
      body.append(button('Your videos', () => go('gallery'), 'g'));
    },
    maps() { close(); ctx.openMap(); },
    security() { sec.render({ frame, row, button, esc, save, go, buy: n => { if (ctx.stats.gold < n) { ctx.toast(`Not enough cash: that's ${n} gold.`); return false; } ctx.stats.gold -= n; return true; } }, st()); },
    // Messages: text the people you know (and players in your room). People answer in their own time.
    messages() {
      const s = st(); s.msgs ||= {}; s.unread ||= {};
      const body = frame('Messages', '');
      const people = ctx.contacts?.() || [];
      if (!people.length) body.insertAdjacentHTML('beforeend', '<p>No contacts yet.</p>');
      for (const c of people) {
        const t = s.msgs[c.id] || [], lastMsg = t[t.length - 1], n = s.unread[c.id] || 0;
        const r = row(`<b>${esc(c.icon || '👤')} ${esc(c.name)}</b>${n ? ` <span style="background:#e74c3c;border-radius:9px;padding:0 6px;font-size:11px">${n}</span>` : ''}<br><small style="opacity:.7">${lastMsg ? esc((lastMsg.me ? 'You: ' : '') + lastMsg.text).slice(0, 48) : esc(c.about || '')}</small>`, button('Open', () => thread(c)));
        body.append(r);
      }
    },

    career() { close(); ctx.openCareer(); },
    cityhall() { close(); ctx.openCityHall(); },
    music() { close(); ctx.openMusic?.(); },
    suit() { close(); ctx.toggleSuit?.(); },          // J on a keyboard
    system() { close(); ctx.openSystem?.(); },        // O
    admin() { close(); ctx.openAdminTools?.(); },     // ` (the admin's tools)
    ids() { close(); ctx.openWorldIds?.(); },         // K (the owner's ID viewer)
    // Taxi: books like a real ride app. Choose where you're going, see the fixed price and how soon the nearest car can
    // get you, book it, then watch it come on the live map (from above, north up) with your driver, the car and its
    // plate. Cancel free until the driver's nearly there. Get in and it takes you straight there.
    taxi() {
      const body = frame('Taxi', '');
      const wrap = document.createElement('div'); wrap.className = 'taximap';
      const base = document.createElement('canvas'), over = document.createElement('canvas'); base.width = over.width = 300; base.height = over.height = 300; wrap.append(base, over);
      const panel = document.createElement('div');
      body.append(wrap, panel);
      const fmtD = m => m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(1) + ' km', fmtT = s => s < 60 ? Math.max(5, Math.round(s / 5) * 5) + ' s' : Math.ceil(s / 60) + ' min';
      let view = null, lastShot = 0, phase = '', pick = cam.taxiDest || null;
      function panelFor(r) {   // the card under the map: changes as the ride goes on
        phase = r.phase; panel.replaceChildren();
        if (r.phase === 'none') {
          const places = (ctx.places?.() || []).sort((a, b) => a.name.localeCompare(b.name));
          const search = document.createElement('input'); search.placeholder = '🔍 Where to?'; search.style.margin = '8px 0 6px';
          const sel = document.createElement('select'); sel.size = 5; sel.style.height = '120px';
          const fill = () => { const q = search.value.trim().toLowerCase(); sel.replaceChildren(); for (const p of places) if (!q || p.name.toLowerCase().includes(q)) { const o = document.createElement('option'); o.value = p.name; o.textContent = `${p.name}  ·  ${fmtD(p.d)}`; if (pick?.name === p.name) o.selected = true; sel.append(o); } };
          search.oninput = fill; fill();
          const quoteBox = document.createElement('div');
          const showQuote = () => { quoteBox.replaceChildren(); if (!pick) { quoteBox.innerHTML = '<p style="opacity:.7;font-size:13px">Choose where you\'re going to see the price.</p>'; return; }
            const q = ctx.taxiQuote?.(pick); if (!q) { quoteBox.innerHTML = '<p>No taxis free right now. Try again in a moment.</p>'; return; }
            const card = document.createElement('div'); card.className = 'ride';
            card.innerHTML = `<b class="big">🚕 Cryptic Cab · ${q.fare} gold</b><br><small>To <b>${esc(pick.name)}</b> · ${q.km} km · about ${fmtT(q.tripEta)} ride</small><br><small>Pickup in about <b>${fmtT(q.pickupEta)}</b> (from ${esc(q.city)})</small><br><small style="opacity:.7">Fixed price, paid as you get in: cash, or card if you're short.</small>`;
            const bookB = button(`Book · ${q.fare} gold`, () => { const b = ctx.taxiBook?.(pick); if (b) { cam.taxiDest = null; draw(true); } }); bookB.style.marginTop = '8px'; card.append(document.createElement('br'), bookB); quoteBox.append(card); };
          sel.onchange = () => { pick = places.find(p => p.name === sel.value) || null; cam.taxiDest = pick; showQuote(); draw(true); };
          panel.append(search, sel, quoteBox); showQuote();
        } else {
          const card = document.createElement('div'); card.className = 'ride'; panel.append(card);
          const info = document.createElement('div'); card.append(info);
          if (r.phase !== 'riding') { const cancel = button('Cancel ride', () => { if (ctx.taxiCancel?.()) draw(true); }, 'g'); cancel.style.marginTop = '8px'; card.append(cancel); }
        }
      }
      function draw(force) {
        if (!open || app !== 'taxi' || !over.isConnected) return;
        const me = ctx.playerXZ?.(), list = ctx.taxis?.() || [], r = ctx.taxiRide?.() || { phase: 'none' }; if (!me) return;
        if (force || r.phase !== phase) panelFor(r);
        const mine = r.phase !== 'none' ? { x: r.x, z: r.z } : null, free = list.filter(t => t.free).map(t => ({ ...t, d: Math.hypot(t.x - me.x, t.z - me.z) })).sort((a, b) => a.d - b.d), near = free[0];
        const goal = r.phase === 'riding' ? r.dest : r.phase === 'none' ? pick : null;
        // frame what matters: you and your taxi, your taxi and where you're going, or you and the nearest one
        const pts = [me, ...(mine ? [mine] : near ? [near] : []), ...(goal ? [goal] : [])], xs = pts.map(p => p.x), zs = pts.map(p => p.z);
        const want = { x: (Math.min(...xs) + Math.max(...xs)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2, span: Math.min(2600, Math.max(220, Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)) * 1.3 + 80)) };
        const moved = !view || Math.hypot(want.x - view.x, want.z - view.z) > view.span * 0.15 || Math.abs(want.span - view.span) > view.span * 0.25;
        if (force || moved || performance.now() - lastShot > 8000) { view = want; lastShot = performance.now(); ctx.mapView?.(view, base); }   // (the ground picture is redrawn only when the view moves)
        const g = over.getContext('2d'), W = over.width, H = over.height; g.clearRect(0, 0, W, H);
        const px = x => (x - view.x) / view.span * W + W / 2, pz = z => (z - view.z) / view.span * W + H / 2;
        const pin = (x, z, emoji, ring, label) => { const X = px(x), Y = pz(z); if (X < -20 || X > W + 20 || Y < -20 || Y > H + 20) return;
          g.beginPath(); g.arc(X, Y, 13, 0, 7); g.fillStyle = ring; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke();
          g.font = '15px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(emoji, X, Y + 1);
          if (label) { g.font = '600 11px system-ui'; const tw = g.measureText(label).width + 10; g.fillStyle = '#000b'; g.fillRect(X - tw / 2, Y + 15, tw, 16); g.fillStyle = '#fff'; g.fillText(label, X, Y + 23); } };
        const dash = (a, b, col) => { g.setLineDash([6, 5]); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(px(a.x), pz(a.z)); g.lineTo(px(b.x), pz(b.z)); g.stroke(); g.setLineDash([]); };
        if (r.phase === 'none') { for (const t of free.slice(1, 8)) pin(t.x, t.z, '🚕', '#5a5a5a', ''); if (near) pin(near.x, near.z, '🚕', '#2f6fdf', 'nearest'); }
        if (goal) { if (r.phase === 'riding') dash(mine, goal, '#34c759'); pin(goal.x, goal.z, '📍', '#e74c3c', goal.name ? goal.name.slice(0, 18) : 'destination'); }
        if (mine && r.phase !== 'riding') { dash(mine, me, '#ffd23f'); pin(mine.x, mine.z, '🚕', '#f5b301', r.phase === 'waiting' ? 'here' : r.plate || 'your taxi'); }
        if (r.phase === 'riding') pin(mine.x, mine.z, '🚕', '#f5b301', 'you');
        else { const X = px(me.x), Y = pz(me.z); g.save(); g.translate(X, Y); g.rotate(-me.yaw + Math.PI); g.fillStyle = '#2f80ed'; g.beginPath(); g.moveTo(0, -12); g.lineTo(7, 6); g.lineTo(0, 2); g.lineTo(-7, 6); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); g.restore(); }
        g.fillStyle = '#000a'; g.fillRect(W - 46, 6, 40, 18); g.fillStyle = '#fff'; g.font = '600 11px system-ui'; g.textAlign = 'center'; g.fillText('N ↑', W - 26, 15);
        const sc = Math.round(view.span / 4 / 50) * 50 || 50; g.fillStyle = '#000a'; g.fillRect(6, H - 22, sc / view.span * W + 50, 16); g.fillStyle = '#fff'; g.fillRect(10, H - 16, sc / view.span * W, 4); g.textAlign = 'left'; g.fillText(fmtD(sc), sc / view.span * W + 14, H - 13);
        const info = panel.querySelector('.ride > div');
        if (info) {
          const who = `<b class="big">${esc(r.driver || 'Your driver')}</b> · ★ 4.${(r.plate || 'A').charCodeAt(0) % 4 + 6}<br><small>${esc(r.car || 'Cryptic Cab')} · <b>${esc(r.plate || '')}</b></small>`;
          info.innerHTML = r.phase === 'coming' ? `${who}<br>On the way: <b>${fmtT(r.eta)}</b> (${fmtD(Math.hypot(r.x - me.x, r.z - me.z))} away)${r.name ? `<br><small>Then to ${esc(r.name)} · ${r.fare} gold</small>` : ''}`
            : r.phase === 'waiting' ? `${who}<br><b>Your taxi is here.</b> Walk up to the yellow cab and press E.<br><small>It waits ${r.waitLeft} s more.</small>`
            : `${who}<br>On the way to <b>${esc(r.name || 'your stop')}</b>: about <b>${fmtT(r.eta)}</b>`;
        }
        camTimer = setTimeout(draw, 1000);
      }
      clearTimeout(camTimer); draw(true);
    },
    infohub() {
      const c = ctx.calendar?.() || {}, d = new Date();
      const lines = [
        ['📅 Today', d.toDateString()], ['🕒 Time in Anthos', ctx.gameTime?.() || ''], ['🌤️ Weather', ctx.weather?.() || ''],
        ['🍂 Season', c.season || ''], ['🎉 Holidays', (c.holidays || []).join(', ') || 'none today'],
        ['💰 Your gold', Math.floor(ctx.stats.gold) + ' gold'], ['❤️ Health', Math.round(ctx.stats.hp) + ''], ['🍽️ Hunger', Math.round(ctx.stats.hunger) + '%'], ['⚡ Energy', Math.round(ctx.stats.energy) + '%'],
      ];
      const body = frame('Info Hub', '<p style="opacity:.7;margin-top:-6px">Your daily information, and what\'s been happening</p>');
      // Filter by what it's about. A message can belong to more than one (an arrest is also about being wanted).
      const all = ctx.notices?.() || [], news = ctx.news?.() || []; ctx.seenNotices?.(); badge();
      const f = HUB_FILTERS.find(x => x.id === S.hubFilter) || HUB_FILTERS[0], keep = t => f.id === 'all' || (f.id === 'other' ? !HUB_FILTERS.some(x => x.re?.test(t)) : f.re.test(t));
      const chips = document.createElement('div'); chips.className = 'chips';
      for (const x of HUB_FILTERS) {
        const n = x.id === 'all' ? all.length + news.length : [...all.map(m => m.text), ...news].filter(t => x.id === 'other' ? !HUB_FILTERS.some(y => y.re?.test(t)) : x.re.test(t)).length;
        if (!n && x.id !== 'all' && x.id !== f.id) continue;   // only the filters that have something in them
        const c = document.createElement('button'); c.type = 'button'; c.className = 'chip' + (x.id === f.id ? ' on' : ''); c.textContent = `${x.label} ${n}`;
        c.onclick = () => { S.hubFilter = x.id; save(); go('infohub'); }; chips.append(c);
      }
      body.append(chips);
      if (f.id === 'all') for (const [a, b] of lines) body.append(row(`<b>${a}</b>`, Object.assign(document.createElement('span'), { textContent: b })));   // the day at a glance
      const mine = all.filter(n => keep(n.text)).slice(0, 40);   // messages for you that didn't need to cover your screen
      body.append(Object.assign(document.createElement('h3'), { textContent: 'For you' }));
      if (!mine.length) body.insertAdjacentHTML('beforeend', `<p style="opacity:.7">${f.id === 'all' ? 'Nothing new.' : 'Nothing here.'}</p>`);
      for (const n of mine) body.append(row(`<small style="opacity:.6">${esc(n.time || '')}</small> ${esc(n.text)}`));
      const top = news.filter(keep).slice(0, 25);   // what's been happening: buildings destroyed, arrests, the city's news (none of it pops up on your screen)
      body.append(Object.assign(document.createElement('h3'), { textContent: "What's been happening" }));
      if (!top.length) body.insertAdjacentHTML('beforeend', '<p style="opacity:.7">Nothing yet.</p>');
      for (const n of top) body.append(row(`📰 ${esc(n)}`));
    },
    store() {
      const body = frame('Cryptic Store', '<p style="opacity:.7;margin-top:-6px">The official store. Only Cryptic apps run on Cryptic devices.</p>');
      for (const [id, a] of Object.entries(APPS)) {
        if (a.pre) continue;
        const owned = id === 'powerbank' ? false : a.device ? st().laptop : st().installed.includes(id), [stars, mb] = STORE_INFO[id] || [4.2, 10];
        const meta = `<small style="opacity:.8">★ ${stars.toFixed(1)}${mb ? ` · ${mb} MB` : ''}${a.price ? '' : ' · Free'}</small>`;
        let right;
        if (id === 'powerbank') { const n = st().powerbanks || 0; right = document.createElement('div'); right.style.cssText = 'display:flex;flex-direction:column;gap:4px;align-items:flex-end';
          right.append(button(`${a.price} gold`, () => { if (ctx.stats.gold < a.price) return ctx.toast('Not enough cash for a power bank.'); ctx.stats.gold -= a.price; S.powerbanks = (S.powerbanks || 0) + 1; save(); ctx.toast('🔋 Power bank bought. Use it from Settings > Battery.'); go('store'); }));
          if (n) right.append(Object.assign(document.createElement('small'), { textContent: `You have ${n}`, style: 'opacity:.7' })); }
        else if (owned && a.device) right = Object.assign(document.createElement('small'), { textContent: 'At home', style: 'opacity:.7' });
        else if (owned) { right = document.createElement('div'); right.style.cssText = 'display:flex;gap:4px'; right.append(button('Open', () => go(id)), button('Remove', () => { S.installed = S.installed.filter(x => x !== id); save(); go('store'); }, 'g')); }
        else right = button(a.price ? `${a.price} gold` : 'Get', () => install(id, a, body));
        body.append(row(`<span style="font-size:20px">${a.icon}</span> <b>${esc(a.name)}</b><br>${meta}<br><small style="opacity:.7">${esc(a.about)}</small>`, right));
      }
    },
    settings() {
      const body = frame('Settings', '');
      body.append(row('<b>Device</b>', Object.assign(document.createElement('span'), { textContent: laptop ? 'Cryptic Book' : ctx.premium?.() ? 'Cryptic Prime' : 'Cryptic C1 (cracked screen)' })));
      body.append(row('<b>Maker</b>', Object.assign(document.createElement('span'), { textContent: 'Cryptic, Government of Anthos' })));
      body.append(row('<b>Apps installed</b>', Object.assign(document.createElement('span'), { textContent: String(Object.keys(APPS).filter(has).length) })));
      if (laptop) body.append(button('Close the laptop (back to your phone)', () => setLaptop(false)));
      else if (st().laptop) body.append(Object.assign(document.createElement('p'), { textContent: '💻 Your Cryptic Book is on the coffee table at home. Go there to use it.', style: 'opacity:.75' }));
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Battery' }));
      body.append(row(`<b>${batteryText()}</b>${plug ? ' · charging' : ''}`, (st().powerbanks || 0) && !plug && (st().battery ?? 100) < 100 ? button(`Use a power bank (${st().powerbanks} left)`, () => { S.powerbanks--; S.battery = 100; warned = 100; save(); ctx.toast('🔋 Fully charged from your power bank.'); go('settings'); }, 'g') : null));
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Storage' }));
      { const ph = S.photos.reduce((a, p) => a + (p.src?.length || 0) * 0.75, 0), vd = (S.videos || []).reduce((a, v) => a + (v.size || 0), 0), apps = S.installed.reduce((a, id) => a + ((STORE_INFO[id] || [0, 10])[1]) * 1048576, 0), mb = b => (b / 1048576).toFixed(1) + ' MB';
        body.append(row(`<b>Photos</b> (${S.photos.length})`, Object.assign(document.createElement('span'), { textContent: mb(ph) })), row(`<b>Videos</b> (${(S.videos || []).length})`, Object.assign(document.createElement('span'), { textContent: mb(vd) })), row('<b>Apps you added</b>', Object.assign(document.createElement('span'), { textContent: mb(apps) }))); }
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Notifications' }));
      S.mute ||= {};
      for (const [id, name] of Object.entries(NOTIFY)) { if (!has(id) && id !== 'clock') continue; const t = document.createElement('label'); t.className = 'tog'; t.innerHTML = `<input type="checkbox" ${S.mute[id] ? '' : 'checked'}><span></span>`; t.querySelector('input').onchange = e => { S.mute[id] = !e.target.checked; save(); }; body.append(row(`<b>${esc(name)}</b>`, t)); }
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Wallpaper' }));
      const cur = S.wallpaper || { preset: 0 }, grid = document.createElement('div'); grid.className = 'walls';
      WALLS.forEach(([name, bg], i) => { const b = document.createElement('button'); b.type = 'button'; b.title = name; b.style.background = bg; if (!cur.photo && (cur.preset ?? 0) === i) b.className = 'on';
        b.innerHTML = `<span>${esc(name)}</span>`; b.onclick = () => { S.wallpaper = { preset: i }; save(); go('settings'); }; grid.append(b); });
      body.append(grid);
      if (S.photos.length) {
        body.append(Object.assign(document.createElement('p'), { textContent: 'Or one of your photos:', style: 'opacity:.75;margin:8px 0 4px' }));
        const pg = document.createElement('div'); pg.className = 'walls';
        [...S.photos].reverse().slice(0, 12).forEach(p => { const b = document.createElement('button'); b.type = 'button'; b.style.background = `url(${p.src}) center/cover`; if (cur.photo === p.src) b.className = 'on'; b.onclick = () => { S.wallpaper = { photo: p.src }; save(); go('settings'); }; pg.append(b); });
        body.append(pg);
      } else body.append(Object.assign(document.createElement('p'), { textContent: 'Take a photo with the Camera to use it as your wallpaper.', style: 'opacity:.6;font-size:12px' }));
    },
    news() {
      const body = frame('Anthos News', '');
      const list = ctx.news?.() || [];
      if (!list.length) body.insertAdjacentHTML('beforeend', '<p style="opacity:.7">No news yet today.</p>');
      for (const n of list.slice(0, 40)) body.append(row(`📰 ${esc(n)}`));
    },
    calendar() {
      const d = new Date(), y = d.getFullYear(), m = d.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
      const body = frame(d.toLocaleString(undefined, { month: 'long', year: 'numeric' }), '');
      const grid = document.createElement('div'); grid.className = 'cal';
      for (const w of ['S', 'M', 'T', 'W', 'T', 'F', 'S']) grid.insertAdjacentHTML('beforeend', `<div style="opacity:.6">${w}</div>`);
      for (let i = 0; i < first; i++) grid.append(document.createElement('div'));
      for (let day = 1; day <= days; day++) {
        const date = new Date(y, m, day), hol = ctx.calendarOn?.(date)?.holidays || [], ev = st().events.filter(e => e.date === date.toDateString());
        const c = document.createElement('div'); c.textContent = day; if (day === d.getDate()) c.className = 't'; else if (hol.length || ev.length) c.className = 'h';
        c.title = [...hol, ...ev.map(e => e.text)].join(', '); grid.append(c);
      }
      body.append(grid);
      const upcoming = S.events.filter(e => new Date(e.date) >= new Date(d.toDateString())).slice(0, 6);
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Your events' }));
      for (const e of upcoming) body.append(row(`<b>${esc(e.date)}</b><br>${esc(e.text)}`));
      const inp = document.createElement('input'); inp.type = 'date'; const txt = document.createElement('input'); txt.placeholder = 'What is it?'; txt.style.marginTop = '6px';
      body.append(inp, txt, button('Add event', () => { if (!inp.value || !txt.value.trim()) return; S.events.push({ date: new Date(inp.value + 'T12:00').toDateString(), text: txt.value.trim().slice(0, 80) }); save(); go('calendar'); }));
    },
    tube() {
      const body = frame('CrypticTube', '');
      const v = document.createElement('video'); v.controls = true; v.playsInline = true; v.style.cssText = 'width:100%;border-radius:10px;background:#000;margin-bottom:10px';
      body.append(v);
      for (const p of ADVERTISING_CONFIG.programmes || []) body.append(row(`▶️ <b>${esc(p.title)}</b><br><small style="opacity:.6">${esc(p.credit || '')}</small>`, button('Watch', () => { v.src = p.url; v.play().catch(() => {}); })));
      const file = document.createElement('input'); file.type = 'file'; file.accept = 'video/*'; file.style.marginTop = '8px';
      file.onchange = () => { const f = file.files[0]; if (f) { v.src = URL.createObjectURL(f); v.play().catch(() => {}); } };
      body.append(Object.assign(document.createElement('p'), { textContent: 'Or play a video from your device:' }), file);
    },
    lumi() {
      const body = frame('Lumi', '');
      if (S.photos.length) body.append(button('Post my latest photo', () => { const cap = prompt('Caption?') || ''; S.posts.unshift({ src: S.photos.at(-1).src, cap: cap.slice(0, 120), at: Date.now(), likes: 0 }); save(); go('lumi'); }));
      const city = feed();
      const mine = S.posts.map(p => ({ me: true, ...p }));
      for (const p of [...mine, ...city].sort((a, b) => b.at - a.at).slice(0, 30)) {
        const d = document.createElement('div'); d.className = 'post';
        if (p.me) { p.likes = Math.min(9999, Math.floor((Date.now() - p.at) / 20000) * 3 + 1); d.innerHTML = `<b>@you</b><img class="ph" style="margin:6px 0" src="${p.src}"><div>${esc(p.cap)}</div><small style="opacity:.7">❤️ ${p.likes} likes</small>`; }
        else d.innerHTML = `<b>@${esc(p.user)}</b><div class="fake" style="background:${p.bg};margin:6px 0">${p.emoji}</div><div>${esc(p.cap)}</div><small style="opacity:.7">❤️ ${p.likes} likes</small>`;
        body.append(d);
      }
    },
    // Weather: now, the forecast ahead (the weather that's really coming: main.js plans it in advance) and the season's outlook
    weather() {
      const f = ctx.forecast?.(), now = ctx.weather?.() || '', icon = now.split(' ')[0] || '⛅';
      const body = frame('Weather', `<div style="text-align:center;font-size:64px;margin:8px 0 0">${icon}</div><p style="text-align:center;margin:2px 0 10px"><b>${esc(now)}</b>${f ? `<br><small style="opacity:.75">until about ${hm(f.spells[0].to)}</small>` : ''}</p>`);
      if (!f) return;
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Coming up' }));
      const strip = document.createElement('div'); strip.className = 'wxstrip';
      for (const w of f.spells.slice(1, 9)) { const d = document.createElement('div'); d.innerHTML = `<small>${hm(w.from)}</small><span>${esc(w.label.split(' ')[0])}</span><small>${esc(w.label.split(' ').slice(1).join(' '))}</small>`; strip.append(d); }
      body.append(strip);
      const share = s => Math.round(100 * f.cycle.filter(x => x === s).length / f.cycle.length);
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Outlook' }));
      body.append(row(`<b>Season</b>`, Object.assign(document.createElement('span'), { textContent: f.season || '' })));
      for (const [s, l] of [['clear', '☀️ Dry spells'], ['rain', '🌧️ Rain'], ['snow', '❄️ Snow']]) { const p = share(s); if (p) body.append(row(`<b>${l}</b>`, Object.assign(document.createElement('span'), { textContent: `${p}% of the time` }))); }
      body.append(Object.assign(document.createElement('p'), { textContent: 'Times are the time in Anthos. The weather turns over quickly here: check before you head out.', style: 'opacity:.6;font-size:12px' }));
    },
    // Report: something in the world is wrong (a glitch, something stuck, someone invisible...). It goes to the Lawgiver,
    // with where you are, like the residents' own petitions (world-watch.js); your reports and their status are listed.
    // You can add up to 3 pictures to show it: take one of what's in front of you now (the view behind the phone), or
    // pick one of the photos on your phone.
    report() {
      const p = ctx.where?.(), at = p ? `${Math.round(p.x)}, ${Math.round(p.z)}` : '?';
      const body = frame('Report to the Lawgiver', `<p style="opacity:.75;margin-top:-6px">Something in the world isn't right? Say what you saw, or add a picture to show it (or both). It's sent with where you are now (<b>${at}</b>).</p>`);
      const kind = document.createElement('select');
      for (const [v, l] of [['glitch', 'Something looks or acts wrong'], ['stuck', 'Something or someone is stuck'], ['invisible', 'Someone or something is invisible'], ['traffic', 'Vehicles or traffic'], ['building', 'A building or road'], ['note', 'Something else']]) { const o = document.createElement('option'); o.value = v; o.textContent = l; kind.append(o); }
      const t = document.createElement('textarea'); t.rows = 5; t.maxLength = 500; t.placeholder = 'What happened? e.g. "Cars stop at the corner here as if something is in the way."';
      const msg = document.createElement('p'); msg.style.cssText = 'min-height:1.2em;margin:6px 0';
      // the pictures going with this report
      const pics = [], strip = document.createElement('div'); strip.className = 'reportPics'; strip.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0';
      const shrink = (src, done) => { const im = new Image(); im.onload = () => { const w = Math.min(640, im.naturalWidth), h = Math.round(w * im.naturalHeight / im.naturalWidth), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); done(c.toDataURL('image/jpeg', 0.6)); }; im.onerror = () => done(null); im.src = src; };
      function addPic(src) {
        if (pics.length >= 3) { msg.textContent = 'Three pictures is the most. Remove one first.'; return; }
        if (!src) { msg.textContent = 'Could not take the picture. Try again.'; return; }
        shrink(src, small => { if (!small) { msg.textContent = 'Could not use that picture.'; return; } pics.push(small); showPics(); msg.textContent = `📷 Picture added (${pics.length} of 3).`; });
      }
      function showPics() {
        strip.replaceChildren(...pics.map((src, i) => { const f = document.createElement('div'); f.style.cssText = 'position:relative;width:96px;height:64px;border-radius:8px;overflow:hidden;background:#000';
          const im = document.createElement('img'); im.src = src; im.alt = `Picture ${i + 1}`; im.style.cssText = 'width:100%;height:100%;object-fit:cover';
          const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.title = 'Remove this picture'; x.style.cssText = 'position:absolute;top:2px;right:2px;width:22px;height:22px;padding:0;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;cursor:pointer';
          x.onclick = () => { pics.splice(i, 1); showPics(); msg.textContent = ''; };
          f.append(im, x); return f; }));
        snapBtn.disabled = fromBtn.disabled = pics.length >= 3;
      }
      const snapBtn = button('📷 Take a picture', () => addPic(ctx.snap?.()));
      snapBtn.title = 'A picture of what is in front of you now (the view behind the phone)';
      const chooser = document.createElement('div'); chooser.style.cssText = 'display:none;grid-template-columns:repeat(4,1fr);gap:4px;margin:6px 0;max-height:150px;overflow:auto';
      const fromBtn = button('🖼️ From your photos', () => {
        const ph = [...st().photos].reverse().slice(0, 24);
        if (!ph.length) { msg.textContent = 'No photos on your phone yet. Take one here, or use the Camera.'; return; }
        if (chooser.style.display === 'grid') { chooser.style.display = 'none'; return; }
        chooser.replaceChildren(...ph.map(q => { const im = document.createElement('img'); im.src = q.src; im.alt = 'Your photo'; im.style.cssText = 'width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;cursor:pointer'; im.onclick = () => { chooser.style.display = 'none'; addPic(q.src); }; return im; }));
        chooser.style.display = 'grid';
      });
      const picRow = document.createElement('div'); picRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap'; picRow.append(snapBtn, fromBtn);
      const send = button('Send to the Lawgiver', () => {
        // (a picture says it on its own: words are needed only when there's no picture)
        let words = t.value.trim();
        if (!pics.length && words.length < 4) { msg.textContent = 'Write a few words about what you saw, or add a picture of it.'; return; }
        if (!words) words = `(sent with ${pics.length} picture${pics.length > 1 ? 's' : ''} and no words)`;
        const r = ctx.reportToLawgiver?.(words, kind.value, pics.slice()); if (!r) { msg.textContent = 'Could not send it right now. Try again in a moment.'; return; }
        const n = pics.length; t.value = ''; pics.length = 0; showPics(); chooser.style.display = 'none';
        msg.textContent = `⚖️ Sent${n ? ` with ${n} picture${n > 1 ? 's' : ''}` : ''}. The Lawgiver will see it (at ${r.x}, ${r.z}).`; ctx.toast?.('⚖️ Your report is on its way to the Lawgiver.'); list();
        for (const ms of [1500, 5000]) setTimeout(() => { if (mine.isConnected) list(); }, ms);   // (its pictures' thumbnails, and "Sent" once it's gone)
      }, 'g');
      body.append(kind, t, picRow, chooser, strip, send, msg);
      const mine = document.createElement('div'); body.append(mine);
      function list() {
        const rs = (ctx.myReports?.() || []).slice(0, 15); mine.innerHTML = rs.length ? '<h4 style="margin:10px 0 4px">Your reports</h4>' : '';
        for (const r of rs) {
          const el = row(`<b>${esc(r.title || 'Report')}</b> at ${r.x}, ${r.z}<br><span style="opacity:.75">${esc(r.words || '')}</span><br><small style="opacity:.6">${r.sent ? 'Sent' : 'Waiting to send'}${r.photos?.length && !r.photosKept ? ' (pictures waiting)' : ''} · ${esc(r.status || '')}</small>`);
          if (r.thumbs?.length) { const th = document.createElement('div'); th.style.cssText = 'display:flex;gap:4px;margin-top:4px'; for (const src of r.thumbs) { const im = document.createElement('img'); im.src = src; im.alt = 'Picture sent with this report'; im.style.cssText = 'width:64px;height:42px;object-fit:cover;border-radius:5px'; th.append(im); } el.firstChild.append(th); }
          mine.append(el);
        }
      }
      showPics(); list();
    },
    notes() { const body = frame('Notes', ''); const t = document.createElement('textarea'); t.rows = 16; t.value = st().notes; t.oninput = () => { S.notes = t.value.slice(0, 5000); save(); }; body.append(t); },
    calc() {
      const body = frame('Calculator', ''); const out = document.createElement('input'); out.readOnly = true; out.style.cssText += 'font-size:26px;text-align:right'; body.append(out);
      const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px'; let expr = '';
      for (const k of ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+', 'C']) g.append(button(k, () => {
        if (k === 'C') expr = ''; else if (k === '=') { try { const v = expr.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-'); expr = /^[0-9.+\-*/ ]+$/.test(v) ? String(Math.round(Function('return (' + v + ')')() * 1e6) / 1e6) : ''; } catch { expr = ''; } } else expr += k;
        out.value = expr; }, 'g'));
      body.append(g);
    },
    // Clock: the time in Anthos, alarms (ring at a time in Anthos, even with the phone away), a countdown timer, a stopwatch
    clock() {
      const s = st(); s.alarms ||= [];
      const body = frame('Clock', `<div class="hometime" style="text-align:center;font:200 48px system-ui;margin:6px 0 0">${esc(ctx.gameTime?.() || '')}</div><p style="text-align:center;opacity:.7;margin:0 0 8px">Time in Anthos</p>`);
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Alarms' }));
      for (const [i, a] of s.alarms.entries()) { const t = document.createElement('label'); t.className = 'tog'; t.innerHTML = `<input type="checkbox" ${a.on ? 'checked' : ''}><span></span>`; t.querySelector('input').onchange = e => { a.on = e.target.checked; a.rang = ''; save(); };
        const r = row(`<b style="font:300 24px system-ui">${esc(a.time)}</b>${a.label ? `<br><small style="opacity:.7">${esc(a.label)}</small>` : ''}`, t); const del = button('Delete', () => { s.alarms.splice(i, 1); save(); go('clock'); }, 'g'); del.style.marginLeft = '8px'; r.append(del); body.append(r); }
      const at = document.createElement('input'); at.type = 'time'; at.value = '07:00'; const lab = document.createElement('input'); lab.placeholder = 'Label (optional)'; lab.style.marginTop = '6px';
      body.append(at, lab, button('Add alarm', () => { if (!at.value) return; s.alarms.push({ time: at.value, label: lab.value.trim().slice(0, 30), on: true, rang: '' }); save(); go('clock'); }));
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Timer' }));
      const tv = document.createElement('div'); tv.className = 'bigtime'; body.append(tv);
      const mins = document.createElement('input'); mins.type = 'number'; mins.min = '1'; mins.max = '180'; mins.value = '5'; mins.style.width = '80px';
      const tr = document.createElement('div'); tr.style.cssText = 'display:flex;gap:6px;align-items:center;flex-wrap:wrap'; tr.append(mins, Object.assign(document.createElement('span'), { textContent: 'minutes' }));
      tr.append(button(s.timerEnd ? 'Cancel timer' : 'Start', () => { if (s.timerEnd) s.timerEnd = 0; else s.timerEnd = Date.now() + Math.max(1, Math.min(180, +mins.value || 5)) * 60e3; save(); go('clock'); }, s.timerEnd ? 'g' : 'b'));
      body.append(tr);
      body.append(Object.assign(document.createElement('h3'), { textContent: 'Stopwatch' }));
      const sw = document.createElement('div'); sw.className = 'bigtime'; body.append(sw);
      const swr = document.createElement('div'); swr.style.cssText = 'display:flex;gap:6px';
      swr.append(button(watch.t0 ? 'Stop' : 'Start', () => { if (watch.t0) { watch.acc += Date.now() - watch.t0; watch.t0 = 0; } else watch.t0 = Date.now(); go('clock'); }), button('Reset', () => { watch.t0 = 0; watch.acc = 0; go('clock'); }, 'g'));
      body.append(swr);
      const fmt = ms => { const t = Math.max(0, Math.floor(ms / 1000)); return `${String(Math.floor(t / 3600)).padStart(2, '0')}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
      const live = () => { if (!open || app !== 'clock' || !tv.isConnected) return; tv.textContent = s.timerEnd ? fmt(s.timerEnd - Date.now()) : '--:--:--'; sw.textContent = fmt(watch.acc + (watch.t0 ? Date.now() - watch.t0 : 0)) + '.' + String(Math.floor((watch.acc + (watch.t0 ? Date.now() - watch.t0 : 0)) % 1000 / 100)); camTimer = setTimeout(live, 100); };
      clearTimeout(camTimer); live();
    },
    bank() { if (ctx.openBanking?.()) { close(); return; } const body = frame('Bank', ''); body.append(row('<b>Cash on you</b>', Object.assign(document.createElement('span'), { textContent: Math.floor(ctx.stats.gold) + ' gold' }))); const extra = ctx.bankInfo?.(); if (extra) body.append(row('<b>Bank</b>', Object.assign(document.createElement('span'), { textContent: extra }))); },
    quests() { const body = frame('Quest Log', ''); const qs = ctx.quests?.() || []; if (!qs.length) body.insertAdjacentHTML('beforeend', '<p style="opacity:.7">No quests right now.</p>'); for (const q of qs) body.append(row(`${q.done ? '✓ ' : ''}<b>${esc(q.title)}</b><br><small style="opacity:.7">${esc(q.detail || '')}</small>`, Object.assign(document.createElement('span'), { textContent: q.kind === 'open' || q.kind === 'visit' ? '' : `${Math.floor(q.progress)}/${q.target}` }))); },
    fitness() { frame('Fit Tracker', `<p>Distance on foot today: <b>${Math.round(st().steps)} m</b></p><p>About <b>${Math.round(S.steps / 0.75)}</b> steps.</p>`); },
  };

  function feed() {   // what the city is posting today (changes each day)
    const users = ['maya.k', 'thebakerjoe', 'surfer_lin', 'anthos.daily', 'gym_rat_dre', 'nana_rose', 'cityexplorer', 'chef.amaru'];
    const posts = [['🏖️', 'Anthos Bay never disappoints. Turtles out again today!', '#1f8fb8'], ['🍦', 'Gelato on the boardwalk is a personality trait at this point', '#e66fa0'], ['🏋️', 'Leg day at the rec centre. Pain is temporary.', '#4b5563'], ['🌳', 'Sunday walk round the Grand Park lake', '#2f855a'], ['🎡', 'Funfair lights at night hit different', '#7c3aed'], ['🍲', 'New special at the market stall today. Come early!', '#c2410c'], ['🌇', 'Sunset from the bridge. No filter.', '#ea580c'], ['🚇', 'Metro was on time for once!', '#0369a1']];
    const hol = ctx.calendar?.()?.holidays || [];
    if (hol.includes('christmas')) posts.unshift(['🎄', 'The Christmas market in the Grand Park is magical this year', '#14532d']);
    if (hol.includes('valentine')) posts.unshift(['💘', 'Roses everywhere. Happy Valentine\'s, Anthos!', '#be123c']);
    if (hol.includes('halloween')) posts.unshift(['🎃', 'Fright Night at the funfair was SCARY', '#431407']);
    const day = Math.floor(Date.now() / 864e5);
    return posts.map((p, i) => ({ user: users[(i + day) % users.length], emoji: p[0], cap: p[1], bg: p[2], likes: 40 + ((i * 97 + day * 13) % 900), at: Date.now() - (i + 1) * 3600e3 }));
  }
  function viewPhoto(i) {
    const p = S.photos[i]; if (!p) return go('gallery'); remember('photo:' + i); app = 'photo:' + i;
    const body = frame('Photo', `<img class="ph" src="${p.src}"><p style="opacity:.7">${new Date(p.at).toLocaleString()}</p>`);
    const a = document.createElement('a'); a.href = p.src; a.download = 'anthos-photo.jpg'; a.textContent = 'Save to your device'; a.style.color = '#8ec5ff';
    body.append(a, document.createElement('br'), button('Set as wallpaper', () => { S.wallpaper = { photo: p.src }; save(); ctx.toast('🖼️ Wallpaper set.'); show(app); }, 'g'), button('Delete', () => { S.photos.splice(i, 1); save(); back(); }, 'g'));
  }
  async function viewVideo(id) {
    const v = (st().videos || []).find(x => x.id === id); if (!v) return go('gallery');
    remember('video:' + id); app = 'video:' + id;
    const body = frame(v.kind === 'screen' ? 'Screen recording' : v.kind === 'selfie' ? 'Selfie video' : 'Video', `<p style="opacity:.7;margin:0 0 6px">${new Date(v.at).toLocaleString()} · ${rec.fmt(v.secs || 0)}</p>`);
    let blob = null; try { blob = await videoStore.get(id); } catch { }
    if (app !== 'video:' + id) return;   // (you went somewhere else while it loaded)
    if (!blob) { body.insertAdjacentHTML('beforeend', '<p>This video isn\'t on this device any more.</p>'); body.append(button('Remove it from the list', () => { S.videos = S.videos.filter(x => x.id !== id); save(); back(); }, 'g')); return; }
    const url = URL.createObjectURL(blob), vid = document.createElement('video'); vid.src = url; vid.controls = true; vid.playsInline = true; vid.autoplay = true; vid.style.cssText = 'width:100%;border-radius:10px;background:#000;max-height:360px';
    if (v.thumb) vid.poster = v.thumb;
    // recorded WebM files don't say how long they are: seek to the end once so the player can show the length and scrub
    vid.addEventListener('loadedmetadata', () => { if (vid.duration === Infinity) { vid.currentTime = 1e9; vid.addEventListener('timeupdate', () => { vid.currentTime = 0; }, { once: true }); } }, { once: true });
    const a = document.createElement('a'); a.href = url; a.download = `anthos-${v.kind}-${v.id}.${/mp4/.test(v.type) ? 'mp4' : 'webm'}`; a.textContent = 'Save to your device'; a.style.cssText = 'color:#8ec5ff;display:inline-block;margin:8px 0';
    body.append(vid, document.createElement('br'), a, document.createElement('br'), button('Delete', () => { videoStore.del(id).catch(() => { }); S.videos = S.videos.filter(x => x.id !== id); save(); back(); }, 'g'));
  }
  function install(id, a) {
    if (a.price && ctx.stats.gold < a.price) return ctx.toast('Not enough gold for ' + a.name + '.');
    if (a.price) ctx.stats.gold -= a.price;
    const body = frame('Cryptic Store', `<p>Downloading ${esc(a.name)}…</p><div style="height:8px;background:#ffffff22;border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:0;background:#2f6fdf;transition:width 1.2s"></i></div>`);
    requestAnimationFrame(() => { const bar = body.querySelector('i'); if (bar) bar.style.width = '100%'; });
    setTimeout(() => { if (a.device) { S.laptop = true; ctx.toast('💻 Your Cryptic Book has been delivered to your home: it\'s on the coffee table in the living room. Use it there.'); } else { S.installed.push(id); ctx.toast(`${a.icon} ${a.name} installed.`); } save(); go('store'); }, 1300);
  }
  function setLaptop(on) { if (on && !st().laptop) return ctx.toast('You need a Cryptic Book. Get one in the Cryptic Store.'); laptop = on; if (!open) toggle(true); go('home'); }

  function thread(c) {
    const s = st(); s.msgs ||= {}; s.unread ||= {}; s.unread[c.id] = 0; save(); badge(); remember('thread:' + c.id); app = 'thread:' + c.id; threads[app] = c;
    const body = frame(`${c.icon || '👤'} ${c.name}`, '');
    const list = document.createElement('div'); list.style.cssText = 'display:flex;flex-direction:column;gap:6px;max-height:330px;overflow-y:auto;margin-bottom:8px';
    for (const m of s.msgs[c.id] || []) { const b = document.createElement('div'); b.textContent = m.text; b.style.cssText = `max-width:78%;padding:7px 10px;border-radius:14px;font:14px system-ui;${m.me ? 'align-self:flex-end;background:#2f80ed' : 'align-self:flex-start;background:#ffffff1c'}`; list.append(b); }
    body.append(list); setTimeout(() => { list.scrollTop = list.scrollHeight; }, 0);
    const input = document.createElement('input'); input.placeholder = 'Type a message'; input.maxLength = 300; body.append(input);
    const sendIt = () => { const text = input.value.trim(); if (!text) return; input.value = ''; add(c.id, { me: true, text }); ctx.sendMessage?.(c, text); thread(c); };
    input.addEventListener('keydown', e => { if (e.key === 'Escape') return; e.stopPropagation(); if (e.key === 'Enter') sendIt(); });   // (Esc bubbles up to the phone: Back)
    body.append(button('Send', sendIt));
    setTimeout(() => input.focus(), 30);
  }
  function add(id, m) { const s = st(); s.msgs ||= {}; (s.msgs[id] ||= []).push({ ...m, at: Date.now() }); if (s.msgs[id].length > 80) s.msgs[id].splice(0, s.msgs[id].length - 80); save(); }
  // a message arriving from someone (an NPC's reply, or a player in your room)
  function receive(c, text) {
    const s = st(); s.unread ||= {}; add(c.id, { me: false, text });
    if (open && app === 'thread:' + c.id) { thread(c); return; }
    s.unread[c.id] = (s.unread[c.id] || 0) + 1; save(); badge(); notify('messages', `💬 ${c.name}: ${text.length > 60 ? text.slice(0, 60) + '…' : text}`);
    if (open && app === 'messages') go('messages');
  }
  // What's new, per app: the phone button says which app it's in (e.g. "💬 2 · ℹ️ 5"), and so do the home-screen icons.
  function unreadFor(id) {
    if (id === 'messages') { const u = st().unread || {}; return Object.values(u).reduce((a, b) => a + (b || 0), 0); }
    if (id === 'infohub') return ctx.unreadNotices?.() || 0;
    return 0;
  }
  function badge() {
    const parts = [['messages', '💬'], ['infohub', 'ℹ️']].map(([id, icon]) => [unreadFor(id), icon, APPS[id].name]).filter(([n]) => n > 0);
    btn.dataset.unread = parts.map(([n, icon]) => `${icon} ${n}`).join(' · ');
    btn.title = parts.length ? 'New: ' + parts.map(([n, , name]) => `${n} in ${name}`).join(', ') : 'Your phone (H)';
  }
  // Where you've been, so Back (on screen, the bottom button, or Esc) returns to it, the way a real phone does.
  let hist = []; const threads = {};
  function remember(next) { if (app === next) return; if (hist[hist.length - 1] === next) hist.pop(); else hist.push(app); if (hist.length > 30) hist.shift(); }
  function show(id) { if (id.startsWith('thread:') && threads[id]) return thread(threads[id]); if (id.startsWith('photo:')) return viewPhoto(+id.slice(6)); if (id.startsWith('video:')) return viewVideo(id.slice(6)); (screens[id] || screens.home)(); }
  function go(id) { remember(id); app = id; if (!has(id) && APPS[id]) { ctx.toast('Download it from the Cryptic Store first.'); id = 'store'; app = id; } if (id === 'home') hist = []; show(id); }
  function back() {   // back one screen; from the home screen it puts the phone away
    if (!open) return;
    if (app === 'home') return toggle(false);
    app = hist.pop() || 'home'; show(app);
  }
  function toggle(force) {
    const want = force ?? !open;
    if (want === open) { if (want) go(app); return; }
    open = want; el.hidden = !open;
    if (open && (st().battery ?? 100) <= 0 && !plug) { open = false; el.hidden = true; ctx.toast('📴 Your phone is dead. Charge it on the charger at home, or with a power bank.'); return; }
    if (open) { st(); ctx.pause(); hist = []; app = 'home'; show('home'); } else { ctx.resume(); }
  }
  function close() { if (open) toggle(false); }
  // count distance on foot for the Fit Tracker
  let last = null, lastTick = 0;
  // ---------------- IDs (world-ids.js): your phone, your laptop and every app on it ----------------
  // They go where you go, so their position is yours. The objects are kept so the registry sees each one once.
  const things = new Map();
  const thing = (key, t) => { let x = things.get(key); if (!x) { x = { ...t, get pos() { return last || ctx.where?.() || { x: 0, z: 0 }; } }; things.set(key, x); } return x; };
  function devices() {
    const who = ctx.premium?.() ? 'ADM' : 'PLR', u = uid(), out = [];
    out.push(thing('phone:' + who, { cls: 'PRD', kind: 'PHN', mat: 'GLS.ALU', owner: who, seed: 'cryptic-phone:' + u, maker: 'Cryptic', name: ctx.premium?.() ? 'Cryptic Prime (your phone)' : 'Cryptic C1, cracked screen (your phone)' }));
    for (let i = 0; i < (st().powerbanks || 0); i++) out.push(thing('powerbank:' + i, { cls: 'PRD', kind: 'PWB', mat: 'LIT.PLS', owner: who, seed: 'power-bank:' + u + ':' + i, maker: 'Cryptic', name: 'Power bank (yours)' }));
    if (st().laptop) out.push(thing('laptop', { cls: 'PRD', kind: 'LPT', mat: 'ALU.GLS', owner: who, seed: 'cryptic-book:' + u, maker: 'Cryptic', name: 'Cryptic Book (your laptop)' }));
    for (const [id, a] of Object.entries(APPS)) if (!a.device && has(id)) out.push(thing('app:' + id, { cls: 'PRD', kind: 'APP', mat: 'NON', owner: who, seed: 'app:' + id + ':' + u, maker: 'Cryptic', name: `${a.name} app${a.pre ? ' (built in)' : ''}` }));
    return out;
  }

  return {
    devices,
    get open() { return open; },
    securityTick: dt => sec.tick(dt, st(), save),   // (tests)
    toggle, close, back, badge, openLaptop: () => setLaptop(true), get ownsLaptop() { return !!st().laptop; },
    get battery() { return st().battery ?? 100; }, set battery(v) { st().battery = Math.max(0, Math.min(100, v)); save(); }, get charging() { return !!plug; },
    plugIn(at) { if (plug) { plug = null; ctx.toast('🔌 Unplugged.'); return; } plug = { x: at.x, z: at.z }; ctx.toast(`🔌 Charging (${Math.round(st().battery ?? 100)}%). Stay close by while it charges.`); }, receive,
    reset() { S = null; things.clear(); },   // a different player signed in
    update(p, onFoot) { const t = performance.now(), dt = Math.min(1, (t - (lastTick || t)) / 1000); lastTick = t; if (S || uid()) { sec.tick(dt, st(), save); battery(dt, p); clockTick(); } if (onFoot && last) { const d = Math.hypot(p.x - last.x, p.z - last.z); if (d < 3) { st().steps += d; } } last = onFoot ? { x: p.x, z: p.z } : null; },
    save,
  };
}
