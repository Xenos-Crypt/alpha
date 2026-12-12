import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PATTERNS, JOB_PATTERN, patternOf, rotaOf, atWork, isOpen, asleep, rotaText, weeklyHours } from './work-hours.js';

const jobs = [...readFileSync(new URL('./society.js', import.meta.url), 'utf8').match(/const JOBS = (\[[\s\S]*?\]\]);/)[1].matchAll(/\['([^']+)',/g)].map(m => m[1]);
const HOURS = Array.from({ length: 48 }, (_, i) => i / 2);   // every half hour

test('every job in society.js has hours (or is unpaid)', () => {
  assert.ok(jobs.length > 40);
  for (const j of jobs) if (!['Retired', 'Unemployed'].includes(j)) assert.ok(JOB_PATTERN[j], `${j} has no work pattern`);
  assert.equal(patternOf('Retired'), null);
  assert.equal(patternOf('Unemployed'), null);
});

test('the rota always has somebody on while a place is open', () => {
  for (const [key, p] of Object.entries(PATTERNS)) {
    const staff = p.shifts.length * p.days.length;   // the smallest team that fills every shift on every day
    const job = Object.keys(JOB_PATTERN).find(j => JOB_PATTERN[j] === key);
    for (let day = 0; day < 7; day++) for (const h of HOURS) {
      if (!isOpen(p, h, day)) continue;
      const someone = Array.from({ length: staff }, (_, id) => id).some(id => atWork(job, id, h, day));
      assert.ok(someone, `${key}: open but nobody on at ${h}:00 on day ${day}`);
    }
  }
});

test('places that never close are staffed every hour of every day', () => {
  for (const key of ['hospital', 'police', 'plant', 'factory', 'army']) {
    const p = PATTERNS[key], job = Object.keys(JOB_PATTERN).find(j => JOB_PATTERN[j] === key), staff = p.shifts.length * p.days.length;
    for (let day = 0; day < 7; day++) for (const h of HOURS) assert.ok([...Array(staff).keys()].some(id => atWork(job, id, h, day)), `${key} empty at ${h} on ${day}`);
  }
});

test('a night shift that starts on Sunday ends on Monday morning', () => {
  const id = [...Array(20).keys()].find(i => rotaOf('Police officer', i).shift[0] === 22 && rotaOf('Police officer', i).days.includes(6) && !rotaOf('Police officer', i).days.includes(0));
  assert.ok(id != null);
  assert.ok(atWork('Police officer', id, 23, 6));
  assert.ok(atWork('Police officer', id, 3, 0));
  assert.ok(!atWork('Police officer', id, 23, 0));
});

test('sensible weeks: nobody works more than 12.5 hours a shift or 50 hours a week, and nobody is asleep on shift', () => {
  for (const j of jobs) for (let id = 0; id < 30; id++) {
    const R = rotaOf(j, id); if (!R) continue;
    const [a, b] = R.shift, len = (b - a + 24) % 24 || 24;
    assert.ok(len <= 12.5, `${j} shift ${a}-${b}`);
    const w = weeklyHours(j, id); assert.ok(w <= 50 && w >= (j === 'Student' || j === 'Child' ? 30 : 34), `${j} ${w} h/week`);
    for (let day = 0; day < 7; day++) for (const h of HOURS) if (atWork(j, id, h, day)) assert.ok(!asleep(j, id, h), `${j} #${id} asleep on shift at ${h}`);
    let sleep = 0; for (const h of HOURS) if (asleep(j, id, h)) sleep += .5; assert.ok(sleep >= 7 && sleep <= 9, `${j} #${id} sleeps ${sleep} h`);
  }
});

test('what a resident says about their hours names only days the place is open', () => {
  const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  for (const j of jobs) for (let id = 0; id < 30; id++) {
    const t = rotaText(j, id), R = rotaOf(j, id); if (!R) { assert.equal(t, ''); continue; }
    assert.match(t, /^(nights, |days, |lates, |earlies, )?\d\d:\d\d to \d\d:\d\d, /);
    if (/ to [A-Z]/.test(t.split(', ').at(-1))) { const [from, to] = t.split(', ').at(-1).split(' to ').map(d => DAY.indexOf(d)); for (let d = from; d !== (to + 1) % 7; d = (d + 1) % 7) assert.ok(R.days.includes(d), `${j}: "${t}" includes closed ${DAY[d]}`); }
  }
  assert.equal(rotaText('Office worker', 3), '09:00 to 17:00, Monday to Friday');
  assert.equal(rotaText('Nurse', 0), 'days, 07:00 to 19:00, Monday to Thursday');
  assert.equal(rotaText('Nurse', 7), 'nights, 19:00 to 07:00, Thursday to Sunday');
});
