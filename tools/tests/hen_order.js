// むしへん・さかなへん：かさなり（むかしの字・べつの かきかた）を のぞく、あたらしい ことばは 画数の 少ない じゅんに でる、かんじ いちらんも その じゅん
const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);
// むかしの きろく（ばんごう）を いれておく：0=虫 は おぼえた、93=蟲（かさなり）も おぼえた
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.it={0:{st:2},93:{st:2}};s.mode='m';s.per=5;localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(500);
await p.click('[data-go="zukan"]');await p.waitForTimeout(600);await p.click('[data-tab="kan"]');await p.waitForTimeout(400);
const list=await p.evaluate(()=>{const o={};document.querySelectorAll('#kgrid .qtitle').forEach(t=>{const ws=[];let e=t.nextElementSibling;while(e&&!e.classList.contains('qtitle')){ws.push(e.querySelector('.w').textContent);e=e.nextElementSibling}o[t.textContent]=ws});return o});
await p.screenshot({path:O+'_list.png'});
const KV=await p.evaluate(()=>JSON.parse(document.getElementById('kvdata').textContent));
const strokes=w=>[...w].reduce((a,c)=>a+(KV[c]?KV[c].p.length:0),0);
const keys=Object.keys(list);const m=list[keys[0]],u=list[keys[1]];
const dups=['蟲','螳螂','蟬','螢','蠅','鯡','鰡','鮖','鰙','鰺','鮓','鯢'].filter(x=>m.includes(x)||u.includes(x));
const sortedM=m.every((w,i)=>i===0||strokes(m[i-1].replace(/[ぁ-ん]/g,''))<=strokes(w.replace(/[ぁ-ん]/g,''))+0);
// むしへんの べんきょうを はじめて、あたらしい ことばを 見る
await p.click('#homeBtn').catch(()=>{});await p.waitForTimeout(300);
const fresh=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));return s});
console.log(JSON.stringify({titles:keys,mCount:m.length,uCount:u.length,first10m:m.slice(0,10),first10u:u.slice(0,10),dups,sortedM}),errs);await b.close()})();
