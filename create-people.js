// CREATE MODE: who someone is. On top of their job, each person can have a name, a character (in your own words), a
// side, a weapon and a ROLE that decides how they fight: a sniper keeps far off and takes slow, hard, accurate shots;
// a rusher runs in close. Roles are plain game rules: they work with no AI at all. If you've put in your own AI key,
// someone can also be set to THINK: while you play, the AI plays them from their name, character and what's happening.
import { WEAPONS, JOBS } from './create-things.js';

// see: how far they notice an enemy; near: they walk up until this close; far: they back off if you get closer;
// rest: seconds between shots; dmg: what one shot does; aim: how much they miss (1 = normal); leash: how far from
// their post they'll go
export const ROLES = {
  fighter: { name: 'Fighter', icon: '⚔️', see: 38, near: 22, about: 'moves up and shoots' },
  sniper: { name: 'Sniper', icon: '🎯', see: 110, near: 95, far: 30, rest: 3.4, dmg: 62, aim: .09, gun: 'rifle', about: 'stays far away, one slow hard shot at a time' },
  rusher: { name: 'Rusher', icon: '🏃', see: 45, near: 6, speed: 5, rest: 1.1, dmg: 38, gun: 'shotgun', about: 'runs in close' },
  guard: { name: 'Guard', icon: '🛡️', see: 42, near: 34, leash: 8, about: 'holds their post and never leaves it' },
  medic: { name: 'Medic', icon: '➕', see: 26, near: 18, heals: true, gun: 'pistol', about: 'goes to anyone hurt on their side and heals them' },
};
export const SIDES = { civ: 'Peaceful', law: 'On your side', hostile: 'Against you' };
const hex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

// the parts of a person that can be set, each checked (from the panel, from code or from the AI). '' clears one.
export function personFields(o) {
  const out = {}; if (!o || typeof o !== 'object') return out;
  const pick = (k, ok) => { if (o[k] === '' || o[k] === null) out[k] = ''; else if (typeof o[k] === 'string' && ok(o[k])) out[k] = o[k]; };
  pick('shirt', hex); pick('trousers', hex);
  pick('role', v => Object.hasOwn(ROLES, v)); pick('side', v => Object.hasOwn(SIDES, v)); pick('gun', v => v === 'none' || Object.hasOwn(WEAPONS, v));
  if (o.character != null) out.character = String(o.character).slice(0, 500);
  if (o.think != null) out.think = !!o.think;
  return out;
}
export function setPerson(item, o) { for (const [k, v] of Object.entries(personFields(o))) if (v === '' || v === false) delete item[k]; else item[k] = v; return item; }
// what they are in play: their job, changed by what you've set
export function personKind(item, job) {
  const J = JOBS[job] || JOBS.resident, role = Object.hasOwn(ROLES, item.role || '') ? ROLES[item.role] : null;
  const side = item.side || (role && J.side === 'civ' ? 'law' : J.side);   // (a role on a peaceful job: they fight for you unless you say otherwise)
  const gun = item.gun === 'none' ? null : item.gun || (role?.gun) || J.gun || (side !== 'civ' ? 'pistol' : null);
  return { J: { ...J, side, gun }, R: side === 'civ' ? null : role || ROLES.fighter, gun: side === 'civ' ? null : gun };
}
