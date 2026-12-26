const {chromium}=require('playwright');
// おぼえの おしろ（しさく）
(async()=>{const O=process.argv[2];const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
let fail=0;const ck=(n,v)=>{if(!v)fail++;console.log(v?'ok':'NG',n)};
const U='http://localhost:8765/',shot=n=>p.screenshot({path:`${O}_${n}.png`});
const fit=async n=>{const r=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]);ck(`${n} はみ出しなし ${r}`,r[0]<=390)};
// ほかの アプリの きろくを つくって おく
await p.goto(U);await p.waitForTimeout(800);await p.goto(U+'chizu/');await p.evaluate(()=>{localStorage.setItem('chizu',JSON.stringify({rec:{x:3},mp:{'01':2}}));localStorage.setItem('suken','{"st":{},"stars":4}');localStorage.setItem('kakewari','{"rec":{"1":{"s":3}}}')});
const others=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).filter(k=>k!=='oboe').sort().map(k=>[k,localStorage.getItem(k)])));
await p.goto(U+'oboe/');const before=await others();await p.waitForTimeout(500);await fit('home');await shot('home');
await p.click('#new');for(let i=0;i<5;i++){if(i===1)await shot('walk');await p.click(`.spot[data-s="${i}"]`)}
await p.click('.spot[data-s="3"]');ck('まちがえると ひかって おしえる',await p.$('.spot.now[data-s="0"]'));
for(let i=0;i<5;i++)await p.click(`.spot[data-s="${i}"]`);await p.click('#n');
for(let i=0;i<5;i++){if(i===2){await shot('put');await fit('put')}await p.click('[data-a] >> nth='+i%3);if(i===4)await shot('story');await p.click('#n')}
await p.click('#n');
const cur=()=>p.evaluate(()=>JSON.parse(localStorage.oboe));
const run=async wrong=>{const it=(await cur()).cur.items;for(let i=0;i<5;i++){await p.waitForSelector(`.spot.now[data-s="${i}"]`);if(i===1){await shot('ask'+wrong);await fit('ask')}
 if(i===wrong){await p.click(`[data-o="${it[(i+1)%5].id}"]`);await p.waitForSelector('#n');await shot('wrong');await p.click('#n')}else await p.click(`[data-o="${it[i].id}"]`)}await p.waitForSelector('.rows')};
await run(2);await shot('res');await fit('res');let s=await cur();const d0=s.cur.day;ck('その日 4/5',s.log[d0].t===4&&s.log[d0].n==null);
await p.click('#h');ck('きょうは ここまで',await p.$('#again')&&!await p.$('#new'));await p.click('#again');await run(-1);ck('れんしゅうは きろくしない',(await cur()).log[d0].t===4);
// つぎの日
await p.evaluate(()=>{const s=JSON.parse(localStorage.oboe),o=s.cur.day;s.cur.day='2026-01-01';s.log={'2026-01-01':s.log[o]};localStorage.oboe=JSON.stringify(s)});
await p.reload();await shot('nextday');const ids1=(await cur()).cur.items.map(x=>x.id);await p.click('#go');await run(0);s=await cur();ck('つぎの日 4/5',s.log['2026-01-01'].n===4&&s.log['2026-01-01'].t===4);
await p.click('#new');for(let i=0;i<5;i++){await p.click('[data-a] >> nth=0');await p.click('#n')}await p.click('#n');s=await cur();ck('あたらしい ものは ぜんぶ べつ',s.cur.items.every(x=>!ids1.includes(x.id))&&new Set(s.cur.items.map(x=>x.id)).size===5);
await run(-1);await p.click('#h');await p.click('#par');await shot('parent');await fit('parent');await p.click('#try');await run(1);
ck('ほかの きろくは かわらない',before===await others());
// バックアップ：日ごとの けっかを どちらも のこす
await p.goto(U+'chizu/');ck('バックアップの まぜかた',await p.evaluate(async()=>{const code=(await Backup.makeCode()).code;const o=JSON.parse(localStorage.oboe);localStorage.oboe=JSON.stringify({walk:1,log:{'2025-12-31':{t:3}},cur:{day:'2025-12-31',items:[]}});Backup.apply(await Backup.parse(code));const r=JSON.parse(localStorage.oboe);return r.log['2025-12-31'].t===3&&Object.keys(r.log).length===Object.keys(o.log).length+1&&r.cur.day===o.cur.day}));
// オフライン：トップと おしろが まざらない
await p.goto(U+'oboe/');await p.waitForTimeout(800);await p.goto(U);await p.waitForTimeout(1500);await c.setOffline(true);
await p.goto(U);ck('オフラインの トップ',(await p.title())!=='おぼえの おしろ（しさく）'&&await p.$('#s-top'));await p.goto(U+'oboe/');ck('オフラインの おしろ',(await p.title()).includes('おしろ'));
console.log(errs,fail?`NG ${fail}`:'ぜんぶ ok');await b.close();process.exit(fail||errs.length?1:0)})();
