// TALKING IN THE STORY: you type or say what you like, and the person answers what you meant. No buttons, no AI.
// readReply() works out what a line means; the two conversations below decide what the other person does about it.
// They are plain rules with no drawing and no game in them, so they can be tested here and carried to another engine.
//
// The words are stand-ins: the story table can replace any line (node.say[key], a list), so the real ones stay private.
import { readWords } from './instinct.js';

const MEANS = [   // the first that fits wins, so the more particular ones come first
  ['hit', /^\W*(i )?(punch(es)?|hits?|swing(s)?( at)?|headbutts?|slaps?|kicks?|attacks?|shove?s?)( (him|you|the hunter|back))?\W*$|\bi (punch|hit|swing at|headbutt|slap|kick|attack) (him|you|the hunter)\b/],
  ['abandoned', /\byou (all |just )?(left|ran|abandoned|fled|ditched|used) ?(us|me|him|them|away|off|for the gate)?\b|\b(left (us|me|him|them) (to die|behind|out there))\b|\b(number two|he died|they died|people died|got (him|them) killed)\b|\b(bait|coward)\b/],
  ['report', /\b(police|report you|soldiers?|association|tell (everyone|people|them|someone)|the law)\b/],
  ['how', /\bhow (do|did|would|could) (you|u) (know|find|see)|\bwho told you\b|\bwhat did you see\b|\bprove it\b|\bwhat proof\b/],
  ['deny', /\b(don'?t|dont|do not|no) (know|idea) (what|who)\b|\bno idea\b|\b(wasn'?t|wasnt|not) me\b|\bwhat are you talking about\b|\bi know nothing\b|\b(nothing happened|didn'?t do (it|anything)|you'?re (wrong|mistaken)|wrong (guy|person|man)|(used|was|had) (a |my )?(knife|blade|rock|sword)|got lucky|just (lucky|luck))\b/],
  ['friend', /\b(sami|number eight|eight|my friend|the other (boy|kid|one))\b/],
  ['who', /\bwho (are|r) (you|u)\b|\byour name\b|\bdo i know you\b/],
  ['later', /\b(think about it|need time|give me (time|a day)|tomorrow|not now|later|let me think|maybe)\b/],
  ['money', /\b(gold|money|pay|paid|share|cut|percent|per cent|half|price|more|how much|wage|promised|forty|sixty|40|60|the rest|rest of it|full|fee|fair|that'?s not what you said|thats not what (you|u) said)\b|\bwhat('?s| is| do i get) in it for me\b|\bwhat do i get\b/],
  ['want', /\bwhat (do|d'?) ?(you|u|ya) want\b|\bwhat('?s| is) (this|it|the (job|deal|work|catch))\b|\bwhat (job|work|deal)\b|\bdo what\b|\bwhy (are you|me|am i)\b|\bgo on\b|\btell me\b|\bwhat\b\W*$/],
  ['no', /\b(no|nah|nope|never|refuse|not (doing|interested|going to|happening)|i won'?t|wont|forget it|leave me alone|get lost|go away|find someone else|no way)\b/],
  ['yes', /\b(yes|yeah|yh|yep|yup|sure|ok|okay|fine|deal|alright|all right|agreed|i'?ll do it|i'?m in|im in|i accept|let'?s do it|whatever|thanks|thank you)\b/],
  ['beg', /\b(please|beg|i need|need it|my rent|starving|hungry)\b/],
  ['bye', /\b(bye|goodbye|i'?m leaving|im leaving|see you|i'?m going|walk(s)? (off|away))\b/],
];
export function readReply(text) {
  const s = ' ' + String(text || '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim() + ' ';
  if (!s.trim()) return null;
  const hit = MEANS.find(([k, re]) => k === 'hit' && re.test(s.trim())); if (hit) return 'hit';
  const mood = readWords(s); if (mood === 'threat' || mood === 'challenge' || mood === 'robbery') return mood === 'robbery' ? 'money' : mood;
  const m = MEANS.find(([, re]) => re.test(s)); if (m && !(mood === 'insult' && ['no', 'yes', 'bye'].includes(m[0]))) return m[0];
  return mood;   // insult, sorry, praise, or null for something nobody could follow
}
const liner = (PLAIN, say = {}) => { const n = {}; return k => { const l = say?.[k]?.length ? say[k] : PLAIN[k]; const t = l[(n[k] || 0) % l.length]; n[k] = (n[k] || 0) + 1; return t; }; };

// ---- at the gate: the hunter has just given you half of what he promised ----
const PAY_LINES = {
  take: ['"Smart." He is already looking past you.'],
  fee: ['"Gate fee. Everybody pays the gate fee."', '"You want it in writing? You can\'t afford the paper."'],
  backed: ['Number eight steps up beside you and says the same. The hunter looks at you both for a long time, and counts out the rest.'],
  alone: ['"And who is going to say different?" He looks at the empty space beside you. Then he shoves you out of his way.'],
  threat: ['He glances at the soldiers by the gate, then back at you. "Go on, then."'],
  insult: ['"Heard worse. From people who came back with both arms."'],
  friend: ['"Eight? Eight is a number. Take your money."'],
  want: ['"What I want is the next nine. Take your money."'],
  lost: ['"Speak up. Do you want it or not?"', '"Take it or don\'t. I have a gate to close."'],
  hit: ['He goes down hard. For a second nobody at the gate moves.'],
};
// Returns { open, reply(text) }: reply gives { text } or { text, end: 'take' | 'argue' | 'hit' }. text null: you walked off.
export function payTalk({ backedUp, say, open }) {
  const L = liner(PAY_LINES, say); let pushed = 0, lost = 0;
  const push = first => { pushed++; if (pushed < 2) return { text: first }; return { text: L(backedUp ? 'backed' : 'alone'), end: 'argue' }; };
  return { open, reply(text) {
    if (text == null) return { text: L('take'), end: pushed ? 'argue' : 'take' };
    const m = readReply(text);
    if (m === 'hit') return { text: L('hit'), end: 'hit' };
    if (m === 'challenge' || m === 'threat') return push(L('threat'));
    if (m === 'yes' || m === 'bye' || m === 'later' || m === 'praise' || m === 'sorry') return { text: L('take'), end: 'take' };
    if (['money', 'no', 'abandoned', 'report', 'beg', 'how', 'deny'].includes(m)) return push(L('fee'));
    if (m === 'insult') return { text: L('insult') };
    if (m === 'friend') return { text: L('friend') };
    if (m === 'want' || m === 'who') return { text: L('want') };
    return ++lost > 3 ? { text: L('take'), end: pushed ? 'argue' : 'take' } : { text: L('lost') };
  } };
}

// ---- in Cinder Row: the hunter who worked it out ----
const DEAL_LINES = {
  openKnows: ['"Seven. I went back for the wolves. Pelts are worth money." He looks at your hands. "No blade did that. No blade I ever saw."'],
  openGuess: ['"Seven. Three wolves, and you with no blade on you. I went back and had a look." He waits. "I can count."'],
  openAgain: ['"You had your time. Well?"'],
  openEnemy: ['"I asked nicely." He rolls his shoulders.'],
  pitch: ['"There is work past the wall that the Association never hears about. You do it, the way you did those wolves. I sell what you bring back, and you get {share}. And nobody hears what you are."'],
  who: ['"Somebody who goes out there and comes home. You don\'t need more than that yet."', '"Ask me again when you have earned it."'],
  how: ['"I looked. Nobody else bothers to look."', '"There was red on that snow that had no business standing up."'],
  howGuess: ['"I don\'t know what you did. I know you did something."'],
  deny: ['"Say that to someone who wasn\'t there."', '"Lie to me once more and I stop asking."'],
  friend: ['"Eight told me nothing. He told me nothing so badly that I went and looked."'],
  friendDead: ['"Eight is dead. You are not. That\'s what I am interested in."'],
  left: ['His jaw works. "Keep your voice down." A while passes. "Sixty for you. And you don\'t say that again."'], leftAgain: ['"I heard you the first time."'],
  money: ['"Half. That\'s half more than you get for dying."'], moneyMore: ['"Fine. Sixty to you. Don\'t ask again."'], moneyEnd: ['"That\'s the number."'],
  no: ['"That isn\'t no. That\'s scared." He doesn\'t move. "The Association pays for people like you. Not to the people."'],
  refuse: ['"Right." He nods, as if you had told him the time. "Then I was never here. Sleep well, seven."'],
  later: ['"Tomorrow. Here. I don\'t chase people twice."'],
  threat: ['"There are easier ways to die. I have seen most of them."', '"Then stop talking about it."'],
  insult: ['"Better people have called me worse."', '"Finished?"'],
  beg: ['"Don\'t beg. It makes you cheap, and I am trying to make you expensive."'],
  report: ['"Tell them. Tell them how the wolves died, too. I\'ll wait."'],
  sorry: ['"Don\'t be sorry. Be useful."'], praise: ['"Save it."'],
  yes: ['"Good. Three wolves to start with. The soldiers on the South Gate will look the other way. Bring nobody."'],
  fight: ['He sighs and drops his bag in the mud. "All right. Let\'s see it, then."'],
  lost: ['"I asked you something."', '"Talk sense, seven."', '"Yes, no, or something worth my time."'],
};
// what he knows: 'blood' if you used the power out there, else he only guesses. Ends: works (with your cut), later, refused, fight.
export function dealTalk({ knows, friendAlive, again = false, say }) {
  const L = liner(DEAL_LINES, say); let patience = 3, cut = .5, pitched = again, asked = 0, denied = 0, noes = 0;
  const out = (text, end) => end ? { text, end, cut } : { text }, pitch = () => { pitched = true; return out(L('pitch').replace('{share}', cut >= .6 ? 'sixty in every hundred' : 'half')); };
  const cross = (n, k) => { patience -= n; return patience <= 0 ? out(L('refuse'), 'refused') : out(L(k)); };
  return { open: L(again ? 'openAgain' : knows ? 'openKnows' : 'openGuess'), get cut() { return cut; }, reply(text) {
    if (text == null) return again ? out(L('refuse'), 'refused') : out(L('later'), 'later');
    switch (readReply(text)) {
      case 'hit': case 'challenge': return out(L('fight'), 'fight');
      case 'yes': return pitched ? out(L('yes'), 'works') : pitch();
      case 'no': if (!pitched) return pitch(); return ++noes > 1 ? out(L('refuse'), 'refused') : out(L('no'));
      case 'want': return pitched ? out(L('lost')) : pitch();
      case 'money': if (!pitched) return pitch(); asked++; if (cut >= .6) return out(L('moneyEnd')); if (asked > 1) { cut = .6; return out(L('moneyMore')); } return out(L('money'));
      case 'abandoned': if (cut >= .6) return out(L('leftAgain')); cut = .6; return out(L('left'));
      case 'who': return out(L('who'));
      case 'how': return out(L(knows ? 'how' : 'howGuess'));
      case 'deny': return ++denied > 2 ? cross(3, 'deny') : cross(.5, 'deny');
      case 'friend': return out(L(friendAlive ? 'friend' : 'friendDead'));
      case 'later': return again ? cross(1.5, 'lost') : out(L('later'), 'later');
      case 'bye': return again ? out(L('refuse'), 'refused') : out(L('later'), 'later');
      case 'threat': return cross(1, 'threat');
      case 'insult': return cross(.75, 'insult');
      case 'report': return cross(1, 'report');
      case 'beg': return out(L('beg')); case 'sorry': return out(L('sorry')); case 'praise': return out(L('praise'));
      default: return cross(.4, 'lost');
    }
  } };
}

// ---- the night job: something caught alive (live-catch.js) ----
const CATCH_MEANS = [   // what people say about this job in particular; anything else is read the usual way
  ['buyer', /\b(buyer|customer|client)\b|\bwho('?s| is| are)? (it |this |that |they )?(buying|buys|paying|pays|for|wants?)\b|\bwho (is|are|was) (it|this|that|they|these|those|all this) for\b|\b(what|why) (do|would) (they|he|she|anyone|anybody|somebody) (want|need)\b|\bwhy alive\b/],
  ['coat', /\b(coat|number two|empty (cage|one)|chalk)\b/],
  ['free', /\b(let|set|letting|setting) (it|them|him|her|all of them|these|those|the \w+) (go|free|out|loose)\b|\b(free|release|untie) (it|them|him|her|the \w+)\b|\bopen (the|those|these) cages?\b/],
  ['here', /\b(here (it is|you go|he is|she is)|here'?s (it|your|the)|take it|it'?s yours|all yours|got (it|one|him)|brought (it|you|one)|caught (it|one)|i have it|i'?ve got it)\b/],
  ['cages', /\b(cages?|cart|monsters?|smuggl\w*|the others|other ones|what are (these|those|they)|a hunter|the hunter)\b/],
];
export const readCatch = text => { const s = ' ' + String(text || '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim() + ' '; return CATCH_MEANS.find(([, re]) => re.test(s))?.[0] || readReply(text); };

const NIGHT_LINES = {
  open: ['"Bigger job. Somebody wants one that still breathes. Tonight." He keeps his voice low. "It is worth {pay} to you."'], openAgain: ['"Tonight, or I ask somebody hungrier. {pay}."'],
  how: ['"Hit it until it stops getting up. Not one hit more. Then you tie it, and you drag it to me. I will be outside the gate with a cart."'],
  buyer: ['"Somebody with money."', '"I never asked. That is why I still get asked."', '"Stop."'],
  cages: ['"You will see. Don\'t stand too close."'], coat: ['He looks at you a second too long. "What about him?"'],
  money: ['"In a hurry, so: {pay}. That is the last time tonight I say a bigger number."'], moneyEnd: ['"{pay}. Still {pay}."'],
  no: ['"It is an animal. You have killed plenty of those."'], refuse: ['"Right. I know somebody who wants to eat." He turns his collar up.'],
  later: ['"One day. It won\'t wait longer than that."'], yes: ['"Good. South Gate, after dark. The guard will not see you. Breathing, remember."'],
  fight: ['"Save it. You will need it tonight."'], insult: ['"Heard it. Yes or no?"'], other: ['"Is that a yes?"', '"I need a yes or a no."'],
};
// Ends: works (with your pay), later, refused.
export function nightTalk({ pay, again = false, say }) {
  const raw = liner(NIGHT_LINES, say), L = k => raw(k).replaceAll('{pay}', pay + ' gold'); let noes = 0, bumped = false, lost = 0;
  return { open: L(again ? 'openAgain' : 'open'), get pay() { return pay; }, reply(text) {
    const put = () => again ? { text: L('refuse'), end: 'refused' } : { text: L('later'), end: 'later' };
    if (text == null) return put();
    const m = readCatch(text);
    switch (m) {
      case 'yes': return { text: L('yes'), end: 'works' };
      case 'no': return ++noes > 1 ? { text: L('refuse'), end: 'refused' } : { text: L('no') };
      case 'money': case 'beg': if (bumped) return { text: L('moneyEnd') }; bumped = true; pay += 25; return { text: L('money') };
      case 'buyer': case 'who': return { text: L('buyer') };
      case 'how': case 'want': return { text: L('how') };
      case 'cages': case 'coat': return { text: L(m) }; case 'abandoned': return { text: L('coat') };
      case 'later': case 'bye': return put();
      case 'hit': case 'challenge': case 'threat': return { text: L('fight') };
      case 'insult': return { text: L('insult') };
      default: return ++lost > 4 ? put() : { text: L('other') };
    }
  } };
}
const CART_LINES = {
  open: ['"You took your time." He looks at what is on the sled, and at its chest going up and down. "Give it here, then."'], empty: ['"I see you. I don\'t see it. Breathing, remember."'],
  give: ['He gets his arms under it and lifts it onto the cart as if it might break. He counts the gold into your hand without looking at you. "Go home. Wash."'], none: ['"Give me what?"'],
  buyer: ['"Ask me that again and you can walk home with nothing."', 'He says nothing.'], coat: ['"What coat?" He has not turned round to look.', '"There is no coat."'],
  cages: ['"Other people work for me too. Don\'t put your fingers in."'], free: ['"Touch one lock and you and I are finished."'],
  money: ['"When it is on the cart."'], no: ['"Then why did you drag it all this way?"'], fight: ['"Here? With them watching?" Behind him something moves against the bars.'],
  bye: ['"It won\'t keep till morning."'], other: ['"It is cold. Is it mine or not?"', '"Well?"'],
};
// at the cart. Ends: deliver (only with something to deliver), or ok when you walk off.
export function cartTalk({ carrying, say }) {
  const L = liner(CART_LINES, say);
  return { open: L(carrying ? 'open' : 'empty'), reply(text) {
    const m = text == null ? 'bye' : readCatch(text);
    if (m === 'yes' || m === 'here') return carrying ? { text: L('give'), end: 'deliver' } : { text: L('none') };
    if (m === 'bye' || m === 'later') return { text: L(carrying ? 'bye' : 'empty'), end: 'ok' };
    if (m === 'coat' || m === 'abandoned') return { text: L('coat') };
    if (['buyer', 'cages', 'free', 'money', 'no'].includes(m)) return { text: L(m) };
    if (m === 'hit' || m === 'challenge' || m === 'threat' || m === 'report') return { text: L('fight') };
    return { text: L('other') };
  } };
}
const GUARD_LINES = {
  open: ['The soldier stamps his feet. "Cold night. Knock when you want to go in."'], first: ['"Carts come and go." He is looking at a spot above your head.'],
  told: ['"I don\'t see a cart." He says it slowly, so you will remember it. "Neither do you." Then he puts two fingers in his mouth and whistles, and the hunter looks round.'],
  money: ['"I have been paid tonight, thanks."'], bye: ['He nods.'], other: ['"Mm."', '"Cold, isn\'t it."'],
};
// the soldier on the gate. Ends: told (you said it twice: the first time he lets you take it back), or ok.
export function guardTalk({ say } = {}) {
  const L = liner(GUARD_LINES, say); let said = 0;
  return { open: L('open'), reply(text) {
    const m = text == null ? 'bye' : readCatch(text);
    if (['cages', 'coat', 'buyer', 'free', 'report', 'abandoned', 'here'].includes(m)) return ++said > 1 ? { text: L('told'), end: 'told' } : { text: L('first') };
    if (said && ['yes', 'no', 'want', 'insult', 'threat', 'how', 'beg'].includes(m)) return { text: L('told'), end: 'told' };   // (you don't let it go)
    if (m === 'money') return { text: L('money') };
    if (m === 'bye' || m === 'later' || m === 'sorry') return { text: L('bye'), end: 'ok' };
    return { text: L('other') };
  } };
}
