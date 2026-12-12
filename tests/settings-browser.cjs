const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 try {
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000/';
 const open=async hash=>{await page.goto(base+'#'+hash);await page.locator(hash==='parents'?'#settings-form':'.filter-note').waitFor();};
 const save=async()=>{await page.getByRole('button',{name:'設定を保存・変更する'}).click();await page.getByText('設定を保存しました。下の確認欄も更新しました。',{exact:true}).waitFor();};
 await open('parents');assert.equal(await page.locator('#height').inputValue(),'');assert.equal(await page.locator('#age').inputValue(),'');assert.equal(await page.locator('#visitDate').inputValue(),'');
 await page.locator('#age').fill('6');await page.locator('#height').fill('111.1');await page.locator('#visitDate').fill('2026-12-12');await page.locator('#accompanied').check();
 const requests=[];page.on('request',r=>requests.push(r.url()));await save();assert.equal(requests.length,0);assert.equal(new URL(page.url()).search,'');
 await page.reload();assert.equal(await page.locator('#height').inputValue(),'111.1');assert.equal(await page.locator('#age').inputValue(),'6');assert.equal(await page.locator('#visitDate').inputValue(),'2026-12-12');
 await open('category/rides');assert.equal(await page.locator('.ride-card').count(),13);
 await open('parents');await page.locator('#height').fill('100');await save();await open('category/rides');assert.equal(await page.locator('.ride-card').count(),8);
 await page.goto(base+'#attraction/mario-kart');await page.locator('.empty-state').waitFor();assert.equal(await page.locator('.ride-detail').count(),0);
 await open('parents');assert.ok((await page.locator('.settings-review').innerText()).includes('最低身長107cm'));
 await page.locator('#accompanied').uncheck();await save();await open('category/rides');assert.equal(await page.locator('.ride-card').count(),0);await page.locator('.empty-state').waitFor();
 await open('parents');await page.locator('#height').fill('122');await save();await open('category/rides');assert.equal(await page.locator('.ride-card').count(),14);
 await open('parents');await page.locator('#includeUnknownOperations').uncheck();await save();await open('category/rides');assert.equal(await page.locator('.ride-card').count(),0);
 await open('parents');await page.locator('#height').fill('100.12');await page.getByRole('button',{name:'設定を保存・変更する'}).click();assert.ok((await page.locator('#settings-message').innerText()).includes('小数第1位'));await page.reload();assert.equal(await page.locator('#height').inputValue(),'122');
 await page.locator('#reset-settings').click();await page.reload();assert.equal(await page.locator('#height').inputValue(),'');await open('category/rides');assert.equal(await page.locator('.ride-card').count(),17);
 for(const [width,height] of [[768,1024],[1024,768],[390,844],[320,568]]){
  await page.setViewportSize({width,height});await open('parents');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(width===390)await page.screenshot({path:'/tmp/univa-v04-settings.png',fullPage:true});
 }
 // ストレージ取得・保存・削除をすべて拒否するブラウザでも操作を継続。
 const blocked=await browser.newContext();await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}}));
 const b=await blocked.newPage();b.on('pageerror',e=>errors.push(e.message));await b.goto(base+'#parents');await b.locator('#height').fill('100');await b.locator('#accompanied').check();await b.getByRole('button',{name:'設定を保存・変更する'}).click();assert.ok((await b.locator('#settings-message').innerText()).includes('保存できません'));await b.locator('a[href="#category/rides"]').click();await b.locator('.ride-grid').waitFor();assert.equal(await b.locator('.ride-card').count(),8);await b.locator('.parent-link').click();await b.locator('#reset-settings').click();await b.reload();assert.equal(await b.locator('#height').inputValue(),'');
 assert.deepEqual(errors,[]);await blocked.close();
 console.log('PASS: save+edit+reload / no requests or personal URL / filter / direct access / zero results / reasons / reset / invalid input / blocked localStorage / responsive settings / no JS exceptions');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
