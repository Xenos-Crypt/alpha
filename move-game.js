// On the old address: the menu offers to carry your game to the new one. It opens move.html there, and the two windows
// pass the saves straight to each other inside your own browser. Nothing is deleted here.
import { NEW_HOME, OLD_HOMES, pack, storyKeys } from './move-list.js';
const menu = document.getElementById('menu');
if (OLD_HOMES.includes(location.origin) && menu) {
  const box = document.createElement('div'); box.id = 'moveGame'; box.hidden = true;
  box.innerHTML = '<b>Cedal World has a new address</b><span>Your Story Mode is saved in this browser, for this address only. Take it with you:</span><button type="button">Move my game</button>';
  const text = box.querySelector('span'), button = box.querySelector('button'); menu.querySelector('.panel p').after(box);   // (above the Story Mode button)
  let win = null;
  const look = () => { let has = false; try { has = storyKeys(pack(localStorage)).length > 0; } catch {} box.hidden = !has; };
  new MutationObserver(look).observe(menu, { attributes: true, attributeFilter: ['style'] }); look();
  button.onclick = () => { win = window.open(NEW_HOME + '/move.html', 'cedalMove'); text.textContent = win ? 'Carry on in the window that just opened. Keep this one open until it is done.' : 'Your browser blocked the new window. Allow pop-ups for this page and press again.'; };
  addEventListener('message', e => {
    if (!win || e.source !== win || e.origin !== NEW_HOME) return;
    if (e.data?.type === 'cedal-move-ready') win.postMessage({ type: 'cedal-move', entries: pack(localStorage) }, NEW_HOME);
    if (e.data?.type === 'cedal-move-done') { text.textContent = 'Done. Your game is at the new address now. Play there from now on: this copy will not follow.'; button.remove(); }
  });
}
