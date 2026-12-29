// Pressing E reaches what is in front of you, never through a wall. Before, the reach was a plain circle, so a
// mansion's "Start a film" (estate.js, 0.75 m from the cinema's side wall) worked from the games room next door, and
// the intercity train could be boarded from beyond the platform's outer railing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { wallBetween } from './reach.js';

const box = (minX, maxX, minZ, maxZ, extra = {}) => ({ minX, maxX, minZ, maxZ, ...extra });
const around = list => () => list;
const P = (x, z, y = 0) => ({ x, y, z });

test('the cinema wall: the film starts from the cinema, not from the games room through the wall', () => {
  const wall = box(15.85, 16.15, -5, 16);              // cinema | games room, like estate.js's wallX
  const film = P(15.1, 0);                             // the "Start a film" spot, 0.75 m inside the cinema
  assert.equal(wallBetween(P(16.6, -1.4), film, around([wall])), true);   // in the games room
  assert.equal(wallBetween(P(14, 0), film, around([wall])), false);       // in the cinema
});

test('what the thing stands in is what you reach for: a counter, a door leaf, a kiosk', () => {
  const counter = box(-1, 1, -0.3, 0.3);
  assert.equal(wallBetween(P(0, -1.5), P(0, 0.1), around([counter])), false);   // the till on the counter, from the customer's side
  const leaf = box(-1, 1, -0.12, 0.12);
  assert.equal(wallBetween(P(0, 1.5), P(0, 0), around([leaf])), false);         // a door, from either side
  assert.equal(wallBetween(P(0, -1.5), P(0, 0), around([leaf])), false);
});

test('posts and trunks you reach round; walls on another storey are not in the way', () => {
  assert.equal(wallBetween(P(0, -2), P(0, 2), around([{ circleRadius: 0.3, circleX: 0, circleZ: 0, minX: -0.3, maxX: 0.3, minZ: -0.3, maxZ: 0.3 }])), false);
  const upstairs = box(-2, 2, -0.1, 0.1, { baseYAt: () => 6 });
  assert.equal(wallBetween(P(0, -1.5), P(0, 1.5), around([upstairs])), false);        // you on the ground floor
  assert.equal(wallBetween(P(0, -1.5, 6), P(0, 1.5, 6), around([upstairs])), true);   // you up there
});

test('grazing a wall end is not going through it', () => {
  const wall = box(-3, 0, -0.1, 0.1);
  assert.equal(wallBetween(P(0.5, -1), P(0.5, 1), around([wall])), false);
  assert.equal(wallBetween(P(-0.5, -1), P(-0.5, 1), around([wall])), true);
});
