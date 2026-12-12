const {chromium}=require('playwright');const assert=require('node:assert/strict');const expected=require('./official-links.json');
(async()=>{const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});try{
const context=await browser.newContext();const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000/';
// 外部接続は行わず、別タブを開くブラウザー動作だけを隔離した応答で確認する。
await context.route('https://www.usj.co.jp/**',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>Link test fixture</title>'}));
for(const [id,links] of Object.entries(expected)){
 await page.goto(base+'#attraction/'+id);await page.locator('.official-actions').waitFor();
 assert.ok((await page.locator('.official-actions').innerText()).includes('しゃしんや のりものの ようすを みてみよう！'));
 for(const [selector,url] of [['.official-link',links.introduction],['.requirements-link',links.requirements]]){
  const link=page.locator(selector);assert.equal(await link.getAttribute('href'),url);assert.equal(await link.getAttribute('rel'),'noopener noreferrer');
  const opened=context.waitForEvent('page');await link.click();const popup=await opened;await popup.waitForLoadState();assert.equal(popup.url(),url);assert.equal(await popup.evaluate(()=>window.opener),null);await popup.close();
 }
}
for(const [w,h] of [[768,1024],[1024,768],[390,844],[320,568]]){await page.setViewportSize({width:w,height:h});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);if(w===390)await page.screenshot({path:'/tmp/univa-0621-buttons.png',fullPage:true});}
assert.deepEqual(errors,[]);console.log('PASS: all 17 exact introduction+unchanged requirements URLs / both buttons open separate tabs / noopener / 4 sizes / no JS errors (external response mocked)');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
