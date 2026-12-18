import test from 'node:test';
import assert from 'node:assert/strict';
import { wages, survivesAlone, PAY, PAY_LATER, CREW, YOU, FRIEND, TAKEN } from './shield-job.js';

test('pay: half unless someone backs you up, nothing if you hit him', () => {
  assert.equal(wages(PAY, 'take', true), 20);
  assert.equal(wages(PAY, 'argue', true), 40);
  assert.equal(wages(PAY, 'argue', false), 20);
  assert.equal(wages(PAY, 'hit', true), 0);
  assert.equal(wages(PAY_LATER, 'argue', true), 60);
});
test('left alone with the wolves, he makes it only if he was not badly hurt', () => { assert.ok(survivesAlone(51)); assert.ok(!survivesAlone(50)); });
test('everyone in the column has their own number', () => { assert.equal(new Set([YOU, FRIEND, TAKEN]).size, 3); for (const n of [YOU, FRIEND, TAKEN]) assert.ok(n >= 1 && n <= CREW); });
