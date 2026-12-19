import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
test('the site fits the free plan: at most 12 server functions, the password page included', () => {
  const skip = new Set(readFileSync('.vercelignore', 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')));
  const fns = readdirSync('api').filter(f => f.endsWith('.js') && !f.startsWith('_') && !skip.has('api/' + f));
  assert.ok(fns.length + (existsSync('middleware.js') ? 1 : 0) <= 12, fns.join(', '));
});
