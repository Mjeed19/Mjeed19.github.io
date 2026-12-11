// Smooth scrolling and every effect that follows the scroll position:
// the photo card flip, the goal sentence lighting up, the experience shapes, the hero shapes and the back-to-top ring.
import { $, $$, calm, clamp, els } from './core.js';

// Smooth wheel scrolling (Lenis, MIT). Touch keeps the phone's own scrolling.
export const lenis = !calm.matches && window.Lenis ? new Lenis({ lerp: 0.1 }) : null;
if (lenis) {
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

const wideQ = matchMedia('(min-width:901px), (orientation:landscape) and (max-height:500px)');
export const goTo = (el, jump) => {
  const wide = wideQ.matches, at = (e) => e.getBoundingClientRect().top + scrollY;
  const top = el.id === 'home' ? 0 : el.id === 'about' && wide ? at(el) : at($('h2', el)) - 112;
  if (lenis) lenis.scrollTo(top, jump ? { immediate: true, force: true } : { duration: 1.3 });
  else scrollTo({ top, behavior: 'instant' });
};

// Only writes a style when its value changed, so scrolling does no needless work.
const last = new Map();
const put = (el, key, val) => {
  const k = last.get(el) || {}; if (k[key] === val) return;
  k[key] = val; last.set(el, k);
  key[0] === '-' ? el.style.setProperty(key, val) : (el.style[key] = val);
};

// Positions are measured once (and again when the page changes size), so scrolling never forces a layout.
let geo = null;
const measure = () => {
  const y = scrollY, top = (el) => el.getBoundingClientRect().top + y, d = els.direction.getBoundingClientRect();
  geo = {
    heroH: els.hero.getBoundingClientRect().height, dTop: d.top + y, dH: d.height,
    peeks: els.peeks.map((p) => { const r = p.parentElement.getBoundingClientRect(); return { top: r.top + y, h: r.height }; }),
    contactTop: els.contact ? top(els.contact) : Infinity,
    max: document.documentElement.scrollHeight - innerHeight, vh: innerHeight,
  };
};

export const paint = (y = scrollY) => {
  if (!geo) measure();
  const vh = geo.vh, g = geo;
  const flip = clamp(y / g.heroH);
  put(els.card, '--p', calm.matches ? String(Math.round(flip)) : flip.toFixed(4));
  const len = g.dH - vh, lit = calm.matches ? 1 : clamp((y - g.dTop + vh * 0.12) / (len * 0.75 + vh * 0.12));
  els.words.forEach((w, i) => put(w, 'opacity', (0.15 + 0.85 * clamp(lit * (els.words.length + 2) - i)).toFixed(2)));
  els.peeks.forEach((p, i) => {
    const r = g.peeks[i], t0 = r.top - y; if (t0 > vh + 50 || t0 + r.h < -50) return;
    const t = calm.matches ? 0.5 : clamp((vh - t0) / (vh + r.h));
    put(p, 'transform', `rotate(${((t - 0.5) * -20).toFixed(1)}deg) translateY(${((t - 0.5) * -18).toFixed(0)}px)`);
  });
  els.shapes.forEach((s, i) => {
    const f0 = s.dataset.f0 ? +s.dataset.f0 : 4 + i * 9, f = calm.matches ? f0 : (Math.floor(y / 14) + f0) % 36;
    put(s, 'backgroundPosition', `${(f % 6) * 20}% ${Math.floor(f / 6) * 20}%`);
  });
  if (els.top) {
    put(els.top, '--k', (100 - (g.max > 0 ? clamp(y / g.max) : 0) * 100).toFixed(0));
    // Shows once the about section has passed, and hides before the contact rows so it never covers text.
    const show = y > g.dTop - vh * 0.2 && g.contactTop - y > vh * 0.85;
    if (show !== els.top.classList.contains('show')) els.top.classList.toggle('show', show);
  }
};

// Forget measured positions and written styles (after a language switch the elements are new).
export const resetScroll = () => { last.clear(); geo = null; };

const remeasure = () => { if (!els.hero) return; measure(); paint(); };
new ResizeObserver(remeasure).observe(document.body);
document.fonts?.ready.then(remeasure);
addEventListener('resize', remeasure);

// With smooth scrolling the position comes from the scroller itself, so reading it costs nothing.
if (lenis) lenis.on('scroll', (l) => paint(l.scroll));
else addEventListener('scroll', () => paint(scrollY), { passive: true });

// Dots under the swipeable project row on phones.
document.addEventListener('scroll', (e) => {
  const g = e.target;
  if (!(g instanceof Element) || !g.matches('.grid')) return;
  const step = g.firstElementChild.getBoundingClientRect().width + 14, n = Math.round(Math.abs(g.scrollLeft) / step);
  $$('.pager i').forEach((d, i) => d.classList.toggle('on', i === Math.min(n, g.children.length - 1)));
}, { capture: true, passive: true });
