// Menu (with the links to each section) and the language switch.
import { roll } from '../helpers.mjs';

export const sectionIds = ['about', 'projects', 'experience', 'skills', 'education', 'contact'];

// The section links, used in the menu and again in the footer.
export const chips = ({ t }) => sectionIds.map((n, i) => `<li style="--n:${i}"><a class="chip" href="#${n}" aria-label="${t[n]}">${roll(t[n])}</a></li>`).join('');

export const header = (ctx) => {
  const { t, lang } = ctx;
  return `<nav class="nav" aria-label="${t.menu}">
<div class="nav-top"><a href="#home">${t.short}</a><button class="dots" type="button" aria-label="${t.menu}" aria-expanded="false" aria-controls="links"><i></i></button></div>
<div class="links" id="links"><ul>${chips(ctx)}</ul></div>
</nav>
<div class="lang" role="group" aria-label="${t.langLabel}">${lang === 'en' ? '<b aria-current="true">EN</b><a href="ar.html" lang="ar" aria-label="العربية">ع</a>' : '<a href="index.html" lang="en" aria-label="English">EN</a><b aria-current="true">ع</b>'}</div>`;
};
