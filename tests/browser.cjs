const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),headless:true,args:['--no-sandbox']});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const links=require('./official-links.json');
 const expected=[['mario-kart',107],['donkey-kong',107],['yoshi',92],['minion-ride',102],['minion-ice',92],['hippogriff',92],['jurassic-park',107],['jaws',null],['minion-mission',null],['forbidden-journey',122],['flying-dinosaur',132],['snoopy-ace',92],['flying-snoopy',92],['cupcake-dream',null],['space-fantasy',102],['hollywood-dream',132],['backdrop',132]];
 const base=process.env.TEST_BASE_URL || 'http://127.0.0.1:3000/';
 const noOverflow=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 for(const [width,height] of [[768,1024],[1024,768],[820,1180],[1180,820],[390,844],[320,568]]){
  await page.setViewportSize({width,height});await page.goto(base);assert.equal(await page.locator('.category').count(),6);await noOverflow();
  for(const id of ['rides','shows','events','food','shops','areas']){
   await page.locator(`a[href="#category/${id}"]`).click();await page.waitForURL('**/#category/'+id);await page.locator(id==='rides'?'.ride-grid':'.sample-card').waitFor();await noOverflow();
   if(id==='rides'){
    assert.equal(await page.locator('.ride-card').count(),17);
    await page.waitForFunction(()=>[...document.querySelectorAll('.ride-image img')].every(i=>i.complete&&i.naturalWidth>0));
    assert.equal(await page.locator('.ride-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),width>600?2:1);
    for(let i=0;i<17;i++){
     await page.locator('.ride-card').nth(i).click();await page.locator('.ride-detail').waitFor();await noOverflow();
     const [rideId,minimum]=expected[i];
     assert.equal(new URL(page.url()).hash,'#attraction/'+rideId);
     const facts=await page.locator('.ride-facts').innerText();
     assert.ok(facts.includes(minimum===null?'しんちょうの いちばん ちいさい きまりは ないよ':minimum+'cm いじょう'));
     assert.ok(facts.includes((minimum===132?132:122)+'cmより ちいさい ひとは、'+(minimum>=122?'つきそいの ひとが いても のれないよ。':'つきそいの ひとと いっしょに')));
     assert.ok(facts.includes((minimum===132?132:122)+'cm いじょうは、しんちょうの きまりでは ひとりで'));
     if(rideId==='hippogriff'){assert.ok(facts.includes('195cm いか'));assert.ok(facts.includes('やく 2ふん'));}
     if(rideId==='yoshi')assert.ok(facts.includes('やく 5ふん'));
     if(!['hippogriff','yoshi','jurassic-park','forbidden-journey'].includes(rideId))assert.ok(!facts.includes('かかる じかん'));
     if(rideId==='jaws')assert.ok(facts.includes('ひとりで すわって、からだを しっかり'));
     const official=page.locator('.official-link');
     assert.equal(await official.getAttribute('target'),'_blank');
     assert.ok((await official.getAttribute('rel')).includes('noopener'));
     const url=await official.getAttribute('href');
     assert.ok(url.startsWith('https://www.usj.co.jp/web/'));
     assert.equal(url,links[rideId].introduction);
     assert.ok((await official.innerText()).includes('しゃしんや のりものの ようすを みてみよう！'));
     const requirements=page.locator('.requirements-link');
     assert.equal(await requirements.getAttribute('href'),links[rideId].requirements);
     assert.notEqual(url,await requirements.getAttribute('href'));
     for(const link of [official,requirements]){
       assert.equal(await link.getAttribute('target'),'_blank');
       assert.equal(await link.getAttribute('rel'),'noopener noreferrer');
     }
     await page.getByRole('link',{name:'← のりものの いちらんへ'}).click();await page.locator('.ride-grid').waitFor();
    }
    if(width===1024||width===390)await page.screenshot({path:`${process.env.TMPDIR || "/tmp"}/univa-v03-${width}.png`,fullPage:true});
   }else assert.equal(await page.locator('.sample-card').count(),1);
   await page.locator('.back[href="#home"]').click();await page.locator('.categories').waitFor();
  }
  for(const [selector,hash] of [['.favorites','favorites'],['.parent-link','parents']]){
   await page.locator(selector).click();await page.waitForURL('**/#'+hash);await page.locator(hash==='parents'?'.settings-panel':'.favorites-page').waitFor();await page.locator('.back[href="#home"]').click();await page.locator('.categories').waitFor();
  }
  await page.locator('.search button').click();await page.waitForURL('**/#search');await page.locator('.search-page').waitFor();
  console.log(`${width}x${height}: layout / all categories / all 17 details / existing entrances PASS`);
 }
 await page.goto(base+'#attraction/mario-kart');await page.locator('.ride-detail').waitFor();await page.reload();await page.locator('.ride-detail').waitFor();
 await page.getByRole('link',{name:'← のりものの いちらんへ'}).click();await page.locator('.ride-grid').waitFor();await page.goBack();await page.locator('.ride-detail').waitFor();await page.goForward();await page.locator('.ride-grid').waitFor();
 await page.goto(base+'#attraction/not-found');await page.getByRole('heading',{name:'ページが みつからないよ'}).waitFor();
 await page.route('**/assets/*.svg',r=>r.abort());
 for(const hash of ['category/rides','attraction/mario-kart']){
  await page.goto(base+'#'+hash);await page.reload();await page.waitForFunction(()=>[...document.querySelectorAll('.ride-image img')].length>0&&[...document.querySelectorAll('.ride-image img')].every(i=>i.hidden));await noOverflow();
  assert.ok(await page.locator('.image-fallback:not([aria-hidden])').count());
 }
 assert.deepEqual(errors,[]);console.log('direct detail / reload / browser back-forward / unknown ID / broken images / no JS errors PASS');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
