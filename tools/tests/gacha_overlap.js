const {chromium}=require('playwright');
// ガチャポン：むし・さかな（しゃしんの カードや 3D）の あとに アイテム・たまごが でても、まえの カードが のこって かさならない
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.coins={b:20,s:20,g:20,p:0};s.glim=40;localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="gacha"]');await p.waitForTimeout(300);
let prev='',ng=0,after=0;
for(let i=0;i<30;i++){await p.click(`[data-coin="${'bsg'[i%3]}"]`);await p.waitForTimeout(2200);await p.click('#cap',{force:true});await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>({name:document.querySelector('#rvname').textContent.replace(/NEW.*/,''),pz:document.querySelectorAll('#rv3d .pz').length,card:document.querySelectorAll('#rv3d .bugcard').length}));
 const prize=r.pz>0,bad=prize&&r.card>0;if(prize&&prev==='bug')after++;if(bad){ng++;await p.screenshot({path:`${O}_ng${ng}.png`})}
 console.log(i,r.name,prize?'(アイテム・たまご)':'(むし・さかな)',bad?'NG かさなり':'');prev=prize?'prize':'bug';
 if(i===5)await p.screenshot({path:`${O}_rv.png`});
 await p.click('#rvclose');await p.waitForTimeout(300)}
console.log(`むし・さかなの すぐあとの アイテム ${after}かい / かさなり ${ng}かい`,errs);await b.close()})();
