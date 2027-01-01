/* Deterministic render of the combiner player -> frames/ */
import http from 'node:http';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import puppeteer from 'puppeteer-core';

const root = new URL('..', import.meta.url).pathname;
const MIME = { '.html':'text/html', '.js':'text/javascript',
  '.mjs':'text/javascript', '.json':'application/json',
  '.jpg':'image/jpeg', '.png':'image/png', '.md':'text/plain' };
const server = http.createServer((req, res) => {
  const path = normalize(join(root, decodeURIComponent(req.url.split('?')[0])));
  if (!path.startsWith(root) || !existsSync(path)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[extname(path)] || 'application/octet-stream' });
  res.end(readFileSync(path));
});
await new Promise(r => server.listen(0, r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: process.env.HOME +
    '/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
page.on('pageerror', e => console.log('PAGE ERROR', e.message));
await page.goto(`http://127.0.0.1:${port}/player.html`, { waitUntil: 'networkidle0' });
await page.waitForFunction(() => window.__ready && window.__ready(), { timeout: 15000 });
const duration = await page.evaluate(() => window.__duration);
const fps = 60, total = Math.round(duration * fps);
console.log(`duration ${duration}s, ${total} frames`);
mkdirSync(new URL('frames', import.meta.url).pathname, { recursive: true });
for (let f = 0; f < total; f++) {
  await page.evaluate(fr => window.__step(fr), f);
  await page.screenshot({
    path: new URL(`frames/${String(f).padStart(4, '0')}.jpg`, import.meta.url).pathname,
    type: 'jpeg', quality: 92 });
  if (f % 60 === 0) console.log('frame', f);
}
await browser.close(); server.close();
console.log('render done');
