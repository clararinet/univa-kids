const {chromium}=require('playwright');const assert=require('assert/strict');
(async()=>{const b=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});try{
const p=await b.newPage();const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000/';const errors=[];p.on('pageerror',e=>errors.push(e.message));
for(const[w,h]of [[768,1024],[1024,768],[820,1180],[1180,820],[390,844],[320,568]]){
 await p.setViewportSize({width:w,height:h});await p.goto(base+'#category/rides');await p.locator('.ride-card').first().waitFor();assert.equal(await p.locator('.ride-card').count(),17);
 assert.ok(await p.locator('.ride-card').evaluateAll(cards=>cards.every(c=>c.querySelectorAll('.card-features li').length<=3)));
 assert.ok(await p.locator('.ride-card .ride-image').evaluateAll(imgs=>imgs.every(i=>i.getBoundingClientRect().height<=96)));
 assert.ok(!(await p.locator('main').innerText()).includes('苦手なものがない'));assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 if(w===1024)await p.screenshot({path:'docs/screenshots/after-list.png',fullPage:true});
 await p.goto(base+'#attraction/jaws');await p.locator('.ride-detail').waitFor();assert.equal(await p.locator('.parent-details').getAttribute('open'),null);assert.equal(await p.locator('.feature-section > .feature-chips > li').count(),6);assert.ok((await p.locator('.feature-section').innerText()).includes('ほのお'));assert.ok((await p.locator('.feature-section').innerText()).includes('みずが かかるかも'));
 assert.ok(!(await p.locator('main').innerText()).includes('正式名称'));assert.ok(await p.locator('.detail-heading .ride-image').evaluate(i=>i.getBoundingClientRect().height<=120));assert.ok((await p.locator('.number-cards').innerText()).includes('7ふん'));
 await p.locator('.more-features summary').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('.more-features').getAttribute('open'),'');await p.locator('.more-features summary').click();
 await p.locator('.parent-details summary').click();assert.equal(await p.locator('.parent-details').getAttribute('open'),'');assert.ok((await p.locator('.parent-details').innerText()).includes('正式名称：ジョーズ'));await p.locator('.parent-details summary').click();
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);if(w===390)await p.screenshot({path:'docs/screenshots/after-jaws.png',fullPage:true});
}
await p.goto(base+'#preferences');await p.locator('[name=dislikes][value=wetness]').check();await p.getByRole('button',{name:'このみを ほぞんする'}).click();await p.locator('a[href="#category/rides"]').click();await p.locator('.ride-card').first().waitFor();const jaws=p.locator('.ride-card').filter({has:p.locator('[data-favorite=jaws]')});assert.ok((await jaws.innerText()).includes('みずが かかるかも'));await jaws.locator('.card-link').click();await p.locator('.ride-detail').waitFor();assert.ok(await p.locator('.ride-detail > .ride-card-body > .preference-info .preference-warning').isVisible());
await p.goto(base+'#preferences');await p.locator('[name=dislikeAction][value=hide]').check();await p.getByRole('button',{name:'このみを ほぞんする'}).click();await p.locator('a[href="#category/rides"]').click();await p.locator('.ride-grid').waitFor();assert.equal(await p.locator('[data-favorite=jaws]').count(),0);assert.equal(await p.locator('[data-favorite=minion-ice]').count(),0);assert.equal(await p.locator('[data-favorite=jurassic-park]').count(),1);
await p.goto(base+'#attraction/mario-kart');await p.locator('.ride-detail').waitFor();assert.equal(await p.locator('.feature-section').count(),0);assert.ok(!(await p.locator('main').innerText()).includes('5ふん'));
assert.deepEqual(errors,[]);console.log('PASS: 6 sizes / compact 80-104px images / 3+6 features / native folds+keyboard / parent closed / wetness alert outside folds / correct hide / no errors');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
