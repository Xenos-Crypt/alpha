import test from 'node:test';
import assert from 'node:assert/strict';
import door from './middleware.js';
const get = (path, o = {}) => door(new Request('https://game.test' + path, { headers: { accept: 'text/html', ...o.headers }, ...o }));
const post = (password, path = '/?a=1') => door(new Request('https://game.test' + path, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ password }) }));
test('with no password set the door is open', async () => { delete process.env.SITE_PASSWORD; assert.equal(await get('/'), undefined); });
test('with one set: nothing gets out without it, and the right one lets you in', async () => {
  process.env.SITE_PASSWORD = 'blue wolf 42';
  for (const p of ['/', '/index.html', '/dist/bundle.js', '/api/atlas', '/LAWGIVER.md']) assert.equal((await get(p)).status, 401, p);
  assert.equal((await get('/dist/bundle.js', { headers: { accept: '*/*' } })).status, 401);
  const sw = await get('/service-worker.js'); assert.equal(sw.status, 200); const code = await sw.text(); assert.match(code, /unregister\(\)/); assert.doesNotMatch(code, /localStorage|indexedDB/, 'saves are never touched'); new Function(code);
  assert.equal(await get('/confirm.html'), undefined); assert.equal(await get('/reset-password.html'), undefined);
  assert.equal((await post('wrong')).status, 401);
  const ok = await post(' blue wolf 42 '); assert.equal(ok.status, 303); assert.equal(ok.headers.get('location'), '/?a=1');
  assert.equal((await post('blue wolf 42', '//evil.test/x')).headers.get('location'), '/evil.test/x', 'never sends you to another site');
  const cookie = ok.headers.get('set-cookie'); assert.match(cookie, /HttpOnly; Secure/); assert.ok(!cookie.includes('wolf'));
  const c = { headers: { cookie: 'x=1; ' + cookie.split(';')[0] } }; assert.equal(await get('/', c), undefined); assert.equal(await get('/service-worker.js', c), undefined, 'with the password: the real one'); assert.equal(await get('/api/atlas', c), undefined);
  process.env.SITE_PASSWORD = 'changed'; assert.equal((await get('/', c)).status, 401, 'a new password signs everybody out'); delete process.env.SITE_PASSWORD;
});
