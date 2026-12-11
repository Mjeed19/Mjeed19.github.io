// Builds the site into dist/. No packages needed.
//   node build.mjs              the real site (GitHub runs this on every change)
//   PREVIEW=1 node build.mjs    preview version (no downloads, counter off)
import { writeFileSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { bundleCss, bundleJs } from './src/build/bundle.mjs';
import { loadJson, checkFiles, checkRequired } from './src/build/content.mjs';
import { ui } from './src/templates/i18n.mjs';
import { profile } from './src/templates/profile.mjs';
import { page } from './src/templates/page.mjs';
import { notFound, robots, sitemap } from './src/templates/notfound.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const at = (p) => join(root, p);

try {
  const set = loadJson(root, 'content/settings.json');
  checkFiles(root, set, 'content/settings.json');
  const shared = {
    set, p: profile(set), preview: process.env.PREVIEW === '1',
    css: bundleCss(at('src/styles')),
    js: bundleJs(at('src/scripts/main.js'), at('src/scripts/vendor/lenis.min.js')),
  };

  const pages = { en: 'index.html', ar: 'ar.html' };
  const html = {};
  for (const lang of Object.keys(pages)) {
    const file = `content/${lang}.json`, c = loadJson(root, file);
    checkRequired(c, file);
    checkFiles(root, c, file);
    html[lang] = page({ ...shared, lang, c, t: ui[lang] });
  }

  rmSync(at('dist'), { recursive: true, force: true });
  mkdirSync(at('dist'));
  cpSync(at('public'), at('dist'), { recursive: true });
  for (const [lang, file] of Object.entries(pages)) writeFileSync(at(`dist/${file}`), html[lang]);
  writeFileSync(at('dist/404.html'), notFound(shared));
  const base = (set.siteUrl || '').replace(/\/+$/, '');
  if (base) {
    writeFileSync(at('dist/robots.txt'), robots(base));
    writeFileSync(at('dist/sitemap.xml'), sitemap(base, new Date().toISOString().slice(0, 10)));
  }
  console.log('Built dist/index.html, dist/ar.html, 404.html' + (shared.set.siteUrl ? ', robots.txt and sitemap.xml' : ''));
} catch (e) {
  console.error(`Build stopped: ${e.message}`);
  process.exit(1);
}
