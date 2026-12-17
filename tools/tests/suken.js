const {chromium}=require('playwright');
// すうけん：10級 ステージ1を とおしで とく（⭐・コイン）、えらぶ もんだい、もぎしけん ごうかく→しょうごう→ごうかくしょう、マスター帳、けいさん タワーの きろくが のこる
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2];
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(400);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.name='たろう';localStorage.setItem('mushihen',JSON.stringify(s));localStorage.setItem('kakewari',JSON.stringify({rec:{'1-1':{s:3,t:20}},miss:{},day:{}}))});
await p.goto('http://localhost:8765/sansu/');await p.waitForTimeout(600);
let early=0; // 入れただけ・えらんだだけで はんていされた かず（0 が ただしい）
async function solve(wrongAt=-1,shots={}){for(let n=0;n<40;n++){await p.waitForTimeout(120);if(await p.$eval('#s-res',e=>e.classList.contains('on')))return;if(await p.evaluate(()=>klock&&!document.querySelector('#knx'))){n--;continue}
 const q=await p.evaluate(()=>({a:kcur.a,ch:!!kcur.ch,i:KQ.i,fig:!!kcur.fig,f:(kcur.f||[]).length}));
 for(const k in shots)if(shots[k](q)&&!shots[k].done){shots[k].done=1;await p.screenshot({path:O+'_'+k+'.png'})}
 if(q.i===wrongAt){if(q.ch){await p.click(`.chb[data-c="${(+q.a[0]+1)%2}"]`);await p.click('#kChOk')}else await p.evaluate(()=>{kin=kcur.a.map(x=>x+'1');ksubmit()});
  await p.waitForTimeout(200);await p.screenshot({path:O+'_wrong.png'});await p.click('#knx');continue}
 if(q.ch){await p.click(`.chb[data-c="${q.a[0]}"]`);if(await p.evaluate(()=>klock))early++;await p.click('#kChOk');continue}
 for(let i=0;i<q.a.length;i++){await p.click(`#kqAns .af[data-f="${i}"]`);for(const c of q.a[i])await p.click(`#kpad [data-k="${c}"]`)}
 if(await p.evaluate(()=>klock))early++;await p.click('#kpad [data-k="ok"]')}}
await p.click('#skGo');await p.waitForTimeout(300);await p.screenshot({path:O+'_q1.png'});await solve();await p.waitForTimeout(300);await p.screenshot({path:O+'_res1.png'});
const r1=await p.evaluate(()=>({st:K.st[10],stars:K.stars,inbox:JSON.parse(localStorage.getItem('pet_inbox')||'{}')}));
// のこりの ステージを 開けて、7・8（とけい・かたち）を とく
await p.evaluate(()=>{for(let i=0;i<8;i++)K.st[10][i]={clear:1,best:9};ksave();skHome()});
await p.evaluate(()=>skStart('stage',6));await solve(2,{clock:q=>q.fig&&q.f===2});
await p.evaluate(()=>skStart('stage',7));await solve(-1,{shape:q=>q.ch&&!q.fig,graph:q=>q.fig});
await p.evaluate(()=>skStart('mock'));await solve();await p.waitForTimeout(300);await p.screenshot({path:O+'_mock.png'});
await p.click('#skCert');await p.waitForTimeout(500);await p.screenshot({path:O+'_cert.png'});await p.click('#cBackT');await p.waitForTimeout(300);await p.screenshot({path:O+'_title.png',fullPage:true});
await p.click('#homeBtn');await p.click('#goKM');await p.click('[data-mg="10"]');await p.waitForTimeout(200);await p.screenshot({path:O+'_master.png',fullPage:true});
// 9級・8級の もんだいの え
await p.evaluate(()=>{K.g=8;ksave()});await p.evaluate(()=>skStart('stage',7));await solve(-1,{line:q=>q.fig});await p.evaluate(()=>skStart('stage',5));await solve(-1,{frac:q=>q.f===2});
await p.evaluate(()=>{K.g=9;ksave();skStart('stage',5)});await solve(-1,{dec:q=>true});
await p.click('#homeBtn');await p.click('#goTower');await p.waitForTimeout(300);await p.screenshot({path:O+'_tower.png'});
const wide=await p.evaluate(()=>document.documentElement.scrollWidth);
console.log(JSON.stringify({early,r1,cert:await p.evaluate(()=>K.cert),tower:await p.evaluate(()=>S.rec['1-1']),wide}),errs);await b.close()})();
