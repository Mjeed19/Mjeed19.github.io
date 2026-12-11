// The whole page: head, menu, sections in order, footer, panels, and the inline styles and script.
import { esc, url } from './helpers.mjs';
import { header } from './sections/header.mjs';
import { hero, goal } from './sections/hero.mjs';
import { projects } from './sections/projects.mjs';
import { experience } from './sections/experience.mjs';
import { skills } from './sections/skills.mjs';
import { education } from './sections/education.mjs';
import { contact } from './sections/contact.mjs';
import { footer } from './sections/footer.mjs';
import { panels } from './sections/panels.mjs';

// Address tags: the page's own address, its other language, and the card shown when the link is shared.
// They use the full site address when settings.siteUrl is set; otherwise relative links.
const share = ({ lang, c, set }) => {
  const base = (set.siteUrl || '').replace(/\/+$/, '');
  const at = (path) => (base ? `${base}/${path}` : path || 'index.html');
  const self = at(lang === 'en' ? '' : 'ar.html');
  const img = url(set.shareImage);
  return [
    base && `<link rel="canonical" href="${self}">`,
    `<link rel="alternate" hreflang="en" href="${at(base ? '' : 'index.html')}"><link rel="alternate" hreflang="ar" href="${at('ar.html')}">`,
    base && `<link rel="alternate" hreflang="x-default" href="${at('')}">`,
    `<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(c.seoTitle.split(',')[0].split('،')[0])}"><meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">`,
    `<meta property="og:title" content="${esc(c.seoTitle)}"><meta property="og:description" content="${esc(c.seoDescription)}">`,
    base && `<meta property="og:url" content="${self}">`,
    base && img && `<meta property="og:image" content="${at(img)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(c.seoTitle)}"><meta name="twitter:card" content="summary_large_image">`,
  ].filter(Boolean).join('\n');
};

export const page = (ctx) => {
  const { lang, c, t, set, css, js } = ctx;
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${t.dir}">
<head>
<script>document.documentElement.classList.add('js')</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.seoTitle)}</title>
<meta name="description" content="${esc(c.seoDescription)}">
${share(ctx)}
<link rel="icon" href="img/ball.webp">
<meta name="theme-color" content="#f2f1ed">
<link rel="preload" href="fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>${lang === 'ar' ? '<link rel="preload" href="fonts/alexandria-ar.woff2" as="font" type="font/woff2" crossorigin>' : ''}<link rel="preload" href="${url(set.photo)}" as="image" fetchpriority="high">
<style>${css}</style>
</head>
<body>
${header(ctx)}
<main>
${hero(ctx)}
${goal(ctx)}
${projects(ctx)}
${experience(ctx)}
${skills(ctx)}
${education(ctx)}
${contact(ctx)}
</main>
${footer(ctx)}
${panels(ctx)}
<div class="toast" role="status"></div>
<script>${js}</script>
</body>
</html>`;
};
