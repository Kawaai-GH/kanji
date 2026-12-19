const {chromium}=require('playwright');
// むしへん・さかなへん：もんだい（あたらしい ことば・ふくしゅう）に ほかの へんが まざらない
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/?test');await p.waitForTimeout(500);
const run=async(mode,setup)=>{await p.evaluate(setup);await p.reload();await p.waitForTimeout(400);await p.click(`[data-go="${mode}"]`);await p.waitForTimeout(300);
 await p.evaluate(()=>T.startQuiz());await p.waitForTimeout(200);return p.evaluate(()=>!T.Q?{msg:document.querySelector("#qbox .qtitle")?.textContent}:({gs:[...new Set([...T.Q.rev,...T.Q.fresh].map(i=>T.W.find(x=>x.i===i).g))],n:T.Q.rev.length+T.Q.fresh.length,msg:document.querySelector('#qbox .qtitle')?.textContent}))};
// ふくしゅうに むし・さかな りょうほう
const mixQ=()=>{const W=T.W;const s=JSON.parse(localStorage.getItem('mushihen'));const m=W.filter(w=>w.g==='m').slice(0,3).map(w=>w.i),u=W.filter(w=>w.g==='u').slice(0,3).map(w=>w.i);s.it={};[...m,...u].forEach(i=>s.it[i]={st:1});s.queue=[...m,...u];localStorage.setItem('mushihen',JSON.stringify(s))};
console.log('sakana',JSON.stringify(await run('sakana',mixQ)));
console.log('mushi',JSON.stringify(await run('mushi',mixQ)));
// さかなへんを ぜんぶ おぼえた → むしへんは でない
const allU=()=>{const W=T.W;const s=JSON.parse(localStorage.getItem('mushihen'));s.it={};W.filter(w=>w.g==='u').forEach(w=>s.it[w.i]={st:2});s.queue=[];localStorage.setItem('mushihen',JSON.stringify(s))};
console.log('sakana all done',JSON.stringify(await run('sakana',allU)));
await p.screenshot({path:O+'_done.png'});
console.log(errs);await b.close()})();
