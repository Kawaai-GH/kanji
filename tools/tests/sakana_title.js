// さかなへんの しょうごう：さかなへんを 10こ おぼえると しけんが うけられる、むしへんの しょうごうは べつに のこる、魚博士の にんていしょう
const {chromium}=require('playwright');(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
// むしへん 12こ（しょうごう1つ もっている）、さかなへん 12こ おぼえた
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));const W=[];s.it={};for(let i=0;i<12;i++)s.it[i]={st:2};const wd=JSON.parse(document.getElementById('wdata').textContent);let c=0;wd.forEach((w,j)=>{if(w[5]==='u'&&c<12){s.it[30+j]={st:2};c++}});s.titles={0:'2026-12-01'};s.exam={0:3};s.tv=2;localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);
await p.click('[data-go="sakana"]');await p.waitForTimeout(600);await p.screenshot({path:O+'_u_home.png'});
await p.click('#goTitle');await p.waitForTimeout(500);await p.screenshot({path:O+'_u_title.png',fullPage:true});
console.log('u exam btn',!!await p.$('#tExam'));
await p.click('#tExam');await p.waitForTimeout(500);console.log('exam title',await p.$eval('#ttl',e=>e.textContent),await p.$eval('#qbox .qlabel',e=>e.textContent));
await p.reload();await p.waitForTimeout(400);
await p.click('[data-go="mushi"]');await p.waitForTimeout(500);await p.click('#goTitle');await p.waitForTimeout(500);await p.screenshot({path:O+'_m_title.png'});
console.log('m now', await p.$eval('.tnow b',e=>e.textContent));
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.titlesU={};for(let i=0;i<10;i++)s.titlesU[i]='2026-12-14';localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);
await p.click('[data-go="sakana"]');await p.waitForTimeout(400);await p.click('#goTitle');await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector('.cert').scrollIntoView());await p.screenshot({path:O+'_u_cert.png'});
console.log(errs);await b.close()})();
