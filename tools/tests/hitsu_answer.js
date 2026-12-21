// かんけん ひつじゅん・かくすう：えらぶ だけでは はんていせず、えらびなおせて、「こたえる」で はんてい
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2];
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(500);
await p.click('[data-go="kk"]');await p.waitForTimeout(500);await p.click('[data-kg="8"]');await p.waitForTimeout(300);await p.click('[data-ks="0"]');
const res=[];let n=0;
for(let step=0;step<80&&n<2;step++){await p.waitForTimeout(300);if(await p.$('#rbox .res'))break;
 const nx=await p.$('#qbox #nx');if(nx){await nx.click();continue}
 if(await p.$('#qbox .hitsu')){const q=await p.evaluate(()=>{const ps=[...document.querySelectorAll('#qbox .hitsu path')];return{red:ps.findIndex(x=>x.style.stroke.includes('224')),n:ps.length,all:document.querySelector('#qbox .qtitle').textContent.includes('ぜんぶ')}});
  const ans=q.all?q.n:q.red+1;const ops=await p.$$eval('#qbox .ch',a=>a.map(x=>+x.dataset.o));const wrong=ops.find(o=>o!==ans);
  const st=()=>p.evaluate(()=>({dis:document.querySelector('#qbox #ok')?.disabled,sel:[...document.querySelectorAll('#qbox .ch.sel')].map(x=>+x.dataset.o),fb:document.querySelector('#qbox #fb').textContent,ok:document.querySelectorAll('#qbox .ch.ok').length,nx:!!document.querySelector('#qbox #nx')}));
  const r={first:await st()};await p.click(`#qbox .ch[data-o="${wrong}"]`);r.afterWrong=await st();if(!n)await p.screenshot({path:O+'_sel.png'});
  if(n===0){await p.click(`#qbox .ch[data-o="${ans}"]`);r.afterRight=await st();await p.click('#qbox #ok');await p.waitForTimeout(200);r.judged=await st();await p.screenshot({path:O+'_ok.png'})}
  else{await p.click('#qbox #ok');await p.waitForTimeout(200);r.judged=await st();await p.screenshot({path:O+'_ng.png'})}
  res.push(r);n++;await p.waitForTimeout(900);continue}
 if(await p.$('#qbox .ch')){await p.click('#qbox .ch');continue}
 if(await p.$('#qbox .tile')){for(let k=0;k<12&&await p.$('#qbox #ok[disabled]');k++){const t=await p.$('#qbox .tile:not([disabled])');if(!t)break;await t.click()}await p.click('#qbox #ok');continue}
 const lk=await p.$('#qbox #lk');if(lk){await lk.click();continue}
 console.log('?',await p.$eval('#qbox',e=>e.textContent.slice(0,80)));break}
console.log(JSON.stringify(res,null,1),errs);await b.close()})();
