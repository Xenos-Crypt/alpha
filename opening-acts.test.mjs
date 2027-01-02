// The opening film: its pages cut into subtitles (system.js) and the staging of each page (opening-acts.js).
// (The words below are made up: the story's own never go in this repo.)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { subtitles } from './system.js';
import { createOpeningActs, messagesOn, systemLines } from './opening-acts.js';

const squash = t => t.replace(/\s+/g, ' ').trim();
const ctx = { scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(), makeTex: () => new THREE.Texture(), kit: () => null, loadKit: () => new Promise(() => {}),
  home: { x: 0, minX: -5, minZ: 0 }, homeY: 0, spots: { tobedroom: [] }, glassX: 1 };

test('a page is cut into subtitles without losing a word, whole sentences, never across a paragraph', () => {
  const page = 'One short line. Another one.\n\n' + 'This sentence is here to be long enough to matter a little. '.repeat(6) + '“Quoted,” she says. “No!” … And an end without a stop\n\n[ A line. ]\n[ Another line. ]';
  const s = subtitles(page);
  assert.equal(squash(s.join(' ')), squash(page));
  assert.equal(s[0], 'One short line. Another one.');
  assert.equal(s.at(-1), '[ A line. ]\n[ Another line. ]', "the System's lines stay together");
  assert.ok(s.every(l => l.length <= 170));
  const long = 'word '.repeat(60).trim() + '.';
  assert.deepEqual(subtitles(long), [long], 'a sentence is never cut');
  assert.deepEqual(subtitles(''), ['']);
  assert.deepEqual(subtitles('...'), ['...']);
});

test("the phone finds its messages on the page, and the System's window its lines", () => {
  assert.deepEqual(messagesOn('Some words first.\n\nThe baker: “Your bread is ready.”\n\nA friend: “Call me. Soon.”\n\nAnd one from Sam: “Hi.”'), [['Baker', 'Your bread is ready.'], ['Friend', 'Call me. Soon.'], ['Sam', 'Hi.']]);
  assert.deepEqual(messagesOn('Nothing like that here.'), []);
  assert.deepEqual(systemLines('Words.\n\n[ One. ]\n[ Two\nthree. ]'), ['[ One. ]', '[ Two three. ]']);
});

test('every acted page starts at its beginning and its shots come in order, each with a picture to show', () => {
  const script = createOpeningActs(ctx).script();
  for (const [key, pages] of Object.entries(script)) pages.forEach((p, i) => {
    const at = `${key} page ${i}`;
    assert.equal(p.shots[0].from, 0, at);
    p.shots.forEach((s, k) => {
      assert.ok(s.from < 1 && (!k || s.from > p.shots[k - 1].from), `${at} shot ${k} out of order`);
      assert.ok(['home', 'hall', 'office', 'snow', 'street'].includes(s.set), `${at} shot ${k}: no such set`);
      assert.equal(typeof s.play, 'function');
      assert.ok(s.cam === 'phone' || (s.cam.length === 2 && s.cam.every(c => c[0].isVector3 && (c[1].isVector3 || typeof c[1] === 'function') && c[2] > 10 && c[2] < 75)), `${at} shot ${k}: camera`);
      if (s.set === 'hall') assert.equal(s.light?.length, 2, `${at} shot ${k}: the corridor's lamp`);
    });
  });
});

test('with no cast the film is left to the plain camera marks', async () => {
  const acts = createOpeningActs(ctx);
  assert.equal(await acts.prepare(5), false);
  assert.equal(acts.play('ch1.start', 0, { text: 'x', seconds: 3 }), 0);
  assert.equal(acts.play('no.such.page', 7, {}), 0);
  assert.equal(acts.acting(), false);
  acts.beat(0, 1); acts.end();
});
