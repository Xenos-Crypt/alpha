// THE RADIO STATIONS' SONGS: written by the game as it plays them, so they are ours and never run out. Nothing here is taken
// from a real song. Each station has a style (speed, scale, chords, drums); each song is a seed. The same seed always gives
// the same song. This file only writes the notes (numbers, no sound), so it can be tested; radio.js plays them.
export const STATIONS = [
  { id: 'lane', name: 'Lane FM', icon: '🥁', about: 'Something to move to', bpm: [104, 114], root: [55, 57, 60], scale: [0, 2, 4, 5, 7, 9, 11], chords: [[0, 3, 4, 3], [0, 5, 3, 4], [3, 4, 0, 0]], kit: { kick: 'x..x..x...x.x...', snare: '...x..x....x..x.', hat: 'x.xxx.xxx.xxx.xx' }, bass: 'x..x..x...x...x.', chord: '..x...x...x..x..', lead: 'pluck', pad: 'keys', busy: .62 },
  { id: 'night', name: 'Night Drive', icon: '🌃', about: 'For empty roads', bpm: [96, 108], root: [50, 52, 53], scale: [0, 2, 3, 5, 7, 8, 10], chords: [[0, 5, 2, 6], [0, 3, 5, 4], [5, 6, 0, 0]], kit: { kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.' }, bass: 'x.x.x.x.x.x.x.x.', chord: 'x...............', lead: 'synth', pad: 'pad', busy: .42 },
  { id: 'rain', name: 'Slow Rain', icon: '🌧️', about: 'Thinking, studying, looking out of windows', bpm: [70, 80], root: [53, 56, 58], scale: [0, 2, 4, 5, 7, 9, 11], chords: [[1, 4, 0, 5], [3, 2, 1, 0], [5, 1, 4, 0]], kit: { kick: 'x.....x...x.....', snare: '....x.......x..x', hat: 'x.x.x.x.x.x.x.x.' }, bass: 'x.....x...x.....', chord: 'x.....x.........', lead: 'keys', pad: 'keys', busy: .34, seventh: true, swing: .14 },
  { id: 'dawn', name: 'Dawn', icon: '🌅', about: 'A piano, and not much else', bpm: [62, 72], root: [57, 60, 62], scale: [0, 2, 4, 5, 7, 9, 11], chords: [[0, 4, 5, 3], [5, 3, 0, 4], [0, 2, 3, 4]], kit: {}, bass: 'x.......x.......', chord: 'x..x..x..x..x.x.', lead: 'piano', pad: 'piano', busy: .36, roll: true },
];
export const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const pick = (r, a) => a[Math.floor(r() * a.length)];
const TITLES = [['Tin Roof', 'Second Bell', 'Number Eight', 'Warm Side of the Glass', 'South Gate', 'Half Past Rain', 'Borrowed Coat', 'Ferris Lights', 'Twelve Gold', 'Long Way Home', 'Paper Moon Road', 'Salt on the Window', 'Last Tram', 'Nobody Asked', 'Blue Hour', 'Kite Weather'], ['', '', '', ' (part two)', ', again', ' at Night', ' in Winter']];

export const FORM = ['intro', 'verse', 'verse', 'chorus', 'verse', 'chorus', 'chorus', 'outro'], SECTION = 4;   // sections of four bars
export const BARS = FORM.length * SECTION;
// one song: { title, bpm, root, bar(n) -> [{ step 0-15 (of a bar), inst, midi, len (steps), vel }] }
export function writeSong(station, seed) {
  const S = typeof station === 'string' ? STATIONS.find(s => s.id === station) : station, r = rng(seed * 7919 + S.id.length * 104729 + S.id.charCodeAt(0));
  const bpm = Math.round(S.bpm[0] + r() * (S.bpm[1] - S.bpm[0])), root = pick(r, S.root), verse = pick(r, S.chords); let chorus = pick(r, S.chords); if (chorus === verse) chorus = S.chords[(S.chords.indexOf(verse) + 1) % S.chords.length];
  const note = (deg, oct = 0) => root + 12 * (oct + Math.floor(deg / 7)) + S.scale[((deg % 7) + 7) % 7];
  const low = deg => { let m = note(deg, -3); while (m < 31) m += 12; return m; };   // (as low as a small speaker can still play)
  // a tune: a two-bar idea, said again a little differently, then answered. Strong beats land on the chord, the rest walk between.
  function tune(prog, high) {
    const idea = []; for (let bar = 0; bar < 2; bar++) for (let s = 0; s < 16; s += 2) if (s === 0 ? r() < .85 : r() < S.busy * (s % 8 === 0 ? 1.3 : s % 4 === 0 ? 1 : .7)) idea.push({ bar, s, jump: pick(r, [0, 0, 1, 1, -1, 2, -2]), tone: pick(r, [0, 2, 4]) });
    const bars = [[], [], [], []]; let at = (high ? 7 : 4);
    for (let half = 0; half < 2; half++) for (const n of idea) {
      const b = half * 2 + n.bar, chord = prog[b % prog.length]; if (half && n.bar === 1 && n.s > 8) continue;   // (it breathes at the end)
      const lo = high ? 4 : 1, hi = high ? 13 : 10, want = chord + n.tone;
      if (n.s % 8 === 0) at = [want - 7, want, want + 7, want + 14].filter(x => x >= lo && x <= hi).sort((x, y) => Math.abs(x - at) - Math.abs(y - at))[0]; else at = Math.max(lo, Math.min(hi, at + n.jump));
      bars[b].push({ step: n.s, deg: at });
    }
    for (const b of bars) b.forEach((n, i) => { n.len = Math.min(8, (b[i + 1]?.step ?? 16) - n.step); });
    return bars;
  }
  const tunes = { verse: tune(verse, false), chorus: tune(chorus, true) };
  const hits = (pattern, f) => { for (let i = 0; i < 16; i++) if (pattern?.[i] === 'x') f(i); };
  function bar(n) {
    const sec = FORM[Math.floor(n / SECTION)], k = n % SECTION, big = sec === 'chorus', prog = big ? chorus : verse, deg = prog[k % prog.length], out = [], R = rng(seed * 31 + n);
    const tones = S.seventh ? [0, 2, 4, 6] : [0, 2, 4], full = sec !== 'intro' && sec !== 'outro';
    if (S.roll) hits(S.chord, i => out.push({ step: i, inst: S.pad, midi: note(deg + [0, 4, 7, 9, 7, 4][(i / 2 | 0) % 6], -1), len: 4, vel: .34 + R() * .1 }));
    else hits(S.chord, i => { for (const t of tones) out.push({ step: i, inst: S.pad, midi: note(deg + t, deg > 3 ? -1 : 0), len: S.pad === 'pad' ? 16 : 3, vel: full ? .3 : .22 }); });
    if (n >= 2) hits(S.bass, i => out.push({ step: i, inst: 'bass', midi: low(deg) + (i % 8 === 6 && R() < .4 ? 12 : 0), len: 2, vel: i ? .55 : .7 }));
    if (full || k > 1 && sec === 'intro') for (const d of ['kick', 'snare', 'hat']) hits(S.kit[d], i => { if (d !== 'hat' || R() < .93) out.push({ step: i, inst: d, midi: 0, len: 1, vel: d === 'hat' ? .25 + (i % 4 === 0 ? .15 : 0) : .7 }); });
    if (S.kit.snare && k === SECTION - 1 && full) for (const i of [13, 14, 15]) if (R() < .6) out.push({ step: i, inst: 'snare', midi: 0, len: 1, vel: .35 + (i - 12) * .08 });
    if (sec !== 'intro') for (const t of tunes[big ? 'chorus' : 'verse'][k]) { if (sec === 'outro' && k > 1) break; out.push({ step: t.step, inst: S.lead, midi: note(t.deg, 1), len: t.len, vel: big ? .62 : .5 }); }
    return out.sort((a, b) => a.step - b.step);
  }
  return { title: pick(r, TITLES[0]) + pick(r, TITLES[1]), bpm, root, swing: S.swing || 0, bar, station: S.id };
}
