const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/sansu/');await p.waitForTimeout(500);await p.click('#goTower');await p.waitForTimeout(200);await p.screenshot({path:O+'_home.png',fullPage:true});
let judgedEarly=0;
async function play(sel,wrong=0){await p.click(sel);await p.waitForTimeout(200);let n=0,shot=0;
 for(let k=0;k<200;k++){if(await p.evaluate(()=>scr)!=='quiz')break;
  const c=await p.evaluate(()=>({a:cur.a,lock}));if(c.lock){await p.waitForTimeout(120);const nx=await p.$('#nx');if(nx)await nx.click();continue}
  let a=c.a;if(n<wrong){a=a.map(x=>String((+x+1)))}n++;
  for(let pi=0;pi<a.length;pi++){for(const ch of a[pi])await p.click(`#pad [data-k="${ch}"]`);if(pi<a.length-1)await p.click('#pad [data-k="ok"]')}
  if(!shot++)await p.screenshot({path:O+'_q.png'});
  await p.waitForTimeout(60);if(await p.evaluate(()=>lock))judgedEarly++;await p.click('#pad [data-k="ok"]');await p.waitForTimeout(450)}
 await p.waitForTimeout(900);}
await play('[data-s="1-1"]');await p.screenshot({path:O+'_res1.png'});
console.log('1-1',await p.evaluate(()=>JSON.stringify(S.rec)+' inbox '+localStorage.getItem('pet_inbox')));
await p.click('#homeBtn');await p.waitForTimeout(200);
await play('[data-s="2-1"]',2);await p.screenshot({path:O+'_res2.png'});
console.log('2-1',await p.evaluate(()=>JSON.stringify(S.rec)+' miss '+JSON.stringify(S.miss)));
// あまり ・ おはなし を ためす：ロックを はずして
await p.evaluate(()=>{for(const w of WORLDS)w.open=1;home()});
await play('[data-s="3-1"]');console.log('3-1',await p.evaluate(()=>JSON.stringify(S.rec['3-1'])));await p.click('#homeBtn');await p.waitForTimeout(200);
await p.click('[data-s="3-1"]');await p.waitForTimeout(300);await p.click('#tMemo');await p.click('#tHint');await p.screenshot({path:O+'_rem.png'});
await p.click('#homeBtn');await p.click('[data-s="7-1"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_word.png'});
await p.click('#homeBtn');await p.click('[data-s="2-2"]').catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{});await p.click('#tHint').catch(()=>{});await p.waitForTimeout(200);await p.screenshot({path:O+'_hint.png',fullPage:true});
console.log('入れただけで はんていされた かず:',judgedEarly);console.log(errs);await b.close()})();
