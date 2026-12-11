// Prepares the page. Runs once at start and again after a language switch.
import { $, $$, els } from './core.js';
import { paint, resetScroll } from './scroll.js';
import { watch } from './reveal.js';

export const init = () => {
  // Split the goal sentence into words so each one can light up.
  const p = $('.direction p');
  if (!p.dataset.ready) {
    const words = p.textContent.trim().split(/\s+/);
    p.textContent = '';
    words.forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; p.append(i ? ' ' : '', s); });
    p.dataset.ready = 1;
  }
  resetScroll();
  for (const k of Object.keys(els)) delete els[k];
  Object.assign(els, {
    hero: $('.hero'), card: $('.card'), direction: $('.direction'), words: $$('.direction p span'),
    shapes: $$('.ring,.dome,.neuron,.cube'), peeks: $$('.job .peek'), top: $('.totop'), contact: $('#contact'),
  });
  watch();
  paint();
};
