const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});try{
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000/';
for(const [w,h] of [[768,1024],[1024,768],[390,844],[320,568]]){
 await page.setViewportSize({width:w,height:h});await page.goto(base+'#credits');await page.locator('.credits-page').waitFor();assert.equal(await page.locator('.credit-entry').count(),17);assert.equal(await page.locator('.image-label').getByText('イメージ イラスト',{exact:true}).count(),17);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.goto(base+'#attraction/jaws');await page.locator('.parent-details > summary').click();await page.locator('.ride-detail .image-credit').waitFor();assert.ok((await page.locator('.image-credit').innerText()).includes('オリジナルSVG'));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 if(w===390)await page.screenshot({path:'/tmp/univa-v061-credit.png',fullPage:true});
}
await page.goto(base+'#parents');await page.locator('#height').fill('100');await page.locator('#accompanied').check();await page.getByRole('button',{name:'設定を保存・変更する'}).click();await page.goto(base+'#credits');await page.locator('.credits-page').waitFor();assert.equal(await page.locator('.credit-entry').count(),8);
await page.route('**/assets/*.svg',r=>r.abort());await page.reload();await page.waitForFunction(()=>[...document.querySelectorAll('.ride-image img')].every(i=>i.hidden));assert.equal(await page.locator('.image-fallback:not([aria-hidden])').count(),8);
assert.deepEqual(errors,[]);console.log('PASS: credits+detail / 4 viewports / filter / fallback / no JS exceptions');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
