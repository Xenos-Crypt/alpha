// PLAYERS FM: the radio station for songs that players made themselves (players-fm.sql keeps the songs and the rules).
// At Orbit Media in the business district you hand in one song. It goes on air only after the admin has listened and said
// yes, and it is played with your name. Anyone can report a song, which takes it off air until the admin has listened again.
// Having somebody's name on a song doesn't make it theirs, which is why a person decides and not the game.
const BUCKET = 'player-songs', MAX = 8 * 1024 * 1024;
const TYPES = { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', wav: 'audio/wav', webm: 'audio/webm' };
const STATE = { sending: 'Not sent yet', waiting: 'Waiting for the station to listen', on: 'On air', reported: 'Off air while the station checks a report', no: 'Not accepted' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const fileKind = name => { const e = /\.([a-z0-9]+)$/i.exec(name || '')?.[1].toLowerCase(); return TYPES[e] ? e : null; };
// a song nobody has heard for a while comes next; nothing plays twice in a row while there is something else
export function pickNext(list, heard, rnd = Math.random) { if (!list.length) return null; const left = list.filter(s => !heard.includes(s.id)), from = left.length ? left : list.length > 1 ? list.filter(s => s.id !== heard.at(-1)) : list; return from[Math.floor(rnd() * from.length)]; }

export function createPlayersFm(ctx) {
  // ctx: { client: supabase, signedIn, admin, toast, pause, resume }
  const call = async (fn, args) => { const { data, error } = await ctx.client.rpc(fn, args); if (error) throw new Error(error.message || 'The station did not answer.'); return data; };
  const link = async path => { const { data, error } = await ctx.client.storage.from(BUCKET).createSignedUrl(path, 3600); if (error) throw error; return data.signedUrl; };
  let heard = [], list = [], at = 0;
  async function next() {
    try { if (!list.length || Date.now() - at > 120e3) { list = await call('songs_on_air') || []; at = Date.now(); } } catch { return null; }
    for (let i = 0; i < 4; i++) { const s = pickNext(list, heard); if (!s) return null; try { const url = await link(s.path); heard = [...heard.filter(h => h !== s.id), s.id]; if (heard.length >= list.length) heard = heard.slice(-1); return { ...s, url }; } catch { list = list.filter(x => x.id !== s.id); } }
    return null;
  }
  async function report(s) { try { await call('song_report', { p_id: s.id }); list = list.filter(x => x.id !== s.id); return '🎙️ Thank you. It is off air until somebody has listened to it.'; } catch (e) { return e.message; } }

  // ---- the desk at the station ----
  const panel = document.createElement('section'); panel.id = 'fmDesk'; panel.hidden = true; panel.setAttribute('aria-label', 'Players FM');
  const css = document.createElement('style'); css.textContent = `#fmDesk{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#05101a99;font:15px/1.45 system-ui;color:#eef3f7}#fmDesk[hidden]{display:none}#fmDesk .box{width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;background:#0e1c2a;border:1px solid #ffffff22;border-radius:16px;padding:16px}#fmDesk .top{display:flex;justify-content:space-between;align-items:center}#fmDesk h2{margin:0;font-size:18px}#fmDesk h3{font-size:14px;margin:16px 0 6px}#fmDesk p{margin:8px 0;color:#b9c9d8}#fmDesk button{font:inherit;min-height:40px;padding:8px 12px;border:0;border-radius:9px;background:#1d3650;color:#fff;cursor:pointer}#fmDesk button.go{background:#8fe3cf;color:#07111b;font-weight:700}#fmDesk button:disabled{opacity:.5}#fmDesk input[type=text],#fmDesk input[type=file]{width:100%;box-sizing:border-box;min-height:42px;margin:4px 0 10px;border-radius:9px;border:1px solid #38536b;background:#10202f;color:#fff;padding:8px 10px;font:inherit}#fmDesk .mine{display:flex;gap:10px;align-items:flex-start;margin:6px 0 12px}#fmDesk .mine input{width:20px;height:20px;flex:none}#fmDesk .song{background:#15293b;border-radius:10px;padding:10px 12px;margin:0 0 8px}#fmDesk audio{width:100%;margin:8px 0}#fmDesk .msg{color:#ffd9a0}`;
  document.head.append(css); document.body.append(panel); let msg = '', busy = false;
  async function draw() {
    let mine = [], check = [], bad = ''; if (ctx.signedIn()) try { mine = await call('my_songs') || []; if (ctx.admin()) { check = await call('songs_to_check') || []; for (const s of check) s.url = await link(s.path).catch(() => ''); } } catch (e) { bad = 'The station is closed right now. Try again later.'; }
    const live = mine.filter(s => s.status !== 'no'), full = live.length >= 1;
    panel.innerHTML = `<div class="box"><div class="top"><h2>🎙️ Players FM</h2><button data-a="close">Close</button></div>
      <p>"Made a song? Give it to me. If it's yours and it's good to go, everybody hears it, with your name on it."</p><p class="msg" role="status">${esc(bad || msg)}</p>
      ${!ctx.signedIn() ? '<p>You need an account to hand in a song. Guests can still listen to the other stations.</p>' : bad ? '' : `${mine.map(s => `<div class="song"><b>${esc(s.title)}</b><br>${STATE[s.status]}<br><button data-del="${s.id}" data-path="${esc(s.path)}">Take it ${s.status === 'on' ? 'off air' : 'back'}</button></div>`).join('')}
      ${full ? '<p>That is your one song. Take it back to send a different one. More songs each will come with Premium.</p>' : `<form><label>Title<input type="text" name="title" maxlength="60" required></label><label>The song (mp3, m4a, ogg or wav, 8 MB at most)<input type="file" name="file" accept=".mp3,.m4a,.aac,.ogg,.wav,.webm,audio/*" required></label>
        <label class="mine"><input type="checkbox" name="made" required><span><b>I made this song myself</b>: the tune, the words and the recording. It isn't somebody else's song, or a cover or remix of one.</span></label><button class="go"${busy ? ' disabled' : ''}>${busy ? 'Sending...' : 'Hand it in'}</button></form>`}`}
      ${ctx.admin() && !bad ? `<h3>To listen to (${check.length})</h3>${check.map(s => `<div class="song"><b>${esc(s.title)}</b>, by ${esc(s.artist)}${s.status === 'reported' ? ` · <span class="msg">reported ${s.reports}×</span>` : ''}<audio controls preload="none" src="${esc(s.url)}"></audio><button class="go" data-yes="${s.id}">Put it on air</button> <button data-no="${s.id}">No</button></div>`).join('') || '<p>Nothing is waiting.</p>'}` : ''}</div>`;
  }
  const close = () => { if (panel.hidden) return; panel.hidden = true; panel.innerHTML = ''; ctx.resume(); };
  function desk() { msg = ''; panel.hidden = false; panel.innerHTML = '<div class="box"><p>One moment...</p></div>'; ctx.pause(); draw(); }
  panel.addEventListener('submit', async e => {
    e.preventDefault(); if (busy) return; const f = new FormData(e.target), file = f.get('file'), ext = fileKind(file?.name);
    if (!ext) { msg = 'That kind of file can\'t go on air. Use mp3, m4a, ogg or wav.'; return draw(); } if (file.size > MAX) { msg = 'That file is over 8 MB. An mp3 is usually small enough.'; return draw(); }
    busy = true; e.target.querySelector('.go').disabled = true; e.target.querySelector('.go').textContent = 'Sending...';
    try {
      const place = await call('song_offer', { p_title: f.get('title'), p_ext: ext, p_made_it: f.get('made') === 'on' });
      const { error } = await ctx.client.storage.from(BUCKET).upload(place.path, file, { contentType: TYPES[ext], upsert: false }); if (error) throw new Error('The song did not arrive. Try again.');
      await call('song_sent', { p_id: place.id }); msg = 'Got it. I\'ll listen, and you will see here when it goes on air.';
    } catch (x) { msg = x.message; } busy = false; draw();
  });
  panel.addEventListener('click', async e => {
    if (e.target === panel) return close(); const b = e.target.closest('button'), d = b?.dataset; if (!d) return; if (d.a === 'close') return close(); if (!d.del && !d.yes && !d.no) return;
    b.disabled = true; try { if (d.del) { await ctx.client.storage.from(BUCKET).remove([d.path]); await call('song_remove', { p_id: d.del }); msg = 'Taken back.'; } else { await call('song_decide', { p_id: d.yes || d.no, p_yes: !!d.yes }); msg = d.yes ? 'On air.' : 'Not accepted.'; } list = []; } catch (x) { msg = x.message; } draw();
  });
  for (const k of ['keydown', 'keyup']) panel.addEventListener(k, e => { e.stopPropagation(); if (k === 'keydown' && e.code === 'Escape') close(); });
  return { next, report, desk, close, open: () => ctx.signedIn() && navigator.onLine, get isOpen() { return !panel.hidden; } };
}
