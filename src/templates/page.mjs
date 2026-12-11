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
<meta property="og:title" content="${esc(c.seoTitle)}"><meta property="og:description" content="${esc(c.seoDescription)}">
<link rel="icon" href="img/ball.webp"><link rel="alternate" hreflang="en" href="index.html"><link rel="alternate" hreflang="ar" href="ar.html">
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
