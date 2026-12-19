// What moves when the game changes its web address (move-game.js on the old address, move.html on the new one).
// Browsers keep saves separately for each address, so they have to be carried across.
export const NEW_HOME = 'https://www.quizmathquestion.online';
export const OLD_HOMES = ['https://anotherworld.world', 'https://www.anotherworld.world', 'https://aworldgame.vercel.app'];
// Everything the game saved, except what must never travel: sign-ins (you sign in again) and AI keys.
export const travels = key => !/^sb-|^supabase|auth-token|create[.:_-]?ai|api[.:_-]?key/i.test(key);
export function pack(store) { const out = {}; for (let i = 0; i < store.length; i++) { const k = store.key(i); if (travels(k)) out[k] = store.getItem(k); } return out; }
export const storyKeys = entries => Object.keys(entries).filter(k => SOLO.test(k));
export const SOLO = /^aw_solo_save_/;
// Put it all in, or nothing: if the browser runs out of room half way, everything goes back as it was.
export function unpack(entries, store) {
  const before = {}, todo = Object.entries(entries || {}).filter(([k, v]) => typeof v === 'string' && travels(k));
  try { for (const [k, v] of todo) { before[k] = store.getItem(k); store.setItem(k, v); if (store.getItem(k) !== v) throw new Error('not kept'); } return todo.length; }
  catch (e) { for (const [k, v] of Object.entries(before)) try { v === null ? store.removeItem(k) : store.setItem(k, v); } catch {} throw e; }
}
