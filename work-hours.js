// WORK HOURS: when each job is worked, and the rota that shares the shifts out.
//
// Every job follows the pattern of the place it's done at, as in a real town:
//   offices, councils      Monday to Friday, 09:00-17:00
//   courts                 sit Monday to Friday, 10:00-16:00 (judges work 09:00-17:00)
//   schools                teachers 08:00-16:00, pupils 08:45-15:15, Monday to Friday
//   the supermarket        open 07:00 till midnight every day: an early and a late shift
//   restaurants and pubs   open 11:00 till 01:00 every day: a day and an evening shift
//   hospitals, police, the power station, factories, the army: never close, covered round the clock
//     by rota (three 8-hour shifts, or two 12-hour ones for nurses, doctors and plant operators)
//   buses, street cleaning early, late (and a last bus), every day
//   building, trades       Monday to Friday, early starts
// A place that is open more days than one person works (5 days of 7, or 4 long 12-hour days) shares
// the days out: each worker has a fixed run of days, starting on a different day of the week, so
// there is always somebody on. Each worker keeps one shift (by their ID) for good.
// Days: 0 Monday ... 6 Sunday (as in neighbours.js). Hours are on the 24-hour clock; a shift whose end
// is before its start runs past midnight (started the day before, if it's after midnight now).

const WEEK = [0, 1, 2, 3, 4, 5, 6], WEEKDAYS = [0, 1, 2, 3, 4], MON_SAT = [0, 1, 2, 3, 4, 5];
const ROUND_THE_CLOCK_8 = [[6, 14], [14, 22], [22, 6]], ROUND_THE_CLOCK_12 = [[7, 19], [19, 7]];

// open: when the place itself is open ([from, to], or 'always'); shifts: the shifts it is staffed by;
// days: the days it is open; perWeek: how many of those days one person works
export const PATTERNS = {
  office:     { name: 'an office', open: [9, 17], days: WEEKDAYS, shifts: [[9, 17]] },
  council:    { name: 'the council', open: [9, 17], days: WEEKDAYS, shifts: [[9, 17]] },
  court:      { name: 'the courts', open: [10, 16], days: WEEKDAYS, shifts: [[9, 17]] },   // sits 10-16; judges read the papers either side
  school:     { name: 'the school', open: [8, 16], days: WEEKDAYS, shifts: [[8, 16]] },
  pupil:      { name: 'school', open: [8.75, 15.25], days: WEEKDAYS, shifts: [[8.75, 15.25]] },
  supermarket:{ name: 'the supermarket', open: [7, 24], days: WEEK, perWeek: 5, shifts: [[6.5, 15.5], [15, 24]] },
  market:     { name: 'the market', open: [8, 17.5], days: MON_SAT, perWeek: 5, shifts: [[8, 17.5]] },
  kitchen:    { name: 'the restaurant', open: [11, 1], days: WEEK, perWeek: 5, shifts: [[10, 18], [17, 1]] },
  hospital:   { name: 'the hospital', open: 'always', days: WEEK, perWeek: 4, shifts: ROUND_THE_CLOCK_12 },
  police:     { name: 'the police', open: 'always', days: WEEK, perWeek: 5, shifts: ROUND_THE_CLOCK_8 },
  plant:      { name: 'the power station', open: 'always', days: WEEK, perWeek: 4, shifts: ROUND_THE_CLOCK_12 },
  factory:    { name: 'the factory', open: 'always', days: WEEK, perWeek: 5, shifts: ROUND_THE_CLOCK_8 },
  army:       { name: 'the base', open: 'always', days: WEEK, perWeek: 5, shifts: ROUND_THE_CLOCK_8 },
  airport:    { name: 'the airport', open: [5, 23.5], days: WEEK, perWeek: 4, shifts: [[5, 14], [14, 23.5]] },
  buses:      { name: 'the buses', open: [5, 1], days: WEEK, perWeek: 5, shifts: [[5, 13], [13, 21], [17, 1]] },
  cleansing:  { name: 'street cleaning', open: [5, 21], days: WEEK, perWeek: 5, shifts: [[5, 13], [13, 21]] },
  bins:       { name: 'the bin rounds', open: [6, 14], days: WEEKDAYS, shifts: [[6, 14]] },
  recycling:  { name: 'the recycling centre', open: [6, 22], days: MON_SAT, perWeek: 5, shifts: [[6, 14], [14, 22]] },
  site:       { name: 'the building site', open: [7.5, 16.5], days: WEEKDAYS, shifts: [[7.5, 16.5]] },
  trades:     { name: 'call-outs', open: [8, 17], days: WEEKDAYS, shifts: [[8, 17]] },
  garage:     { name: 'the garage', open: [8, 17.5], days: MON_SAT, perWeek: 5, shifts: [[8, 17.5]] },
  farm:       { name: 'the farm', open: [5.5, 18], days: WEEK, perWeek: 5, shifts: [[5.5, 14], [10, 18]] },
  mine:       { name: 'the mine', open: [6, 22], days: MON_SAT, perWeek: 5, shifts: [[6, 14], [14, 22]] },
  outdoors:   { name: 'the forest', open: [7, 15], days: WEEKDAYS, shifts: [[7, 15]] },
  attraction: { name: 'the attractions', open: [9.5, 18], days: WEEK, perWeek: 5, shifts: [[9.5, 18]] },
  zoo:        { name: 'the zoo', open: [7.5, 17], days: WEEK, perWeek: 5, shifts: [[7.5, 17]] },
  parks:      { name: 'the parks', open: [7, 23], days: WEEK, perWeek: 5, shifts: [[7, 15], [15, 23]] },
  studio:     { name: 'the studio', open: [10, 18], days: MON_SAT, perWeek: 5, shifts: [[10, 18]] },
};

// every job in society.js -> the pattern of where it's done (no entry: no paid hours, e.g. retired)
export const JOB_PATTERN = {
  'Street cleaner': 'cleansing', 'Shop worker': 'supermarket', 'Office worker': 'office', Teacher: 'school', Nurse: 'hospital', Doctor: 'hospital',
  'Police officer': 'police', Builder: 'site', 'Bus driver': 'buses', Chef: 'kitchen', Mechanic: 'garage', Engineer: 'office', Journalist: 'office',
  'Shop owner': 'market', Student: 'pupil', Child: 'pupil', Farmer: 'farm', Miner: 'mine', Forester: 'outdoors', 'Power plant operator': 'plant',
  Electrician: 'trades', Plumber: 'trades', 'Factory worker': 'factory', 'Car engineer': 'office', Architect: 'office', 'Software developer': 'office',
  'AI researcher': 'office', Scientist: 'office', Chemist: 'office', Archaeologist: 'outdoors', Banker: 'office', Lawyer: 'office', 'Tour guide': 'attraction',
  Zookeeper: 'zoo', Judge: 'court', 'Bin collector': 'bins', 'Recycling worker': 'recycling', Ranger: 'parks', Pilot: 'airport', Soldier: 'army', Artist: 'studio',
  Inspector: 'council',
};
const UNPAID = new Set(['Retired', 'Unemployed']);
export const patternOf = job => UNPAID.has(job) ? null : PATTERNS[JOB_PATTERN[job] || 'office'];

// one worker's place on the rota: their shift and the run of days they work (fixed by their ID)
export function rotaOf(job, id) {
  const p = patternOf(job); if (!p) return null;
  const n = p.shifts.length, shift = p.shifts[id % n], per = Math.min(p.perWeek ?? p.days.length, p.days.length);
  const from = Math.floor(id / n) % p.days.length, days = [];
  if (per === p.days.length) days.push(...p.days);   // works every day the place is open
  else for (let i = 0; i < per; i++) days.push(p.days[(from + i) % p.days.length]);
  return { pattern: p, shift, days };
}
const within = (h, [a, b]) => b > a ? h >= a && h < b : h >= a || h < b;   // b <= a: past midnight
const overnight = ([a, b]) => b <= a && b !== 24;
// is this worker on shift at this hour of this day?
export function atWork(job, id, hour, day) {
  const R = rotaOf(job, id); if (!R) return false;
  const [a, b] = R.shift;
  if (!overnight(R.shift)) return R.days.includes(day) && hour >= a && hour < b;
  return (R.days.includes(day) && hour >= a) || (R.days.includes((day + 6) % 7) && hour < b);
}
// is the place open? ('always', or within its hours on one of its days; past midnight counts for the day before)
export function isOpen(pattern, hour, day) {
  const p = typeof pattern === 'string' ? PATTERNS[pattern] : pattern; if (!p) return false;
  if (p.open === 'always') return true;
  const [a, b] = p.open;
  if (b > a) return p.days.includes(day) && hour >= a && hour < b;
  return (p.days.includes(day) && hour >= a) || (p.days.includes((day + 6) % 7) && hour < b);
}
// when this person sleeps: the usual night, unless their shift runs late or overnight; then the 8 hours after it ends
export function asleep(job, id, hour) {
  const R = rotaOf(job, id), [a, b] = R?.shift || [9, 17];
  const end = b % 24;
  if (R && (overnight(R.shift) || end === 0 || end >= 21)) return within(hour, [(end + 1) % 24, (end + 9) % 24]);
  if (R && a < 6) return within(hour, [(a + 15) % 24, a]);   // early starts: early nights
  return hour < 6 || hour >= 22;
}

const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hhmm = t => `${String(Math.floor(t) % 24).padStart(2, '0')}:${String(Math.round(t % 1 * 60)).padStart(2, '0')}`;
// how a resident describes their hours, e.g. "nights, 22:00 to 06:00, Thursday to Monday"
export function rotaText(job, id) {
  const R = rotaOf(job, id); if (!R) return '';
  const [a, b] = R.shift, n = R.pattern.shifts.length;
  const kind = overnight(R.shift) && a >= 19 ? 'nights' : n > 1 && (b - a + 24) % 24 >= 11 ? 'days' : n > 1 && a >= 12 ? 'lates' : n > 1 && a < 9 ? 'earlies' : '';
  // told in calendar order, starting where a run of days in a row starts (it may wrap past Sunday: "Saturday to Wednesday")
  const S = [...R.days].sort((x, y) => x - y), k = Math.max(0, S.findIndex((d, i) => S[(i + S.length - 1) % S.length] !== (d + 6) % 7));
  const D = [...S.slice(k), ...S.slice(0, k)], run = D.every((d, i) => !i || d === (D[i - 1] + 1) % 7);
  const days = D.length === 7 ? 'every day' : D.length === 1 ? DAY[D[0]] : run ? `${DAY[D[0]]} to ${DAY[D.at(-1)]}` : `${D.slice(0, -1).map(d => DAY[d]).join(', ')} and ${DAY[D.at(-1)]}`;
  return `${kind ? kind + ', ' : ''}${hhmm(a)} to ${hhmm(b)}, ${days}`;
}

// hours in one worker's week. Pay is per hour worked, scaled so a full week on any rota earns what the old
// all-week 08:00-17:00 day (63 hours) did: the economy keeps its balance, the hours just become real.
export const OLD_WEEK_HOURS = 63;
export function weeklyHours(job, id = 0) {
  const R = rotaOf(job, id); if (!R) return 0;
  const [a, b] = R.shift; return R.days.length * ((b - a + 24) % 24 || 24);
}
