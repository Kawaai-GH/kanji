const {chromium}=require('playwright');
// さんすう・ちず：🏠で アプリの ホーム → もう1かい 🏠で あつドラの トップへ もどれる
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);
for(const a of ['sansu','chizu']){
 await p.click(`a.app[href="${a}/"]`);await p.waitForTimeout(800);
 console.log(a,'home: button visible',await p.isVisible('#homeBtn'),'label',await p.getAttribute('#homeBtn','aria-label'));await p.screenshot({path:`${O}_${a}.png`,clip:{x:0,y:0,width:390,height:200}});
 // なかの がめんへ → 🏠で アプリの ホーム
 const btn=await p.$('#s-home button, #s-home .card[data-go], #s-home [data-floor], #s-home [data-m]');if(btn){await btn.click();await p.waitForTimeout(500);const lab=await p.getAttribute('#homeBtn','aria-label');await p.click('#homeBtn');await p.waitForTimeout(500);console.log(' inner label',lab,'→ back to app home',p.url().includes(a+'/'),await p.getAttribute('#homeBtn','aria-label'))}
 const w=await p.evaluate(()=>document.documentElement.scrollWidth);console.log(' width',w);
 await p.click('#homeBtn');await p.waitForTimeout(800);console.log(' → top',p.url(),await p.$eval('#ttl',e=>e.textContent))}
console.log(errs);await b.close()})();
