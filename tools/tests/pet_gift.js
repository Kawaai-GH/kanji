const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(400);
const before=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('mushihen')||'{}').kk?.items));
await p.evaluate(()=>localStorage.setItem('pet_inbox',JSON.stringify({b:2,s:1,rice:2,juice:1,broom:1})));await p.reload();  // あたらしい（コイン）と むかし（アイテム）の おみやげ
await p.waitForTimeout(500);
await p.screenshot({path:process.argv[2]+'.png'});
console.log(before,await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));return JSON.stringify({coins:s.coins,items:s.kk.items})+' inbox:'+localStorage.getItem('pet_inbox')}),errs);await b.close()})();
