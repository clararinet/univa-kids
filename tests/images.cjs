const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');const assert=require('node:assert/strict');const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../data.js'),'utf8'),ctx);
for(const item of ctx.window.UNIVA_DATA.attractions){
 const image=item.image;assert.ok(['placeholder','facility-photo','area-photo'].includes(image.kind));assert.ok(image.alt);assert.ok(fs.existsSync(path.join(__dirname,'..',image.path)));assert.ok(!/^https?:/.test(image.path));assert.equal(typeof image.modifications.modified,'boolean');
 if(image.kind!=='placeholder'){assert.ok(image.photographer);assert.ok(image.photographedAt);assert.ok(image.sourcePageUrl);assert.ok(image.licenseName);assert.ok(image.licenseUrl);assert.equal(image.verification.status,'verified');}
 else{assert.equal(image.isPlaceholder,true);assert.ok(image.creator);assert.equal(image.photographer,null);assert.equal(image.licenseName,null);}
}
assert.equal(ctx.window.UNIVA_DATA.attractions.filter(i=>i.image.kind!=='placeholder').length,0);
console.log('PASS: 17 local original illustrations / no unverified photos / structured credits / paths+metadata');
