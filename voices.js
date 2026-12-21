// WHO SOUNDS LIKE WHAT: a man speaks with a man's voice, a woman with a woman's. The device's own voices are used (the browser's
// speech), so which ones there are differs from one phone or computer to the next. Their names say which they are; where the
// device has none of the right kind, the pitch does what it can (lower for a man, higher for a woman).
// Each person keeps one voice: the same name always picks the same voice and pitch.
const FEMALE = /female|woman|samantha|victoria|karen|moira|tessa|serena|fiona|zira|hazel|susan|libby|sonia|jenny|aria|emma|amy|kate|catherine|allison|ava|nicky|salli|joanna|kendra|kimberly|ivy|olivia|natasha|clara|veena|isha|heera|linda|michelle|google us english$|google uk english female/i;
const MALE = /\bmale|\bman\b|daniel|alex\b|fred|arthur|oliver|rishi|david|mark|george|james|ryan|guy|thomas|aaron|tom\b|lee\b|gordon|brian|matthew|joey|justin|russell|ravi|prabhat|christopher|eric|roger|google uk english male/i;
export const voiceSex = v => { const n = String(v?.name || ''); return /female/i.test(n) ? 'f' : MALE.test(n) ? 'm' : FEMALE.test(n) ? 'f' : null; };
const hash = s => [...String(s || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
// a voice and pitch for a speaker: sex 'm' | 'f' | null (unknown), seed: their name
export function pickVoice(voices, sex, seed) {
  const en = (voices || []).filter(v => /^en/i.test(v.lang || '')), h = hash(seed);
  const same = sex ? en.filter(v => voiceSex(v) === sex) : [], other = sex ? en.filter(v => voiceSex(v) && voiceSex(v) !== sex) : [];
  const unknown = en.filter(v => !voiceSex(v)), pool = same.length ? same : unknown.length ? unknown : sex ? [] : en;
  const voice = pool.length ? pool[h % pool.length] : null, step = (h >>> 3) % 5;
  // a voice of the right kind keeps close to its own pitch; one of unknown kind is pushed the right way
  const pitch = !sex ? 0.85 + step * 0.06 : same.length ? (sex === 'm' ? 0.9 : 1.02) + step * 0.03 : sex === 'm' ? 0.72 + step * 0.04 : 1.22 + step * 0.05;
  void other; return { voice, pitch };
}
// a title rather than a name ("The hunter", "The receptionist"): the words that say who it is
export function sexOfTitle(title) {
  const t = ` ${String(title || '').toLowerCase()} `;
  if (/ (woman|lady|girl|mother|mum|aunt|sister|wife|queen|nun|waitress|actress|madam|mrs|ms|miss|she|her|grandma|grandmother|daughter) /.test(t)) return 'f';
  if (/ (man|gentleman|boy|father|dad|uncle|brother|husband|king|monk|waiter|mr|sir|he|him|his|grandpa|grandfather|son|hunter|soldier) /.test(t)) return 'm';
  return null;
}
