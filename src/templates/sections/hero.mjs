// Hero and about share one pinned photo card that flips while scrolling. The goal sentence follows.
import { esc, url, each, roll } from '../helpers.mjs';

export const hero = ({ c, t, set, preview }) => {
  // Without a CV file (or in the preview) the button shows a short note instead of downloading.
  const cv = url(set.cv) && !preview
    ? `<a class="btn" href="${url(set.cv)}" download="${esc(set.cv.split('/').pop())}" aria-label="${t.cv}">${roll(t.cv)}</a>`
    : `<button class="btn" type="button" aria-label="${t.cv}" data-soon="${preview ? t.live : t.soon}">${roll(t.cv)}</button>`;
  return `<div class="top" id="home">
<div class="stage"><div class="pin"><div class="card"><img src="${url(set.photo)}" alt="${t.photo}" width="771" height="874" fetchpriority="high"><img src="${url(set.photoBack || set.photo)}" alt="" width="771" height="874"></div></div></div>
<section class="hero wrap">
<div class="id"><i class="shape neuron" data-f0="33"></i><h1>${esc(c.hero.name)}</h1><p class="role">${esc(c.hero.title)}</p><i class="shape cube" data-f0="2"></i></div>
<div class="hero-foot"><div class="cta">${cv}<a class="btn light" href="#contact" aria-label="${t.talk}">${roll(t.talk)}</a></div><p class="where">${esc(c.hero.place)} <b>${esc(c.hero.status)}</b></p></div>
</section>
<section class="about wrap" id="about">
<div class="a1"><h2>${esc(c.about.heading)}</h2><p class="lead">${esc(c.about.lead)}</p></div>
<div class="a2">${each(c.about.text, (p) => `<p>${esc(p)}</p>`)}<dl class="facts">${each(c.about.facts, (f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`)}</dl></div>
</section>
</div>`;
};

// The goal sentence; each word lights up while scrolling.
export const goal = ({ c }) => `<section class="direction wrap"><div><p>${esc(c.direction)}</p></div></section>`;
