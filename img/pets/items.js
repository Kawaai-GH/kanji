// しいくの アイテムの 絵（オリジナル）。ボタン・ガチャポン・たべる ところ・そうじで おなじ 絵を つかう
// itemSVG(id, i)：i は たべものの へりかた（0 まるごと … 4 さいごの ひとくち、5 たべおわり）。たべもの いがいは i なし
// 見本：tools/pets/item_samples.html
(function(){
const O='#2b3a67';let N=0;
const st=(w=3)=>`stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const ln=(d,c,w,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
const lg=(id,a,x1=0,y1=0,x2=0,y2=1)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rg=(id,a,cx=.38,cy=.3,r=.75)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const shadow=(rx=30,cx=50,cy=93)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4" fill="#1b2a4a" opacity=".14"/>`;
const wrap=b=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;

/* ---------- たべもの：sil りんかく、art 絵、in かじった ところの 色、b かじる ばしょ（右から。flip は 左から＝ペットの いる ほう、mir は 絵ごと うらがえし、p は [中心x,中心y,むき]）、c こぼれる くずの 色 ---------- */
const FOODS={
 rice:{in:'#fffdf6',c:'#fff',sil:'M50 11C60 11 90 60 90 74C90 86 80 90 50 90C20 90 10 86 10 74C10 60 40 11 50 11Z',b:[82,69,55,42],flip:1,
  art:(u,s)=>`<defs>${lg(u+'a',[[0,'#fff'],[.6,'#fdfbf4'],[1,'#dfe3ee']])}${lg(u+'b',[[0,'#3d6350'],[.5,'#24443a'],[1,'#162c2a']],0,0,1,1)}</defs><path d="${s}" fill="url(#${u}a)"/>
   <g fill="#fff" stroke="#cfd5e4" stroke-width="1.1">${[[48,20,20],[40,31,-30],[55,30,40],[33,43,10],[48,40,-15],[63,42,25],[25,56,-35],[40,53,30],[60,54,-25],[74,55,15],[18,70,10],[24,80,-20],[80,68,-30],[78,80,20]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="4.2" ry="2.4" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
   <path d="M31 63Q50 59 69 63L70 92H30Z" fill="url(#${u}b)" ${st(2.4)}/>${ln('M37 69Q42 67 48 67','#86ab95',2.6,.8)}${ln('M38 77h8M53 73h10M50 82h12','#4f7565',1.6,.8)}
   ${ln('M41 24C33 35 25 48 20 60','#fff',4)}`},
 pan:{in:'#fff3d6',c:'#e9b063',sil:'M18 40C8 36 8 17 27 15Q48 10 69 14C91 15 94 35 84 41L84 78Q84 87 75 87L27 87Q18 87 18 78Z',b:[83,69,55,41],flip:1,
  art:(u,s)=>`<defs>${lg(u+'a',[[0,'#d98a3a'],[1,'#a95f22']])}${rg(u+'b',[[0,'#fffaf0'],[.65,'#ffeec9'],[1,'#f8d594']],.45,.4,.7)}${lg(u+'c',[[0,'#fff6a8'],[1,'#ffd23f']])}</defs><path d="${s}" fill="url(#${u}a)"/>
   <path d="M24 37C15 34 16 22 29 21Q48 17 66 20C80 21 81 33 74 37L74 75Q74 80 69 80L29 80Q24 80 24 75Z" fill="url(#${u}b)"/>
   ${ln('M79 43v34q0 5-5 5','#7f4517',2,.45)}${ln('M22 20Q30 16 42 15','#ffd9a0',3,.9)}
   <g fill="#e9c98f">${[[31,30],[42,26],[66,28],[30,46],[69,46],[33,70],[45,74],[66,72],[29,58]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${1.3+i%3*.5}" ry="1.2"/>`).join('')}</g>
   <path d="M35 46C33 40 43 38 50 40C58 36 68 41 65 48C70 54 65 59 62 60C62 68 57 70 56 64C50 63 40 66 37 60C31 57 32 50 35 46Z" fill="#ffc93a" opacity=".85"/><path d="M42 44L58 42L61 53L45 56Z" fill="url(#${u}c)" stroke="#c98a1c" stroke-width="2" stroke-linejoin="round"/>${ln('M45 47l8-1','#fff',2.4)}`},
 niku:{in:'#ee9a7c',c:'#a8552c',sil:'M22 50C22 30 42 22 60 24C80 26 92 38 91 53C90 70 76 80 56 79C36 78 22 68 22 50Z',b:[84,73,62,50],mir:1,
  pre:u=>`<path d="M30 45L17 42C17 34 7 33 6 41C0 44 2 52 7 52C5 60 14 64 18 57L31 57Z" fill="#fffaf0" ${st()}/>${ln('M10 41q2-2 4 0','#fff',2)}${ln('M11 56q5 1 6-3h10','#d9cdb8',2.4)}`,
  art:(u,s)=>`<defs>${rg(u+'a',[[0,'#e58a4e'],[.5,'#b9572c'],[1,'#7a2f18']],.4,.25,.8)}</defs><path d="${s}" fill="url(#${u}a)"/>
   ${ln('M34 66q14 9 34 5M42 73q12 3 22 1','#5e2110',2.6,.45)}${ln('M46 38l-7 14M58 36l-8 18M70 38l-8 18','#6d2a14',3.4,.55)}
   ${ln('M33 41C38 32 48 29 58 30','#ffc79a',5,.95)}${ln('M66 31l4 1','#ffc79a',4.4,.95)}`},
 candy:{in:'#fff',c:'#ff9ec4',sil:'M50 6A30 30 0 1 1 49.9 6Z',b:[75,65,55,45],p:[50,36,40],flip:1,
  pre:u=>`<path d="M46.5 62h7v31q-3.5 4-7 0z" fill="#fff" ${st(2.6)}/>${ln('M52 68v22','#cdd6e8',2)}`,
  post:u=>`<path d="M50 72C40 62 31 66 33 74C31 82 41 84 50 75C59 84 69 82 67 74C69 66 60 62 50 72Z" fill="#6fc7ff" ${st(2.4)}/>${ln('M38 71q3-2 6 0M62 71q-3-2-6 0','#dff4ff',2)}<circle cx="50" cy="73.5" r="3.6" fill="#3fa0ea" ${st(2)}/>`,
  art:(u,s)=>{const seg=['#ff6fa8','#fff','#ffd23f','#fff','#7fd36b','#fff','#6fb7ff','#fff'],p=(r,a)=>`${(50+r*Math.cos(a)).toFixed(1)} ${(36+r*Math.sin(a)).toFixed(1)}`;
   return`<defs>${rg(u+'a',[[0,'#fff'],[.45,'#fff'],[1,'#7a4a8c']],.4,.32,.75)}</defs>${seg.map((c,i)=>{const a=i*Math.PI/4,b=a+Math.PI/4;return`<path d="M50 36Q${p(20,a-.75)} ${p(33,a)}A33 33 0 0 1 ${p(33,b)}Q${p(20,b-.75)} 50 36Z" fill="${c}"/>`}).join('')}<circle cx="50" cy="36" r="30" fill="url(#${u}a)" opacity=".2"/>${ln('M31 25Q36 15 47 13','#fff',5,.9)}${ln('M27 34v1','#fff',5,.9)}`}},
 cookie:{in:'#f6d49a',c:'#d9994a',sil:'M49 15C61 11 73 18 78 27C88 34 90 50 85 60C83 74 71 83 60 85C49 91 35 87 28 80C16 75 11 62 13 51C11 38 19 27 29 23C34 17 42 14 49 15Z',b:[82,69,56,43],flip:1,
  art:(u,s)=>`<defs>${rg(u+'a',[[0,'#f8cf8a'],[.55,'#e3a452'],[1,'#b8702a']])}</defs><path d="${s}" fill="url(#${u}a)"/>
   ${ln('M27 58q4 5 3 10M66 25q6 2 8 8M45 78q6 2 12 0','#a8621f',2,.55)}${ln('M22 42Q26 30 38 25','#ffeabf',4,.9)}
   ${[[37,38,7],[59,33,6],[70,51,7],[51,53,6.5],[33,62,6],[59,72,6.5],[47,24,3.6],[76,66,3.4],[22,50,3.2]].map(([x,y,r],i)=>`<path d="M${x-r} ${y+r*.3}Q${x-r*.8} ${y-r} ${x+r*.1} ${y-r*.9}Q${x+r} ${y-r*.7} ${x+r} ${y+r*.2}Q${x+r*.5} ${y+r} ${x-r*.2} ${y+r*.8}Q${x-r*.9} ${y+r*.8} ${x-r} ${y+r*.3}Z" fill="#5b321b" stroke="#3b1d10" stroke-width="1.4"/>${r>4?ln(`M${x-r*.4} ${y-r*.3}l${r*.5} ${-r*.2}`,'#b98260',1.8):''}`).join('')}`},
 cake:{in:'#ffe9b0',c:'#ffe9b0',sil:'M8 52C8 47 12 45 16 43L62 27Q90 26 92 42L92 74Q92 80 86 81L16 88Q8 88 8 81Z',b:[85,71,59,38],flip:1,
  art:(u,s)=>`<defs>${lg(u+'a',[[0,'#ffe9a8'],[1,'#f3c565']])}${lg(u+'b',[[0,'#fff'],[1,'#f3e6ee']])}</defs><path d="${s}" fill="url(#${u}a)"/>
   <path d="M8 52C8 47 12 45 16 43L62 27Q90 26 92 42L92 48Q91 52 86 52L16 59Q8 59 8 54Z" fill="url(#${u}b)"/><path d="M8 56q3 8 8 3q4 9 9 0q5 7 10-1q5 10 10-1q5 7 10-1q5 9 10-1q5 7 10-1q5 9 10-1q5 6 8 0Q94 47 90 46L12 52Z" fill="#fff"/>${ln('M9 58q3 6 7 1q4 9 9 0q5 7 10-1q5 10 10-1q5 7 10-1q5 9 10-1q5 7 10-1q5 9 10-1q4 5 7 0','#d9b7c6',1.6,.8)}
   <path d="M8 70L92 63V70L8 77Z" fill="#fff"/>${[[22,73],[40,71.5],[58,70],[76,68.5]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="3.6" fill="#f0506e"/><ellipse cx="${x}" cy="${y}" rx="3.4" ry="1.6" fill="#ffc4cd"/>`).join('')}
   <g fill="#d9a440" opacity=".7"><circle cx="18" cy="65" r="1"/><circle cx="35" cy="66" r="1.2"/><circle cx="66" cy="62" r="1"/><circle cx="28" cy="82" r="1.2"/><circle cx="50" cy="79" r="1"/><circle cx="72" cy="77" r="1.2"/></g>${ln('M22 45L58 32','#fff',3)}`,
  post:(u,i)=>i>3?'':`<defs>${rg(u+'s',[[0,'#ff8a92'],[.5,'#ee3f58'],[1,'#b81f3e']])}</defs><path d="M48 33C46 26 56 24 60 26C66 22 78 22 81 27C89 28 87 37 80 38C70 42 52 42 48 33Z" fill="#fff" ${st(2.4)}/><path d="M67 34C57 32 53 20 58 13C62 8 74 8 78 13C82 20 77 32 67 34Z" fill="url(#${u}s)" ${st(2.6)}/><g fill="#ffe08a">${[[62,17],[69,20],[75,17],[64,24],[72,26]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1" ry="1.5"/>`).join('')}</g><path d="M68 11C62 12 59 9 57 7Q63 6 66 7Q66 3 69 2Q70 5 70 7Q75 5 79 8Q74 12 68 11Z" fill="#62bb4e" ${st(1.8)}/>`}};
// はがたの ついた かじりあと：X より むこうが なくなる（まんなかほど ふかい）。g は ふとらせる ぶん
const bite=(F,i,g,f)=>{const [px,py,a=0]=F.p||[50,50],X=F.b[i-1],P=[-4,-3,-2,-1,0,1,2,3,4,5].map(k=>{const t=(k-.5)*10.5;return[X+t*t*.0085+(k%2?1.2:-.8),py+t]});
 return`<g fill="${f}" transform="rotate(${a} ${px} ${py})"${F.flip?'><g transform="matrix(-1 0 0 1 100 0)"':''}><path d="M${P.map(([x,y])=>`${(x-g).toFixed(1)} ${y.toFixed(1)}`).join('L')}L200 160L200 -60Z"/>${P.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${6.6+g}"/>`).join('')}${F.flip?'</g>':''}</g>`};
const crumbs=c=>`<g fill="${c}" stroke="${O}" stroke-width="1.4"><ellipse cx="30" cy="91" rx="3.2" ry="2.3"/><ellipse cx="50" cy="94" rx="2.6" ry="1.9"/><ellipse cx="68" cy="91" rx="3.4" ry="2.3"/><circle cx="41" cy="88" r="1.6"/><circle cx="60" cy="87" r="1.5"/></g>`;
const mir=(F,b)=>F.mir?`<g transform="matrix(-1 0 0 1 100 0)">${b}</g>`:b; // ほねを 右に
function food(id,i){const F=FOODS[id],u='it'+(++N);if(i>=5)return wrap(mir(F,F.pre?F.pre(u):'')+crumbs(F.c));
 return wrap(shadow(id==='candy'?10:32)+mir(F,(F.pre?F.pre(u):'')+`<defs><clipPath id="${u}k"><path d="${F.sil}"/></clipPath>${i?`<mask id="${u}m" maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120"><rect x="-10" y="-10" width="120" height="120" fill="#fff"/>${bite(F,i,0,'#000')}</mask>`:''}</defs>
 <g${i?` mask="url(#${u}m)"`:''}><g clip-path="url(#${u}k)">${F.art(u,F.sil)}${i?bite(F,i,6.5,F.in)+bite(F,i,2.6,O):''}</g><path d="${F.sil}" fill="none" ${st()}/></g>`+(F.post?F.post(u,i):''))+(i?crumbs(F.c):''))}

/* ジュース：コップの なかみが へっていく。こおりも いっしょに さがる */
function juice(i){const u='it'+(++N),lv=[52,42,31,20,10,0].at(i),y=88-lv,cup='M22 30H72L66 86Q65 91 60 91H34Q29 91 28 86Z',ice=(x,dy,r,s)=>lv>14?`<g transform="rotate(${r} ${x} ${y+dy})"><rect x="${x-s/2}" y="${y+dy-s/2}" width="${s}" height="${s}" rx="3" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="1.8"/><path d="M${x-s*.25} ${y+dy-s*.2}h${s*.25}" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`:'';
 return wrap(`<defs>${lg(u+'a',[[0,'#ffc23d'],[.5,'#ff9f1f'],[1,'#f57c0a']])}<clipPath id="${u}k"><path d="${cup}"/></clipPath></defs>${shadow(26,47)}
  <path d="${cup}" fill="#eaf7ff" fill-opacity=".8"/>
  <path d="M44 84L53 20Q54 13 61 11L75 7" fill="none" stroke="${O}" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 84L53 20Q54 13 61 11L75 7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 84L53 20Q54 13 61 11L75 7" fill="none" stroke="#ff5f86" stroke-width="5" stroke-dasharray="5 5"/>
  <g clip-path="url(#${u}k)">${lv?`<rect x="15" y="${y}" width="65" height="${lv+8}" fill="url(#${u}a)" fill-opacity=".9"/><ellipse cx="47" cy="${y}" rx="${19+lv*.1}" ry="3.6" fill="#ffd873"/>${ice(37,8,-14,14)}${ice(58,11,18,13)}<g fill="#ffe7a6">${[[34,78],[42,70],[61,76],[56,62],[36,60]].filter(p=>p[1]>y+8).map(([a,b],k)=>`<circle cx="${a}" cy="${b}" r="${1.4+k%2*.7}"/>`).join('')}</g>`:ln('M35 87q10 2 22 0','#ffb63a',3)}${ln('M29 38L33 78','#fff',4.5,.8)}${ln('M66 40l-1.4 13','#fff',3,.7)}</g>
  <path d="${cup}" fill="none" ${st()}/><path d="M22 30H72" ${st(4)}/>
  <circle cx="24" cy="28" r="14" fill="#ff9f1f" ${st()}/><circle cx="24" cy="28" r="10.6" fill="#fff1c4"/>${[0,1,2,3,4,5].map(k=>`<path d="M24 26L20.6 19.6Q24 17.6 27.4 19.6Z" fill="#ffb02e" stroke="#ffb02e" stroke-width="1.4" stroke-linejoin="round" transform="rotate(${k*60} 24 28)"/>`).join('')}`)}

/* ---------- くすり・そうじ・ほうせき ---------- */
const GOODS={
 vita:u=>`<defs>${lg(u+'a',[[0,'#ff8b95'],[.5,'#f2495f'],[1,'#c02845']])}${lg(u+'b',[[0,'#fff'],[.6,'#fff6e0'],[1,'#e2d3b4']])}${lg(u+'c',[[0,'#dff3ff'],[1,'#8ccbf5']])}</defs>${shadow(34)}
  <g transform="rotate(-38 48 44)"><path d="M48 26H26A18 18 0 0 0 26 62H48Z" fill="url(#${u}a)"/><path d="M48 26H70A18 18 0 0 1 70 62H48Z" fill="url(#${u}b)"/><path d="M26 26H70A18 18 0 0 1 70 62H26A18 18 0 0 1 26 26Z" fill="none" ${st()}/><path d="M48 26V62" ${st(2.6)}/>${ln('M22 34Q25 32 30 32H41','#fff',5,.85)}${ln('M54 32H68','#fff',5)}</g>
  <circle cx="72" cy="76" r="14" fill="url(#${u}c)" ${st()}/>${ln('M66 81L78 71','#4b93c9',2.6)}${ln('M63 74Q65 68 70 67','#fff',3.4)}`,
 eiyo:u=>`<defs>${lg(u+'a',[[0,'#7a3f17'],[.3,'#c4742c'],[.65,'#8f4a1a'],[1,'#552809']],0,0,1,0)}${lg(u+'b',[[0,'#d99c17'],[.3,'#fff0a0'],[1,'#d18f10']],0,0,1,0)}${lg(u+'c',[[0,'#ffe25a'],[.4,'#fff4a8'],[1,'#ffc928']],0,0,1,0)}</defs>${shadow(24)}
  <path d="M39 22H61V31C61 37 72 39 72 49V84Q72 92 64 92H36Q28 92 28 84V49C28 39 39 37 39 31Z" fill="url(#${u}a)" ${st()}/><rect x="36" y="8" width="28" height="15" rx="3.5" fill="url(#${u}b)" ${st()}/>${ln('M43 12v7M50 12v7M57 12v7','#a86d08',1.8,.7)}
  <path d="M28 51H72V80H28Z" fill="url(#${u}c)" ${st(2.4)}/><path d="M53 53L40 68H49L46 79L61 63H52Z" fill="#f2495f" ${st(2)}/>${ln('M34 47Q35 43 41 40','#ffd3a0',3.4,.9)}${ln('M34 85v1','#ffd3a0',3,.7)}`,
 mask:u=>`<defs>${lg(u+'a',[[0,'#fff'],[.55,'#f3f9ff'],[1,'#c3dcf2']])}</defs>${shadow(32)}
  <path d="M22 41C2 34 1 68 24 67M78 41C98 34 99 68 76 67" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M22 41C2 34 1 68 24 67M78 41C98 34 99 68 76 67" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M20 36Q36 33 50 25Q64 33 80 36Q83 55 77 69Q64 81 50 83Q36 81 23 69Q17 55 20 36Z" fill="url(#${u}a)" ${st()}/>
  ${ln('M22 47Q50 41 78 47M21.5 57Q50 53 78.5 57M23 67Q50 66 77 67','#8fb4d6',2.6)}${ln('M37 35Q45 32 50 29Q55 32 63 35','#a9c6e2',2.4)}${ln('M27 41Q32 40 36 39','#fff',3)}
  <path d="M50 77C43 71 45 66 50 69C55 66 57 71 50 77Z" fill="#ff8fae"/>`,
 flush:u=>`<defs>${lg(u+'a',[[0,'#fff'],[.55,'#f4f8ff'],[1,'#c5d3ea']],0,0,1,0)}${lg(u+'b',[[0,'#bfeaff'],[1,'#3fa6ee']])}</defs>${shadow(30,50,94)}
  <path d="M34 74L38 92H68L70 72Z" fill="url(#${u}a)" ${st()}/><rect x="54" y="13" width="32" height="42" rx="5" fill="url(#${u}a)" ${st()}/><rect x="50" y="8" width="40" height="10" rx="4" fill="#fff" ${st()}/><rect x="66" y="3.5" width="9" height="5" rx="2" fill="#8fd3ff" ${st(2)}/>
  <path d="M14 53H84C85 70 72 81 52 81C31 81 15 72 14 53Z" fill="url(#${u}a)" ${st()}/><ellipse cx="46" cy="52" rx="35" ry="10.5" fill="#fff" ${st()}/><ellipse cx="45" cy="52.5" rx="25" ry="6.5" fill="url(#${u}b)" ${st(2.2)}/>${ln('M31 52q7-4 14 0t14-1','#fff',2.4)}
  ${ln('M22 65Q27 73 38 76','#fff',4)}${ln('M60 25v20','#fff',3.4)}
  <path d="M25 24C30 31 33 35 33 39A8 8 0 0 1 17 39C17 35 20 31 25 24Z" fill="#6fc7ff" ${st(2.4)}/>${ln('M21 39q0 3 3 4','#fff',2.4)}<circle cx="41" cy="31" r="4.5" fill="#e4f6ff" ${st(2)}/>`,
 broom:u=>`<defs>${lg(u+'a',[[0,'#e9b36b'],[.5,'#c98440'],[1,'#8d5220']],0,0,1,0)}${lg(u+'b',[[0,'#ffe08a'],[.55,'#f2bb45'],[1,'#c98320']])}</defs>
  <g transform="rotate(24 50 50)"><rect x="46" y="-1" width="8" height="55" rx="4" fill="url(#${u}a)" ${st(2.800)}/>
  <path d="M42 50H58C62 63 72 74 76 91Q69 95 64 92Q59 97 54 93Q49 97 44 93Q38 96 34 92Q29 95 24 91C28 74 38 63 42 50Z" fill="url(#${u}b)" ${st()}/>
  ${ln('M45 66Q40 78 35 89M50 66V91M55 66Q60 78 65 89M41 74Q36 82 31 90M59 74Q64 82 69 90','#a5691a',2,.75)}${ln('M41 68Q36 76 33 82','#fff3c4',2.6,.9)}
  <path d="M40.5 51Q50 48 59.5 51L62 61Q50 58 38 61Z" fill="#f2495f" ${st(2.400)}/>${ln('M41 56Q50 53 59.5 56','#ffd0d6',2)}</g>`,
 gem:u=>`<defs>${lg(u+'a',[[0,'#f2fdff'],[1,'#8fdcff']])}${lg(u+'b',[[0,'#6fcbff'],[1,'#6a7cf0']])}${lg(u+'c',[[0,'#b9e9ff'],[1,'#a98bff']])}</defs>${shadow(22)}
  <path d="M28 22H72L90 44L50 88L10 44Z" fill="#8fdcff"/><path d="M28 22L10 44H33Z" fill="#c9f2ff"/><path d="M28 22H50L33 44Z" fill="url(#${u}a)"/><path d="M50 22L33 44H67Z" fill="#fff"/><path d="M72 22H50L67 44Z" fill="#a6e2ff"/><path d="M72 22L90 44H67Z" fill="#79b9ff"/>
  <path d="M10 44H33L50 88Z" fill="#7fd0ff"/><path d="M33 44H67L50 88Z" fill="url(#${u}c)"/><path d="M90 44H67L50 88Z" fill="url(#${u}b)"/>
  ${ln('M10 44H90M28 22L33 44L50 22L67 44L72 22M33 44L50 88L67 44',O,1.8,.55)}<path d="M28 22H72L90 44L50 88L10 44Z" fill="none" ${st()}/>${ln('M31 28L22 39','#fff',4)}${ln('M40 51l5 13','#fff',3.4,.85)}
  <path d="M82 8Q83 17 92 18Q83 19 82 28Q81 19 72 18Q81 17 82 8Z" fill="#fff6a8" ${st(1.800)}/>`};
function itemSVG(id,i=0){return id==='juice'?juice(Math.min(i,5)):FOODS[id]?food(id,i):GOODS[id]?wrap(GOODS[id]('it'+(++N))):''}
// おやつの つつみがみの ごみ
const gomiSVG=c=>`<svg viewBox="0 0 30 30" aria-hidden="true"><ellipse cx="15" cy="27.5" rx="11" ry="1.8" fill="#1b2a4a" opacity=".16"/><path d="M4 18L6.5 9L10 8L14 4L20 7L25 9L26.5 17L23 24L16 26L8 25Z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M10 8L15 14L25 9L20 7L14 4Z" fill="#fff" opacity=".6"/><path d="M15 14L13 26L23 24L26 17Z" fill="${O}" opacity=".13"/><path d="M10 8L15 14L24 10M15 14L13 25M5 18L15 14L22 19" fill="none" stroke="${O}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity=".6"/></svg>`;
const api={itemSVG,gomiSVG};if(typeof module!=='undefined')module.exports=api;else Object.assign(window,api);
})();
