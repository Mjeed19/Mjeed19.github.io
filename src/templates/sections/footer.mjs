// Footer (status, visitor counter, quick links, contact) and the floating back-to-top button.
import { esc, roll } from '../helpers.mjs';
import { icons } from '../icons.mjs';
import { chips } from './header.mjs';

export const footer = (ctx) => {
  const { c, t, set, p, preview } = ctx;
  // The counter only runs on the published site; the preview shows a note instead.
  const count = p.counterNs && p.counterKey
    ? `<p class="count${preview ? ' later' : ''}" ${preview ? '' : `data-ns="${esc(p.counterNs)}" data-key="${esc(p.counterKey)}"`} role="status"><i aria-hidden="true"></i><b>${preview ? '' : '0'}</b><span>${preview ? t.countLater : t.visitors}</span></p>`
    : '';
  return `<footer><div class="wrap foot"><div><strong>${esc(c.hero.status)}</strong>${count}</div><div><h3>${t.links}</h3><ul>${chips(ctx)}<li><button class="chip up" type="button">${roll(t.top)}${icons.topSmall}</button></li></ul></div><div><h3>${t.contact}</h3><a class="mail" href="mailto:${esc(set.email)}" dir="ltr">${esc(set.email)}</a>${p.phone ? `<br><a class="mail tel" href="${p.tel}">${p.phoneText}</a>` : ''}${p.wa ? `<br><a class="mail" href="${p.wa}">${t.wa}</a>` : ''}</div></div><div class="mark" aria-hidden="true">${esc(c.hero.name)}</div></footer>
<button class="totop" type="button" aria-label="${t.top}">${icons.ring}${icons.top}</button>`;
};
