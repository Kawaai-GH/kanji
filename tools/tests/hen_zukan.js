const {chromium}=require('playwright');
// さかなへんから ひらく ずかんは さかなへんの かんじだけ（こんちゅうの タブなし）。まんなかの えも むしを ださない
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.col={hercules:1,noko:1};s.recent=['hercules'];s.it={};localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);
await p.click('[data-go="sakana"]');await p.waitForTimeout(1200);
console.log('sakana hero bugs',await p.$$eval('#hero .bugcard, #heroBg img, #hero canvas',e=>e.length),'|',await p.$eval('#heroEmpty',e=>e.textContent));await p.screenshot({path:O+'_sakana.png'});
await p.click('#goZukan');await p.waitForTimeout(400);
console.log('sakana zukan:',await p.$eval('[data-tab="kan"]',e=>e.textContent),'bug tab hidden',await p.$eval('[data-tab="bug"]',e=>e.hidden),'sections',await p.$$eval('#kgrid .qtitle',e=>e.map(x=>x.textContent)));await p.screenshot({path:O+'_szukan.png'});
await p.click('#homeBtn');await p.waitForTimeout(300);console.log('back →',await p.$eval('#ttl',e=>e.textContent));
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('[data-go="mushi"]');await p.waitForTimeout(1500);
console.log('mushi hero bugs',await p.$$eval('#hero .bugcard, #heroBg img, #hero canvas',e=>e.length));
await p.click('#goZukan');await p.waitForTimeout(400);
console.log('mushi zukan:',await p.$eval('[data-tab="kan"]',e=>e.textContent),'bug tab hidden',await p.$eval('[data-tab="bug"]',e=>e.hidden),'sections',await p.$$eval('#kgrid .qtitle',e=>e.map(x=>x.textContent)));
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('[data-go="zukan"]');await p.waitForTimeout(400);
console.log('top zukan:',await p.$eval('[data-tab="kan"]',e=>e.textContent),'bug tab hidden',await p.$eval('[data-tab="bug"]',e=>e.hidden),'sections',await p.$$eval('#kgrid .qtitle',e=>e.map(x=>x.textContent)));
console.log(errs);await b.close()})();
