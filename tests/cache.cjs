// 実際のHTTPキャッシュを使い、新HTML + 旧JSの混在と版付きURLの復旧を確認する。
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const oldFile = file => execFileSync('git', ['show', `31f8cff:${file}`], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
const originalHtml = execFileSync('git', ['show', '31f8cff:index.html'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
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
    assert.ok((await page.locator('footer').innerText()).includes('Ver.0.6.3.1'));
    assert.equal(await page.locator('.ride-card').count(), 17);
    assert.ok((await page.locator('.ride-grid').innerText()).includes('ちょうせんじょう'));
    console.log('Seeded: Ver.0.6.3.1 CSS+JS cached before Ver.0.6.4 update');
    await page.locator('[data-favorite="mario-kart"]').click();
    await page.locator('.parent-link').click();
    await page.locator('#height').fill('122');
    await page.getByRole('button', { name: '設定を保存・変更する' }).click();
    await page.goto(base + '#preferences');
    await page.locator('[name=likes][value=magic]').check();
    await page.getByRole('button',{name:'このみを ほぞんする'}).click();
    const oldPreferences = await page.evaluate(()=>localStorage.getItem('univa-kids.preferences.v1'));
    phase = 'fixed';
    // キャッシュを消さずに、版付きURLを含む修正版HTMLへ移動する。
    await page.goto(base + '?release=0.6.4#category/rides');
    await page.locator('.ride-card').first().waitFor();
    assert.ok((await page.locator('footer').innerText()).includes('Ver.0.6.4'));
    assert.equal(await page.locator('.ride-card').count(), 14);
    assert.ok(!(await page.locator('main').innerText()).includes('くもの コースター'));
    for (const file of ['style.css', 'data.js', 'app.js']) {
      assert.ok(requests.includes('/' + file + '?v=0.6.4'));
      assert.equal(requests.filter(r => r === '/' + file + '?v=0.6.3.1').length, 1);
    }
    assert.ok(requests.includes('/settings.js?v=0.6.4'));
    assert.ok(requests.includes('/preferences.js?v=0.6.4'));
    assert.ok(requests.includes('/portal-data.js?v=0.6.4'));
    assert.ok(requests.includes('/portal.js?v=0.6.4'));
    assert.equal(await page.evaluate(()=>localStorage.getItem('univa-kids.preferences.v1')),oldPreferences);
    await page.locator('.parent-link').click();
    await page.locator('#settings-form').waitFor();
    assert.equal(await page.locator('#height').inputValue(), '122');
    assert.ok(requests.includes('/discovery.js?v=0.6.4'));
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('univa-kids.favorites.v1')).ids[0]),'mario-kart');
    await page.locator('.back[href="#home"]').click();
    await page.goto(base + '?release=0.6.4#category/rides');
    // 旧URLがまだキャッシュされていることも、キャッシュ消去なしで検証。
    const cachedOldData = await page.evaluate(() => fetch('./data.js?v=0.6.3.1').then(r => r.text()));
    assert.ok(cachedOldData.includes('ちょうせんじょう'));
    assert.equal(requests.filter(r => r === '/data.js?v=0.6.3.1').length, 1);
    await page.waitForFunction(() => [...document.querySelectorAll('.ride-image img')].every(i => i.complete && i.naturalWidth > 0));
    await page.locator('a[href="#attraction/mario-kart"]').click();
    await page.locator('.parent-details > summary').click();
    await page.locator('.ride-facts').waitFor();
    assert.ok((await page.locator('.ride-facts').innerText()).includes('107cm'));
    assert.ok(await page.locator('.official-link').getAttribute('href'));
    assert.deepEqual(errors, []);
    console.log('PASS: old cache retained / versioned CSS+data+app loaded / 14 candidates at saved 122cm+images / 17 registered / detail+official link / no JS errors');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
