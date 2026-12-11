// Switch language in place with a short fade and keep the reading position.
// If the other page does not arrive within 3 seconds, the browser simply opens it.
import { $, $$, calm, fetchQuick } from './core.js';
import { lenis } from './scroll.js';
import { init } from './page.js';
import { showVisits, hasVisits } from './visitors.js';

export const swap = async (link) => {
  const href = link.getAttribute('href');
  try {
    const res = await fetchQuick(href, 3000);
    if (!res.ok) throw 0;
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    if (!$('.card', doc)) throw 0;
    const parts = () => $$('main section');
    const i = parts().findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.4);
    const shift = i < 0 ? 0 : parts()[i].getBoundingClientRect().top;
    const apply = () => {
      $$('script', doc.body).forEach((s) => s.remove());
      document.documentElement.lang = doc.documentElement.lang;
      document.documentElement.dir = doc.documentElement.dir;
      document.title = doc.title;
      document.body.replaceChildren(...doc.body.childNodes);
      $$('h1,.role,.pin,.hero-foot,.id .shape').forEach((e) => { e.style.animationDelay = '-9s'; });
      const top = i > 0 ? parts()[i].getBoundingClientRect().top + scrollY - shift : scrollY;
      if (lenis) { lenis.resize(); lenis.scrollTo(top, { immediate: true, force: true }); } else scrollTo({ top, behavior: 'instant' });
      $$('.rv').forEach((e) => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('on'); });
      init(); showVisits(false);
      if (!hasVisits()) { const c = $('.count[data-ns]'); if (c) c.hidden = true; }
    };
    if (document.startViewTransition && !calm.matches) await document.startViewTransition(apply).updateCallbackDone; else apply();
    try { history.replaceState(null, '', href); } catch {}
    $('.lang a').focus({ preventScroll: true });
  } catch { location.href = link.href; }
};
