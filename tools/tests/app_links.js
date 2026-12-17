const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/sansu/');await p.waitForTimeout(400);await p.click('#goTower');console.log('sansu alone:',await p.$eval('#gift',e=>e.textContent));
await p.goto('http://localhost:8765/chizu/');await p.waitForTimeout(400);console.log('chizu alone:',await p.evaluate(()=>document.querySelectorAll('.card.sec')[2].textContent));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);await p.screenshot({path:O+'_top.png'});
await p.click('a[href="sansu/"]');await p.waitForTimeout(600);await p.click('#goTower');console.log('sansu via kanji:',await p.$eval('#gift',e=>e.textContent));
await p.click('#gift a');await p.waitForTimeout(600);console.log('back url',p.url());
await p.goto('http://localhost:8765/chizu/');await p.waitForTimeout(400);console.log('chizu linked:',await p.evaluate(()=>document.querySelectorAll('.card.sec')[2].textContent));
console.log(errs);await b.close()})();
