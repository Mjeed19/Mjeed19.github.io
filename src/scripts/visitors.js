// Visit counter in the footer. Each new visit counts once (reloads and the language switch in the same tab
// do not count again). The last number seen is shown at once, then replaced by the fresh total.
import { $, calm, fetchQuick } from './core.js';

const nf = new Intl.NumberFormat('en-US');
const api = 'https://abacus.jasoncameron.dev';
let visits = null, shown = 0, askedAt = 0;
export const hasVisits = () => visits !== null;

// Browser storage can be switched off; then nothing is remembered and nothing breaks.
const store = (name, key, value) => { try { const box = window[name]; value === undefined ? (value = box.getItem(key)) : box.setItem(key, value); } catch { value = null; } return value; };

export const showVisits = (animate) => {
  const c = $('.count[data-ns]'); if (!c || visits === null) return;
  const b = $('b', c), fmt = (n) => nf.format(Math.round(n)), from = shown, to = visits;
  c.hidden = false; c.classList.add('on'); shown = to;
  if (!animate || calm.matches || from === to) { b.textContent = fmt(to); return; }
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return; io.disconnect();
    const t0 = performance.now(), step = (t) => { const k = Math.min(1, (t - t0) / 1200); b.textContent = fmt(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  io.observe(c);
};

const ask = async (path, hit) => {
  for (let tries = 0; tries < 2; tries++) {
    try {
      let r = await fetchQuick(`${api}/${hit ? 'hit' : 'get'}/${path}`, 5000, { cache: 'no-store' });
      if (r.status === 404 && !hit) r = await fetchQuick(`${api}/hit/${path}`, 5000, { cache: 'no-store' });
      if (r.ok) { const { value } = await r.json(); if (Number.isFinite(value)) return value; }
    } catch {}
    await new Promise((ok) => setTimeout(ok, 1500));
  }
  return null;
};

export const countVisit = async () => {
  const c = $('.count[data-ns]'); if (!c) return;
  const path = `${encodeURIComponent(c.dataset.ns)}/${encodeURIComponent(c.dataset.key)}`;
  const known = Number(store('localStorage', 'visits-last'));
  if (known > 0) { visits = known; showVisits(false); }
  const hit = store('sessionStorage', 'visit-counted') !== '1';
  const value = await ask(path, hit);
  askedAt = Date.now();
  if (value === null) { if (visits === null) c.hidden = true; return; }
  if (hit) store('sessionStorage', 'visit-counted', '1');
  store('localStorage', 'visits-last', String(value));
  visits = Math.max(value, visits ?? 0); showVisits(true);
};

// Coming back to the tab after a while shows the latest total.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && askedAt && Date.now() - askedAt > 60000) countVisit(); });
