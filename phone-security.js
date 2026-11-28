// SECURITY (a Cryptic Store app): keeps your phone from being hacked, shows who tried, and lets you find and report them.
// - The hackers are real people in the city: fraudsters, and the odd dishonest software developer, AI researcher or
//   engineer (society.js). Now and then one tries to get into your phone; what they want is your bank (phone banking).
// - Without Security, a hack you never see coming just happens: money goes from your bank account and you don't know who.
// - With Security, most attempts are blocked, and the attacker is named (better levels block and trace more).
// - From the log you can SCOUT someone (who they are, what they do, where they are now, how good they are), or REPORT
//   them to the police with the security log as evidence (the courts decide, as always; a conviction is how you'd see
//   justice done).
export const SEC_LEVELS = [
  null,
  { name: 'Cryptic Shield', block: 0.6, trace: 0.7, skill: 1 },
  { name: 'Cryptic Shield Plus', block: 0.8, trace: 0.9, skill: 2, price: 150 },
  { name: 'Cryptic Shield Pro', block: 0.95, trace: 1, skill: 3, price: 400 },
];
const HACK_JOBS = new Set(['Software developer', 'AI researcher', 'Engineer']);
export const isHacker = c => !!c && !c.dead && (c.crook === 'Fraudster' || (HACK_JOBS.has(c.job) && (c.traits?.honesty ?? 1) < 0.3));
export const hackSkill = c => 1 + Math.round((c.traits?.ambition ?? 0.5) * 1.5 + (HACK_JOBS.has(c.job) ? 0.8 : 0) + (c.crook === 'Fraudster' ? 0.5 : 0));   // 1-4

// w: { citizens(), where(c), savings(), takeSavings(n), report(c), notice(t), mapTo(pos, name) }
export function createPhoneSecurity(w) {
  let S = null, clock = 0;
  const data = s => { S = s; s.sec ||= { level: 0, log: [], scouted: {}, next: 0 }; return s.sec; };
  const name = id => w.citizens()[id]?.name || 'Unknown';
  const fmtAgo = at => { const m = Math.round((Date.now() - at) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };

  // every so often (on average about once every 20 minutes of play) someone has a go
  function tick(dt, state, save) {
    clock += dt; if (clock < 60) return; clock = 0;
    const sec = data(state); if (Math.random() > 0.05) return;
    const pool = w.citizens().filter(c => isHacker(c) && !(c.jail > 0)); if (!pool.length) return;
    const h = pool[Math.floor(Math.random() * pool.length)], L = SEC_LEVELS[sec.level], have = w.savings();
    const e = { at: Date.now(), who: h.id, known: false, blocked: false, stolen: 0, back: 0, reported: false };
    if (L && Math.random() < L.block) { e.blocked = true; e.known = true; w.notice(`🛡️ Security blocked a hack on your phone. It came from ${h.name}.`); }
    else {
      e.stolen = have > 0 ? w.takeSavings(Math.max(1, Math.min(400, Math.round(have * (0.05 + Math.random() * 0.1))))) : 0;
      e.known = !!L && Math.random() < L.trace;
      const what = e.stolen ? `${e.stolen} gold was taken from your bank account` : 'they went through your phone, but your bank account was empty';
      w.notice(e.known ? `⚠️ Your phone was hacked by ${h.name}: ${what}. Open Security to find them or report them.` : `⚠️ Your phone was hacked: ${what}. You don't know who did it${L ? '' : ' (no Security app)'}.`);
    }
    sec.log.unshift(e); sec.log.length = Math.min(sec.log.length, 30); save();
  }

  function scout(e) {
    const c = w.citizens()[e.who]; if (!c) return 'They\'ve vanished without a trace.';
    const sec = S.sec, p = w.where(c), skill = hackSkill(c);
    sec.scouted[c.id] = Date.now();
    return { c, skill, p, lines: [['Name', c.name], ['Age', String(c.age)], ['Job', c.job], ['Lives in', c.city || 'unknown'], ['Hacking skill', '★'.repeat(skill) + '☆'.repeat(4 - skill)], ['Money', c.wealth > 600 ? 'well off' : c.wealth > 200 ? 'getting by' : 'skint'], ['Where now', p ? 'located (see the map)' : 'out of town'], ['In jail', c.jail > 0 ? 'yes' : 'no']] };
  }

  function report(e) {
    const c = w.citizens()[e.who]; if (!c) return 'There\'s nobody to report.';
    if (e.reported) return 'You\'ve already reported this.';
    e.reported = true; w.report(c);
    return `🚔 You sent your security log to the police. They've opened a fraud case against ${c.name}; the court will decide.`;
  }

  // the app's screen: h = { frame, row, button, esc, save, go, buy(price) }
  function render(h, state) {
    const sec = data(state), L = SEC_LEVELS[sec.level];
    const body = h.frame('Security', `<p style="opacity:.75;margin-top:-4px">${L ? `🛡️ ${L.name} is protecting your phone.` : '⚠️ Your phone isn\'t protected.'}</p>`);
    if (!sec.level) body.append(h.button('Turn on Cryptic Shield (free with the app)', () => { sec.level = 1; h.save(); h.go('security'); }));
    const nextL = SEC_LEVELS[sec.level + 1];
    if (sec.level && nextL) body.append(h.button(`Upgrade to ${nextL.name} (${nextL.price} gold)`, () => { if (!h.buy(nextL.price)) return; sec.level++; h.save(); h.go('security'); }, 'g'));
    if (L) body.append(h.row('<b>Blocks</b>', Object.assign(document.createElement('span'), { textContent: Math.round(L.block * 100) + '% of attacks' })), h.row('<b>Traces</b>', Object.assign(document.createElement('span'), { textContent: Math.round(L.trace * 100) + '% of attackers' })));
    body.append(Object.assign(document.createElement('h3'), { textContent: 'Attacks on your phone' }));
    if (!sec.log.length) body.insertAdjacentHTML('beforeend', '<p style="opacity:.7">None yet.</p>');
    const out = document.createElement('p'); out.style.cssText = 'background:#ffffff14;border-radius:10px;padding:8px;display:none';
    for (const e of sec.log) {
      const who = e.known ? h.esc(name(e.who)) : 'Unknown';
      const r = h.row(`<b>${e.blocked ? '🛡️ Blocked' : '⚠️ Hacked'}</b> · ${who}<br><small style="opacity:.7">${fmtAgo(e.at)}${e.stolen ? ` · ${e.stolen} gold taken${e.back ? `, ${e.back} back` : ''}` : ''}${e.reported ? ' · reported' : ''}</small>`);
      if (e.known && L) {
        const acts = document.createElement('div'); acts.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px';
        const say = t => { if (typeof t === 'string') { out.style.display = ''; out.textContent = t; } h.save(); };
        acts.append(
          h.button('🔍 Scout', () => { const s = scout(e); if (typeof s === 'string') return say(s); out.style.display = ''; out.innerHTML = s.lines.map(([a, b]) => `<b>${h.esc(a)}:</b> ${h.esc(b)}`).join('<br>'); if (s.p) { const m = h.button('Show on the map', () => w.mapTo(s.p, s.c.name), 'g'); m.style.marginTop = '6px'; out.append(document.createElement('br'), m); } h.save(); }, 'g'),
          h.button('🚔 Report', () => { say(report(e)); }, 'g'));
        r.firstChild.append(acts);
      }
      body.append(r);
    }
    body.insertBefore(out, [...body.children].find(x => x.tagName === 'H3') || null);
  }
  return { tick, render };
}
