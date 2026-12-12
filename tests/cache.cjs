// 実際のHTTPキャッシュを使い、新HTML + 旧JSの混在と版付きURLの復旧を確認する。
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const oldFile = file => execFileSync('git', ['show', `feat/univa-kids-v0.2:${file}`], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
const originalHtml = execFileSync('git', ['show', '0dcb67b:index.html'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
let phase = 'seed';
const requests = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  requests.push(url.pathname + url.search);
  const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
  res.setHeader('Content-Type', (types[path.extname(file)] || 'text/plain') + '; charset=utf-8');
  res.setHeader('Cache-Control', file === 'index.html' ? 'no-store' : 'public, max-age=3600');
  try {
    const body = file === 'index.html'
      ? (phase === 'seed' ? originalHtml : fs.readFileSync(path.join(root, file)))
      : (phase === 'seed' ? oldFile(file) : fs.readFileSync(path.join(root, file)));
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
(async () => {
  let browser;
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const base = `http://127.0.0.1:${server.address().port}/`;
    await page.goto(base + '#category/rides');
    await page.locator('.ride-card').first().waitFor();
    assert.ok((await page.locator('footer').innerText()).includes('Ver.0.3'));
    assert.equal(await page.locator('.ride-card').count(), 2);
    assert.ok((await page.locator('.ride-grid').innerText()).includes('くもの コースター'));
    assert.ok((await page.locator('.notice').innerText()).includes('つくりもの'));
    console.log('Reproduced: Ver.0.3 HTML + cached Ver.0.2 JS -> 2 fictional cards');
    phase = 'fixed';
    // キャッシュを消さずに、版付きURLを含む修正版HTMLへ移動する。
    await page.goto(base + '?release=0.3.1#category/rides');
    await page.locator('.ride-card').first().waitFor();
    assert.ok((await page.locator('footer').innerText()).includes('Ver.0.3.1'));
    assert.equal(await page.locator('.ride-card').count(), 8);
    assert.ok(!(await page.locator('main').innerText()).includes('くもの コースター'));
    for (const file of ['style.css', 'data.js', 'app.js']) {
      assert.ok(requests.includes('/' + file + '?v=0.3.1'));
      assert.equal(requests.filter(r => r === '/' + file).length, 1);
    }
    // 旧URLがまだキャッシュされていることも、キャッシュ消去なしで検証。
    const cachedOldData = await page.evaluate(() => fetch('./data.js').then(r => r.text()));
    assert.ok(cachedOldData.includes('sample-cloud-coaster'));
    assert.equal(requests.filter(r => r === '/data.js').length, 1);
    await page.waitForFunction(() => [...document.querySelectorAll('.ride-image img')].every(i => i.complete && i.naturalWidth > 0));
    await page.locator('a[href="#attraction/mario-kart"]').click();
    await page.locator('.ride-facts').waitFor();
    assert.ok((await page.locator('.ride-facts').innerText()).includes('107cm'));
    assert.ok(await page.locator('.official-link').getAttribute('href'));
    assert.deepEqual(errors, []);
    console.log('PASS: old cache retained / versioned CSS+data+app loaded / 8 cards+images / detail+official link / no JS errors');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
