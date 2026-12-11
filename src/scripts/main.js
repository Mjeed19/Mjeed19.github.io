// Entry point. The build joins these files into one script on the page, in the order of their imports.
import { init } from './page.js';
import { countVisit } from './visitors.js';
import './events.js';

init();
countVisit();

// Once the page has fully loaded and the browser is idle, fetch the other language quietly so switching is instant.
addEventListener('load', () => (window.requestIdleCallback || setTimeout)(() => {
  const href = document.querySelector('.lang a')?.getAttribute('href');
  if (!href) return;
  const l = document.createElement('link'); l.rel = 'prefetch'; l.href = href; document.head.append(l);
}, { timeout: 3000 }));
