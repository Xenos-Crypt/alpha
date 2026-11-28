// VIDEO ON THE CRYPTIC PHONE: record with the camera (rear or selfie), or record the game as you play (the screen
// recorder). Recording carries on with the phone put away, so you can walk, drive and fly while it films; a red
// REC badge at the top shows the time and stops it. Videos are kept on this device (IndexedDB: they're far too big
// for localStorage) and listed in Photos. The longest take is three minutes.
const DB = 'cryptic-media', STORE = 'videos', MAX_SECS = 180;

function openDb() {
  return new Promise((ok, no) => {
    try { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }
    catch (e) { no(e); }
  });
}
async function tx(mode, fn) { const db = await openDb(); return new Promise((ok, no) => { const t = db.transaction(STORE, mode), r = fn(t.objectStore(STORE)); t.oncomplete = () => ok(r?.result); t.onerror = () => no(t.error); }); }
export const videoStore = {
  put: (id, blob) => tx('readwrite', s => s.put(blob, id)),
  get: id => tx('readonly', s => s.get(id)),
  del: id => tx('readwrite', s => s.delete(id)),
};

// a format this browser can record (Chrome/Firefox: WebM; Safari: MP4). VP8 first: much lighter to encode than VP9
// while the game is running, and every browser that records WebM plays it
export function videoType() {
  if (typeof MediaRecorder === 'undefined') return null;
  for (const t of ['video/webm;codecs=vp8', 'video/webm;codecs=vp9', 'video/webm', 'video/mp4;codecs=avc1', 'video/mp4']) if (MediaRecorder.isTypeSupported?.(t)) return t;
  return '';
}

// rec = createVideoRecorder({ toast, onSaved(meta) }); rec.start({ kind, canvas, thumb, onStop }); rec.stop()
export function createVideoRecorder({ toast, onSaved }) {
  let cur = null;
  const badge = document.createElement('button'); badge.type = 'button'; badge.id = 'recBadge'; badge.hidden = true; badge.title = 'Stop recording';
  badge.onclick = () => stop(); document.body.append(badge);
  const css = document.createElement('style');
  css.textContent = '#recBadge{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:8px;font:600 13px system-ui;color:#fff;background:rgba(20,0,0,.72);border:1px solid #ff4d4d;border-radius:999px;padding:6px 14px;cursor:pointer}#recBadge[hidden]{display:none}#recBadge::before{content:"";width:10px;height:10px;border-radius:50%;background:#ff3b30;animation:recblink 1s infinite}@keyframes recblink{50%{opacity:.25}}';
  document.head.append(css);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const secs = () => cur ? (performance.now() - cur.t0) / 1000 : 0;
  let tick = 0;
  function show() { if (!cur) { badge.hidden = true; return; } badge.hidden = false; badge.textContent = `REC ${fmt(secs())} · ${cur.kind === 'screen' ? 'Screen' : cur.kind === 'selfie' ? 'Selfie video' : 'Video'} · ■ Stop`; if (secs() >= MAX_SECS) stop(); }

  function start(opts) {
    const { kind, canvas, onStop, fps = 30 } = opts;   // (opts.thumb is read when it stops: it may arrive late)
    if (cur) { toast('Already recording.'); return false; }
    const type = videoType();
    if (type == null || !canvas?.captureStream) { toast('This device can\'t record video.'); return false; }
    let stream; try { stream = canvas.captureStream(fps); } catch { toast('This device can\'t record video.'); return false; }
    let mr; try { mr = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), videoBitsPerSecond: kind === 'screen' ? 4e6 : 2e6 }); } catch { toast('This device can\'t record video.'); return false; }
    const parts = [];
    mr.ondataavailable = e => { if (e.data?.size) parts.push(e.data); };
    cur = { kind, mr, t0: performance.now(), opts, onStop, type: mr.mimeType || type || 'video/webm' };
    mr.onstop = async () => {
      const c = cur; cur = null; show(); clearInterval(tick); stream.getTracks().forEach(t => t.stop()); c.onStop?.();
      const blob = new Blob(parts, { type: c.type }), len = Math.round(c.len);
      if (!blob.size) { toast('Nothing was recorded.'); return; }
      const meta = { id: 'v' + Date.now().toString(36), at: Date.now(), secs: len, kind: c.kind, thumb: c.opts.thumb || '', type: c.type, size: blob.size };
      try { await videoStore.put(meta.id, blob); onSaved?.(meta); toast(`🎬 ${c.kind === 'screen' ? 'Screen recording' : 'Video'} saved to Photos (${fmt(len)}).`); }
      catch { toast('Could not save the video: the phone is out of space.'); }
    };
    mr.start(1000);
    show(); tick = setInterval(show, 500);
    return true;
  }
  function stop() { if (!cur || cur.mr.state === 'inactive') return; cur.len = secs(); try { cur.mr.stop(); } catch { cur = null; show(); } }
  return { start, stop, get recording() { return !!cur; }, get kind() { return cur?.kind; }, get secs() { return secs(); }, fmt };
}
