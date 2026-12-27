/* データの ひっこし（バックアップ）
   むしへん かんじ・かんけん／さんすう タワー／ちず と こっき の きろくを まとめて 1つの コードに する。
   iPhone では ホーム画面の アプリごとに きろくが べつべつなので、アイコンの 入れなおし・機種変更の 前に つかう。
   コード：'MANABI1:' + base64(gzip(JSON))（gzip が つかえない ときは 'MANABI0:' + base64(JSON)）
   むかしの コード（むしへんかんじ だけの base64）も もどせる。 */
(function(){
'use strict';
const KEYS=['mushihen','kakewari','suken','chizu','oboe','pet_inbox'];
const NAMES={mushihen:'むしへん かんじ・かんけん（ペット）',kakewari:'けいさん タワー（さんすう）',suken:'すうけん（さんすうけんてい）',chizu:'ちず と こっき',oboe:'おぼえの おしろ（しさく）',pet_inbox:'ガチャポンの コイン（とどく まえ）'};
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

const toB64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
const fromB64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function gz(str){const s=new Blob([new TextEncoder().encode(str)]).stream().pipeThrough(new CompressionStream('gzip'));return new Uint8Array(await new Response(s).arrayBuffer())}
async function gunz(u8){const s=new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(s).text()}

function collect(){const k={};for(const x of KEYS){const v=LS.get(x);if(v)k[x]=v}return{v:1,at:new Date().toISOString(),k}}
async function makeCode(){const o=collect();const js=JSON.stringify(o);
 if(window.CompressionStream){try{return{code:'MANABI1:'+toB64(await gz(js)),o}}catch(e){}}
 return{code:'MANABI0:'+toB64(new TextEncoder().encode(js)),o}}
async function parse(code){const t=(code||'').replace(/\s/g,'');if(!t)throw new Error('empty');let o;
 if(t.startsWith('MANABI1:'))o=JSON.parse(await gunz(fromB64(t.slice(8))));
 else if(t.startsWith('MANABI0:'))o=JSON.parse(new TextDecoder().decode(fromB64(t.slice(8))));
 else{const r=JSON.parse(new TextDecoder().decode(fromB64(t)));if(!r||!r.coins)throw new Error('bad');o={v:0,at:null,k:{mushihen:JSON.stringify(r)}}}
 if(!o||!o.k||!Object.keys(o.k).some(x=>KEYS.includes(x)))throw new Error('bad');
 for(const x in o.k)if(KEYS.includes(x))JSON.parse(o.k[x]);
 return o}
/* さんすう・ちずは ⭐の 多いほうを のこして まぜる。ペットの おみやげは たしざん。ほかは うわがき */
function mergeMax(a,b){const out={...a};for(const k in b){if(typeof b[k]==='number')out[k]=Math.max(a[k]||0,b[k]);else out[k]=b[k]}return out}
function apply(o){for(const x of KEYS){if(!(x in o.k))continue;const nv=JSON.parse(o.k[x]);const cur=(()=>{try{return JSON.parse(LS.get(x)||'null')}catch(e){return null}})();let v=nv;
  if(x==='pet_inbox'&&cur){v={...cur};for(const i in nv)v[i]=(v[i]||0)+nv[i]}
  else if(x==='kakewari'&&cur){v={...cur,...nv,rec:{...cur.rec}};for(const id in nv.rec||{}){const a=(cur.rec||{})[id]||{},b=nv.rec[id];v.rec[id]={s:Math.max(a.s||0,b.s||0),...(a.t||b.t?{t:Math.min(a.t||1e9,b.t||1e9)}:{}),...(a.best||b.best?{best:Math.max(a.best||0,b.best||0)}:{})}}v.miss={...(cur.miss||{}),...(nv.miss||{})};v.total=Math.max(cur.total||0,nv.total||0)}
  else if(x==='suken'&&cur){v={...cur,...nv,st:{...(cur.st||{})},cert:{...(cur.cert||{})},stars:Math.max(cur.stars||0,nv.stars||0)}; // クリアと ごうかくは どちらかに あれば のこす
   for(const g in nv.st||{}){const A=(cur.st||{})[g]||{},B=nv.st[g];v.st[g]={...A};for(const i in B){const a=A[i]||{},b=B[i];v.st[g][i]={...a,...b,clear:a.clear||b.clear?1:0,best:Math.max(a.best||0,b.best||0)}}}
   for(const g in nv.cert||{})v.cert[g]=v.cert[g]&&v.cert[g]<nv.cert[g]?v.cert[g]:nv.cert[g]}
  else if(x==='chizu'&&cur){v={...cur,...nv,rec:mergeMax(cur.rec||{},nv.rec||{}),mp:mergeMax(cur.mp||{},nv.mp||{}),mw:mergeMax(cur.mw||{},nv.mw||{})}}
  else if(x==='oboe'&&cur){v={...cur,...nv,walk:Math.max(cur.walk||0,nv.walk||0),log:{...(cur.log||{})}}; // 日ごとの けっかは どちらも のこす
   for(const d in nv.log||{})v.log[d]={...(v.log[d]||{}),...nv.log[d]};
   if(cur.cur&&(!nv.cur||cur.cur.day>nv.cur.day))v.cur=cur.cur;
   v.c={...(cur.c||{})}; // おぼえかたごとに、あたらしい ほうを のこす
   for(const m in nv.c||{}){const A=v.c[m]||{},B=nv.c[m];v.c[m]={...A,...B};if(A.cur&&(!B.cur||A.cur.day>B.cur.day))v.c[m].cur=A.cur}}
  LS.set(x,JSON.stringify(v))}
 LS.set('backup_restored_at',new Date().toISOString())}
function summary(o){const lines=Object.keys(o.k).filter(x=>KEYS.includes(x)).map(x=>{let extra='';try{const d=JSON.parse(o.k[x]);
  if(x==='mushihen'){const n=Object.keys(d.col||{}).length,kk=d.kk||{};extra=`（ずかん ${n}しゅ・かんけん⭐${kk.stars||0}${kk.pet||(kk.pets&&kk.pets.length)?'・ペット あり':''}）`}
  if(x==='suken')extra=`（ごうかく ${Object.keys(d.cert||{}).map(g=>g+'級').join('・')||'まだ'}）`;
  if(x==='kakewari')extra=`（⭐${Object.values(d.rec||{}).reduce((a,r)=>a+(r.s||0),0)}）`;
  if(x==='oboe')extra=`（${Object.keys(d.log||{}).length}回ぶん）`;
  if(x==='chizu')extra=`（ぬった県 ${Object.values(d.mp||{}).filter(n=>n>=2).length}・国旗 ${Object.values(d.mw||{}).filter(n=>n>=2).length}）`;
 }catch(e){}return`・${NAMES[x]}${extra}`});return lines.join('<br>')}
const fmt=iso=>{if(!iso)return'ふめい';const d=new Date(iso);return`${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};

let box=null;
function open(){close();box=document.createElement('div');box.id='bkSheet';
 box.style.cssText='position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center';
 const last=LS.get('backup_at');
 box.innerHTML=`<div style="background:var(--card,#fff);color:var(--ink,#222);width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 18px calc(env(safe-area-inset-bottom) + 18px);font-size:15px;line-height:1.6">
 <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">💾 データの ひっこし</b><button id="bkX" style="border:0;background:none;font-size:26px;line-height:1;padding:4px 8px" aria-label="とじる">×</button></div>
 <p style="margin:6px 0 0;font-size:13px;opacity:.8">きろくは この アプリの 中だけに ほぞんされて います。<b>アイコンを けす・入れなおす・機種変更</b> の 前に、かならず バックアップを とって ください。むしへん かんじ・かんけん・ペット・さんすう タワー・ちず の きろくを まとめて ほぞんします。</p>
 <div style="margin-top:14px;padding:12px;border-radius:16px;border:2px solid var(--line,#ddd)">
  <b>① バックアップを とる</b><div style="font-size:13px;opacity:.75">さいごの バックアップ：${last?fmt(last):'まだ ありません'}</div>
  <button class="btn sm" id="bkMake" style="margin-top:8px">バックアップを つくる</button>
  <div id="bkOut" style="display:none;margin-top:10px">
   <div id="bkSum" style="font-size:13px"></div>
   <textarea id="bkCode" readonly rows="3" style="width:100%;margin-top:6px;font:12px/1.4 monospace;border-radius:12px;border:2px solid var(--line,#ddd);background:var(--bg,#fafafa);color:inherit;padding:8px"></textarea>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;font-size:15px"><button class="btn g sm" id="bkCopy">📋 コピー</button><button class="btn g sm" id="bkFile">📁 ファイルで ほぞん</button></div>
   <div style="font-size:12px;opacity:.75;margin-top:6px">コピーしたら「メモ」アプリなどに はりつけて ほぞんして ください。「ファイルに ほぞん」は「ファイル」アプリや AirDrop に おくれます。</div>
  </div><div id="bkMsg1" style="font-weight:700;margin-top:6px"></div>
 </div>
 <div style="margin-top:12px;padding:12px;border-radius:16px;border:2px solid var(--line,#ddd)">
  <b>② バックアップから もどす</b><div style="font-size:13px;opacity:.75">ひっこし先の アプリで つかいます。コードを はりつけるか、ファイルを えらんで ください。</div>
  <textarea id="bkIn" rows="3" placeholder="ここに コードを はりつけ" style="width:100%;margin-top:8px;font:12px/1.4 monospace;border-radius:12px;border:2px solid var(--line,#ddd);background:var(--bg,#fafafa);color:inherit;padding:8px"></textarea>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><button class="btn g sm" id="bkPaste">📋 はりつけ</button><label class="btn g sm" style="cursor:pointer">📁 ファイルを えらぶ<input type="file" id="bkPick" accept=".txt,text/plain" style="display:none"></label></div>
  <button class="btn sm" id="bkCheck" style="margin-top:8px">中身を たしかめる</button>
  <div id="bkPrev" style="display:none;margin-top:10px;padding:10px;border-radius:12px;background:var(--bg,#fafafa);font-size:14px"></div>
  <div id="bkMsg2" style="font-weight:700;margin-top:6px"></div>
 </div></div>`;
 document.body.appendChild(box);
 const $=s=>box.querySelector(s);let made=null,parsed=null;
 box.addEventListener('click',e=>{if(e.target===box)close()});$('#bkX').onclick=close;
 $('#bkMake').onclick=async()=>{made=await makeCode();$('#bkCode').value=made.code;$('#bkSum').innerHTML=`ふくまれる もの：<br>${summary(made.o)}<br>もじ数：${made.code.length.toLocaleString()}`;$('#bkOut').style.display='block';$('#bkMsg1').textContent=''};
 const mark=()=>{LS.set('backup_at',new Date().toISOString())};
 $('#bkCopy').onclick=async()=>{try{await navigator.clipboard.writeText(made.code);mark();$('#bkMsg1').textContent='✅ コピーしました。メモ などに はりつけて ほぞんしてね'}catch(e){$('#bkCode').focus();$('#bkCode').select();$('#bkMsg1').textContent='コードを ながおしして コピーして ください'}};
 $('#bkFile').onclick=async()=>{const d=new Date(),name=`manabi-backup-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.txt`;const file=new File([made.code],name,{type:'text/plain'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'データの バックアップ'});mark();$('#bkMsg1').textContent='✅ ほぞん しました';return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);mark();$('#bkMsg1').textContent='✅ ファイルを ほぞん しました'};
 $('#bkPaste').onclick=async()=>{try{$('#bkIn').value=await navigator.clipboard.readText()}catch(e){$('#bkIn').focus();$('#bkMsg2').textContent='わくを ながおしして「ペースト」して ください'}};
 $('#bkPick').onchange=async e=>{const f=e.target.files[0];if(f){$('#bkIn').value=(await f.text()).trim();check()}};
 const check=async()=>{$('#bkMsg2').textContent='';$('#bkPrev').style.display='none';try{parsed=await parse($('#bkIn').value)}catch(e){parsed=null;$('#bkMsg2').textContent='❌ コードが ただしく ありません（さいごまで コピー できているか たしかめて ください）';return}
  $('#bkPrev').innerHTML=`<b>この バックアップ</b>（${parsed.at?fmt(parsed.at)+' に つくったもの':'むかしの かたちの コード'}）<br>${summary(parsed)}<div style="margin-top:8px;font-size:13px">もどすと、この アプリの きろくが バックアップの 中身に おきかわります（さんすう・ちずの ⭐は 多いほうを のこします）。</div><button class="btn sm" id="bkDo" style="margin-top:8px">この データに もどす</button>`;$('#bkPrev').style.display='block';
  let arm=false;$('#bkDo').onclick=()=>{if(!arm){arm=true;$('#bkDo').textContent='もういちど おすと もどします';return}apply(parsed);$('#bkMsg2').textContent='✅ もどしました。よみこみ なおします…';setTimeout(()=>location.reload(),900)}};
 $('#bkCheck').onclick=check}
function close(){if(box){box.remove();box=null}}
window.Backup={open,close,makeCode,parse,apply,collect};
})();
