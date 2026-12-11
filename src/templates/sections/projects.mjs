// Project cards. The cover and the "Details" button open the project's panel.
import { esc, url, each, arrow } from '../helpers.mjs';
import { more } from './parts.mjs';

export const projects = ({ c, t }) => `<section class="sec wrap" id="projects"><h2>${esc(c.projects.heading)}</h2>
<div class="grid" tabindex="0" role="group" aria-label="${esc(c.projects.heading)}">${each(c.projects.items, (p, i) => `
<article class="proj rv" style="--d:${i}"><div class="shot" data-open="p${i}"><img src="${url(p.image)}" alt="" width="900" height="900" loading="lazy" decoding="async"></div>
<h3>${url(p.icon) ? `<img src="${url(p.icon)}" alt="" width="40" height="40">` : ''}${esc(p.name)}</h3><p>${esc(p.text)}</p><p class="meta">${esc(p.meta)}</p><div class="go">${more(t, `p${i}`, p.name)}${url(p.link) ? arrow(url(p.link), t.code, `${p.name}, ${t.code}`) : ''}${url(p.demo) ? arrow(url(p.demo), t.demo, `${p.name}, ${t.demo}`) : ''}</div></article>`)}
</div><div class="pager" aria-hidden="true">${each(c.projects.items, (p, i) => `<i${i ? '' : ' class="on"'}></i>`)}</div></section>`;
