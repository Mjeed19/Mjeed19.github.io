// One click handler and one key handler for the whole page (they keep working after a language switch).
import { $, toast } from './core.js';
import { goTo } from './scroll.js';
import { menu, sheetOpen, sheetClose } from './panels.js';
import { swap } from './language.js';

document.addEventListener('click', (e) => {
  const t = e.target, lang = t.closest('.lang a'), jump = t.closest('a[href^="#"]');
  // Details panels: close button or a click outside the panel.
  if (t.closest('[data-close]') || t.matches('dialog.sheet')) return sheetClose(t.closest('dialog'));
  // Back to top (floating button and footer button).
  if (t.closest('.totop, .up')) { goTo($('#home')); $('.nav-top a').focus({ preventScroll: true }); return; }
  // Skill rows and certificate boxes turn black when tapped; one at a time per section.
  const pick = t.closest('#skills .row, #education .item');
  if (pick && !getSelection().toString()) {
    const on = !pick.classList.contains('sel');
    pick.closest('section').querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
    return pick.classList.toggle('sel', on);
  }
  // Open a details panel from its button, the project cover or the whole experience card.
  const open = t.closest('[data-open]');
  if (open && !t.closest('a') && !getSelection().toString()) return sheetOpen(open.dataset.open, open.matches('.more') ? open : $('.more', open.closest('article')) || open);
  if (lang && !e.metaKey && !e.ctrlKey) { e.preventDefault(); return swap(lang); }
  if (t.closest('.dots')) return menu(!$('.nav').classList.contains('open'));
  const soon = t.closest('[data-soon]');
  if (soon) return toast(soon.dataset.soon);
  if (!t.closest('.nav') || t.closest('.links a')) menu(false);
  if (jump) { const el = $(jump.getAttribute('href')); if (el) { e.preventDefault(); goTo(el); } }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('.nav').classList.contains('open')) { menu(false); $('.dots').focus(); }
});
