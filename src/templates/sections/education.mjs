// Education (degrees) and certificates grouped by field.
import { esc, each } from '../helpers.mjs';
import { box, groups } from './parts.mjs';

export const education = ({ c }) => {
  const e = c.education;
  return `<section class="sec wrap" id="education"><h2>${esc(e.heading)}</h2>
<div class="edu"><i class="shape dome"></i>
<div class="edu-part">${e.degreesLabel ? `<h3 class="sub">${esc(e.degreesLabel)}</h3>` : ''}<ul class="boxes deg">${each(e.items, box)}</ul></div>
<div class="edu-part">${e.certificatesLabel ? `<h3 class="sub">${esc(e.certificatesLabel)}</h3>` : ''}<div class="cgroups">${each(groups(e.certificates), (g) => `<div class="cg">${g.name ? `<h4>${esc(g.name)}</h4>` : ''}<ul class="boxes">${each(g.items, box)}</ul></div>`)}</div></div>
</div></section>`;
};
