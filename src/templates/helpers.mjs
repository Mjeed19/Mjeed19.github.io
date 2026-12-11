// Small helpers every template uses.
import { icons } from './icons.mjs';

// Text is always escaped before it goes into the page.
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Only web links, mail links and file paths inside the site are allowed.
export const url = (s = '') => (/^(https?:|mailto:|[\w./-]+$)/.test(s) ? esc(s.replace(/^\/(?!\/)/, '')) : '');
export const each = (list, fn) => (list ?? []).map(fn).join('');

// A label whose letters roll on hover. Arabic stays one piece so its letters join.
export const roll = (text) => {
  const arabic = /[؀-ۿ]/.test(text), parts = arabic ? [text] : [...text];
  return `<span class="roll" dir="${arabic ? 'rtl' : 'ltr'}" aria-hidden="true">${parts.map((c, i) => `<span style="--i:${i}">${esc(c)}</span>`).join('')}</span>`;
};

// A text link with a small arrow box (GitHub, live demo, website).
export const arrow = (href, text, label) => `<a class="arrow" href="${href}" aria-label="${esc(label)}">${roll(text)}${icons.up}</a>`;
