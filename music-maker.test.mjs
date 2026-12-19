import test from 'node:test';
import assert from 'node:assert/strict';
import { STATIONS, BARS, writeSong } from './music-maker.js';
const all = (st, seed) => { const s = writeSong(st, seed); return Array.from({ length: BARS }, (_, i) => s.bar(i)); };
test('the same seed is the same song, and other seeds are other songs', () => { for (const s of STATIONS) { assert.deepEqual(all(s.id, 5), all(s.id, 5)); const seen = new Set(Array.from({ length: 30 }, (_, i) => JSON.stringify(all(s.id, i)))); assert.equal(seen.size, 30); } });
test('every note can be played, is in tune, and the tune lands on the chord', () => {
  for (const s of STATIONS) for (let seed = 1; seed < 25; seed++) { const song = writeSong(s.id, seed); assert.ok(song.title && song.bpm >= s.bpm[0] && song.bpm <= s.bpm[1]);
    for (const bar of all(s.id, seed)) { assert.ok(bar.length); for (const n of bar) { assert.ok(n.step >= 0 && n.step < 16 && n.len > 0 && n.vel > 0 && n.vel < 1); if (n.midi) { assert.ok(n.midi >= 24 && n.midi <= 100, s.id + ' ' + n.midi); assert.ok(s.scale.includes(((n.midi - song.root) % 12 + 12) % 12), 'in the scale'); } }
      const pads = new Set(bar.filter(n => n.inst === s.pad && n.inst !== s.lead).map(n => n.midi % 12)), first = bar.find(n => n.inst === s.lead && n.step === 0); if (first && pads.size) assert.ok(pads.has(first.midi % 12), s.id + ': the first beat fits the chord'); } }
});
