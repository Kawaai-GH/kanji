const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('TUNNEL'))errs.push(m.text())});
await p.goto('http://localhost:8765/chizu/');await p.waitForTimeout(600);await p.screenshot({path:O+'_home.png',fullPage:true});
async function play(menuSel,lvSel,wrong=0,shotName){await p.click('#homeBtn').catch(()=>{});await p.evaluate(()=>home());await p.click(menuSel);await p.waitForTimeout(150);await p.click(lvSel);await p.waitForTimeout(300);let n=0;
 for(let k=0;k<40;k++){if(await p.evaluate(()=>scr)!=='quiz')break;
  const q=await p.evaluate(()=>{const q=Q.list[Q.i];return{type:q.type,c:correctOf(q),opts:q.opts,lock:Q.lock}});
  if(q.lock){const nx=await p.$('#nx');if(nx)await nx.click();await p.waitForTimeout(150);continue}
  let a=q.c;if(n<wrong){a=q.type==='tap'?null:q.opts.find(o=>o!==q.c)}
  if(n===0&&shotName)await p.screenshot({path:O+'_'+shotName+'.png'});
  if(q.type==='tap'){if(a===null){const ins=await p.evaluate(()=>Q.list[Q.i].ins);a=ins.find(x=>x!==q.c)} await p.evaluate(a=>document.querySelector(`.map [data-p="${a}"]`).dispatchEvent(new MouseEvent('click',{bubbles:true})),a)}
  else await p.click(`#qbox [data-o="${a}"]`);
  if(n===wrong-1||(wrong===0&&n===0)){await p.waitForTimeout(300);if(shotName)await p.screenshot({path:O+'_'+shotName+'_ans.png'})}
  n++;await p.waitForTimeout(120)}
 await p.waitForTimeout(800)}
await play('[data-m="jp:tap"]','[data-l="関東"]',1,'tap');await p.screenshot({path:O+'_res.png'});
await play('[data-m="jp:shape"]','[data-l="all"]',1,'shape');
await play('[data-m="jp:cap"]','[data-l="all"]',0,'cap');
await play('[data-m="jp:rank"]','[data-l="all"]',1,'rank');
await play('[data-m="w:f2n"]','[data-l="t1"]',1,'f2n');
await play('[data-m="w:n2f"]','[data-l="アフリカ"]',0,'n2f');
await play('[data-m="w:wcap"]','[data-l="t2"]',0,'wcap');
await play('[data-m="w:popc"]','[data-l="t1"]',1,'popc');
await play('[data-m="jp:tap"]','[data-l="all"]',0,'tapall');
await play('[data-m="jp:tap"]','[data-l="九州"]',0,'tapq');
await p.evaluate(()=>zukan('jp'));await p.waitForTimeout(300);await p.screenshot({path:O+'_zjp.png'});
await p.evaluate(()=>pCard('15'));await p.waitForTimeout(400);await p.screenshot({path:O+'_pcard.png'});
await p.evaluate(()=>{closeSheet();zukan('w')});await p.waitForTimeout(800);await p.screenshot({path:O+'_zw.png'});
await p.evaluate(()=>wCard('br'));await p.waitForTimeout(400);await p.screenshot({path:O+'_wcard.png'});
await p.evaluate(()=>{closeSheet();home()});await p.click('#furi');await p.evaluate(()=>{});await p.screenshot({path:O+'_nofuri.png'});
console.log(await p.evaluate(()=>JSON.stringify({rec:S.rec,np:Object.keys(S.mp).length,nw:Object.keys(S.mw).length,inbox:localStorage.getItem('pet_inbox')})),errs);await b.close()})();
