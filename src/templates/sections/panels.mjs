// Details panels (one dialog per project and per experience card). They stay closed until a card is opened.
import { esc, url, each, arrow } from '../helpers.mjs';
import { icons } from '../icons.mjs';

export const panels = ({ c, t }) => {
  const sheet = (id, head, body) => `<dialog class="sheet" id="${id}" aria-labelledby="${id}-t"><div class="panel"><button class="x" type="button" data-close aria-label="${t.close}">${icons.cross}</button><div class="scroll" data-lenis-prevent><header class="sh-head">${head}</header><div class="sh-body">${body}</div></div></div></dialog>`;
  const block = (title, html) => html ? `<div class="blk"><h4>${esc(title)}</h4>${html}</div>` : '';
  const sections = (list) => each(list, (s) => s.text ? block(s.title, `<p>${esc(s.text)}</p>`) : '');

  const project = (p, i) => sheet(`p${i}`,
    `${url(p.icon) ? `<img class="peek" src="${url(p.icon)}" alt="" width="120" height="120" loading="lazy" decoding="async">` : ''}${p.date ? `<p class="date">${esc(p.date)}</p>` : ''}<h3 id="p${i}-t">${esc(p.name)}</h3>${p.role ? `<p class="org">${esc(p.role)}</p>` : ''}`,
    `<p class="sh-lead">${esc(p.text)}</p>`
    + block(t.context, p.context && `<p>${esc(p.context)}</p>`)
    + sections(p.sections)
    + block(t.results, p.results?.length && `<ul class="res">${each(p.results, (r) => `<li><b>${esc(r.value)}</b><span>${esc(r.label)}</span></li>`)}</ul>`)
    + block(t.tools, p.tools?.length && `<ul class="chips">${each(p.tools, (x) => `<li>${esc(x)}</li>`)}</ul>`)
    + (url(p.link) || url(p.demo) ? `<div class="go">${url(p.link) ? arrow(url(p.link), t.code, `${p.name}, ${t.code}`) : ''}${url(p.demo) ? arrow(url(p.demo), t.demo, `${p.name}, ${t.demo}`) : ''}</div>` : ''));

  const job = (j, i) => sheet(`j${i}`,
    `${url(j.shape) ? `<img class="peek" src="${url(j.shape)}" alt="" width="480" height="480" loading="lazy" decoding="async">` : ''}<p class="date">${esc([j.date, j.place].filter(Boolean).join(' · '))}</p><h3 id="j${i}-t">${esc(j.role)}</h3><p class="org">${esc(j.org)}</p>${j.metric ? `<p class="big">${esc(j.metric)}<small>${esc(j.metricLabel)}</small></p>` : ''}`,
    block(t.did, j.points?.length && `<ul class="pts">${each(j.points, (x) => `<li>${esc(x)}</li>`)}</ul>`)
    + block(t.path, j.path?.length && `<ol class="path">${each(j.path, (s) => `<li><b>${esc(s.title)}</b><span>${esc(s.date)}</span></li>`)}</ol>`)
    + block(t.partners, j.partners?.length && `<div class="pgroups">${each(j.partners, (g) => `<div class="pg"><span>${esc(g.group)}</span><ul>${each(g.names, (n) => `<li>${esc(n)}</li>`)}</ul></div>`)}</div>${j.partnersNote ? `<p class="pnote">${esc(j.partnersNote)}</p>` : ''}`)
    + sections(j.sections)
    + (url(j.link) ? `<div class="go">${arrow(url(j.link), t.site, `${j.org}, ${t.site}`)}</div>` : ''));

  return each(c.projects.items, project) + each(c.experience.items, job);
};
