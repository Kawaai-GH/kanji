const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const O=process.argv[2];
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');const n=Date.now();s.kk={stars:4,items:{rice:2,juice:1,broom:1,vita:1},eggs:[],album:[],off:0,seen:{gabu:3},pet:{sp:'gabu',stage:3,born:n-7*864e5,t:n,hunger:25,clean:60,mood:30}};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="kk"]');await p.waitForTimeout(500);
await p.click('[data-kg="8"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_k8.png',fullPage:true});
const D=await p.evaluate(()=>({...JSON.parse(document.getElementById('k1data').textContent).items,...JSON.parse(document.getElementById('k2data').textContent).items,...JSON.parse(document.getElementById('k3data').textContent).items}));
const st0=await p.evaluate(()=>JSON.parse(document.getElementById('k3data').textContent).stages[0]);
await p.click('[data-ks="0"]');let sh=0;
for(let step=0;step<60;step++){await p.waitForTimeout(350);if(await p.$('#rbox .res'))break;
 const nx=await p.$('#qbox #nx');if(nx){await nx.click();continue}
 if(await p.$('#qbox .tile')){if(!sh++)await p.screenshot({path:O+'_q.png'});const w=await p.$eval('#qbox .bigw',e=>e.textContent);let r;for(const c in D)for(const it of D[c])if(it[0]===w)r=it[1];
  for(const c of r){const h=await p.$(`#qbox .tile:not([disabled]):text-is("${c}")`);if(h)await h.click()}await p.click('#ok');continue}
 if(await p.$('#qbox .hitsu')){const q=await p.evaluate(()=>{const ps=[...document.querySelectorAll('#qbox .hitsu path')];return{red:ps.findIndex(x=>x.style.stroke.includes('224')),n:ps.length,all:document.querySelector('#qbox .qtitle').textContent.includes('ぜんぶ')}});await p.click(`#qbox .ch[data-o="${q.all?q.n:q.red+1}"]`);await p.click('#qbox #ok');await p.waitForTimeout(1000);continue}
 if(await p.$('#pd svg')&&await p.$('#fin')){const rt=await p.$eval('#qbox rt',e=>e.textContent);let c;for(const k of st0)for(const it of D[k])if(it[1]===rt)c=k;
  const paths=await p.evaluate(ch=>{const KV=JSON.parse(document.getElementById('kvdata').textContent);const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.appendChild(sv);const r=KV[ch].p.map(d=>{const pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('d',d);sv.appendChild(pa);const L=pa.getTotalLength();const pts=[];for(let i=0;i<=16;i++){const q=pa.getPointAtLength(L*i/16);pts.push([q.x,q.y])}return pts});sv.remove();return r},c);
  const box=await (await p.$('#pd svg')).boundingBox();for(const pts of paths){await p.mouse.move(box.x+pts[0][0]/109*box.width,box.y+pts[0][1]/109*box.height);await p.mouse.down();for(const q of pts)await p.mouse.move(box.x+q[0]/109*box.width,box.y+q[1]/109*box.height);await p.mouse.up()}
  await p.click('#fin');await p.waitForTimeout(1400);continue}}
await p.waitForTimeout(700);await p.screenshot({path:O+'_res.png',fullPage:true});
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('#khBtn');await p.waitForTimeout(500);await p.click('#k_vita');await p.waitForTimeout(500);await p.screenshot({path:O+'_room.png'});
await p.click('#homeBtn');await p.waitForTimeout(300);await p.click('[data-go="kk"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_kk.png'});await p.click('#goKT');await p.waitForTimeout(400);await p.screenshot({path:O+'_t.png',fullPage:true});
console.log(JSON.stringify(await p.evaluate(()=>{const k=JSON.parse(localStorage.getItem('mushihen')).kk;return{st9:k.st9,st8:k.st8,stars:k.stars,coins:JSON.parse(localStorage.getItem('mushihen')).coins,eggs:k.eggs,items:k.items,pet:[k.pets[0].hunger|0,k.pets[0].mood|0]}})),errs);await b.close()})();
