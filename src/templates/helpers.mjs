// Small helpers every template uses.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { icons } from './icons.mjs';

// Text is always escaped before it goes into the page.
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Pictures and files inside the site get a short fingerprint of their content (img/me.webp?v=1a2b3c4d),
// so browsers and link previews fetch a changed file at once, even when it keeps the same name.
const publicDir = fileURLToPath(new URL('../../public/', import.meta.url));
const prints = new Map();
export const stamp = (path) => {
  if (!/^(img|files)\//.test(path)) return path;
  if (!prints.has(path)) {
    let print = '';
    try { print = createHash('sha256').update(readFileSync(publicDir + path)).digest('hex').slice(0, 8); } catch {}
    prints.set(path, print);
  }
  return prints.get(path) ? `${path}?v=${prints.get(path)}` : path;
};
// Only web links, mail links and file paths inside the site are allowed.
export const url = (s = '') => (/^(https?:|mailto:|[\w./-]+$)/.test(s) ? esc(stamp(s.replace(/^\/(?!\/)/, ''))) : '');
export const each = (list, fn) => (list ?? []).map(fn).join('');

// A label whose letters roll on hover. Arabic stays one piece so its letters join.
export const roll = (text) => {
  const arabic = /[؀-ۿ]/.test(text), parts = arabic ? [text] : [...text];
  return `<span class="roll" dir="${arabic ? 'rtl' : 'ltr'}" aria-hidden="true">${parts.map((c, i) => `<span style="--i:${i}">${esc(c)}</span>`).join('')}</span>`;
};

// A text link with a small arrow box (GitHub, live demo, website).
export const arrow = (href, text, label) => `<a class="arrow" href="${href}" aria-label="${esc(label)}">${roll(text)}${icons.up}</a>`;
