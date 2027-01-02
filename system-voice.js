// The voices that speak in Story Mode: the System's own, and the storyteller who reads the opening film. Lines are voiced
// by /api/system-voice (OpenAI voices) and kept on this device, so a line is fetched once and then plays instantly, even
// offline. If the voice service can't be reached, the device's own voice reads the line instead.
const CACHE = 'system-voice-v1';
// how the device's own voice stands in for each: which voice to look for, how fast and how deep
const DEVICE = { system: { like: /google uk english male|daniel|male/i, rate: 0.95, pitch: 0.7 }, story: { like: /natural|google us english|aaron|ryan|guy|alex\b/i, rate: 0.97, pitch: 0.95 } };
const SILENCE = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA';

export function createSystemVoice(ctx = {}) {
  // ctx: { volume: () => 0..1, onSpeak: seconds => void, who: 'system' (the default) | 'story' }
  const who = ctx.who === 'story' ? 'story' : 'system';
  let url = null, cache = null, turn = 0, finish = null; const held = new Map();   // turn: goes up with every line and every stop, so a line that arrives late stays quiet
  try { if (typeof caches !== 'undefined') cache = caches.open(CACHE); } catch { cache = null; }
  const clean = t => String(t || '').replace(/[\[\]◆]/g, '').replace(/^\s*SYSTEM\s*[:·-]?\s*/i, '').replace(/\s+/g, ' ').trim().slice(0, 300);
  // one player for every line, woken by the first tap: phones only let a sound start by itself on a player a tap has used
  const player = typeof Audio === 'undefined' ? null : new Audio();
  const wake = () => { for (const e of ['pointerdown', 'touchend', 'keydown']) removeEventListener(e, wake, true); if (player && !player.src) { player.src = SILENCE; player.play()?.catch(() => {}); } };
  if (player && typeof addEventListener === 'function') for (const e of ['pointerdown', 'touchend', 'keydown']) addEventListener(e, wake, true);

  async function load(text) {
    const req = '/api/system-voice?' + (who === 'system' ? '' : 'v=' + who + '&') + 't=' + encodeURIComponent(text);
    try {
      const c = cache && await cache, hit = c && await c.match(req);
      if (hit) return await hit.blob();
      const gone = new AbortController(), timer = setTimeout(() => gone.abort(), 12000);
      try {
        const r = await fetch(req, { signal: gone.signal }); if (!r.ok || !/audio/.test(r.headers.get('content-type') || '')) return null;
        if (c) try { await c.put(req, r.clone()); } catch { }
        return await r.blob();
      } finally { clearTimeout(timer); }
    } catch { return null; }
  }
  // (a line asked for twice, early and then to be spoken, is only fetched once; one that failed early gets another try)
  function audioFor(text) { if (!held.has(text)) { held.set(text, load(text).then(b => { if (!b) held.delete(text); return b; })); if (held.size > 6) held.delete(held.keys().next().value); } return held.get(text); }
  function deviceVoice(text, mine) {
    return new Promise(done => {
      const tts = globalThis.speechSynthesis; if (!tts || typeof SpeechSynthesisUtterance === 'undefined') return done(false);
      tts.cancel(); const d = DEVICE[who], u = new SpeechSynthesisUtterance(text), en = tts.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang));
      u.voice = en.find(v => d.like.test(v.name)) || en[0] || null; u.rate = d.rate; u.pitch = d.pitch; u.volume = ctx.volume?.() ?? 1;
      let began = false; u.onstart = () => { began = true; ctx.onSpeak?.(text.split(/\s+/).length / 2.6); }; u.onend = () => done(true); u.onerror = () => done(false); finish = done;
      setTimeout(() => { if (!began) { if (mine === turn) tts.cancel(); done(false); } }, 2500);
      tts.speak(u);
    });
  }
  function stop() { turn++; finish?.(false); finish = null; try { if (player && player.src !== SILENCE) player.pause(); } catch { } if (url) { URL.revokeObjectURL(url); url = null; } try { globalThis.speechSynthesis?.cancel(); } catch { } }
  // speak a line; resolves true when it was spoken to the end, false if it couldn't be (or was stopped)
  async function speak(raw) {
    const text = clean(raw); if (!text || (ctx.volume?.() ?? 1) <= 0) return false;
    stop(); const mine = turn;
    const blob = await audioFor(text); if (mine !== turn) return false;
    if (!blob || !player) return deviceVoice(text, mine);
    const ok = await new Promise(done => {
      finish = done; url = URL.createObjectURL(blob); player.src = url; player.volume = ctx.volume?.() ?? 1;
      player.onloadedmetadata = () => ctx.onSpeak?.(player.duration || 3);
      player.onended = () => done(true); player.onerror = () => done(null);
      player.play().catch(() => done(null));
    });
    if (mine !== turn) return false;
    return ok === null ? deviceVoice(text, mine) : ok;   // (the sound couldn't be played here: the device's voice says it)
  }
  // get a line ready, so that it starts at once when its turn comes
  function ready(raw) { const text = clean(raw); if (text && (ctx.volume?.() ?? 1) > 0) audioFor(text); }
  return { speak, stop, ready };
}
