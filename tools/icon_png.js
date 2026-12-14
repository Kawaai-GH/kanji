// node icon_png.js <svg> <outdir>
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [svg,out]=process.argv.slice(2);const s=fs.readFileSync(svg,'utf8');const b=await chromium.launch();const p=await b.newPage();
for(const [n,sz,pad] of [['icon-192.png',192,0],['icon-512.png',512,0],['apple-touch-icon.png',180,0],['icon-512-maskable.png',512,1]]){
 await p.setViewportSize({width:sz,height:sz});
 const inner=pad?`<div style="width:${sz}px;height:${sz}px;display:grid;place-items:center;background:#000;overflow:hidden"><div style="width:${sz}px;height:${sz}px;transform:scale(.8)">${s}</div></div>`:s;
 await p.setContent(`<style>body{margin:0}svg{width:${sz}px;height:${sz}px;display:block}</style>${inner}`);await p.screenshot({path:out+'/'+n,omitBackground:false})}
await b.close()})();
