const {chromium}=require('playwright');
// かんけん：しょうごう（メダル→ごうかくしょう）・マスター帳（▼▲）・しいくから ペット ずかん
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2];
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.name='たろう';s.kk={st:{0:{clear:1,best:10},1:{clear:1,best:9}},st9:{0:{clear:1,best:8}},cert:'2026-12-10',stars:2,items:{rice:1},eggs:[],album:[],off:0};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(400);await p.screenshot({path:O+'_kk.png'});
await p.click('#goKT');await p.waitForTimeout(300);await p.screenshot({path:O+'_shogo.png',fullPage:true});
await p.click('[data-cert="10"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_cert.png'});
await p.click('#cBackT');await p.waitForTimeout(300);const t1=await p.$eval('#s-ktitle',e=>e.classList.contains('on'));
await p.click('[data-cert="10"]');await p.waitForTimeout(200);await p.click('#cHome');await p.waitForTimeout(300);const t2=await p.$eval('#s-top',e=>e.classList.contains('on'));
await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.click('#goKM');await p.waitForTimeout(300);await p.screenshot({path:O+'_m0.png'});
await p.click('[data-mg="10"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_m1.png',fullPage:true});
const kan=await p.$$eval('.mkan span:not(.no)',e=>e.length);await p.click('[data-mg="10"]');await p.waitForTimeout(200);const closed=!(await p.$('.mbody'));
await p.click('#homeBtn');await p.waitForTimeout(200);await p.click('#homeBtn');await p.waitForTimeout(200);await p.click('#khBtn');await p.waitForTimeout(300);await p.click('#goKZ');await p.waitForTimeout(300);const z=await p.$eval('#s-kzukan',e=>e.classList.contains('on'));
const wide=await p.evaluate(()=>document.documentElement.scrollWidth);
console.log(JSON.stringify({backShogo:t1,home:t2,kan,closed,zukan:z,wide}),errs);await b.close()})();
