const {chromium}=require('playwright');
// しんかいぎょ ずかん：ガチャで 出る・ずかんの タブ・さかなへんの まんなかの え・おうちの人の 出典
(async()=>{const O=process.argv[2]||'/tmp/deep';const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const bad=[];p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
// ガチャ：ブロンズを たくさん まわして、むし と さかな の りょうほうが 出るか
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.coins={b:30,s:20,g:10,p:0};s.glim=15;s.col={};s.recent=[];localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);
await p.click('[data-go="gacha"]');await p.waitForTimeout(300);
let fish=0,bug=0,other=0;
for(let i=0;i<15;i++){const t=['b','s','g'][i%3];await p.click(`[data-coin="${t}"]`);await p.waitForTimeout(2200);await p.click('#cap',{force:true});await p.waitForTimeout(700);
 const n=await p.$eval('#rvname',e=>e.textContent);const deep=await p.$eval('#rv3d',e=>e.classList.contains('deep'));if(deep)fish++;else if(await p.$('#rv3d .bugcard, #rv3d canvas'))bug++;else other++;
 if(deep&&fish===1)await p.screenshot({path:O+'_reveal.png'});
 await p.click('#rvclose');await p.waitForTimeout(300)}
console.log('gacha fish',fish,'bug',bug,'other',other);
// トップから ずかん：3つの タブ
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('[data-go="zukan"]');await p.waitForTimeout(400);
console.log('top tabs',await p.$$eval('.tab',e=>e.filter(x=>!x.hidden).map(x=>x.textContent)));
await p.click('[data-tab="fish"]');await p.waitForTimeout(800);console.log('fish count:',await p.$eval('#fcount',e=>e.textContent),'cards',await p.$$eval('#fgrid .zc',e=>e.length),'imgs',await p.$$eval('#fgrid img',e=>e.filter(i=>i.complete&&i.naturalWidth>0).length));
await p.screenshot({path:O+'_zukan.png',fullPage:true});
// ぜんぶ もっている ことに して ずかんを 見る
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));['kinme','hadaka','ginzame','mizuuo','muneeso','houraieso','onikinme','fukurounagi','rabuka','chochin','ryugu','coela','mitsukuri','megamouth','nyudo','akagutsu','fusaankou','hoshieso','nagazue','sokodara','onden','kagura','yoroizame','mariana','yumezame','hoteieso','yokoeso','hinademe','hounen','ankou','furisode','daruma','orange','azumagin','pelican','yokozuna','shigi','shinkaieso','mitsukurienaga'].forEach(id=>s.col[id]=1);s.recent=[...(s.recent||[]),'chochin','hercules'];s.col.hercules=1;localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);
await p.click('[data-go="zukan"]');await p.waitForTimeout(300);await p.click('[data-tab="fish"]');await p.waitForTimeout(1200);await p.screenshot({path:O+'_zukan_all.png',fullPage:true});
await p.click('[data-sp="ryugu"]');await p.waitForTimeout(800);console.log('open ryugu:',await p.$eval('#rvname',e=>e.textContent),'|',await p.$eval('#rvinfo',e=>e.textContent));await p.screenshot({path:O+'_ryugu.png'});await p.click('#rvclose');await p.waitForTimeout(300);
// さかなへん：まんなかに しんかいぎょ
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('[data-go="sakana"]');await p.waitForTimeout(1500);
console.log('sakana hero:',await p.$eval('#heroCap',e=>e.textContent),'card',await p.$eval('#hero .bugcard img',e=>e.getAttribute('src')),'bg',await p.$$eval('#heroBg img',e=>e.map(x=>x.getAttribute('src').split('/').slice(-2).join('/'))));await p.screenshot({path:O+'_sakana.png'});
await p.click('#goZukan');await p.waitForTimeout(400);console.log('sakana zukan tabs',await p.$$eval('.tab',e=>e.filter(x=>!x.hidden).map(x=>x.textContent+(x.classList.contains('on')?'*':''))));
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('[data-go="mushi"]');await p.waitForTimeout(1500);
console.log('mushi hero:',await p.$eval('#heroCap',e=>e.textContent),'bg fish?',await p.$$eval('#heroBg img',e=>e.filter(x=>/fish/.test(x.src)).length),'card',await p.$$eval('#hero .bugcard img',e=>e.map(x=>x.getAttribute('src'))));
await p.click('#goZukan');await p.waitForTimeout(400);console.log('mushi zukan tabs',await p.$$eval('.tab',e=>e.filter(x=>!x.hidden).map(x=>x.textContent+(x.classList.contains('on')?'*':''))));
const w=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('scrollWidth',w);
console.log('errors',errs,'bad',bad);await b.close()})();
