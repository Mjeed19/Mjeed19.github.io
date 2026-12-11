// Joins the styles and scripts into what goes inline in each page, so a visit needs one HTML file, no extra requests.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { Script } from 'node:vm';
import { stamp } from '../templates/helpers.mjs';

// Styles: every file in src/styles, in the order of their number prefix (comments are left out of the page).
// Pictures named in the styles get the same content fingerprint as in the page.
export const bundleCss = (dir) => readdirSync(dir).filter((f) => f.endsWith('.css')).sort()
  .map((f) => readFileSync(join(dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*\n/g, '\n').trim()).join('\n')
  .replace(/url\((img\/[\w.-]+)\)/g, (_, path) => `url(${stamp(path)})`);

// Scripts: real ES modules in src/scripts, joined in import order inside one block so nothing leaks into the page.
// Imports and the word "export" are removed; two files may not declare the same top-level name.
export const bundleJs = (entry, vendor) => {
  const order = [], seen = new Set();
  const visit = (file) => {
    if (seen.has(file)) return; seen.add(file);
    const code = readFileSync(file, 'utf8');
    for (const m of code.matchAll(/^import\s+(?:[^'"]+\s+from\s+)?['"](\.[^'"]+)['"];?$/gm)) visit(resolve(dirname(file), m[1]));
    order.push({ file, code });
  };
  visit(resolve(entry));
  const names = new Map();
  const parts = order.map(({ file, code }) => {
    const name = file.split('/').pop();
    for (const m of code.matchAll(/^(?:export\s+)?(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/gm)) {
      if (names.has(m[1])) throw new Error(`"${m[1]}" is declared in both ${names.get(m[1])} and ${name}`);
      names.set(m[1], name);
    }
    const body = code.replace(/^import\s+[^\n]*;?\n/gm, '').replace(/^export\s+/gm, '').replace(/^\s*\/\/.*\n/gm, '').trim();
    return `// ${name}\n${body}`;
  });
  const lib = readFileSync(vendor, 'utf8').replace(/\/\/# sourceMapping.*/, '');
  const js = `(()=>{${lib}\n})();\n{\n${parts.join('\n\n')}\n}\n`;
  // Compile the finished script once, so a mistake (such as a name declared twice) stops the build
  // instead of reaching the live site.
  try { new Script(js); } catch (e) { throw new Error(`the page script does not compile: ${e.message}`); }
  return js;
};
