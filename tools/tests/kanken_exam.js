const {chromium}=require('playwright');
// かんけん しけん：ほんばん（9級105もん・8級100もん・150点）、もぎしけん（やく半分・まいかい ちがう）、
// えらぶ もんだい（pick・okuri）の がめん、けっか→ごうかくしょう の 下の きろく・りれき
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2]||'/tmp/ke';
await p.goto('http://localhost:8765/index.html?test');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');const all={};for(let i=0;i<40;i++)all[i]={clear:1,best:10};
 s.name='たろう';s.kk={st:all,st9:all,st8:all,cert:'2026-12-10',stars:0,items:{},eggs:[],album:[],off:0,g:9,hist:[{g:9,t:'mock',d:'2026-12-18',n:53,ok:40,pt:70,max:76,pass:1}]};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_home9.png',fullPage:true});
const info=async()=>p.evaluate(()=>{const Q=T.Q;return{n:Q.tasks.length,max:Q.tasks.reduce((a,t)=>a+(t.pt||1),0),types:[...new Set(Q.tasks.map(t=>t.t))].join(','),secs:[...new Set(Q.tasks.map(t=>t.lab))].length,words:Q.tasks.map(t=>t.w.w).join('')}});
const R={};
await p.click('#kFull');await p.waitForTimeout(300);R.full9=await info();
await p.screenshot({path:O+'_q9.png'});
for(const g of [9,8]){
 await p.evaluate(()=>{document.querySelector('#homeBtn').click()});await p.waitForTimeout(200);
 await p.evaluate(g=>{T.startQuiz&&0;},g);
}
// 8級
await p.goto('http://localhost:8765/index.html?test');await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.click('[data-kg="8"]');await p.waitForTimeout(200);
await p.click('#kFull');await p.waitForTimeout(300);R.full8=await info();
// pick と okuri を がめんに だす
for(const t of ['pick','okuri']){const i=await p.evaluate(t=>T.Q.tasks.findIndex(x=>x.t===t),t);if(i<0){R[t]='none';continue}
 await p.evaluate(i=>{T.Q.pos=i;T.run()},i);await p.waitForTimeout(200);await p.screenshot({path:O+'_'+t+'.png'});
 R[t]=await p.evaluate(()=>document.querySelectorAll('#qbox button').length);
 // まちがえる → つぎへ が でる
 R[t+'_wait']=await p.evaluate(()=>{const Q=T.Q.tasks[T.Q.pos];const bs=[...document.querySelectorAll('#qbox .ch')];const w=bs.find(b=>b.textContent.trim()!==Q.ans&&!b.textContent.includes(Q.ans));if(w){w.click();const ok=document.querySelector('#ok');const judged=!!document.querySelector('#nx')||!!T.Q.miss[Q.w.i];ok.click();return{before:judged}}return false});
 await p.waitForTimeout(250);R[t+'_miss']=await p.evaluate(()=>Object.keys(T.Q.miss).length);await p.screenshot({path:O+'_'+t+'_x.png'});}
// もぎしけん：半分・2かいで ちがう
await p.goto('http://localhost:8765/index.html?test');await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.click('[data-kg="8"]');await p.waitForTimeout(200);
await p.click('#kMock');await p.waitForTimeout(300);R.mock8=await info();
await p.goto('http://localhost:8765/index.html?test');await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.click('#kMock');await p.waitForTimeout(300);const m2=await info();R.mock8b_same=m2.words===R.mock8.words;
// ほんばん 8級：9わり せいかいで おわらせる → ごうかく → ごうかくしょう
await p.goto('http://localhost:8765/index.html?test');await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.click('#kFull');await p.waitForTimeout(300);
await p.evaluate(()=>{const Q=T.Q;Q.tasks.slice(0,8).forEach(t=>Q.miss[t.w.i]=1);Q.pos=Q.tasks.length;T.run()});await p.waitForTimeout(400);
await p.screenshot({path:O+'_res.png',fullPage:true});R.res=await p.$eval('#rbox',e=>e.innerText.replace(/\s+/g,' ').slice(0,160));
const st=await p.evaluate(()=>{const k=JSON.parse(localStorage.getItem('mushihen')).kk;return{cert8:k.cert8,ci:k.certInfo,hist:k.hist.length,coins:JSON.parse(localStorage.getItem('mushihen')).coins}});R.st=st;
await p.click('#kSeeC');await p.waitForTimeout(400);await p.screenshot({path:O+'_cert.png'});await p.screenshot({path:O+'_certfull.png',fullPage:true});
R.cert=await p.$eval('#certOv',e=>{const r=e.querySelector('.cpaper').getBoundingClientRect();return{top:Math.round(r.top),hist:e.querySelector('.chist').innerText.replace(/\s+/g,' ').slice(0,200)}});
await p.evaluate(()=>{const o=document.querySelector('#certOv');o.scrollTop=9999});await p.waitForTimeout(200);await p.screenshot({path:O+'_cert2.png'});
// むかしの ごうかくしょう（10級：certInfo なし）
await p.click('#cBackT');await p.waitForTimeout(300);await p.screenshot({path:O+'_shogo.png',fullPage:true});await p.click('[data-cert="10"]');await p.waitForTimeout(300);R.old=await p.$eval('.chist',e=>e.innerText.replace(/\s+/g,' '));
await p.screenshot({path:O+'_cert10.png'});
R.wide=await p.evaluate(()=>document.documentElement.scrollWidth);
console.log(JSON.stringify(R,null,1),errs);await b.close()})();
