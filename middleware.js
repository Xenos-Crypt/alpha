// THE FRONT DOOR: this game is a prototype for a few invited people, so Vercel asks for a password before it sends
// anything at all (pages, code, pictures, AI answers). The password is never in the code: it is the SITE_PASSWORD setting
// of the Vercel project. With no SITE_PASSWORD set the door is open. Changing the password signs everybody out.
// A browser that got in once remembers it for a year.
// Someone who played before has an offline copy that opens without asking, but then everything that comes from the site (the
// song, the AI, updates) is refused. So when that copy looks for its update, it is told to clear itself: the next time they
// open the game they get the door. Saves are not part of that copy and are not touched.
const COOKIE = 'cw_door', DAYS = 365;
const OPEN = new Set(['/confirm.html', '/reset-password.html', '/robots.txt']);   // (links in sign-up and password emails open in any browser)
export const config = { matcher: '/:path*' };

const LEAVE = `self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('another-world-offline-'))await caches.delete(k);await self.registration.unregister();})()));`;

const hex = async text => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const page = wrong => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Cedal World</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07111b;color:#eef3f7;font:16px system-ui}form{width:min(320px,calc(100vw - 48px))}h1{margin:0 0 6px;font-size:28px}p{margin:0 0 16px;color:#a9bccd}input,button{box-sizing:border-box;width:100%;min-height:46px;border-radius:10px;font:inherit;padding:0 14px}input{background:#10202f;color:#fff;border:1px solid #38536b}button{margin-top:10px;border:0;background:#8fe3cf;color:#07111b;font-weight:700;cursor:pointer}.no{color:#ffb4a8}</style>
<form method="post"><h1>Cedal World</h1><p>This is a private prototype. Enter the password you were given.</p><input type="password" name="password" aria-label="Password" autocomplete="current-password" autofocus required>${wrong ? '<p class="no" role="alert" style="margin:10px 0 0">That is not the password.</p>' : ''}<button>Enter</button></form></html>`;

export default async function door(request) {
  const password = (process.env.SITE_PASSWORD || '').trim(); if (!password) return;   // (returning nothing lets the request through)
  const url = new URL(request.url); if (OPEN.has(url.pathname)) return;
  const key = await hex('cedal-world-door:' + password), sent = /(?:^|;\s*)cw_door=([0-9a-f]+)/.exec(request.headers.get('cookie') || '')?.[1] || '';
  if (same(sent, key)) return;
  if (url.pathname === '/service-worker.js') return new Response(LEAVE, { headers: { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' } });
  const html = (status, wrong) => new Response(page(wrong), { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' } });
  if (request.method === 'POST' && !url.pathname.startsWith('/api/') && /x-www-form-urlencoded/.test(request.headers.get('content-type') || '')) {
    const given = String((await request.formData()).get('password') || '').trim();
    if (!same(await hex('cedal-world-door:' + given), key)) { await new Promise(r => setTimeout(r, 1200)); return html(401, true); }   // (slow, so guessing is slow)
    return new Response(null, { status: 303, headers: { location: url.pathname.replace(/^[\/\\]+/, '/') + url.search, 'cache-control': 'no-store', 'set-cookie': `${COOKIE}=${key}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax` } });
  }
  if ((request.headers.get('accept') || '').includes('text/html')) return html(401, false);
  return new Response('Private prototype', { status: 401, headers: { 'cache-control': 'no-store' } });
}
