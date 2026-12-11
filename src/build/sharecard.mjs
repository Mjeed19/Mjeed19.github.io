// Draws the share picture (public/<settings.shareImage>) from the current content with headless Chrome.
//   node src/build/sharecard.mjs
// Runs before the build on every publish. If Chrome is missing or anything fails, the picture already in
// the repository is kept and the publish goes on: this step can never take the site down.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadJson } from './content.mjs';
import { shareCard } from '../templates/sharecard.mjs';

const root = resolve(import.meta.dirname, '../..');
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const chromes = [process.env.CHROME, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].filter(Boolean);

// Talks to Chrome over its DevTools connection (Node's built-in WebSocket, no packages).
const devtools = (wsUrl) => new Promise((ready, fail) => {
  const ws = new WebSocket(wsUrl), waiting = new Map(), events = [];
  let id = 0;
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id && waiting.has(m.id)) { const [ok, no] = waiting.get(m.id); waiting.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); }
    else if (m.method) events.push(m.method);
  };
  ws.onerror = () => fail(new Error('could not connect to Chrome'));
  ws.onopen = () => ready({
    send: (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); }),
    seen: (method) => events.includes(method),
    close: () => ws.close(),
  });
});

const draw = async (html, out) => {
  const dir = mkdtempSync(join(tmpdir(), 'share-'));
  const page = join(dir, 'card.html');
  writeFileSync(page, html);
  let chrome = null;
  try {
    for (const bin of chromes) {
      const p = spawn(bin, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
        '--remote-debugging-port=0', `--user-data-dir=${join(dir, 'profile')}`, 'about:blank'], { stdio: 'ignore' });
      const started = await new Promise((ok) => { p.once('error', () => ok(false)); p.once('spawn', () => ok(true)); });
      if (started) { chrome = p; break; }
    }
    if (!chrome) throw new Error('Chrome was not found');
    const portFile = join(dir, 'profile', 'DevToolsActivePort');
    for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
    const port = readFileSync(portFile, 'utf8').split('\n')[0];
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const cdp = await devtools(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.enable');
    await cdp.send('Page.navigate', { url: pathToFileURL(page).href });
    for (let i = 0; i < 150 && !cdp.seen('Page.loadEventFired'); i++) await sleep(100);
    const check = await cdp.send('Runtime.evaluate', {
      awaitPromise: true, returnByValue: true,
      expression: `document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode()))).then(() => [...document.images].every((i) => i.naturalWidth > 0) && document.fonts.check('800 76px Archivo'))`,
    });
    if (check.result.value !== true) throw new Error('the photo or the fonts did not load');
    await sleep(150);
    const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
    cdp.close();
    writeFileSync(out, Buffer.from(shot.data, 'base64'));
  } finally {
    chrome?.kill();
    await sleep(200);
    rmSync(dir, { recursive: true, force: true });
  }
};

try {
  const read = (f) => loadJson(join(root, 'content'), f);
  const set = read('settings.json'), en = read('en.json'), ar = read('ar.json');
  if (!set.shareImage) process.exit(0);
  const out = join(root, 'public', set.shareImage);
  const html = shareCard({ en, ar, set, assets: pathToFileURL(join(root, 'public')).href + '/' });
  await Promise.race([draw(html, out), sleep(60000).then(() => { throw new Error('it took too long'); })]);
  console.log(`Share picture updated: public/${set.shareImage}`);
} catch (e) {
  console.log(`Share picture kept as it was (${e.message}).`);
}
process.exit(0);
