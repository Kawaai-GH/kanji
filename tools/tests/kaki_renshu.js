// かき れんしゅう：かく まえの「かきじゅんを 見る」「かき れんしゅう」、かんけん8級で まちがえる →「かきじゅんを 見る」の となりの「かき れんしゅう」→ うすい じと ばんごうを なぞる
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2];
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(500);
await p.click('[data-go="kk"]');await p.waitForTimeout(500);await p.click('[data-kg="8"]');await p.waitForTimeout(300);await p.click('[data-ks="0"]');
for(let i=0;i<20;i++){await p.waitForTimeout(300);if(await p.$('#fin'))break;const nx=await p.$('#qbox #nx');if(nx){await nx.click();continue}
 if(await p.$('#qbox .ch')){await p.click('#qbox .ch');continue}
 if(await p.$('#qbox .tile')){await p.click('#qbox .tile');await p.click('#bs');const t=await p.$$('#qbox .tile');for(const x of t){if(!(await p.$eval('#ok',e=>e.disabled)))break;await x.click()}await p.click('#ok');continue}}
await p.screenshot({path:O+'_1blank.png'});
const pre=await p.$$eval('#nxw button',a=>a.map(x=>x.textContent));
// かく まえの「かきじゅんを 見る」→ ばんごうつきで うごく → もどって かく
await p.click('#lk');await p.waitForTimeout(2600);await p.screenshot({path:O+'_0look.png'});const look=await p.evaluate(()=>({nums:document.querySelectorAll('#pd .hl text').length,btn:[...document.querySelectorAll('#nxw button')].map(x=>x.textContent)}));
await p.click('#nx');await p.waitForTimeout(400);
for(let i=0;i<20;i++){await p.waitForTimeout(300);if(await p.$('#fin'))break;const nx=await p.$('#qbox #nx');if(nx){await nx.click();continue}
 if(await p.$('#qbox .ch')){await p.click('#qbox .ch');continue}
 if(await p.$('#qbox .tile')){const t=await p.$$('#qbox .tile');for(const x of t){if(!(await p.$eval('#ok',e=>e.disabled)))break;await x.click()}await p.click('#ok');continue}}
const box=await (await p.$('#pd svg')).boundingBox();await p.mouse.move(box.x+20,box.y+20);await p.mouse.down();await p.mouse.move(box.x+40,box.y+30);await p.mouse.up();await p.click('#fin');await p.waitForTimeout(600);
await p.screenshot({path:O+'_2miss.png'});
const btns=await p.$$eval('#nxw button',a=>a.map(x=>x.textContent));
await p.click('#kr');await p.waitForTimeout(400);await p.screenshot({path:O+'_3trace.png'});
const info=await p.evaluate(()=>({nums:document.querySelectorAll('#pd .gd text').length,guide:document.querySelectorAll('#pd .gd path').length,moving:!!document.querySelector('#pd .hl animateMotion')}));
const ch=await p.evaluate(()=>{const k=JSON.parse(document.getElementById('kvdata').textContent);const m=document.querySelector('#qbox .mute').textContent.match(/「(.)」/);return m[1]});
const paths=await p.evaluate(ch=>{const KV=JSON.parse(document.getElementById('kvdata').textContent);const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.appendChild(sv);const r=KV[ch].p.map(d=>{const pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('d',d);sv.appendChild(pa);const L=pa.getTotalLength();const pts=[];for(let i=0;i<=16;i++){const q=pa.getPointAtLength(L*i/16);pts.push([q.x,q.y])}return pts});sv.remove();return r},ch);
const bx=await (await p.$('#pd svg')).boundingBox();for(const [n,pts] of paths.entries()){if(n===1)await p.screenshot({path:O+'_4mid.png'});await p.mouse.move(bx.x+pts[0][0]/109*bx.width,bx.y+pts[0][1]/109*bx.height);await p.mouse.down();for(const q of pts)await p.mouse.move(bx.x+q[0]/109*bx.width,bx.y+q[1]/109*bx.height);await p.mouse.up();await p.waitForTimeout(200)}
await p.waitForTimeout(1000);await p.screenshot({path:O+'_5done.png'});const after=await p.$$eval('#nxw button',a=>a.map(x=>x.textContent));
const wide=await p.evaluate(()=>document.documentElement.scrollWidth);
await p.click('#nx');await p.waitForTimeout(300);
console.log(JSON.stringify({ch,pre,look,btns,info,after,wide,it:await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('mushihen')||'{}').it||{}))}),errs);await b.close()})();
