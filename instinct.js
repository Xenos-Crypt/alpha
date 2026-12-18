// INSTINCT: what someone does when something happens to them. No AI is called, so it costs nothing and everyone has it.
//
// There is no script and no fixed answer. Each person weighs the same things a real one would: how angry they are, how
// frightened, whether they like you, what they remember, who is watching. Each thing they could do gets a score from
// that, a bit of chance is added (more for hot-headed people: that is where the stupid risks come from), and the
// highest wins. So the same insult gets a punch from one, a shrug from another, and from a third a smile and a knife
// in the back next week. What they felt and decided is kept (society.js), and weighs on the next time.
//
//   punch    hit back, even when it's unwise        shout    stand their ground, but only with words
//   forgive  let it go, and mean it                 run      get away
//   police   get away, then report you              plot     say nothing now, and come for you later
//   give     hand over what you demanded
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// how serious each thing is, and how it moves what they'd do
const EVENTS = {
  hit: { weight: .55, punch: -.14, shout: .02, forgive: -.2, run: .42, police: .3, plot: .05 },
  insult: { weight: .18, punch: -.36, shout: .3, forgive: .12, run: -.3, police: -1, plot: .1 },
  threat: { weight: .3, punch: -.2, shout: .12, forgive: -.35, run: .2, police: .2, plot: .05 },
  robbery: { weight: .45, punch: -.28, shout: 0, forgive: -.8, run: .2, police: .3, plot: .05, give: .35 },
  challenge: { weight: .2, punch: -.05, shout: .15, forgive: .25, run: -.05, police: -.6, plot: -.5 },
  sawHit: { weight: .3, punch: -.28, shout: .1, forgive: -1, run: .3, police: .2, plot: -1 },   // it happened to someone else in front of them
};

// self: { traits: { aggression, kindness, honesty, ambition, diligence }, mood 0-100, opinion -100..100 (of the other one),
//         bond 0-100, grudge 0-100, age, hp 0..1, crook }
// at:   { power 0..1 (how dangerous the other one looks), armed, watching (people near), police, friends (of theirs, near), hurt 0..1 }
export function feelings(event, self, at = {}) {
  const t = self.traits, E = EVENTS[event] || EVENTS.insult;
  const anger = clamp(E.weight + (at.hurt || 0) * .25 + t.aggression * .65 + (1 - self.mood / 100) * .25 + (self.grudge || 0) / 100 * .6 - t.kindness * .25 - (self.bond || 0) / 100 * .35 - Math.max(0, self.opinion) / 100 * .2, 0, 1.6);
  const fear = clamp((at.power || 0) * .55 + (at.armed ? .55 : 0) + (1 - (self.hp ?? 1)) * .7 + (self.age > 65 ? .3 : self.age < 18 ? .5 : 0) + (at.hurt || 0) * .2 - t.aggression * .3 - t.ambition * .08 - Math.min(3, at.friends || 0) * .12, 0, 1.6);
  return { anger, fear };
}
export function decide(event, self, at = {}, rnd = Math.random) {
  const t = self.traits, E = EVENTS[event] || EVENTS.insult, { anger, fear } = feelings(event, self, at);
  if (self.age < 16) return { act: 'run', anger, fear, risky: false };   // a child gets away, always
  const bond = (self.bond || 0) / 100, like = self.opinion / 100;
  const score = {
    punch: anger * 1.25 - fear * .9 + t.aggression * .45 - (at.police ? .35 : 0) - t.kindness * .15 - (self.age > 65 ? .35 : 0),
    shout: anger * .75 - fear * .3 + .12,
    forgive: t.kindness * .85 + bond * .6 + like * .35 - anger * .65 - (at.hurt || 0) * .3,
    run: fear * .95 - t.aggression * .3 + .05,
    police: t.honesty * .5 + fear * .25 - bond * .5 - (self.crook ? .9 : 0),
    plot: anger * .55 + fear * .45 - t.honesty * .6 + (1 - t.kindness) * .5 - .25,
  };
  if (event === 'robbery') score.give = fear * 1.05 - t.aggression * .6;
  // chance: steady people mostly do what makes sense to them; hot-headed or careless ones often don't
  const wild = .1 + t.aggression * .1 + (1 - t.diligence) * .08;
  let act = null, top = -Infinity;
  for (const k in score) { const s = score[k] + (E[k] || 0) - wild * Math.log(-Math.log(clamp(rnd(), 1e-6, 1 - 1e-6))); if (s > top) { top = s; act = k; } }
  return { act, anger, fear, risky: act === 'punch' && fear > .6 };
}
// you say sorry: do they take it? (a bigger grudge needs a kinder heart, or a second try another day)
export function takesApology(self, rnd = Math.random) { return self.traits.kindness * .7 + (self.bond || 0) / 100 * .5 + (self.opinion > 0 ? .1 : 0) + .25 - (self.grudge || 0) / 100 * .8 > rnd() * .55; }

// what stays with them afterwards
const SORE = { hit: 38, insult: 9, threat: 20, robbery: 45, challenge: 0, sawHit: 0 };
export function grudgeAfter(grudge, event, act, traits) { const add = (SORE[event] || 0) * (1.15 - traits.kindness * .5); return clamp(act === 'forgive' ? (grudge + add) * .35 : grudge + add, 0, 100); }
export const fadeGrudge = (g, traits) => Math.max(0, g - (.25 + traits.kindness * .9));   // each hour of the world

// ---- their words ----
const SAY = {
  hit: { punch: ['Right. Come on then!', 'You picked the wrong one!', 'Big mistake!'], shout: ['What is WRONG with you?!', 'Touch me again. Go on. See what happens.'], forgive: ["I'm not going to fight you.", "Whatever that was about, I'm letting it go."], run: ['Help! Somebody!', 'Get away from me!'], police: ["I'm calling the police!", "You'll answer for that!"], plot: ['...Fine. Fine.', "I'll remember your face."] },
  insult: { punch: ['Say that again. SAY IT AGAIN!', "That's it."], shout: ['Who do you think you are?', 'Look in a mirror, mate.', 'Say it to my face. Oh, you did. Well!'], forgive: ["You're having a bad day. It's all right.", "I've been called worse.", 'Okay. If that helps you.'], run: ["I don't need this.", 'Leave me alone.'], plot: ['Ha. Good one.', 'Sure. Whatever you say.'] },
  threat: { punch: ['Try it, then!', 'You first!'], shout: ["I'm not scared of you.", 'Go on then. In front of everyone.'], forgive: ["You don't mean that."], run: ['Please, just leave me alone!'], police: ['Did everyone hear that? I am reporting this.'], plot: ['All right. All right. No trouble.'] },
  robbery: { punch: ['You want it? Come and take it!'], shout: ['Not a chance. Get lost!'], run: ['Help! Thief!'], police: ['Thief! Police!'], plot: ["I've got nothing on me. Honest."], give: ['Take it! Just take it, please.', "Here. That's all I have."] },
  challenge: { punch: ["Thought you'd never ask.", "Let's go, then!"], shout: ['In your dreams.', "You're not worth it."], forgive: ["Ha, no. I'll pass.", 'I like my teeth where they are.'], run: ["I don't want any trouble."], plot: ['Not today.'] },
  sawHit: { punch: ['Oi! Pick on me instead!', 'Leave them alone!'], shout: ['Hey! Stop that!', 'What are you DOING?!'], run: ["I'm out of here!"], police: ['Somebody call the police!'] },
  sorry: { yes: ["...All right. We'll say no more about it.", "Takes guts to say that. Forget it.", 'Okay. Thank you for saying it.'], no: ['Save it.', "Sorry doesn't fix it.", 'Not yet. Maybe not ever.'], none: ["What for? We're fine.", 'No need.'] },
  praise: { warm: ['Oh! Thank you. That made my day.', "That's kind of you."], cold: ['What do you want?', "Hm. I'll believe it when I see it."] },
  payback: ['Remember me?', "I've been waiting for this.", "Not so tough now, are you?"],
};
export const line = (event, act, rnd = Math.random) => { const l = Array.isArray(SAY[event]) ? SAY[event] : SAY[event]?.[act] || SAY.insult.shout; return l[Math.floor(rnd() * l.length) % l.length]; };

// ---- what you typed or said to them: how would a person take it? ----
// Returns 'insult', 'threat', 'robbery', 'challenge', 'sorry', 'praise', or null for ordinary talk.
const RUDE = /\b(idiots?|stupid|dumb(ass)?|morons?|losers?|ugly|fool|pathetic|useless|worthless|clown|coward|liar|trash|scum|rat|pig|freak|creep|donkey|disgusting|bastards?|bitch(es)?|ass ?holes?|arse ?holes?|dick(head)?s?|prick|wanker|twat|cunt|jerk|shut up|shut it|screw you|get lost|piss off|fu+ck(ing)? (you|u|off)|fuck|stfu|i hate (you|u)|you (stink|suck)|u (stink|suck))\b/;
export function readWords(text) {
  const s = ' ' + String(text || '').toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const toYou = /\b(you|your|you're|youre|u|ur|ya)\b/.test(s) || s.trim().split(' ').length <= 3;
  if (/\b(give|hand)\b.{0,16}\b(money|gold|wallet|cash|purse)\b/.test(s) && !/\b(i'll|i will|let me|can i|i want to|i'd like to)\b.{0,12}\b(give|hand)\b/.test(s) || /\b(this is a (robbery|stick ?up|mugging)|your money or your life|empty your pockets)\b/.test(s)) return 'robbery';
  if (/\b(i'll|i will|ill|i'm going to|im going to|i'm gonna|im gonna|i am going to|gonna|going to|i could) (fucking )?(kill|hurt|beat|punch|stab|shoot|smash|break|end|destroy|batter|bury|find) (you|u|ya|your)\b/.test(s) && !/\b(won't|wont|not|never)\b/.test(s) || /\b(watch your back|you're dead|youre dead|you'll regret|or else|you will die)\b/.test(s)) return 'threat';
  if (/\b(fight me|want to fight|wanna fight|let's fight|lets fight|square up|1v1|come at me|try me|bring it)\b/.test(s)) return 'challenge';
  if (/\b(sorry|apologi[sz]e|my bad|my fault|forgive me|my apologies|i was wrong)\b/.test(s) && !/\b(not|never|ain't) (even )?(sorry|going to apologi[sz]e|apologi[sz]ing)\b/.test(s)) return 'sorry';
  const rude = RUDE.exec(s);
  if (rude && toYou) { const before = s.slice(0, rude.index).split(' ').slice(-4).join(' '); if (/\b(not|never|isn't|aren't|ain't|don't|wasn't|no)\b/.test(before) && !/shut|fuck|screw|lost|off/.test(rude[0])) return 'praise'; return 'insult'; }
  if (/\b(you're|youre|you are|u r|ur|you look|you seem) (so |very |really |a |an |the |such )*(great|nice|kind|lovely|beautiful|handsome|amazing|brilliant|funny|smart|clever|cool|awesome|good|best|legend|hero|sweet|brave|wonderful)\b/.test(s) || /\bi (really )?(like|love|respect|admire|appreciate) (you|u|your)\b/.test(s)) return 'praise';
  return null;
}
