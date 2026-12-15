const {chromium}=require('playwright');
// ドラゴン：2ひき しいく・うごき（よこ・ジャンプ・うしろむき・おく）・たまごの ヒビ・ほうせきで たまご（はね つき／きんの ドラゴン 2くび→3くび）
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const C={clip:{x:0,y:60,width:390,height:330}};
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
const set=f=>p.evaluate(f);const kk=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mushihen')).kk);
const adult=(sp,o={},days=6.5)=>`{sp:'${sp}',stage:3,born:n-${days}*864e5,t:n,hunger:90,clean:100,mood:90,poops:0,trash:0,nextPoop:n+5*36e5,...${JSON.stringify(o)}}`;
const setup=async(pets,extra='')=>{await p.evaluate(`(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');const d=new Date();d.setHours(10,0,0,0);const off=d.getTime()-Date.now(),n=d.getTime();
 s.kk={g:10,stars:0,iv:2,items:{rice:3,gem:3},eggs:[],album:[],off,seen:{},pets:[${pets}]};${extra};localStorage.setItem('mushihen',JSON.stringify(s))})()`);await p.reload();await p.waitForTimeout(300);await p.click('#khBtn');await p.waitForTimeout(500)};
// 1) ドラゴン（おとな）と もこ（おとな）
await setup(adult('ryu')+','+adult('moko'));
await p.screenshot({path:O+'_two.png',fullPage:true});
console.log('tabs',await p.$$eval('#kTabs button',b=>b.map(x=>x.textContent)));
// うごきを 20びょう 見る
const seen=new Set(),backs=new Set();for(let t=0;t<40;t++){await p.waitForTimeout(500);
 const r=await p.evaluate(()=>[0,1].map(i=>{const a=document.querySelector('#kA'+i),pe=document.querySelector('#kPet'+(i?'1':''));return{tr:a.style.transform,hop:pe.classList.contains('hop'),say:document.querySelector('#kSay').textContent}}));
 r.forEach(x=>{const m=x.tr.match(/scale\(([\d.]+)\)/);if(m&&+m[1]<.95)seen.add('deep');if(x.tr.match(/translate\((-?\d+)px/)&&+x.tr.match(/translate\((-?\d+)px/)[1]!==62&&+x.tr.match(/translate\((-?\d+)px/)[1]!==-62)seen.add('move');if(x.hop)seen.add('hop')});
 if(r[0].say.includes('うしろ'))backs.add('back');if(t===12)await p.screenshot({path:O+'_move.png',...C})}
console.log('actions',[...seen,...backs].join(','));
// うしろむきの え（かおが ない）
console.log('back svg has no eyes',await p.evaluate(()=>!drawPet('ryu',3,'normal',{back:1}).includes('fill="#fff"/><circle')));
// 2) ほうせき → はね つきの もこの たまご
await p.click('#k_gem');await p.waitForTimeout(700);await p.screenshot({path:O+'_gem.png',...C});await p.waitForTimeout(1800);await p.screenshot({path:O+'_gem2.png',...C});
let k=await kk();console.log('gem → eggs',JSON.stringify(k.eggs),'gem left',k.items.gem);
// 3) ドラゴン どうし → きん 2くび、2くびと → 3くび（さいだい）
await setup(adult('ryu')+','+adult('ryu'));await p.click('#k_gem');await p.waitForTimeout(2600);k=await kk();console.log('ryu×ryu',JSON.stringify(k.eggs));
await setup(adult('ryub')+','+adult('ryuc'));await p.click('#k_gem');await p.waitForTimeout(2600);k=await kk();console.log('ほのりゅう×ほしりゅう',JSON.stringify(k.eggs));
await setup(adult('ryu',{g:1,h:2})+','+adult('ryu'));await p.click('#k_gem');await p.waitForTimeout(2600);k=await kk();console.log('2くび×ryu',JSON.stringify(k.eggs));
await setup(adult('ryu',{g:1,h:3})+','+adult('ryu',{g:1,h:3}));await p.click('#k_gem');await p.waitForTimeout(2600);k=await kk();console.log('3くび×3くび',JSON.stringify(k.eggs));
await p.screenshot({path:O+'_gold3.png',...C});
// 4) つかえない とき（1ぴき・こどもの ドラゴン）
await setup(adult('ryu'));await p.click('#k_gem');await p.waitForTimeout(300);console.log('one pet:',await p.$eval('#kSay',e=>e.textContent));
await setup(adult('ryu',{stage:2},4)+','+adult('piko'));await p.click('#k_gem');await p.waitForTimeout(300);console.log('child dragon:',await p.$eval('#kSay',e=>e.textContent));
// 5) たまごを おく → 18じかんで ヒビ → 24じかんで うまれる（きん 2くび）。2ひき めも おける
await setup('',`s.kk.eggs=[{sp:'ryu',r:1,g:1,h:2},{sp:'yura',w:1}]`);await p.screenshot({path:O+'_empty.png',...C});
await p.click('#kPut');await p.waitForTimeout(300);console.log('put1 say',await p.$eval('#kSay',e=>e.textContent));
await p.click('#kPut');await p.waitForTimeout(300);console.log('kPut after 2',!!(await p.$('#kPut')));
await p.screenshot({path:O+'_eggs.png',...C});
await set(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.kk.off+=18.5*36e5;localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(300);await p.click('#khBtn');await p.waitForTimeout(500);
console.log('crack',await p.$eval('#kPet',e=>e.className),await p.$eval('#kSay',e=>e.textContent));await p.screenshot({path:O+'_crack.png',...C});
await set(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.kk.off+=6*36e5;localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(300);await p.click('#khBtn');await p.waitForTimeout(400);
k=await kk();console.log('hatched',JSON.stringify(k.pets.map(q=>({sp:q.sp,st:q.stage,g:q.g,h:q.h,w:q.w,egg:q.egg}))));await p.waitForTimeout(2600);await p.screenshot({path:O+'_hatch.png',...C});
await p.click('#kTabs button:nth-child(2)');await p.waitForTimeout(300);console.log('sel',(await kk()).sel);
await p.click('#k_rice');await p.waitForTimeout(1500);await p.screenshot({path:O+'_eat2.png',...C});await p.waitForTimeout(3500);
console.log('yura hunger',Math.round((await kk()).pets[1].hunger));
// 6) むかしの 1ぴき（kk.pet の たまご、きのう おいた）→ うまれる
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));const d=new Date(Date.now()-864e5);s.kk={g:10,stars:0,iv:2,items:{},eggs:[],album:[],off:0,pet:{sp:'piko',egg:1,placed:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);k=await kk();console.log('old egg',JSON.stringify({pet:k.pet,pets:k.pets.map(q=>[q.sp,q.stage,!!q.egg])}));
await p.screenshot({path:O+'_top.png',clip:{x:0,y:0,width:390,height:420}});
// 7) プラチナ：たまごが いっぱい → ほうせき
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.coins={b:0,s:0,g:0,p:1};s.kk.eggs=[{sp:'ryu',r:1},{sp:'ryu',r:1},{sp:'ryu',r:1}];localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(300);await p.click('[data-go="gacha"]');await p.waitForTimeout(300);
await p.click('[data-coin="p"]');await p.waitForTimeout(2200);await p.click('#cap',{force:true});await p.waitForTimeout(900);console.log('platinum (eggs full):',await p.$eval('#rvname',e=>e.textContent));await p.screenshot({path:O+'_gemprize.png'});
console.log(errs);await b.close()})();
