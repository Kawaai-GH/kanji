const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const C={clip:{x:0,y:60,width:390,height:270}};
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
// 朝10じに した 時計で（k.off で ずらす）。むかしの 形の アイテム（broom＝うんちを ながす）から はじめる
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');const d=new Date();d.setHours(10,0,0,0);const off=d.getTime()-Date.now();const n=d.getTime();
 s.kk={g:9,stars:3,items:{rice:3,juice:2,broom:2,vita:1,candy:2,cake:1},eggs:[],album:[],off,seen:{gabu:1},pet:{sp:'gabu',stage:1,born:n-1.5*864e5,t:n,hunger:60,clean:100,mood:70,poops:2,nextPoop:n+20*6e4}};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);
console.log('migrated',await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('mushihen')).kk.items)));
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));Object.assign(s.kk.items,{pan:1,niku:1,cookie:2,eiyo:1,mask:1,broom:2});localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);
await p.click('#khBtn');await p.waitForTimeout(500);await p.screenshot({path:O+'_room.png',fullPage:true});
// たべる（5かいで たべおわる）
await p.click('#k_rice');for(const t of [300,1000,1700,2400,3700]){await p.waitForTimeout(t===300?300:700);await p.screenshot({path:O+`_eat${t}.png`,...C})}
await p.waitForTimeout(2500);
for(const x of ['pan','niku','cookie','cake']){await p.click('#k_'+x);await p.waitForTimeout(2000);await p.screenshot({path:O+`_${x}.png`,...C});await p.waitForTimeout(3800)}
const tr=await p.evaluate(()=>JSON.parse(localStorage.getItem('mushihen')).kk.pets[0].trash);console.log('trash after cookie+cake',tr);
await p.screenshot({path:O+'_trash.png',...C});
// ほうきで ごみを すてる
await p.click('#k_broom');await p.waitForTimeout(800);await p.screenshot({path:O+'_sweep.png',...C});await p.waitForTimeout(3400);
console.log('trash after broom',await p.evaluate(()=>JSON.parse(localStorage.getItem('mushihen')).kk.pets[0].trash));
// トイレで うんちを ながす
await p.click('#k_flush');await p.waitForTimeout(800);await p.screenshot({path:O+'_wave1.png',...C});await p.waitForTimeout(700);await p.screenshot({path:O+'_wave2.png',...C});await p.waitForTimeout(3400);
console.log('poops after flush',await p.evaluate(()=>JSON.parse(localStorage.getItem('mushihen')).kk.pets[0].poops));
// びょうき → マスク（1/3）→ えいようざい（1/2）→ なおる
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));const n=Date.now()+s.kk.off;Object.assign(s.kk.pets[0],{poops:3,dirty:n-4*36e5,nextPoop:n+36e5});localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);await p.click('#khBtn');await p.waitForTimeout(400);await p.screenshot({path:O+'_sick.png',...C});
const ill=()=>p.evaluate(()=>{const q=JSON.parse(localStorage.getItem('mushihen')).kk.pets[0];return{sick:!!q.sick,ill:q.ill,mask:!!q.mask}});
console.log('sick',JSON.stringify(await ill()));
await p.click('#k_mask');await p.waitForTimeout(700);await p.screenshot({path:O+'_mask.png',...C});console.log('after mask',JSON.stringify(await ill()));
await p.click('#k_eiyo');await p.waitForTimeout(700);console.log('after eiyo',JSON.stringify(await ill()));
await p.waitForTimeout(3000);await p.screenshot({path:O+'_cured.png',...C});
// マスクは 1日で きえる
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.kk.off+=864e5+1000;s.kk.pets[0].hunger=90;s.kk.pets[0].poops=0;delete s.kk.pets[0].dirty;localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);
console.log('next day',JSON.stringify(await ill()));
console.log(errs);await b.close()})();
