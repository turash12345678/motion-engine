import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
const mime = { '.html':'text/html', '.js':'text/javascript', '.jpg':'image/jpeg', '.png':'image/png' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0] === '/' ? '/index.html' : req.url.split('?')[0]));
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' });
    res.end(data);
  });
});
await new Promise(r => server.listen(0, r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome',
  headless: true,
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${port}/index.html?render=1`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() => window.__ready);
await new Promise(r => setTimeout(r, 500));

const mode = process.argv[2] || 'proof';
const t0 = Date.now();
if (mode === 'proof') {
  const targets = [60, 240, 420, 570];
  let frame = 0;
  for (const target of targets) {
    await page.evaluate(([from, to]) => { for (let f = from; f <= to; f++) window.__step(f); }, [frame, target]);
    frame = target + 1;
    await page.screenshot({ path: path.join(root, `proof-${target}.png`) });
    console.log('proof', target, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
} else {
  const total = 600; // 10s @ 60fps
  fs.mkdirSync(path.join(root, 'frames'), { recursive: true });
  for (let f = 0; f < total; f++) {
    await page.evaluate(fr => window.__step(fr), f);
    await page.screenshot({ path: path.join(root, 'frames', String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92 });
    if (f % 60 === 0) console.log('frame', f, '/', total, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  console.log('done', total, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
await browser.close();
server.close();
process.exit(0);
