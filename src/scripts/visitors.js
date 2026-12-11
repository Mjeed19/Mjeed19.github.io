// Visitor counter in the footer: one count per browser, then the total is only read.
import { $, calm, fetchQuick } from './core.js';

const nf = new Intl.NumberFormat('en-US');
let visits = null;
export const hasVisits = () => visits !== null;

export const showVisits = (animate) => {
  const c = $('.count[data-ns]'); if (!c || visits === null) return;
  const b = $('b', c), fmt = (n) => nf.format(Math.round(n));
  c.classList.add('on');
  if (!animate || calm.matches) { b.textContent = fmt(visits); return; }
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return; io.disconnect();
    const t0 = performance.now(), step = (t) => { const k = Math.min(1, (t - t0) / 1400); b.textContent = fmt(visits * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  io.observe(c);
};

export const countVisit = async () => {
  const c = $('.count[data-ns]'); if (!c) return;
  const api = 'https://abacus.jasoncameron.dev', path = `${encodeURIComponent(c.dataset.ns)}/${encodeURIComponent(c.dataset.key)}`;
  let counted = false; try { counted = localStorage.getItem('visit-counted') === '1'; } catch {}
  try {
    let r = await fetchQuick(`${api}/${counted ? 'get' : 'hit'}/${path}`);
    if (r.status === 404) r = await fetchQuick(`${api}/hit/${path}`);
    if (!r.ok) throw 0;
    const { value } = await r.json();
    if (!Number.isFinite(value)) throw 0;
    try { localStorage.setItem('visit-counted', '1'); } catch {}
    visits = value; showVisits(true);
  } catch { c.hidden = true; }
};
