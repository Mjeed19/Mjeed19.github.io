// Shared helpers used by every other script.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const clamp = (n) => Math.min(1, Math.max(0, n));

// Elements the scroll effects use. Filled by init() and again after a language switch.
export const els = {};

// Network calls give up after a few seconds, so nothing on the page ever waits on a slow service.
export const fetchQuick = (url, ms = 4000, opts = {}) => fetch(url, AbortSignal.timeout ? { ...opts, signal: AbortSignal.timeout(ms) } : opts);

let toastTimer;
export const toast = (text) => {
  const t = $('.toast'); t.textContent = text; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3600);
};
