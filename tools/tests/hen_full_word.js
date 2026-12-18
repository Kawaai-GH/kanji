// むしへん・さかなへんの かく もんだい：ことばの 中の かんじを ぜんぶ かく（松虫 → 松 と 虫、泣き虫 → 泣 と 虫）
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2];
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(500);
// ことばの いちらん（ずかんの かんじ）から 番号を しらべ、おぼえた ことに する
const words=['松虫','泣き虫','蝶々魚','鯉幟','蚊取り線香'];
await p.evaluate(ws=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.it=s.it||{};const d=JSON.parse(document.getElementById('wdata').textContent);
 // はじめの 30語は JS の中なので、かず だけ ずらす
 ws.forEach(w=>{const j=d.findIndex(x=>x[0]===w);s.it[30+j]={st:2}});localStorage.setItem('mushihen',JSON.stringify(s))},words);
await p.reload();await p.waitForTimeout(500);
const res={};
for(const w of words){const i=await p.evaluate(w=>30+JSON.parse(document.getElementById('wdata').textContent).findIndex(x=>x[0]===w),w);
 await p.evaluate(i=>{let el=document.querySelector(`[data-kp="${i}"]`);if(!el){el=document.createElement('div');el.dataset.kp=i;document.body.appendChild(el)}el.click()},i);await p.waitForTimeout(500);
 const boxes=await p.$$eval('#qbox .bx',a=>a.length);const word=await p.$eval('#qbox .sent',e=>e.textContent).catch(()=>'');
 if(w==='松虫'||w==='泣き虫')await p.screenshot({path:`${O}_${w}.png`});
 // 1もじめを かいて、2もじめに すすむか
 const kv=await p.evaluate(()=>JSON.parse(document.getElementById('kvdata').textContent));const ks=await p.evaluate(i=>{const d=JSON.parse(document.getElementById('wdata').textContent);return d[i-30][2]},i);
 const done=[];for(let c=0;c<[...ks].length;c++){const ch=[...ks][c];const paths=await p.evaluate(ch=>{const KV=JSON.parse(document.getElementById('kvdata').textContent);const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.appendChild(sv);const r=KV[ch].p.map(d=>{const pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('d',d);sv.appendChild(pa);const L=pa.getTotalLength();const pts=[];for(let k=0;k<=16;k++){const q=pa.getPointAtLength(L*k/16);pts.push([q.x,q.y])}return pts});sv.remove();return r},ch);
  const box=await (await p.$('#pd svg')).boundingBox();for(const pts of paths){await p.mouse.move(box.x+pts[0][0]/109*box.width,box.y+pts[0][1]/109*box.height);await p.mouse.down();for(const q of pts)await p.mouse.move(box.x+q[0]/109*box.width,box.y+q[1]/109*box.height);await p.mouse.up()}
  await p.click('#fin');await p.waitForTimeout(700);done.push(ch)}
 await p.waitForTimeout(800);if(w==='松虫')await p.screenshot({path:`${O}_${w}_done.png`});
 res[w]={boxes,ks,done:done.join(''),fb:await p.$eval('#qbox',e=>e.textContent.slice(0,40)).catch(()=>'')};
 await p.click('#homeBtn').catch(()=>{});await p.waitForTimeout(300)}
console.log(JSON.stringify(res,null,0),errs);await b.close()})();
