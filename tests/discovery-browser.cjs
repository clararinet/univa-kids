const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 try{
 const ctx=await browser.newContext();const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000/';
 const go=async hash=>{await p.goto(base+'#'+hash);await p.waitForFunction(hash => { const m=document.querySelector('main'); return hash==='home'?!!m.querySelector('.hero'):hash==='parents'?!!m.querySelector('#settings-form'):hash==='favorites'?!!m.querySelector('.favorites-page'):hash.startsWith('category/')?!!m.querySelector('.ride-grid'):!!m.querySelector('.ride-detail, .empty-state'); },hash);};
 const search=async q=>{await go('home');await p.locator('#query').fill(q);await p.locator('.search button').click();await p.locator('.search-page').waitFor();};
 const star=p.locator('[data-favorite="mario-kart"]');
 await search('');assert.ok((await p.locator('main').innerText()).includes('しらべたい ことばを いれてね！'));
 await search('ないことば');assert.equal(await p.locator('.ride-card').count(),0);
 for(const query of ['まりお','マリオ','ﾏﾘｵ',' ま り お ']){await search(query);assert.equal(await p.locator('.ride-card').count(),22);}
 await go('home');await p.locator('[data-keyword="さめ"]').click();await p.locator('.search-page').waitFor();assert.equal(await p.locator('.ride-card').count(),2);
 await search('まりお');await star.click();assert.equal(new URL(p.url()).hash,'#search');assert.equal(await star.getAttribute('aria-pressed'),'true');assert.ok((await p.locator('#toast').innerText()).includes('おきにいりに いれたよ！'));
 await go('attraction/mario-kart');assert.equal(await star.getAttribute('aria-pressed'),'true');
 await go('category/rides');assert.equal(await star.getAttribute('aria-pressed'),'true');
 await go('favorites');assert.equal(await p.locator('.ride-card').count(),1);await p.reload();assert.equal(await p.locator('.ride-card').count(),1);
 await go('parents');await p.locator('#height').fill('100');await p.locator('#accompanied').check();await p.getByRole('button',{name:'設定を保存・変更する'}).click();assert.ok((await p.locator('#hidden-favorites').innerText()).includes('マリオカート'));
 await search('まりお');assert.equal(await p.locator('.ride-card').count(),21);assert.equal(await p.locator('[data-favorite="mario-kart"]').count(),0);await go('favorites');assert.equal(await p.locator('.ride-card').count(),0);assert.ok((await p.locator('main').innerText()).includes('ほしは のこしてあるよ'));
 await go('attraction/mario-kart');assert.equal(await p.locator('.favorite-star').count(),0);
 await go('parents');await p.locator('#height').fill('122');await p.getByRole('button',{name:'設定を保存・変更する'}).click();await go('favorites');assert.equal(await p.locator('.ride-card').count(),1);
 await go('parents');await p.locator('#reset-settings').click();await go('favorites');assert.equal(await p.locator('.ride-card').count(),1);
 const other=await ctx.newPage();other.on('pageerror',e=>errors.push(e.message));await other.goto(base+'#attraction/mario-kart');await other.locator('[data-favorite="mario-kart"]').click();await p.waitForFunction(()=>document.querySelectorAll('.ride-card').length===0);assert.ok((await p.locator('main').innerText()).includes('すきなものを みつけて、ほしを おしてね！'));await other.close();
 for(const [w,h] of [[768,1024],[1024,768],[390,844],[320,568]]){
  await p.setViewportSize({width:w,height:h});await search('みにおん');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await p.locator('.favorite-star').first().click();await go('favorites');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(w===390)await p.screenshot({path:'/tmp/univa-v05-favorites.png',fullPage:true});
  await p.locator('.favorite-star').first().click();
 }
 await p.evaluate(()=>localStorage.setItem('univa-kids.favorites.v1','{bad'));await go('favorites');await p.reload();assert.ok((await p.locator('.favorite-warning').innerText()).includes('よみこめなかった'));
 const blocked=await browser.newContext();await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}));const b=await blocked.newPage();b.on('pageerror',e=>errors.push(e.message));await b.goto(base+'#category/rides');await b.locator('[data-favorite="jaws"]').click();assert.ok((await b.locator('#toast').innerText()).includes('ほぞんできない'));await b.goto(base+'#favorites');assert.equal(await b.locator('.ride-card').count(),1);await b.locator('.favorite-star').click();assert.equal(await b.locator('.ride-card').count(),0);await blocked.close();
 assert.deepEqual(errors,[]);console.log('PASS: search+keywords+empty / stars+no navigation / screen+tab sync / reload / filter hide+restore+parent review / separate reset / corrupt+blocked storage / responsive / no JS exceptions');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
