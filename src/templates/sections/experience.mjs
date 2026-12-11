// Experience cards. The whole card opens its panel.
import { esc, url, each } from '../helpers.mjs';
import { more } from './parts.mjs';

export const experience = ({ c, t }) => `<section class="sec wrap" id="experience"><h2>${esc(c.experience.heading)}</h2>
<div class="cards">${each(c.experience.items, (j, i) => `<article class="job rv" style="--d:${i}" data-open="j${i}">${url(j.shape) ? `<img class="peek" src="${url(j.shape)}" alt="" width="480" height="480" loading="lazy" decoding="async">` : ''}<p class="date">${esc(j.date)}</p><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)}</p>${j.metric ? `<p class="big">${esc(j.metric)}<small>${esc(j.metricLabel)}</small></p>` : ''}<p class="txt">${esc(j.text)}</p>${more(t, `j${i}`, j.role)}</article>`)}</div></section>`;
