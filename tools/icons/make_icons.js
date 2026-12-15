// アイコン画像を つくる：node tools/icons/make_icons.js（python3 -m http.server 8765 で 配信して おく）
// icon_samples.html の 3ばん（きんの ドラゴン）を icons/ に 書き出す。maskable は まわりに よゆうを とる
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('http://localhost:8765/tools/icons/icon_samples.html');await p.waitForTimeout(800);
const svg=await p.evaluate(()=>ICONS[2].svg);
const out=path.join(__dirname,'../../icons/');
for(const [f,size,pad] of [['icon-512.png',512,0],['icon-192.png',192,0],['apple-touch-icon.png',180,0],['icon-512-maskable.png',512,.12]]){
 await p.setViewportSize({width:size,height:size});
 await p.setContent(`<style>body{margin:0}svg{display:block}</style><svg width="${size}" height="${size}" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2b3a67"/><g transform="translate(${pad*100} ${pad*100}) scale(${1-2*pad})">${svg}</g></svg>`);
 // ちかちか ひかる ほしは ひかった ところで とめる
 await p.evaluate(()=>document.querySelectorAll('animate').forEach(a=>{a.parentNode.setAttribute('opacity','1');a.remove()}));
 await p.screenshot({path:out+f,clip:{x:0,y:0,width:size,height:size}});console.log(f)}
await b.close()})();
