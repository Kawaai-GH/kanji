const {chromium}=require('playwright');
// おぼえの おしろ（しさく）：4つの おぼえかた × 3つの むずかしさ、v1 の ひっこし、つぎの日、バックアップ、オフライン
(async()=>{const O=process.argv[2];const b=await chromium.launch();const U='http://localhost:8765/',errs=[];let fail=0;const ck=(n,v)=>{if(!v){fail++;console.log('NG',n)}else console.log('ok',n)};
const mk=async(h=664)=>{const c=await b.newContext({viewport:{width:390,height:h}});const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));return[c,p]};
const st=p=>p.evaluate(()=>JSON.parse(localStorage.oboe));
const kit=p=>({shot:n=>p.screenshot({path:`${O}_${n}.png`}),
 fit:async(n,tall)=>{const r=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]);if(r[0]>390||(tall&&r[1]>p.viewportSize().height))ck(`${n} はみ出し ${r}`,false)}});
const recall=async(p,m,wrong=-1,name='')=>{const {shot,fit}=kit(p);const it=(await st(p)).c[m].cur.items;
 for(let i=0;i<it.length;i++){await p.waitForFunction(()=>document.querySelector('#opts')&&!document.querySelector('.mark.ok,.mark.ng'));await fit(name+'思い出す',1);if(name&&i===2)await shot(name+'_ask');
  if(i===wrong){await p.click(`[data-o="${it[(i+1)%it.length].id}"]`);await p.waitForSelector('#n');if(name)await shot(name+'_wrong');await p.click('#n')}else await p.click(`[data-o="${it[i].id}"]`)}
 await p.waitForSelector('.rows')};
const put=async(p,m,lv,name='')=>{const {shot,fit}=kit(p);const k=lv===1?5:7;await p.click(`[data-l="${lv}"]`);
 if(m!=='story'&&!(await st(p)).c[m]['w'+k]){for(let l=0;l<2;l++)for(let i=0;i<k;i++){if(name&&!l&&i===k-1)await shot(name+'_walk');await p.click(`.spot[data-s="${i}"]`)}await p.click('#n')}
 for(let i=0;i<k;i++){if(m==='story'&&!i){await p.click('#n');continue}await fit(name+'おく',1);if(name&&i===k-1)await shot(name+'_put');await p.click(`[data-a] >> nth=${i%3}`);if(name&&i===k-1)await shot(name+'_line');await p.click('#n')}
 await p.click('#n')};
const one=async m=>{const [c,p]=await mk();await p.goto(U+'oboe/');const {shot,fit}=kit(p);
 for(const lv of [1,2,3]){await p.click(`[data-m="${m}"]`);if(lv===2){await shot(m+'_course');await fit('えらぶ',0)}await put(p,m,lv,m+lv);await recall(p,m,lv===3?1:-1,m+lv);const s=await st(p),cu=s.c[m].cur,r=s.log[cu.key];ck(`${m} ★${lv} きろく`,r.lv===lv&&r.k===(lv===1?5:7)&&r.t===r.k-(lv===3?1:0)&&new Set(r.ids).size===r.k);await p.click('#h')}
 const s=await st(p);ck(m+' 3かいぶん のこる',Object.keys(s.log).length===3);await c.close()};
const rest=async()=>{const [c,p]=await mk(844);const {shot,fit}=kit(p);await p.goto(U+'chizu/');
 // v1 の きろく（きのう おいた 5こ）
 await p.evaluate(()=>{localStorage.setItem('chizu','{"rec":{"x":3}}');localStorage.setItem('suken','{"st":{},"stars":4}');localStorage.oboe=JSON.stringify({v:1,walk:2,log:{'2026-01-01':{ids:['milk','egg','bread','apple','ice'],t:4}},cur:{day:'2026-01-01',items:['milk','egg','bread','apple','ice'].map((id,i)=>({id,a:['dance','jump','spin','big','sleep'][i]}))}})});
 const others=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).filter(k=>k!=='oboe').sort().map(k=>[k,localStorage.getItem(k)])));const before=await others();
 await p.goto(U+'oboe/');await shot('home');await fit('home',1);let s=await st(p);ck('v1 → v2',s.c.room.cur.key==='2026-01-01:room:0'&&s.log['2026-01-01:room:0'].t===4&&s.c.room.w5===1&&!s.cur);
 await p.click('[data-m="room"]');await p.click('#go');await recall(p,'room',0);s=await st(p);ck('つぎの日 4/5・t は そのまま',s.log['2026-01-01:room:0'].n===4&&s.log['2026-01-01:room:0'].t===4);
 await p.click('#new');await put(p,'room',1);await recall(p,'room');s=await st(p);ck('もちものに かわる',!s.c.room.cur.items.some(x=>['milk','egg','bread','apple','ice'].includes(x.id)));
 await p.click('#h');await p.click('[data-m="room"]');await p.click('#again');await recall(p,'room',0);const t=await st(p);ck('れんしゅうは きろくしない',JSON.stringify(t.log)===JSON.stringify(s.log));
 await p.click('#h');await p.click('#par');await shot('parent');await fit('parent',0);await p.click('[data-t="room"]');await recall(p,'room');ck('ほかの きろくは かわらない',before===await others());
 await p.goto(U+'chizu/');ck('バックアップの まぜかた',await p.evaluate(async()=>{const code=(await Backup.makeCode()).code,o=JSON.parse(localStorage.oboe);localStorage.oboe=JSON.stringify({v:2,c:{park:{w5:1,cur:{day:'2026-02-02',items:[]}},room:{w7:1,cur:{day:'2026-01-01',items:[]}}},log:{'2025-12-31:park:0':{t:3}}});Backup.apply(await Backup.parse(code));const r=JSON.parse(localStorage.oboe);return r.log['2025-12-31:park:0'].t===3&&Object.keys(r.log).length===3&&r.c.room.cur.day===o.c.room.cur.day&&r.c.room.w7===1&&r.c.park.cur.day==='2026-02-02'}));
 await p.goto(U+'oboe/');await p.waitForTimeout(800);await p.goto(U);await p.waitForTimeout(1500);await c.setOffline(true);await p.goto(U);ck('オフラインの トップ',await p.$('#s-top'));await p.goto(U+'oboe/');ck('オフラインの おしろ',(await p.title()).includes('おしろ'));await c.close()};
const r=await Promise.allSettled([one('room'),one('park'),one('body'),one('story'),rest()]);r.forEach(x=>{if(x.status==='rejected'){fail++;console.log('NG',x.reason.message)}});
console.log(errs,fail?`NG ${fail}`:'ぜんぶ ok');await b.close();process.exit(fail||errs.length?1:0)})();
