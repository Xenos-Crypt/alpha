// HEARTS: what people carry around with them after something happened (instinct.js decides what they do in the moment).
//
//   - a grudge against you, 0 to 100. It weighs on everything they decide later, and fades with time, sooner in a kind
//     heart. Someone who "let it go" for now may come back for you another day, perhaps with a friend.
//   - how residents feel about each other. They chat and grow closer, fall out, shout, sometimes fight, sometimes make
//     up, and warn their friends about you.
// All of it is saved with the city (S.hearts, S.rel). No AI is called. Players are never told the numbers.
import { decide, feelings, takesApology, grudgeAfter, fadeGrudge, line, readWords } from './instinct.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = a => a[Math.floor(Math.random() * a.length)];
const MAX_REL = 600;   // pairs remembered; the ones that matter least are forgotten first

export function createHearts({ S, citizens, cit, peds, remember, say, own, free, playerPos, threat, news, charge, bondUp }) {
  S.hearts ||= {}; S.rel ||= {};
  const heart = c => (S.hearts[c.id] ||= { g: 0 });
  const grudge = c => S.hearts[c.id]?.g || 0;
  const key = (a, b) => a.id < b.id ? a.id + ':' + b.id : b.id + ':' + a.id;
  const rel = (a, b) => S.rel[key(a, b)] || (a.family?.partner === b.id ? 60 : 0);
  function setRel(a, b, v) {
    S.rel[key(a, b)] = Math.round(clamp(v, -100, 100));
    const all = Object.entries(S.rel); if (all.length > MAX_REL) { all.sort((x, y) => Math.abs(x[1]) - Math.abs(y[1])); for (const [k] of all.slice(0, 60)) delete S.rel[k]; }
  }
  const near = (e, r) => peds().filter(o => o !== e && o.alive && !o.hidden && o.root.position.distanceTo(e.root.position) < r);
  const self = (c, e) => ({ traits: c.traits, mood: c.mood, opinion: c.opinion, bond: c.bond || 0, grudge: grudge(c), age: c.age, hp: e?.maxHp ? clamp(e.hp / e.maxHp, 0, 1) : 1, crook: c.crook });
  // what they see when they look at you, and who is standing with them
  const scene = (c, e, hurt = 0) => { const by = near(e, 14); return { ...threat(), hurt, watching: by.length, friends: by.filter(o => { const k = cit(o); return k && rel(c, k) > 30; }).length }; };
  const plan = (c, delay) => { const h = heart(c); h.plan = S.tick + delay; };   // "another day"

  // Something happens between you and them. Returns { act, text } (what they do, and what they say), or null for someone
  // who isn't a resident. main.js makes them do it.
  function react(e, event, { hurt = 0, quiet = false } = {}) {
    const c = cit(e); if (!c || c.dead) return null;
    const d = decide(event, self(c, e), scene(c, e, hurt)), h = heart(c);
    h.g = grudgeAfter(h.g, event, d.act, c.traits);
    if (d.act === 'plot' || (h.g > 70 && d.act !== 'forgive' && c.traits.aggression > .3 && c.age >= 16)) plan(c, 3 + Math.floor(Math.random() * 30));
    if (event !== 'hit' && event !== 'challenge') {   // (a hit is written down by society.onHit)
      c.metPlayer = true; const cost = { insult: 8, threat: 18, robbery: 40 }[event] || 0;
      c.opinion = clamp(c.opinion - (d.act === 'forgive' ? cost * .4 : cost), -100, 100); c.mood -= cost * .3;
      remember(c, { insult: 'The newcomer insulted me', threat: 'The newcomer threatened me', robbery: 'The newcomer tried to rob me' }[event]);
    }
    const text = line(event, d.act); if (!quiet) say(e, text);
    return { ...d, text };
  }
  // You said something to them. null: ordinary talk. Otherwise how they took it.
  function hear(e, words) {
    const c = cit(e), kind = readWords(words); if (!c || !kind) return null;
    const now = Date.now();
    if (kind === 'sorry') {
      const h = heart(c); if (h.g < 3 && c.opinion > -12) return { kind, act: 'calm', text: line('sorry', 'none') };
      if (h.sorryAt && now - h.sorryAt < 45e3) return { kind, act: 'calm', text: line('sorry', 'no') };   // saying it ten times in a row doesn't help
      h.sorryAt = now;
      if (!takesApology(self(c, e))) return { kind, act: 'calm', text: line('sorry', 'no') };
      h.g *= .3; delete h.plan; c.opinion = clamp(c.opinion + 14, -100, 100); remember(c, 'The newcomer said sorry, and meant it');
      return { kind, act: 'calm', text: line('sorry', 'yes') };
    }
    if (kind === 'praise') {
      const warm = c.opinion > -20 && Math.random() < .45 + c.traits.kindness * .5;
      if (warm && !(c.praisedAt && now - c.praisedAt < 60e3)) { c.praisedAt = now; c.opinion = clamp(c.opinion + 3, -100, 100); c.mood += 3; bondUp(c, 1); }
      return { kind, act: 'calm', text: line('praise', warm ? 'warm' : 'cold') };
    }
    const d = react(e, kind, { quiet: true });
    if (d.act === 'give') { const n = Math.min(Math.max(0, Math.floor(c.wealth)), 10 + Math.floor(Math.random() * 40)); c.wealth -= n; d.gold = n; if (!n) d.text = "I haven't got anything! Look, nothing!"; remember(c, 'The newcomer robbed me'); }
    return { kind, ...d };
  }
  // Somebody saw you hit someone: at most one of them does something about it, and not twice in a few seconds.
  let heroAt = 0;
  function witness(victim) {
    if (performance.now() < heroAt) return null;
    const v = cit(victim);
    for (const o of near(victim, 13).sort(() => Math.random() - .5)) {
      const c = cit(o); if (!c || o.cop || o.profession || c.age < 16 || ['brawl', 'down', 'cpr', 'boarding', 'riding'].includes(o.ped?.state)) continue;
      const me = self(c, o); if (v) me.grudge = Math.max(me.grudge, rel(c, v));   // hurting their friend makes it personal
      const d = decide('sawHit', me, scene(c, o));
      if (d.act !== 'punch' && d.act !== 'shout') continue;
      heroAt = performance.now() + 7000; const text = line('sawHit', d.act); say(o, text); return { e: o, ...d, text };
    }
    return null;
  }

  // ---- as time passes ----
  function hourly() {
    for (const [id, h] of Object.entries(S.hearts)) {
      const c = citizens[id]; if (!c || c.dead) { delete S.hearts[id]; continue; }
      h.g = fadeGrudge(h.g, c.traits); if (h.g < 8) delete h.plan; if (h.g <= 0) delete S.hearts[id];
    }
  }
  // Two people meet and talk (society.js): what comes of it. Returns 'row' if they fall out.
  const ROW = [['You always do this.', 'Always do WHAT?'], ['You still owe me!', "I don't owe you a thing."], ["Don't talk to me like that.", "I'll talk how I like."], ['I heard what you said about me.', 'Good. I meant it.'], ['You voted for THEM?', "And I'd do it again!"]];
  function meet(a, b) {
    const x = cit(a), y = cit(b); if (!x || !y) return null;
    const r = rel(x, y), heat = (x.traits.aggression + y.traits.aggression) / 2;
    if (Math.random() < .03 + heat * .14 + (r < -15 ? .22 : 0) + (Math.min(x.mood, y.mood) < 30 ? .06 : 0) - (r > 40 ? .04 : 0)) return 'row';
    if (r < -10 && Math.random() < Math.max(x.traits.kindness, y.traits.kindness) * .6) { const s = x.traits.kindness > y.traits.kindness ? a : b; say(s, 'Look... sorry about the other day.'); remember(cit(s), `Made up with ${(s === a ? y : x).name}`); setRel(x, y, 15); return 'madeUp'; }
    setRel(x, y, r + 3 + Math.round(Math.random() * 5));
    for (const [p, q, e] of [[x, y, a], [y, x, b]]) if (grudge(p) > 30 && q.opinion > -40 && Math.random() < .5) {   // friends warn each other about you
      q.opinion = clamp(q.opinion - 4 - Math.max(0, r) * .08, -100, 100); remember(q, `${p.name.split(' ')[0]} warned me about the newcomer`); say(e, pick(["Stay away from that newcomer. I mean it.", 'You know what the newcomer did to me?'])); return 'warned'; }
    return 'chat';
  }
  function startRow(a, b) { const words = pick(ROW), mid = a.root.position.clone().lerp(b.root.position, .5); own(a, { kind: 'row', with: b, mid, t: 0, lines: words, first: true }); own(b, { kind: 'row', with: a, mid, t: 0 }); }
  // how the row ends (called once, for the one who started it): walk off, or fists
  function settleRow(a, b) {
    const x = cit(a), y = cit(b); setRel(x, y, rel(x, y) - 18);
    const dec = (p, q, e) => decide('insult', { ...self(p, e), opinion: rel(p, q), bond: 0, grudge: Math.max(0, -rel(p, q)) }, { power: q.traits.aggression * .5 }).act;
    const dx = dec(x, y, a), dy = dec(y, x, b);
    if (dx !== 'punch' && dy !== 'punch') { const calm = dx === 'forgive' ? a : dy === 'forgive' ? b : null; if (calm) say(calm, pick(['Forget it. Not worth it.', "Let's not do this."])); remember(x, `Had a row with ${y.name}`); remember(y, `Had a row with ${x.name}`); return false; }
    const starter = dx === 'punch' ? a : b, other = starter === a ? b : a, s = cit(starter), o = cit(other);
    const might = c => c.traits.aggression * .5 + (c.health || 70) / 200 - Math.abs(c.age - 30) / 90 + Math.random() * .6, loser = might(s) > might(o) ? other : starter;
    for (const [e, w] of [[a, b], [b, a]]) own(e, { kind: 'scrap', with: w, t: 0, loses: e === loser, dur: 4 + Math.random() * 3 }); b.soc.dur = a.soc.dur;
    say(starter, line('insult', 'punch')); setRel(x, y, rel(x, y) - 35); remember(s, `Hit ${o.name} in a row`); remember(o, `${s.name} hit me in a row`); cit(loser).mood -= 10;
    // whether it goes to court depends on who saw it and says so
    const seen = near(starter, 22).map(cit).filter(c => c && c !== o && c.age >= 14 && c.traits.honesty > .45);
    if (o.traits.honesty > .4 && seen.length && Math.random() < .4) { charge(s, 'assault', { culprit: s.id, witnesses: seen.slice(0, 2).map(c => ({ reliability: clamp(.4 + c.traits.honesty * .5, 0, 1), why: 'saw the fight in the street' })) }); news(`${s.name} is charged with assault after a street fight in ${s.city || 'town'}.`, false); }
    return true;
  }
  // "Another day" has come: someone with a score to settle sees you. They look you over first, and may think better of it.
  let lookT = 3;
  function update(dt) {
    lookT -= dt; if (lookT > 0) return null; lookT = 3;
    const pp = playerPos();
    for (const e of peds()) {
      const c = cit(e), h = c && S.hearts[c.id]; if (!h?.plan || h.plan > S.tick || e.cop || !free(e)) continue;
      const d = e.root.position.distanceTo(pp); if (d > 22 || d < 3) continue;
      const at = scene(c, e), f = feelings('threat', self(c, e), at); if (at.busy) return null;
      if (f.fear > f.anger + .35) { h.plan = S.tick + 12; h.lost = (h.lost || 0) + 1; if (h.lost > 2) { delete h.plan; remember(c, 'Saw the newcomer and thought better of it'); } continue; }
      delete h.plan; h.g *= .55; remember(c, 'Settled a score with the newcomer');
      const text = line('payback'); say(e, text);
      const friend = near(e, 14).find(o => { const k = cit(o); return k && !o.cop && k.age >= 16 && free(o) && rel(c, k) > 30 && k.traits.aggression > .25; });
      if (friend) say(friend, 'Is this the one?');
      return { e, friend, text };
    }
    return null;
  }
  const forgetPlayer = () => { for (const id of Object.keys(S.hearts)) delete S.hearts[id]; };
  return { react, hear, witness, hourly, meet, startRow, settleRow, update, forgetPlayer, grudge, rel, setRel };
}
