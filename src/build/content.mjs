// Reads the content files and stops the build with a clear message if something would break the site,
// so a typo in Pages CMS never publishes a broken page (the live site keeps the last good version).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const loadJson = (root, file) => {
  try { return JSON.parse(readFileSync(join(root, file), 'utf8')); }
  catch (e) { throw new Error(`${file} could not be read: ${e.message}`); }
};

// Every image or file a content field points to must exist in public/.
export const checkFiles = (root, data, file) => {
  const missing = [];
  const walk = (v, path) => {
    if (typeof v === 'string') {
      if (/^(img|files|fonts)\//.test(v) && !existsSync(join(root, 'public', v))) missing.push(`${path}: ${v}`);
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
  };
  walk(data, '');
  if (missing.length) throw new Error(`${file} points to files that are not in public/:\n  ${missing.join('\n  ')}`);
};

// The page needs these to exist; anything else may be left empty.
export const checkRequired = (c, file) => {
  const need = ['hero.name', 'hero.title', 'about.heading', 'direction', 'projects.items', 'experience.items', 'skills.items', 'education.items', 'contact.heading'];
  const gone = need.filter((p) => p.split('.').reduce((o, k) => o?.[k], c) == null);
  if (gone.length) throw new Error(`${file} is missing: ${gone.join(', ')}`);
};
