// Skills: one row per category.
import { esc, each } from '../helpers.mjs';

export const skills = ({ c }) => `<section class="sec wrap" id="skills"><h2>${esc(c.skills.heading)}</h2>
${each(c.skills.items, (s) => `<div class="row rv"><h3>${esc(s.name)}</h3><ul class="tags">${each(s.list, (x) => `<li>${esc(x)}</li>`)}</ul></div>`)}
</section>`;
