const {chromium}=require('playwright');
// ガチャポン：コインの しゅるいごとの でかた、1日の かいすう、プラチナ＝レアたまご、たまごの てんじょう、アイテムの 上限
(async()=>{const O=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);await p.screenshot({path:O+'_top0.png'});
await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen')||'{}');s.coins={b:30,s:20,g:10,p:2};s.glim=15;localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(400);await p.click('[data-go="gacha"]');await p.waitForTimeout(300);await p.screenshot({path:O+'_gacha.png'});
const turn=async(t,shot)=>{await p.click(`[data-coin="${t}"]`);await p.waitForTimeout(2200);await p.click('#cap',{force:true});await p.waitForTimeout(900);if(shot)await p.screenshot({path:O+shot});const n=await p.$eval('#rvname',e=>e.textContent);await p.click('#rvclose');await p.waitForTimeout(250);return n};
console.log('p:',await turn('p','_rare.png'));
const got=[];for(let i=0;i<15;i++)got.push(await turn(['b','s','g'][i%3],i===1?'_item.png':null));
console.log(got.join(' / '));
const st=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));return{coins:s.coins,gd:s.gd,gp:s.gp,eggs:s.kk.eggs,items:s.kk.items,col:Object.keys(s.col).length}});console.log(JSON.stringify(st));
console.log('limit:',await p.$eval('#glim',e=>e.textContent),'bronze disabled',await p.$eval('[data-coin="b"]',e=>e.disabled),'plat enabled',!(await p.$eval('[data-coin="p"]',e=>e.disabled)));
await p.screenshot({path:O+'_limit.png'});
// てんじょう：たまごが 24かい でていない → つぎは かならず たまご。アイテムが ぜんぶ いっぱい（9こ、🚽・🧹は 20こ）→ むしが でる
const r=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mushihen'));s.gd={d:'x',n:0};s.gp=24;s.kk.eggs=[];for(const x in s.kk.items)s.kk.items[x]=(x==='flush'||x==='broom')?20:9;localStorage.setItem('mushihen',JSON.stringify(s))});
await p.reload();await p.waitForTimeout(300);await p.click('[data-go="gacha"]');await p.waitForTimeout(300);
console.log('pity:',await turn('b'),'| full items:',await turn('b'),await turn('b'));
await p.click('#homeBtn');await p.waitForTimeout(400);await p.screenshot({path:O+'_top.png'});
console.log(errs);await b.close()})();
