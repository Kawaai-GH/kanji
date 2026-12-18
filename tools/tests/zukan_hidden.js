// ずかん：まだ 見つけていない なかまは かげだけの 画像（長おしで 写真が 見えない）。見つけた なかまは 写真
const {chromium}=require('playwright');
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.col={hercules:1};localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(500);
await p.click('[data-go="zukan"]');await p.waitForTimeout(2500);await p.screenshot({path:O+'_bug.png'});
const r=await p.evaluate(()=>{const out={own:[],no:[]};document.querySelectorAll('#zgrid .zc').forEach(c=>{const im=c.querySelector('img');if(!im)return;(c.classList.contains('no')?out.no:out.own).push(im.src.slice(0,30))});
 // かげの 画像に 色が のこって いないか（くろ だけか）
 return out});
const black=await p.evaluate(async()=>{const im=document.querySelector('#zgrid .zc.no img');if(!im)return null;await im.decode();const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data;let col=0,op=0;for(let i=0;i<d.length;i+=4){if(d[i+3]>0){op++;if(d[i]+d[i+1]+d[i+2]>0)col++}}return{opaque:op,colored:col}});
await p.click('[data-tab="fish"]');await p.waitForTimeout(1500);await p.screenshot({path:O+'_fish.png'});
const f=await p.evaluate(()=>[...document.querySelectorAll('#fgrid .zc.no img')].slice(0,3).map(i=>i.src.slice(0,22)));
console.log(JSON.stringify({own:r.own,noSample:r.no.slice(0,3),noCount:r.no.length,notData:r.no.filter(x=>!x.startsWith('data:image/png')).length,black,fish:f}),errs);await b.close()})();
