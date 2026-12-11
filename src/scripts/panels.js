// The menu and the details panels for projects and experience.
import { $, calm } from './core.js';
import { lenis } from './scroll.js';

export const menu = (open) => { $('.nav').classList.toggle('open', open); $('.dots').setAttribute('aria-expanded', open); };

let opener = null;
export const sheetOpen = (id, from) => {
  const d = document.getElementById(id); if (!d || d.open) return;
  opener = from; menu(false);
  lenis?.stop(); document.documentElement.classList.add('modal');
  d.showModal(); $('.scroll', d).scrollTop = 0;
};
export const sheetClose = (d) => {
  if (!d?.open || d.classList.contains('closing')) return;
  if (calm.matches) return d.close();
  d.classList.add('closing'); setTimeout(() => d.close(), 230);
};

// Escape closes with the same animation; closing gives the page its scroll back and returns focus.
document.addEventListener('cancel', (e) => { if (e.target.matches?.('.sheet')) { e.preventDefault(); sheetClose(e.target); } }, true);
document.addEventListener('close', (e) => {
  if (!e.target.matches?.('.sheet')) return;
  e.target.classList.remove('closing'); document.documentElement.classList.remove('modal'); lenis?.start();
  opener?.focus({ preventScroll: true }); opener = null;
}, true);
