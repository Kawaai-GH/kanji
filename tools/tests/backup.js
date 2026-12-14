// バックアップ → べつの コンテキスト（べつの iPhone アプリの かわり）で もどす
const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const errs=[];
const c1=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']});const p=await c1.newPage();p.on('pageerror',e=>errs.push('p1 '+e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);
// きろくを つくる
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.col={hercules:2,kabuto:1};s.kk={stars:7,items:{rice:3,juice:1,broom:1,vita:0},eggs:[],album:[],off:0,seen:{gabu:3},pet:{sp:'gabu',stage:2,born:Date.now()-3*864e5,t:Date.now(),hunger:70,clean:70,mood:70}};localStorage.setItem('mushihen',JSON.stringify(s));
 localStorage.setItem('kakewari',JSON.stringify({rec:{'1-1':{s:3,t:8.7},'2-1':{s:1,t:6}},miss:{},day:{},total:25}));localStorage.setItem('chizu',JSON.stringify({rec:{'w:f2n:t1':2},mp:{'13':2,'27':1},mw:{jp:3,us:2},day:{},furi:1}));localStorage.setItem('pet_inbox',JSON.stringify({rice:2}))});
await p.reload();await p.waitForTimeout(400);
// おうちの人 メニューを ひらく（かけ算の かぎ）
await p.click('[data-go="home"]').catch(()=>{});await p.waitForTimeout(200);await p.click('#goParent');await p.waitForTimeout(200);const lab=await p.$eval('label[for="gate"]',e=>e.textContent);const [x,y]=lab.match(/\d+/g).map(Number);await p.fill('#gate',String(x*y));await p.click('#gok');await p.waitForTimeout(300);await p.screenshot({path:O+'_parent.png',fullPage:true});
await p.click('#bkOpen');await p.waitForTimeout(200);await p.click('#bkMake');await p.waitForTimeout(400);await p.screenshot({path:O+'_make.png'});
const code=await p.$eval('#bkCode',e=>e.value);await p.click('#bkCopy');await p.waitForTimeout(200);
console.log('code len',code.length,code.slice(0,20),'msg',await p.$eval('#bkMsg1',e=>e.textContent),'backup_at',await p.evaluate(()=>!!localStorage.getItem('backup_at')));
// べつの コンテキストで さんすうを ひらいて もどす
const c2=await b.newContext({viewport:{width:390,height:844}});const q=await c2.newPage();q.on('pageerror',e=>errs.push('p2 '+e.message));
await q.goto('http://localhost:8765/sansu/');await q.waitForTimeout(400);
await q.evaluate(()=>localStorage.setItem('kakewari',JSON.stringify({rec:{'1-1':{s:1,t:20},'1-2':{s:2,t:30}},miss:{},day:{},total:5})));
await q.evaluate(()=>Backup.open());await q.fill('#bkIn',code);await q.click('#bkCheck');await q.waitForTimeout(400);await q.screenshot({path:O+'_prev.png'});
await q.click('#bkDo');await q.click('#bkDo');await q.waitForTimeout(1600);
console.log('restored',await q.evaluate(()=>({k:localStorage.getItem('kakewari'),m:JSON.parse(localStorage.getItem('mushihen')).kk.stars,c:localStorage.getItem('chizu').length,i:localStorage.getItem('pet_inbox')})));
// むかしの コード
const old=await p.evaluate(()=>{const t=localStorage.getItem('mushihen');return btoa(String.fromCharCode(...new TextEncoder().encode(t)))});const c3=await b.newContext();const r=await c3.newPage();await r.goto('http://localhost:8765/chizu/');await r.waitForTimeout(300);
console.log('old code parse',await r.evaluate(async c=>{const o=await Backup.parse(c);return Object.keys(o.k)},old));
console.log('bad code',await r.evaluate(async()=>{try{await Backup.parse('abc');return 'ok?'}catch(e){return 'rejected'}}));
console.log(errs);await b.close()})();
