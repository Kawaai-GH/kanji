// あつめて ドラゴン（あつドラ） service worker
const VER='2026.12.27-6';
const CACHE='mushihen-'+VER;
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png',
 './vendor/three.module.min.js','./img/bugs/alexandra.webp','./img/fish/furisode.webp','./img/bugs/enma.webp','./img/fish/ankou.webp','./img/bugs/shouryou.webp','./img/fish/hounen.webp','./img/bugs/tonosama.webp','./img/bugs/usubakamakiri.webp','./img/bugs/hercules.webp','./img/bugs/kokuwa.webp','./img/bugs/noko.webp','./img/bugs/hirata.webp','./img/pets/pets.js?v='+VER,'./img/pets/items.js?v='+VER,'./backup.js?v='+VER,'./img/bugs/kera.webp','./img/bugs/satanas.webp','./img/bugs/tityus.webp','./img/bugs/kurooari.webp','./img/bugs/oosuzume.webp','./img/bugs/gomadara.webp','./img/bugs/tamamushi.webp','./img/bugs/ageha.webp','./img/bugs/akaashi.webp','./img/bugs/rosenberg.webp','./img/bugs/metallifer.webp','./img/bugs/granti.webp','./img/bugs/antaeus.webp','./img/bugs/cervus.webp','./img/bugs/goliath.webp','./img/bugs/elephas.webp','./img/bugs/higurashi.webp','./img/bugs/monshiro.webp','./img/bugs/palawan.webp','./img/bugs/ookuwa.webp','./img/bugs/miyama.webp','./img/bugs/neptune.webp','./img/bugs/tarandus.webp','./img/bugs/niji.webp','./img/bugs/giraffa.webp','./img/bugs/actaeon.webp','./img/bugs/mandi.webp','./img/bugs/gohon.webp','./img/bugs/atlas.webp','./img/bugs/caucasus.webp','./img/bugs/kabuto.webp','./img/fish/hinademe.webp','./img/fish/nyudo.webp','./img/bugs/moellen.webp','./img/fish/akagutsu.webp','./img/bugs/tsuya.webp','./img/fish/fusaankou.webp','./img/bugs/savagei.webp','./img/fish/hoshieso.webp','./img/bugs/shiroten.webp','./img/fish/nagazue.webp','./img/bugs/mamekogane.webp','./img/fish/sokodara.webp','./img/bugs/namitento.webp','./img/fish/onden.webp','./img/bugs/gengorou.webp','./img/fish/kagura.webp','./img/fish/yoroizame.webp','./img/bugs/aburazemi.webp','./img/fish/mariana.webp','./img/bugs/oomurasaki.webp','./img/bugs/morpho.webp','./img/bugs/douganebuibui.webp','./img/bugs/ookamakiri.webp','./img/fish/yumezame.webp','./img/fish/yokoeso.webp','./img/fish/hoteieso.webp','./img/fish/chochin.webp','./img/fish/coela.webp','./img/fish/fukurounagi.webp','./img/fish/ginzame.webp','./img/fish/hadaka.webp','./img/fish/houraieso.webp','./img/fish/kinme.webp','./img/fish/megamouth.webp','./img/fish/mitsukuri.webp','./img/fish/mizuuo.webp','./img/fish/muneeso.webp','./img/fish/onikinme.webp','./img/fish/rabuka.webp','./img/fish/ryugu.webp','./vendor/addons/controls/OrbitControls.js','./vendor/addons/environments/RoomEnvironment.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mushihen-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // べつの アプリ（さんすう タワー・ちず）は それぞれの service worker に まかせる
  if(url.origin===location.origin&&/\/(sansu|chizu)(\/|$)/.test(url.pathname))return;
  // ページ本体：ネット優先（ブラウザの キャッシュも 通さず 更新をすぐ反映）、だめならキャッシュ
  if(req.mode==='navigate'){e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));return r}).catch(()=>caches.match('./index.html')));return}
  // フォント：使ったものを保存してオフラインでも表示
  if(url.host.includes('fonts.googleapis.com')||url.host.includes('fonts.gstatic.com')){
    e.respondWith(caches.open('mushihen-fonts').then(async c=>{const hit=await c.match(req);const net=fetch(req).then(r=>{c.put(req,r.clone());return r}).catch(()=>hit);return hit||net}));return}
  // それ以外（three.js・アイコン）：キャッシュ優先
  if(url.origin===location.origin){e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));return r})))}
});
