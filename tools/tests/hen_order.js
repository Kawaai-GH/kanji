// むしへん・さかなへん：かさなりを のぞく。2だんかい（みぢかな ことば → ぜんぶ おぼえたら チャレンジ）。それぞれ 画数の 少ない じゅん
const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const set=async st=>{await p.evaluate(st=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');Object.assign(s,st);localStorage.setItem('mushihen',JSON.stringify(s))},st);await p.reload();await p.waitForTimeout(400)};
const sections=async()=>{await p.evaluate(()=>document.querySelector('[data-go="zukan"]').click());await p.waitForSelector('[data-tab="kan"]',{state:'visible'});await p.click('[data-tab="kan"]');await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const o=[];document.querySelectorAll('#kgrid .qtitle').forEach(t=>{const ws=[];let e=t.nextElementSibling;while(e&&!e.classList.contains('qtitle')){if(e.classList.contains('kc'))ws.push(e.querySelector('.w').textContent);e.querySelectorAll&&e.querySelectorAll('.kc').forEach(k=>ws.push(k.querySelector('.w').textContent));e=e.nextElementSibling}o.push([t.textContent,ws.length,ws.slice(0,6).join(' ')])});return o});
 await p.reload();await p.waitForTimeout(400);return r};
const fresh=async mode=>p.evaluate(mode=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.mode=mode;localStorage.setItem('mushihen',JSON.stringify(s));return null},mode).then(()=>p.reload()).then(()=>p.waitForTimeout(400)).then(()=>p.evaluate(()=>{T.startQuiz();const nm=i=>T.W.find(x=>x.i===i).w;return T.Q?{rev:T.Q.rev.map(nm).join(' '),fresh:T.Q.fresh.map(nm).join(' ')}:'なし'}));
await p.goto('http://localhost:8765/?test');await p.waitForTimeout(500);
await set({it:{},queue:[],per:5});
const sec0=await sections();await p.evaluate(()=>document.querySelector('[data-go="zukan"]').click());await p.waitForSelector('[data-tab="kan"]',{state:'visible'});await p.click('[data-tab="kan"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_list.png',fullPage:true});
const f0m=await fresh('m'),f0u=await fresh('u');
// みぢかな むしへんを ぜんぶ おぼえた ことに → チャレンジが でる
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.it={};T.W.filter(w=>w.g==='m'&&!w.c).forEach(w=>s.it[w.i]={st:2});s.queue=[];localStorage.setItem('mushihen',JSON.stringify(s))});
const f1m=await fresh('m');const sec1=await sections();
// とちゅう（みぢかな ことばが 1つ のこる）→ チャレンジは まだ でない
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));const last=T.W.filter(w=>w.g==='m'&&!w.c).pop();s.it[last.i]={st:1};s.queue=[last.i];localStorage.setItem('mushihen',JSON.stringify(s))});
const f2m=await fresh('m');
console.log(JSON.stringify({sec0,f0m,f0u,f1m,sec1:sec1.slice(0,2),f2m}),errs);await b.close()})();
