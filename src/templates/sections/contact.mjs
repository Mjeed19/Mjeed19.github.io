// Contact: one large row per way to reach him.
import { esc, url, each } from '../helpers.mjs';
import { icons } from '../icons.mjs';

export const contact = ({ c, t, set, p }) => {
  const ways = [
    p.wa && { label: t.wa, value: t.waText, href: p.wa, icon: icons.chat, main: true, ext: true },
    p.phone && { label: t.phone, value: p.phoneText, href: p.tel, ltr: true },
    set.email && { label: t.email, value: set.email, html: esc(set.email).replace('@', '@<wbr>'), href: `mailto:${esc(set.email)}`, ltr: true },
    url(set.linkedin) && { label: 'LinkedIn', value: p.linkedinName, href: url(set.linkedin), ltr: true, ext: true },
    url(set.github) && { label: 'GitHub', value: '@' + p.githubName, href: url(set.github), ltr: true, ext: true },
  ].filter(Boolean);
  return `<section class="contact wrap" id="contact">
<div class="talk"><h2>${esc(c.contact.heading)}</h2><p>${esc(c.contact.text)}</p><i class="shape ring"></i></div>
<ul class="ways">${each(ways, (w, i) => `<li class="rv" style="--d:${i}"><a class="way${w.main ? ' main' : ''}" href="${w.href}"${w.ext ? ' target="_blank" rel="noopener"' : ''}><span class="k">${w.icon || ''}${esc(w.label)}</span><b${w.ltr ? ' dir="ltr"' : ''}>${w.html || esc(w.value)}</b><i class="ic">${icons.up}</i></a></li>`)}</ul>
</section>`;
};
