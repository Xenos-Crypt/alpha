// Number plates (number-plates.js): the world ID split for the plate, and which vehicles carry one
import test from 'node:test';
import assert from 'node:assert/strict';
import { plateLines, PLATED } from './number-plates.js';
test('the plate shows the whole ID: the serial big, the rest above it', () => {
  assert.deepEqual(plateLines('VEH-CAR-STL.RUB-RES-1RLHXM'), ['VEH-CAR-STL.RUB-RES', '1RLHXM']);
  assert.deepEqual(plateLines('VEH-POL-STL-GOV-00A1B2'), ['VEH-POL-STL-GOV', '00A1B2']);
});
test('road vehicles have plates; boats, planes, helicopters, bicycles and tanks do not', () => {
  for (const k of ['CAR', 'POL', 'AMB', 'BUS', 'MOT']) assert.ok(PLATED.has(k), k);
  for (const k of ['BOT', 'PLN', 'HEL', 'BIK', 'TNK', 'TRN', 'TRM']) assert.ok(!PLATED.has(k), k);
});
