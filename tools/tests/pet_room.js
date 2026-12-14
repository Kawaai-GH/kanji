const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
// 朝10じに した 時計で（k.off で ずらす）
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');const d=new Date();d.setHours(10,0,0,0);const off=d.getTime()-Date.now();const n=d.getTime();
 s.side='k';s.kk={g:9,stars:3,items:{rice:3,juice:2,broom:2,vita:1,candy:2,cake:1},eggs:[],album:[],off,seen:{gabu:1},pet:{sp:'gabu',stage:1,born:n-1.5*864e5,t:n,hunger:60,clean:100,mood:70,poops:2,nextPoop:n+20*6e4}};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('#khBtn');await p.waitForTimeout(500);await p.screenshot({path:O+'_room.png'});
// たべる
await p.click('#kRice');for(const t of [300,1000,1700,2400,3700]){await p.waitForTimeout(t===300?300:700);await p.screenshot({path:O+`_eat${t}.png`,clip:{x:0,y:60,width:390,height:270}})}
await p.waitForTimeout(2500);await p.click('#kCake');await p.waitForTimeout(2300);await p.screenshot({path:O+'_cake.png',clip:{x:0,y:60,width:390,height:270}});await p.waitForTimeout(3500);
await p.click('#kCandy');await p.waitForTimeout(1700);await p.screenshot({path:O+'_candy.png',clip:{x:0,y:60,width:390,height:270}});await p.waitForTimeout(3500);
await p.click('#kJuice');await p.waitForTimeout(2300);await p.screenshot({path:O+'_juice.png',clip:{x:0,y:60,width:390,height:270}});await p.waitForTimeout(3500);
// そうじ
await p.click('#kBroom');await p.waitForTimeout(800);await p.screenshot({path:O+'_wave1.png',clip:{x:0,y:60,width:390,height:270}});await p.waitForTimeout(700);await p.screenshot({path:O+'_wave2.png',clip:{x:0,y:60,width:390,height:270}});await p.waitForTimeout(900);await p.screenshot({path:O+'_spark.png',clip:{x:0,y:60,width:390,height:270}});
await p.waitForTimeout(3000);
// うんちが でる（20ぷん すすめる）
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.kk.pet.nextPoop=Date.now()+s.kk.off-1000;localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);await p.click('#khBtn');await p.waitForTimeout(300);
// もう1こ ライブで
console.log('poops before',await p.evaluate(()=>JSON.parse(localStorage.getItem('mushihen')).kk.pet.poops));
// びょうき
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));const n=Date.now()+s.kk.off;Object.assign(s.kk.pet,{poops:3,dirty:n-4*36e5,nextPoop:n+36e5});localStorage.setItem('mushihen',JSON.stringify(s))});await p.reload();await p.waitForTimeout(400);await p.click('#khBtn');await p.waitForTimeout(400);await p.screenshot({path:O+'_sick.png'});
await p.click('#kVita');await p.waitForTimeout(600);await p.screenshot({path:O+'_cured.png',clip:{x:0,y:60,width:390,height:270}});
const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('mushihen')).kk);console.log('after vita sick=',st.pet.sick,'items',JSON.stringify(st.items));
// 1しゅうかんの トイレ回数（シミュレーション）
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.kk.pet.poops=0;delete s.kk.pet.dirty;delete s.kk.pet.sick;s.kk.pet.hunger=100;localStorage.setItem('mushihen',JSON.stringify(s))});
console.log(errs);await b.close()})();
