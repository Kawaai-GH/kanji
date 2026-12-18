// ガチャポン：いっぱい（ふつう 9こ、🚽・🧹 20こ）の アイテムは でない ことを 画面に だす
const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.coins={b:10,s:0,g:0,p:0};s.kk=s.kk||{};s.kk.iv=2;s.kk.items={flush:20,broom:9,rice:9};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="gacha"]');await p.waitForTimeout(400);
const msg=await p.$eval('#gfull',e=>e.textContent);await p.screenshot({path:O+'_gacha.png',fullPage:true});
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.kk.items.flush=19;s.kk.items.rice=0;localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="gacha"]');await p.waitForTimeout(400);
const msg2=await p.$eval('#gfull',e=>e.textContent);
console.log(JSON.stringify({full:msg,notFull:msg2}),errs);await b.close()})();
