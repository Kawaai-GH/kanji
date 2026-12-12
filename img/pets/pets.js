// かんけん飼育キャラ（オリジナル）。PET[種類][段階] が SVG 文字列を返す。段階：0あかちゃん 1ようじ 2こども 3おとな 4おとしより 5てんし
const O='#2b3a67',SW=3;
const eyes=(cx,cy,d=7,r=3.2,happy=false)=>happy
 ?`<path d="M${cx-d-3} ${cy}q3 -4 6 0M${cx+d-3} ${cy}q3 -4 6 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`
 :`<circle cx="${cx-d}" cy="${cy}" r="${r}" fill="${O}"/><circle cx="${cx+d}" cy="${cy}" r="${r}" fill="${O}"/><circle cx="${cx-d+1}" cy="${cy-1.2}" r="${r*.35}" fill="#fff"/><circle cx="${cx+d+1}" cy="${cy-1.2}" r="${r*.35}" fill="#fff"/>`;
const cheeks=(cx,cy,d=12,r=3.6)=>`<ellipse cx="${cx-d}" cy="${cy}" rx="${r}" ry="${r*.7}" fill="#f6a5b8" opacity=".85"/><ellipse cx="${cx+d}" cy="${cy}" rx="${r}" ry="${r*.7}" fill="#f6a5b8" opacity=".85"/>`;
const smile=(cx,cy,w=5)=>`<path d="M${cx-w} ${cy}q${w} ${w*.9} ${w*2} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;
const open=(cx,cy,w=4)=>`<path d="M${cx-w} ${cy}q${w} ${w*1.4} ${w*2} 0z" fill="#d9536b" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
const face=(cx,cy,s=1,o={})=>eyes(cx,cy,7*s,3.2*s,o.happy)+cheeks(cx,cy+6*s,12*s,3.6*s)+(o.open?open(cx,cy+6*s,4*s):smile(cx,cy+6*s,4*s));
const halo=(cx,cy,rx=13)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.32}" fill="none" stroke="#ffcf3f" stroke-width="3.5"/>`;
const wings=(cx,cy,dx=24)=>[-1,1].map(s=>`<path d="M${cx+s*dx*.55} ${cy}c${s*10} -14 ${s*22} -10 ${s*20} 2c${s*-2} 8 ${s*-12} 10 ${s*-20} 6z" fill="#fff" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`).join('');
const svg=b=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const st=`stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"`;


/* 手がき風の ぷにっとした かたち（すこし ゆがんだ だ円） */
const blob=(cx,cy,rx,ry,seed=1,fill='#fff',extra='')=>{const n=12,pts=[];for(let k=0;k<n;k++){const a=k/n*Math.PI*2,w=1+Math.sin(k*2.3+seed)*0.045;pts.push([cx+Math.cos(a)*rx*w,cy+Math.sin(a)*ry*w*(Math.sin(a)>0?1.04:1)])}
 let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let k=0;k<n;k++){const p0=pts[(k-1+n)%n],p1=pts[k],p2=pts[(k+1)%n],p3=pts[(k+2)%n];d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}
 return`<path d="${d}z" fill="${fill}" ${st} ${extra}/>`};
const feet=(cx,cy,dx,fill)=>`<ellipse cx="${cx-dx}" cy="${cy}" rx="6" ry="4" fill="${fill}" ${st}/><ellipse cx="${cx+dx}" cy="${cy}" rx="6" ry="4" fill="${fill}" ${st}/>`;
const star=(cx,cy,r,fill='#ffd23f')=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;d+=(k?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return`<path d="${d}z" fill="${fill}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`};

/* ① ぴこ：アンテナの うちゅう生まれ。アンテナが ふえて 星になる */
const PC='#8fe3c8',PC2='#5cc9a7';
const ant=(x1,y1,x2,y2,tip)=>`<path d="M${x1} ${y1}Q${(x1+x2)/2+3} ${(y1+y2)/2} ${x2} ${y2}" fill="none" ${st} stroke-linecap="round"/>${tip}`;
const PIKO=[
 svg(ant(50,56,50,42,`<circle cx="50" cy="40" r="4.5" fill="#ffd23f" stroke="${O}" stroke-width="2.2"/>`)+blob(50,68,16,13,1,PC)+face(50,68,.75)),
 svg(ant(50,50,52,34,`<circle cx="53" cy="32" r="5" fill="#ffd23f" stroke="${O}" stroke-width="2.2"/>`)+feet(50,86,10,PC2)+blob(50,66,19,18,2,PC)+face(50,66,.9,{open:1})),
 svg(ant(42,44,34,26,`<circle cx="33" cy="24" r="5" fill="#ffd23f" stroke="${O}" stroke-width="2.2"/>`)+ant(58,44,66,26,`<circle cx="67" cy="24" r="5" fill="#ff8fb1" stroke="${O}" stroke-width="2.2"/>`)+feet(50,88,11,PC2)+`<path d="M30 64q-9 -2 -11 -9M70 64q9 -2 11 -9" fill="none" ${st} stroke-linecap="round"/>`+blob(50,64,21,22,3,PC)+face(50,62,1,{open:1})),
 svg(ant(42,36,32,16,star(31,13,7))+ant(58,36,68,16,star(69,13,7,'#ff8fb1'))+feet(50,92,12,PC2)+`<path d="M28 58q-12 -4 -12 -16M72 60q10 2 14 8" fill="none" ${st} stroke-linecap="round"/>`+blob(50,62,23,27,4,PC)+`<path d="M28 70q22 8 44 0" fill="none" stroke="#7b5cd6" stroke-width="6"/>`+star(50,73,4.5,'#ffd23f')+face(50,54,1.05)),
 svg(ant(42,38,30,28,`<circle cx="28" cy="29" r="4.5" fill="#e8d48a" stroke="${O}" stroke-width="2.2"/>`)+ant(58,38,70,28,`<circle cx="72" cy="29" r="4.5" fill="#e8b8c8" stroke="${O}" stroke-width="2.2"/>`)+feet(50,92,12,'#9fc9b8')+blob(50,64,23,26,5,'#bfe9da')+`<circle cx="42" cy="56" r="7" fill="#fff" fill-opacity=".5" stroke="${O}" stroke-width="2.2"/><circle cx="58" cy="56" r="7" fill="#fff" fill-opacity=".5" stroke="${O}" stroke-width="2.2"/><path d="M49 56h2" stroke="${O}" stroke-width="2.2"/>`+eyes(50,56,8,2.4,true)+`<path d="M34 47q6 -3 12 0M54 47q6 -3 12 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M40 66q5 -4 10 0q5 -4 10 0q-3 6 -10 4q-7 2 -10 -4z" fill="#fff" ${st}/>`+cheeks(50,62,14,3)),
 svg(wings(50,60,40)+halo(50,18,12)+ant(50,44,50,30,`<circle cx="50" cy="27" r="5" fill="#fff6b0" stroke="${O}" stroke-width="2.2"/>`)+`<g opacity=".92">${blob(50,62,20,19,6,'#e4faf3')}</g>`+face(50,62,.95,{happy:1})),
];

/* ② もこ：ふわふわの ゆめの けもの。ツノが のびて しっぽが はえる */
const fluff=(cx,cy,r,fill,bumps=11)=>{let d='';for(let k=0;k<bumps;k++){const a0=k/bumps*Math.PI*2,a1=(k+1)/bumps*Math.PI*2,x0=cx+Math.cos(a0)*r,y0=cy+Math.sin(a0)*r,x1=cx+Math.cos(a1)*r,y1=cy+Math.sin(a1)*r,br=r*Math.sin(Math.PI/bumps)*1.25;d+=(k?'':`M${x0.toFixed(1)} ${y0.toFixed(1)}`)+`A${br.toFixed(1)} ${br.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}return`<path d="${d}z" fill="${fill}" ${st}/>`};
const MC='#cdb8f6',MC2='#a98be8';
const horn=(x,y,s)=>`<path d="M${x} ${y}c${s*8} -6 ${s*14} 2 ${s*10} 8c${s*-3} 4 ${s*-8} 1 ${s*-6} -3" fill="none" stroke="#f6c453" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y}c${s*8} -6 ${s*14} 2 ${s*10} 8c${s*-3} 4 ${s*-8} 1 ${s*-6} -3" fill="none" stroke="${O}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
const tail=(x,y)=>`<path d="M${x} ${y}q14 2 16 -10" fill="none" ${st} stroke-linecap="round"/><path d="M${x+16} ${y-10}c-3 -5 -9 -3 -7 2c-5 -2 -7 4 -2 6l6 3z" fill="#ff8fb1" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
const MOKO=[
 svg(fluff(50,66,15,MC,9)+face(50,67,.75)),
 svg(`<path d="M38 50l-3 -8 7 4zM62 50l3 -8 -7 4z" fill="#f6c453" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`+feet(50,85,9,MC2)+fluff(50,64,19,MC,11)+face(50,64,.9,{open:1})),
 svg(horn(37,42,-1)+horn(63,42,1)+`<path d="M24 62q-10 -8 -6 -16q8 2 8 12zM76 62q10 -8 6 -16q-8 2 -8 12z" fill="#fff" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`+feet(50,88,10,MC2)+fluff(50,64,22,MC,12)+face(50,63,1,{open:1})),
 svg(tail(70,80)+horn(36,34,-1.25)+horn(64,34,1.25)+`<path d="M24 56c-16 -14 -20 4 -14 10c4 4 10 2 14 0zM76 56c16 -14 20 4 14 10c-4 4 -10 2 -14 0z" fill="#fff" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`+feet(50,91,12,MC2)+fluff(50,60,26,MC,13)+`<circle cx="50" cy="74" r="5" fill="#ffd23f" stroke="${O}" stroke-width="2"/>`+face(50,56,1.05)),
 svg(horn(37,38,-1.1)+horn(63,38,1.1)+feet(50,91,12,'#b9adc9')+fluff(50,62,25,'#ddd3ea',13)+`<path d="M30 40q20 -24 40 0q-20 -6 -40 0z" fill="#7b5cd6" ${st}/><circle cx="72" cy="30" r="5" fill="#fff" ${st}/>`+eyes(50,58,8,2.6,true)+cheeks(50,64,13,3.2)+`<path d="M38 70q12 18 24 0q-12 6 -24 0z" fill="#fff" ${st}/><path d="M64 46l4 -4M68 50l5 -2" stroke="${O}" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>`),
 svg(wings(50,62,42)+halo(50,20,12)+`<g opacity=".95">${fluff(50,62,21,'#ffffff',12)}</g>`+horn(38,44,-.9)+horn(62,44,.9)+face(50,63,.95,{happy:1})),
];

/* ③ ゆら：ぷるぷるの ゼリーいきもの。トサカが かんむりになる */
const jelly=(cx,cy,w,h,fill,waves=4)=>{const L=cx-w/2,R=cx+w/2,B=cy+h*.35;let d=`M${L} ${B}L${L} ${cy}A${w/2} ${h*.65} 0 0 1 ${R} ${cy}L${R} ${B}`;const sw=w/waves;for(let k=0;k<waves;k++){const x0=R-k*sw;d+=`Q${(x0-sw/2).toFixed(1)} ${(B+h*.18).toFixed(1)} ${(x0-sw).toFixed(1)} ${B.toFixed(1)}`}return`<path d="${d}z" fill="${fill}" ${st}/>`};
const YC='#ffb07a',YC2='#ff8a5c';
const crest=(cx,y,n,h,fill)=>{let d=`M${cx-n*5} ${y}`;for(let k=0;k<n;k++){d+=`L${cx-n*5+k*10+5} ${y-h*(k===Math.floor(n/2)?1.25:1)}L${cx-n*5+k*10+10} ${y}`}return`<path d="${d}z" fill="${fill}" ${st}/>`};
const spots=(cx,cy)=>`<circle cx="${cx-12}" cy="${cy}" r="3" fill="#fff" opacity=".55"/><circle cx="${cx+13}" cy="${cy+4}" r="2.4" fill="#fff" opacity=".55"/><circle cx="${cx+4}" cy="${cy+9}" r="2" fill="#fff" opacity=".55"/>`;
const YURA=[
 svg(jelly(50,64,30,26,YC,3)+face(50,64,.75)),
 svg(`<path d="M50 44q-2 -10 8 -12q-2 8 -8 12z" fill="${YC2}" stroke="${O}" stroke-width="2.2"/>`+jelly(50,64,38,34,YC,4)+face(50,62,.9,{open:1})),
 svg(crest(50,40,3,9,YC2)+`<path d="M30 72q-10 6 -8 14M70 72q10 6 8 14" fill="none" ${st} stroke-linecap="round"/>`+jelly(50,62,42,40,YC,4)+spots(50,70)+face(50,58,1,{open:1})),
 svg(crest(50,30,5,12,'#ffd23f')+`<path d="M28 70q-14 10 -10 22M72 70q14 10 10 22M38 84q-2 8 2 12M62 84q2 8 -2 12" fill="none" ${st} stroke-linecap="round"/>`+jelly(50,56,48,50,YC,5)+spots(50,64)+face(50,50,1.05)),
 svg(crest(50,34,5,7,'#e9c98a')+`<path d="M30 72q-8 10 -4 18M70 72q8 10 4 18" fill="none" ${st} stroke-linecap="round"/>`+jelly(50,58,46,46,'#f6cbb0',5)+eyes(50,54,8,2.6,true)+cheeks(50,60,14,3)+`<path d="M38 64q6 -4 12 1q6 -5 12 -1q-2 7 -12 5q-10 2 -12 -5z" fill="#fff" ${st}/><path d="M40 44q4 -2 8 0M52 44q4 -2 8 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
 svg(wings(50,60,40)+halo(50,18,12)+`<g opacity=".9">${jelly(50,62,38,36,'#fff1e6',4)}</g>`+face(50,60,.95,{happy:1})),
];
const PET={piko:{n:'ぴこ',kind:'うちゅうの子',stages:PIKO},moko:{n:'もこ',kind:'ゆめの けもの',stages:MOKO},yura:{n:'ゆら',kind:'ゼリーの いきもの',stages:YURA}};
const STAGE=['あかちゃん','ようじ','こども','おとな','おとしより','てんし'];
if(typeof module!=='undefined')module.exports={PET,STAGE};
const egg=(fill,deco)=>svg(`<ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1"/><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="${fill}" ${st}/>${deco}<path d="M34 40q4 -12 12 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`);
const dots=(c)=>[[38,40,5],[60,34,3.5],[64,62,6],[40,70,4],[52,52,3]].map(([x,y,r],k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[k%c.length]}"/>`).join('');
const EGG={piko:egg('#e6fbf3',dots(['#5cc9a7','#ffd23f'])+star(50,78,5)),moko:egg('#f1eafe',dots(['#a98be8','#ff8fb1'])+`<path d="M30 56q20 -8 40 0" fill="none" stroke="#a98be8" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`),yura:egg('#fff1e6',`<path d="M24 60q7 -6 13 0t13 0t13 0t13 0" fill="none" stroke="#ff8a5c" stroke-width="4"/>`+dots(['#ffb07a','#ffd23f']))};
if(typeof module!=='undefined')module.exports.EGG=EGG;

/* ④ がぶ：ちいさな ティラノ。トゲが のびて 王さまの きばに */
const dino=(o)=>{const k=o.s,bx=o.x,by=o.y,hx=bx+13*k,hy=by-17*k,c=o.c,c2=o.c2,bel=o.belly;
 const tail=`<path d="M${bx-14*k} ${by-4*k}Q${bx-30*k} ${by+2*k} ${bx-38*k} ${by-10*k}Q${bx-30*k} ${by+12*k} ${bx-12*k} ${by+10*k}z" fill="${c}" ${st}/>`;
 const sp=(o.spikes||0)?Array.from({length:o.spikes},(_,i)=>{const t=i/(o.spikes-1||1),x=bx-26*k+t*34*k,y=by-10*k-Math.sin(t*Math.PI)*12*k-(t>.7?6*k*(t-.7)/.3:0),h=(4+3*Math.sin(t*Math.PI))*k*(o.sh||1);return`<path d="M${(x-3.5*k).toFixed(1)} ${(y+2*k).toFixed(1)}L${x.toFixed(1)} ${(y-h).toFixed(1)}L${(x+3.5*k).toFixed(1)} ${(y+2*k).toFixed(1)}z" fill="${o.sc||'#ff9a3c'}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`}).join(''):'';
 const legs=`<rect x="${bx-11*k}" y="${by+8*k}" width="${8*k}" height="${12*k}" rx="${4*k}" fill="${c2}" ${st}/><rect x="${bx+4*k}" y="${by+8*k}" width="${8*k}" height="${12*k}" rx="${4*k}" fill="${c2}" ${st}/>`;
 const body=`<ellipse cx="${bx}" cy="${by}" rx="${18*k}" ry="${15*k}" fill="${c}" ${st}/><ellipse cx="${bx+6*k}" cy="${by+3*k}" rx="${10*k}" ry="${10*k}" fill="${bel}" stroke="none"/>`;
 const arm=`<path d="M${bx+12*k} ${by-4*k}q${5*k} ${1*k} ${6*k} ${5*k}" fill="none" ${st} stroke-linecap="round"/>`;
 const head=`<rect x="${hx-14*k}" y="${hy-12*k}" width="${32*k}" height="${22*k}" rx="${11*k}" fill="${c}" ${st}/>`;
 const mouth=o.open?`<path d="M${hx+3*k} ${hy+3*k}L${hx+17*k} ${hy+3*k}Q${hx+12*k} ${hy+10*k} ${hx+5*k} ${hy+7*k}z" fill="#d9536b" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M${hx+7*k} ${hy+3*k}l${1.5*k} ${2.6*k}l${1.5*k} ${-2.6*k}M${hx+12*k} ${hy+3*k}l${1.5*k} ${2.6*k}l${1.5*k} ${-2.6*k}" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/>`
  :`<path d="M${hx+4*k} ${hy+4*k}q${6*k} ${3*k} ${12*k} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`+(o.tooth?`<path d="M${hx+12*k} ${hy+5*k}l${1.4*k} ${2.6*k}l${1.4*k} ${-2.6*k}z" fill="#fff" stroke="${O}" stroke-width="1.2"/>`:'');
 const eye=o.happy?`<path d="M${hx-1*k} ${hy-3*k}q${3*k} ${-4*k} ${6*k} 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`:`<circle cx="${hx+2*k}" cy="${hy-3*k}" r="${3.4*k}" fill="${O}"/><circle cx="${hx+3*k}" cy="${hy-4.3*k}" r="${1.2*k}" fill="#fff"/>`;
 const brow=o.brow?`<path d="M${hx-3*k} ${hy-9*k}l${9*k} ${2*k}" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`:'';
 const nose=`<circle cx="${hx+15*k}" cy="${hy-5*k}" r="${1.1*k}" fill="${O}"/>`;
 const cheek=`<ellipse cx="${hx+9*k}" cy="${hy+1*k}" rx="${3.2*k}" ry="${2.2*k}" fill="#f6a5b8" opacity=".85"/>`;
 return tail+legs+body+sp+arm+head+cheek+eye+brow+nose+mouth+(o.extra||'')};
const shell=(top)=>top?`<path d="M30 64l6 -8 6 6 6 -9 6 8 6 -7 6 8 4 -2v6H30z" fill="#fffaf0" ${st}/>`:`<path d="M28 64h44l-2 16q-20 12 -40 0z" fill="#fffaf0" ${st}/><path d="M28 64l6 6 6 -6 6 7 6 -7 6 6 6 -6 8 0" fill="none" ${st}/>`;
const GC='#9ad66b',GC2='#74b84a',GB='#fff2b8';
const GABU=[
 svg(dino({s:.62,x:50,y:66,c:GC,c2:GC2,belly:GB,spikes:0})+shell(false)),
 svg(dino({s:.78,x:52,y:64,c:GC,c2:GC2,belly:GB,spikes:4,sh:.7,open:1})),
 svg(dino({s:.92,x:52,y:62,c:GC,c2:GC2,belly:GB,spikes:6,open:1,tooth:1})),
 svg(dino({s:1.12,x:54,y:58,c:'#6fcf5a',c2:'#4fa83c',belly:GB,spikes:7,sh:1.3,sc:'#ff7a3c',open:1,brow:1,extra:`<path d="M54 76l-3 6M60 76l3 6" stroke="${O}" stroke-width="1.5" opacity=".0"/>`})),
 svg(dino({s:1.05,x:52,y:60,c:'#b9d9a5',c2:'#9cc287',belly:'#f6efd6',spikes:7,sh:.8,sc:'#e8b98a',happy:1,tooth:1,extra:`<path d="M82 52l-4 40" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M82 52q4 -4 8 0" fill="none" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>`})),
 svg(wings(48,60,40)+halo(66,22,10)+`<g opacity=".92">`+dino({s:.88,x:50,y:64,c:'#eefbe6',c2:'#dcefd0',belly:'#fffbe8',spikes:5,sc:'#ffe6a8',happy:1})+`</g>`),
];
PET.gabu={n:'がぶ',kind:'ちびティラノ',stages:GABU};
EGG.gabu=egg('#eef9e4',`<path d="M26 60l8 -6 8 6 8 -6 8 6 8 -6 8 6" fill="none" stroke="#74b84a" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="38" r="4" fill="#ff9a3c"/><circle cx="60" cy="76" r="5" fill="#9ad66b"/><circle cx="58" cy="36" r="3" fill="#9ad66b"/>`);
