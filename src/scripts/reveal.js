// Blocks fade in once as they reach the screen; looping animations only run while they can be seen.
import { $$ } from './core.js';

let seen, vis, near;
export const watch = () => {
  seen?.disconnect();
  seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach((e) => seen.observe(e));

  vis?.disconnect();
  vis = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle('vis', e.isIntersecting)), { rootMargin: '80px' });
  $$('.shape,.count').forEach((e) => vis.observe(e));

  // Shapes lower on the page load their image only when you get close to them.
  near?.disconnect();
  near = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('ld'); near.unobserve(e.target); }
  }), { rootMargin: '900px 0px' });
  $$('.ring,.dome').forEach((e) => near.observe(e));
};
