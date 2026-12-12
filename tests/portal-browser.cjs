const {chromium}=require('playwright');const assert=require('assert/strict');
(async()=>{const b=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});try{
const p=await b.newPage();const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000/';const errors=[];p.on('pageerror',e=>errors.push(e.message));
const go=async(hash,selector)=>{await p.goto(base+'#'+hash);await p.locator(selector).first().waitFor();};
for(const[w,h]of [[768,1024],[1024,768],[820,1180],[1180,820],[390,844],[320,568]]){
 await p.setViewportSize({width:w,height:h});
 for(const[category,count]of [['rides',17],['shows',5],['events',8],['food',44],['shops',11],['areas',10]]){
  await go('category/'+category,'.ride-grid');assert.equal(await p.locator('.ride-card').count(),count);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(w===390)await p.screenshot({path:`docs/screenshots/v065-${category}.png`,fullPage:true});
  await p.locator('.card-link').first().click();await p.locator('.ride-detail').waitFor();assert.equal(await p.locator('.parent-details').first().getAttribute('open'),null);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 console.log(`${w}x${h} six category lists+details PASS`);
}
await go('category/shows','.category-filter');await p.locator('.category-filter > summary').click();await p.locator('[data-filter=tags][value=music]').check();await p.getByRole('button',{name:'えらんで さがす'}).click();assert.equal(await p.locator('.ride-card').count(),2);
await p.locator('.category-filter > summary').click();await p.locator('[data-filter=tags][value=action]').check();await p.getByRole('button',{name:'えらんで さがす'}).click();assert.equal(await p.locator('.ride-card').count(),3);
await go('category/food','.category-filter');await p.locator('.category-filter > summary').click();await p.locator('[data-filter=tags][value=curry]').check();await p.getByRole('button',{name:'えらんで さがす'}).click();assert.equal(await p.locator('[data-kind=menu]').count(),2);await p.locator('[data-id=menu-curry] .favorite-star').click();assert.equal(new URL(p.url()).hash,'#category/food');await go('favorites','.favorites-page');assert.equal(await p.locator('[data-id=menu-curry]').count(),1);
await go('category/shops','.category-filter');await p.locator('.category-filter > summary').click();await p.locator('[data-filter=characters][value=snoopy]').check();await p.getByRole('button',{name:'えらんで さがす'}).click();assert.equal(await p.locator('.ride-card').count(),1);
await go('parents','#settings-form');await p.locator('#height').fill('111.1');await p.locator('#accompanied').check();await p.locator('#visitDate').fill('2027-02-09');await p.locator('#maxPrice').fill('1000');await p.getByRole('button',{name:'設定を保存・変更する'}).click();await p.reload();assert.equal(await p.locator('#maxPrice').inputValue(),'1000');
await go('category/events','.category-page');assert.equal(await p.locator('[data-id=event-conan-escape]').count(),0);await go('attraction/event-conan-ride','.empty-state');assert.equal(await p.locator('.portal-detail').count(),0);
await go('attraction/area-hollywood','.portal-detail');assert.equal(await p.locator('[data-id=event-conan-ride]').count(),0);
await go('home','#query');await p.locator('#query').fill('コナン');await p.locator('.search button').click();await p.locator('.search-page').waitFor();assert.equal(await p.locator('.ride-card').count(),0);
await go('favorites','.favorites-page');assert.equal(await p.locator('[data-id=menu-curry]').count(),0);await go('parents','#settings-form');await p.locator('#visitDate').fill('2027-02-10');await p.locator('#maxPrice').fill('');await p.getByRole('button',{name:'設定を保存・変更する'}).click();await go('favorites','.favorites-page');assert.equal(await p.locator('[data-id=menu-curry]').count(),1);
await go('category/events','.category-page');assert.equal(await p.locator('[data-id=event-conan-escape]').count(),1);assert.ok((await p.locator('[data-id=event-conan-escape]').innerText()).includes('べつの チケット'));assert.equal(await p.locator('[data-id=event-conan-ride]').count(),0);
await go('attraction/minion-ice','.ride-detail');assert.ok((await p.locator('.number-cards').innerText()).includes('1ぷん30びょう'));assert.ok((await p.locator('.companion-brief').innerText()).includes('おとなと いっしょ'));assert.equal(await p.locator('.feature-section').getByText('💧 みずの えんしゅつ',{exact:true}).count(),0);
await go('parents','#settings-form');await p.locator('#height').fill('122');await p.getByRole('button',{name:'設定を保存・変更する'}).click();await go('attraction/minion-ice','.ride-detail');assert.ok((await p.locator('.companion-brief').innerText()).includes('しんちょうの きまりは OK'));
assert.deepEqual(errors,[]);console.log('PASS: OR filters / cross-category favorites+search / price+date save / hidden ride cannot bypass through area+direct / restore / date boundary+ticket / time+companion+water UI / no errors');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
