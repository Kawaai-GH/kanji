// かんけん飼育キャラ（オリジナル）
// PET[種類].stages[段階](きもち) が SVG 文字列を返す。段階：0あかちゃん 1ようじ 2こども 3おとな 4おとしより 5てんし
// きもち：normal ふつう / happy よろこぶ / sad かなしい / angry おこる / sleep ねる / sick びょうき / eat・eat2 たべる（もぐもぐ）
// drawPet(種類,段階,きもち,{mask:true}) で マスクを つける（たべている かおの ときは はずす）
(function(){
const O='#2b3a67',SW=3;
let M='normal',MK=false;
const st=`stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"`;
const svg=b=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;

/* ---------- かお（きもちで かわる） ---------- */
const dotEyes=(cx,cy,d,r)=>`<circle cx="${cx-d}" cy="${cy}" r="${r}" fill="${O}"/><circle cx="${cx+d}" cy="${cy}" r="${r}" fill="${O}"/><circle cx="${cx-d+r*.3}" cy="${cy-r*.38}" r="${r*.36}" fill="#fff"/><circle cx="${cx+d+r*.3}" cy="${cy-r*.38}" r="${r*.36}" fill="#fff"/>`;
const arcEyes=(cx,cy,d,s)=>`<path d="M${cx-d-3*s} ${cy+1}q${3*s} ${-4.5*s} ${6*s} 0M${cx+d-3*s} ${cy+1}q${3*s} ${-4.5*s} ${6*s} 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`;
const lineEyes=(cx,cy,d,s)=>`<path d="M${cx-d-3*s} ${cy}q${3*s} ${2.4*s} ${6*s} 0M${cx+d-3*s} ${cy}q${3*s} ${2.4*s} ${6*s} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;
const cheeks=(cx,cy,d,r,col='#f6a5b8')=>`<ellipse cx="${cx-d}" cy="${cy}" rx="${r}" ry="${r*.7}" fill="${col}" opacity=".85"/><ellipse cx="${cx+d}" cy="${cy}" rx="${r}" ry="${r*.7}" fill="${col}" opacity=".85"/>`;
const smile=(cx,cy,w)=>`<path d="M${cx-w} ${cy}q${w} ${w*.9} ${w*2} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;
const openM=(cx,cy,w)=>`<path d="M${cx-w} ${cy}q${w} ${w*1.5} ${w*2} 0z" fill="#d9536b" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
const frown=(cx,cy,w)=>`<path d="M${cx-w} ${cy+w*.6}q${w} ${-w*.9} ${w*2} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;
const zig=(cx,cy,w)=>`<path d="M${cx-w} ${cy}l${w*.5} ${-w*.5}l${w*.5} ${w*.5}l${w*.5} ${-w*.5}l${w*.5} ${w*.5}" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
const oMouth=(cx,cy,s)=>`<ellipse cx="${cx}" cy="${cy}" rx="${1.8*s}" ry="${2.2*s}" fill="#d9536b" stroke="${O}" stroke-width="1.8"/>`;
const tear=(x,y,s=1)=>`<path d="M${x} ${y}c${1.6*s} ${2.6*s} ${2.6*s} ${4*s} ${2.6*s} ${5.4*s}a${2.6*s} ${2.6*s} 0 0 1 ${-5.2*s} 0c0 ${-1.4*s} ${1*s} ${-2.8*s} ${2.6*s} ${-5.4*s}z" fill="#8fd3ff" stroke="${O}" stroke-width="1.4"/>`;
const sparkle=(x,y,r=4)=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}z" fill="#ffd23f" stroke="${O}" stroke-width="1.2"/>`;
const zzz=(x,y)=>`<g font-family="Zen Maru Gothic,sans-serif" font-weight="900" fill="#7b8bd6"><text x="${x}" y="${y}" font-size="9">Z</text><text x="${x+7}" y="${y-7}" font-size="7">z</text><text x="${x+12}" y="${y-13}" font-size="5.5">z</text></g>`;
const steam=(x,y)=>`<path d="M${x} ${y}c-3 -3 1 -6 4 -4c1 -4 7 -3 6 1c4 0 4 6 0 6h-9c-3 0 -3 -3 -1 -3z" fill="#fff" stroke="${O}" stroke-width="1.6"/>`;
// びょうき：左目の上に たて線、目の下に くま
const gloom=(x,y,s)=>`<path d="${[0,1,2,3].map(i=>`M${(x-5.4*s+i*3.6*s).toFixed(1)} ${(y-12*s).toFixed(1)}v${(8.5+(i%2)*2)*s}`).join('')}" stroke="#4a3db8" stroke-width="${(2*s).toFixed(2)}" stroke-linecap="round"/>`;
const kuma=(x,y,s)=>`<path d="M${x-4*s} ${y}q${4*s} ${3.2*s} ${8*s} 0" fill="none" stroke="#6e5ca8" stroke-width="${(2.6*s).toFixed(2)}" stroke-linecap="round" opacity=".85"/>`;
const sweat=(x,y,s)=>`<path d="M${x} ${y}c${1.2*s} ${2*s} ${2*s} ${3*s} ${2*s} ${4*s}a${2*s} ${2*s} 0 0 1 ${-4*s} 0c0 ${-1*s} ${.8*s} ${-2*s} ${2*s} ${-4*s}z" fill="#bfe6ff" stroke="${O}" stroke-width="1.2"/>`;
// o.base:'happy' は ふだんから にっこり目（おとしより・てんし）, o.open: ふだん口をあける
/* マスク：口と ほっぺを おおう。ひもは 耳の ほうへ */
const maskAt=(cx,cy,s)=>{const y=cy+6.5*s,w=11*s,h=8.5*s;return`<path d="M${cx-w-5*s} ${cy-1*s}Q${cx-w-3*s} ${y+h*.6} ${cx-w} ${y+h*.5}M${cx+w+5*s} ${cy-1*s}Q${cx+w+3*s} ${y+h*.6} ${cx+w} ${y+h*.5}" fill="none" stroke="${O}" stroke-width="1.4"/><rect x="${cx-w}" y="${y}" width="${2*w}" height="${h}" rx="${3.5*s}" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M${cx-w+2.5*s} ${y+3*s}h${2*w-5*s}M${cx-w+2.5*s} ${y+5.8*s}h${2*w-5*s}" stroke="#b8c7d9" stroke-width="1.3"/>`};
const face=(cx,cy,s=1,o={})=>M==='back'?'':face0(cx,cy,s,o)+(MK&&M!=='eat'&&M!=='eat2'?maskAt(cx,cy,s):'');
function face0(cx,cy,s=1,o={}){const d=7*s,r=3.2*s,my=cy+6*s,w=4*s;
 const ch=cheeks(cx,cy+6*s,12*s,3.6*s);
 if(M==='happy')return arcEyes(cx,cy,d,s)+ch+openM(cx,my,w*1.2)+sparkle(cx+20*s,cy-10*s,4*s)+sparkle(cx-21*s,cy-6*s,3*s);
 if(M==='sad')return dotEyes(cx,cy+1*s,d,r*.85)+`<path d="M${cx-d-4*s} ${cy-5*s}l${6*s} ${-2.5*s}M${cx+d+4*s} ${cy-5*s}l${-6*s} ${-2.5*s}" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`+frown(cx,my+1*s,w*.8)+tear(cx+d+1*s,cy+3*s,s);
 if(M==='angry')return dotEyes(cx,cy+1*s,d,r*.85)+`<path d="M${cx-d-4*s} ${cy-7*s}l${7*s} ${3*s}M${cx+d+4*s} ${cy-7*s}l${-7*s} ${3*s}" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`+cheeks(cx,cy+6*s,12*s,4*s,'#ff7a7a')+zig(cx,my+1*s,w)+steam(cx+18*s,cy-18*s);
 if(M==='sleep')return lineEyes(cx,cy+1*s,d,s)+ch+oMouth(cx,my+1*s,s)+zzz(cx+15*s,cy-12*s);
 if(M==='sick')return dotEyes(cx,cy+1*s,d,r*.72)+gloom(cx-d,cy-1*s,s)+kuma(cx-d,cy+5*s,s)+kuma(cx+d,cy+5*s,s)+zig(cx,my+2*s,w*.7)+sweat(cx+d+9*s,cy-8*s,s);
 if(M==='eat')return arcEyes(cx,cy,d,s)+cheeks(cx,cy+6*s,12*s,4.4*s)+oMouth(cx,my+1*s,s*1.15);
 if(M==='eat2')return arcEyes(cx,cy,d,s)+cheeks(cx,cy+6*s,12*s,4.4*s)+smile(cx,my,w*.6);
 return(o.base==='happy'?arcEyes(cx,cy,d,s):dotEyes(cx,cy,d,r))+ch+(o.open?openM(cx,my,w):smile(cx,my,w))}
const halo=(cx,cy,rx=13)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.32}" fill="none" stroke="#ffcf3f" stroke-width="3.5"/>`;
const wings=(cx,cy,dx=24)=>[-1,1].map(s=>`<path d="M${cx+s*dx*.55} ${cy}c${s*10} -14 ${s*22} -10 ${s*20} 2c${s*-2} 8 ${s*-12} 10 ${s*-20} 6z" fill="#fff" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`).join('');
const blob=(cx,cy,rx,ry,seed=1,fill='#fff',extra='')=>{const n=12,pts=[];for(let k=0;k<n;k++){const a=k/n*Math.PI*2,w=1+Math.sin(k*2.3+seed)*0.045;pts.push([cx+Math.cos(a)*rx*w,cy+Math.sin(a)*ry*w*(Math.sin(a)>0?1.04:1)])}
 let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let k=0;k<n;k++){const p0=pts[(k-1+n)%n],p1=pts[k],p2=pts[(k+1)%n],p3=pts[(k+2)%n];d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}
 return`<path d="${d}z" fill="${fill}" ${st} ${extra}/>`};
const feet=(cx,cy,dx,fill)=>`<ellipse cx="${cx-dx}" cy="${cy}" rx="6" ry="4" fill="${fill}" ${st}/><ellipse cx="${cx+dx}" cy="${cy}" rx="6" ry="4" fill="${fill}" ${st}/>`;
const star=(cx,cy,r,fill='#ffd23f',sw=2.2)=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;d+=(k?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return`<path d="${d}z" fill="${fill}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/>`};
const beard=(cx,cy,s=1)=>MK||M==='back'?'':`<path d="M${cx-10*s} ${cy}q${5*s} ${-4*s} ${10*s} 0q${5*s} ${-4*s} ${10*s} 0q${-2*s} ${7*s} ${-10*s} ${5*s}q${-8*s} ${2*s} ${-10*s} ${-5*s}z" fill="#fff" ${st}/>`;
const glasses=(cx,cy,s=1)=>`<circle cx="${cx-7*s}" cy="${cy}" r="${6*s}" fill="#fff" fill-opacity=".35" stroke="${O}" stroke-width="2"/><circle cx="${cx+7*s}" cy="${cy}" r="${6*s}" fill="#fff" fill-opacity=".35" stroke="${O}" stroke-width="2"/><path d="M${cx-1*s} ${cy}h${2*s}" stroke="${O}" stroke-width="2"/>`;
const oldFace=(cx,cy,s=1)=>{const keep=M;if(M==='normal')M='_old';const f=M==='_old'?arcEyes(cx,cy,7*s,s)+cheeks(cx,cy+6*s,12*s,3.4*s)+(MK?maskAt(cx,cy,s):''):face(cx,cy,s);M=keep;return f};

/* ---------- ① ぴこ：うちゅうの子（UFO → うちゅうひこうし → 星の せいれい） ---------- */
const PC='#8fe3c8',PC2='#5cc9a7';
const ant=(x1,y1,x2,y2,tip)=>`<path d="M${x1} ${y1}Q${(x1+x2)/2+3} ${(y1+y2)/2} ${x2} ${y2}" fill="none" ${st} stroke-linecap="round"/>${tip}`;
const ball=(x,y,c='#ffd23f',r=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="2.2"/>`;
const PIKO=[
 ()=>svg(ant(50,56,50,42,ball(50,40))+blob(50,68,16,13,1,PC)+face(50,68,.75)),
 // UFO に のって やってきた！
 ()=>svg(ant(50,40,53,26,ball(54,24,'#ff8fb1'))+blob(50,56,16,15,2,PC)+face(50,55,.85,{open:1})+`<ellipse cx="50" cy="70" rx="34" ry="10" fill="#cfd6de" ${st}/><path d="M18 70q32 12 64 0" fill="none" stroke="${O}" stroke-width="2" opacity=".4"/>`+[28,40,50,60,72].map((x,i)=>`<circle cx="${x}" cy="${71+(i%2?2:0)}" r="2.6" fill="${i%2?'#ff8fb1':'#ffd23f'}" stroke="${O}" stroke-width="1.4"/>`).join('')+`<path d="M38 80l-6 10M62 80l6 10" stroke="#ffe680" stroke-width="5" stroke-linecap="round" opacity=".8"/>`),
 // UFO から とびだした！
 ()=>svg(ant(42,44,34,26,ball(33,24))+ant(58,44,66,26,ball(67,24,'#ff8fb1'))+feet(50,88,11,PC2)+`<path d="M30 64q-9 -2 -11 -9M70 64q9 -2 11 -9" fill="none" ${st} stroke-linecap="round"/>`+blob(50,64,21,22,3,PC)+star(40,76,3.5,'#fff',1.4)+star(61,74,2.8,'#fff',1.4)+face(50,62,1,{open:1})),
 // うちゅうひこうしに なった！
 ()=>svg(ant(44,22,36,8,star(35,6,6))+ant(56,22,64,8,star(65,6,6,'#ff8fb1'))+`<rect x="30" y="58" width="40" height="28" rx="13" fill="#7b5cd6" ${st}/><path d="M30 68q-10 2 -12 10M70 68q10 2 12 10" fill="none" stroke="#7b5cd6" stroke-width="8" stroke-linecap="round"/><path d="M30 68q-10 2 -12 10M70 68q10 2 12 10" fill="none" ${st} stroke-linecap="round" opacity=".0"/>`+feet(50,90,11,'#fff')+`<circle cx="50" cy="40" r="23" fill="#e8f7ff" fill-opacity=".55" ${st}/>`+blob(50,42,16,15,4,PC)+face(50,42,.9)+`<path d="M34 30q4 -10 14 -12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`+star(50,72,6)),
 // ひこうしを いんたい。ほしの クッションで のんびり
 ()=>svg(`<path d="M20 86q30 -14 60 0q-4 8 -30 8t-30 -8z" fill="#ffe680" ${st}/>`+ant(42,40,28,32,ball(26,33,'#e8d48a'))+ant(58,40,72,32,ball(74,33,'#e8b8c8'))+blob(50,64,23,22,5,'#c4ebdd')+glasses(50,58,1)+oldFace(50,58,1)+beard(50,68,1)+`<path d="M34 49q6 -3 12 0M54 49q6 -3 12 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`),
 // 星の せいれいに
 ()=>svg(wings(50,62,42)+halo(50,16,12)+star(50,58,30,'#fff8c8',3)+face(50,60,.85,{base:'happy'})),
].map(f=>f);

/* ---------- ② もこ：ゆめの けもの（けだま → つばさの まじゅう → つきの ゆめけもの） ---------- */
const fluff=(cx,cy,r,fill,bumps=11)=>{let d='';for(let k=0;k<bumps;k++){const a0=k/bumps*Math.PI*2,a1=(k+1)/bumps*Math.PI*2,x0=cx+Math.cos(a0)*r,y0=cy+Math.sin(a0)*r,x1=cx+Math.cos(a1)*r,y1=cy+Math.sin(a1)*r,br=r*Math.sin(Math.PI/bumps)*1.25;d+=(k?'':`M${x0.toFixed(1)} ${y0.toFixed(1)}`)+`A${br.toFixed(1)} ${br.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}return`<path d="${d}z" fill="${fill}" ${st}/>`};
const MC='#cdb8f6',MC2='#a98be8';
const horn=(x,y,s)=>`<path d="M${x} ${y}c${s*8} -6 ${s*14} 2 ${s*10} 8c${s*-3} 4 ${s*-8} 1 ${s*-6} -3" fill="none" stroke="#f6c453" stroke-width="5" stroke-linecap="round"/>`;
const tail=(x,y)=>`<path d="M${x} ${y}q14 2 16 -10" fill="none" ${st} stroke-linecap="round"/><path d="M${x+16} ${y-10}c-3 -5 -9 -3 -7 2c-5 -2 -7 4 -2 6l6 3z" fill="#ff8fb1" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
const bigWing=(cx,cy,s)=>`<path d="M${cx} ${cy}c${s*12} -22 ${s*34} -26 ${s*40} -14c${s*-6} 2 ${s*-8} 6 ${s*-6} 10c${s*-6} 0 ${s*-10} 4 ${s*-8} 9c${s*-8} -1 ${s*-14} 3 ${s*-26} 5z" fill="#fff" ${st}/><path d="M${cx+s*12} ${cy-6}l${s*14} -6M${cx+s*12} ${cy-1}l${s*12} -1" stroke="${O}" stroke-width="1.6" opacity=".5"/>`;
const MOKO=[
 ()=>svg(fluff(50,66,15,MC,9)+face(50,67,.75)),
 ()=>svg(`<path d="M38 50l-3 -8 7 4zM62 50l3 -8 -7 4z" fill="#f6c453" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`+feet(50,85,9,MC2)+fluff(50,64,19,MC,11)+face(50,64,.9,{open:1})),
 // ピンクの つばさの こに！
 ()=>svg(horn(37,42,-1)+horn(63,42,1)+`<path d="M26 60q-14 -10 -8 -20q10 2 12 14zM74 60q14 -10 8 -20q-10 2 -12 14z" fill="#ffc6dd" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`+feet(50,88,10,MC2)+fluff(50,64,22,'#e9c6f5',12)+face(50,63,1,{open:1})),
 // つきの ゆめけもの に へんしん！（そらを とぶ）
 ()=>svg(bigWing(30,52,-1)+bigWing(70,52,1)+tail(66,74)+horn(37,32,-1.3)+horn(63,32,1.3)+fluff(50,58,24,'#9a86f0',13)+`<path d="M44 30a8 8 0 1 0 12 0a6 6 0 1 1 -12 0z" fill="#ffe680" stroke="${O}" stroke-width="2"/>`+face(50,58,1.05)+sparkle(18,22,4)+sparkle(84,86,3.5)+`<path d="M40 84q4 6 0 10M60 84q-4 6 0 10" fill="none" ${st} stroke-linecap="round"/>`),
 ()=>svg(horn(37,38,-1.1)+horn(63,38,1.1)+feet(50,91,12,'#b9adc9')+fluff(50,62,25,'#ddd3ea',13)+`<path d="M30 40q20 -24 40 0q-20 -6 -40 0z" fill="#7b5cd6" ${st}/><circle cx="72" cy="30" r="5" fill="#fff" ${st}/>`+oldFace(50,58,1)+beard(50,68,1.1)),
 ()=>svg(wings(50,62,42)+halo(50,20,12)+fluff(50,62,21,'#ffffff',12)+horn(38,44,-.9)+horn(62,44,.9)+face(50,63,.95,{base:'happy'})),
];

/* ---------- ③ ゆら：ゼリーの いきもの（ゼリー → すけすけ クラゲの おう） ---------- */
const jelly=(cx,cy,w,h,fill,waves=4,extra='')=>{const L=cx-w/2,R=cx+w/2,B=cy+h*.35;let d=`M${L} ${B}L${L} ${cy}A${w/2} ${h*.65} 0 0 1 ${R} ${cy}L${R} ${B}`;const sw=w/waves;for(let k=0;k<waves;k++){const x0=R-k*sw;d+=`Q${(x0-sw/2).toFixed(1)} ${(B+h*.18).toFixed(1)} ${(x0-sw).toFixed(1)} ${B.toFixed(1)}`}return`<path d="${d}z" fill="${fill}" ${st} ${extra}/>`};
const YC='#ffb07a',YC2='#ff8a5c';
const crest=(cx,y,n,h,fill)=>{let d=`M${cx-n*5} ${y}`;for(let k=0;k<n;k++){d+=`L${cx-n*5+k*10+5} ${y-h*(k===Math.floor(n/2)?1.25:1)}L${cx-n*5+k*10+10} ${y}`}return`<path d="${d}z" fill="${fill}" ${st}/>`};
const spots=(cx,cy)=>`<circle cx="${cx-12}" cy="${cy}" r="3" fill="#fff" opacity=".55"/><circle cx="${cx+13}" cy="${cy+4}" r="2.4" fill="#fff" opacity=".55"/><circle cx="${cx+4}" cy="${cy+9}" r="2" fill="#fff" opacity=".55"/>`;
const crown=(cx,y,s=1)=>`<path d="M${cx-11*s} ${y}l${-2*s} ${-12*s}l${7*s} ${6*s}l${6*s} ${-10*s}l${6*s} ${10*s}l${7*s} ${-6*s}l${-2*s} ${12*s}z" fill="#ffd23f" ${st}/><circle cx="${cx}" cy="${y-4*s}" r="${2*s}" fill="#ff5c7a"/>`;
const YURA=[
 ()=>svg(jelly(50,64,30,26,YC,3)+face(50,64,.75)),
 ()=>svg(`<path d="M50 44q-2 -10 8 -12q-2 8 -8 12z" fill="#7ccf6a" stroke="${O}" stroke-width="2.2"/>`+jelly(50,64,38,34,YC,4)+face(50,62,.9,{open:1})),
 ()=>svg(crest(50,40,3,9,YC2)+`<path d="M30 72q-10 6 -8 14M70 72q10 6 8 14" fill="none" ${st} stroke-linecap="round"/>`+jelly(50,62,42,40,YC,4)+spots(50,70)+face(50,58,1,{open:1})),
 // すけすけの クラゲの おうさまに！ むねに ハートが みえる
 ()=>svg(`<path d="M30 66q-6 12 2 18q-8 6 -2 12M42 70q-4 10 2 16q-4 6 0 10M58 70q4 10 -2 16q4 6 0 10M70 66q6 12 -2 18q8 6 2 12" fill="none" stroke="#ff8fb1" stroke-width="4" stroke-linecap="round"/>`+jelly(50,52,50,44,'#ffd0e4',6,'fill-opacity=".85"')+`<path d="M50 70c-6 -5 -10 -8 -10 -12a5 5 0 0 1 10 -2a5 5 0 0 1 10 2c0 4 -4 7 -10 12z" fill="#ff5c7a" stroke="${O}" stroke-width="1.8" opacity=".75"/>`+crown(50,26,1)+face(50,46,1)+`<circle cx="20" cy="40" r="3" fill="#fff" stroke="${O}" stroke-width="1.4"/><circle cx="82" cy="30" r="2.4" fill="#fff" stroke="${O}" stroke-width="1.4"/><circle cx="86" cy="44" r="3.4" fill="#fff" stroke="${O}" stroke-width="1.4"/>`),
 ()=>svg(crown(50,34,.8)+`<path d="M30 72q-8 10 -4 18M70 72q8 10 4 18" fill="none" ${st} stroke-linecap="round"/>`+jelly(50,58,46,46,'#f3d6c8',5)+oldFace(50,54,1)+beard(50,63,1)+`<path d="M40 45q4 -2 8 0M52 45q4 -2 8 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
 ()=>svg(wings(50,60,40)+halo(50,18,12)+jelly(50,62,38,36,'#fff1e6',4,'fill-opacity=".9"')+face(50,60,.95,{base:'happy'})),
];

/* ---------- ④ がぶ：ちびティラノ（たまご → あかい おうさま ティラノ） ---------- */
function dino(o){const k=o.s,bx=o.x,by=o.y,hx=bx+13*k,hy=by-17*k,c=o.c,c2=o.c2,bel=o.belly;
 const tail=`<path d="M${bx-14*k} ${by-4*k}Q${bx-30*k} ${by+2*k} ${bx-38*k} ${by-10*k}Q${bx-30*k} ${by+12*k} ${bx-12*k} ${by+10*k}z" fill="${c}" ${st}/>`;
 const sp=(o.spikes||0)?Array.from({length:o.spikes},(_,i)=>{const t=i/(o.spikes-1||1),x=bx-26*k+t*34*k,y=by-10*k-Math.sin(t*Math.PI)*12*k-(t>.7?6*k*(t-.7)/.3:0),h=(4+3*Math.sin(t*Math.PI))*k*(o.sh||1);return`<path d="M${(x-3.5*k).toFixed(1)} ${(y+2*k).toFixed(1)}L${x.toFixed(1)} ${(y-h).toFixed(1)}L${(x+3.5*k).toFixed(1)} ${(y+2*k).toFixed(1)}z" fill="${o.sc||'#ff9a3c'}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`}).join(''):'';
 const legs=`<rect x="${bx-11*k}" y="${by+8*k}" width="${8*k}" height="${12*k}" rx="${4*k}" fill="${c2}" ${st}/><rect x="${bx+4*k}" y="${by+8*k}" width="${8*k}" height="${12*k}" rx="${4*k}" fill="${c2}" ${st}/>`;
 const body=`<ellipse cx="${bx}" cy="${by}" rx="${18*k}" ry="${15*k}" fill="${c}" ${st}/><ellipse cx="${bx+6*k}" cy="${by+3*k}" rx="${10*k}" ry="${10*k}" fill="${bel}" stroke="none"/>`;
 const arm=`<path d="M${bx+12*k} ${by-4*k}q${5*k} ${1*k} ${6*k} ${5*k}" fill="none" ${st} stroke-linecap="round"/>`;
 const head=`<rect x="${hx-14*k}" y="${hy-12*k}" width="${32*k}" height="${22*k}" rx="${11*k}" fill="${c}" ${st}/>`;
 const teeth=`<path d="M${hx+7*k} ${hy+3*k}l${1.5*k} ${2.6*k}l${1.5*k} ${-2.6*k}M${hx+12*k} ${hy+3*k}l${1.5*k} ${2.6*k}l${1.5*k} ${-2.6*k}" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/>`;
 const bigMouth=`<path d="M${hx+3*k} ${hy+3*k}L${hx+17*k} ${hy+3*k}Q${hx+12*k} ${hy+10*k} ${hx+5*k} ${hy+7*k}z" fill="#d9536b" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`+teeth;
 const closed=`<path d="M${hx+4*k} ${hy+4*k}q${6*k} ${3*k} ${12*k} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`+(o.tooth?`<path d="M${hx+12*k} ${hy+5*k}l${1.4*k} ${2.6*k}l${1.4*k} ${-2.6*k}z" fill="#fff" stroke="${O}" stroke-width="1.2"/>`:'');
 const ex=hx+2*k,ey=hy-3*k;
 const dot=`<circle cx="${ex}" cy="${ey}" r="${3.4*k}" fill="${O}"/><circle cx="${ex+1*k}" cy="${ey-1.3*k}" r="${1.2*k}" fill="#fff"/>`;
 const arc=`<path d="M${ex-3*k} ${ey}q${3*k} ${-4*k} ${6*k} 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`;
 let eye,mouth,fx='';const mood=M==='normal'&&o.old?'_old':M;
 if(mood==='happy'){eye=arc;mouth=bigMouth;fx=sparkle(hx+22*k,hy-12*k,4*k)+sparkle(hx-18*k,hy-14*k,3*k)}
 else if(mood==='sad'){eye=dot+`<path d="M${ex-4*k} ${ey-6*k}l${7*k} ${-2*k}" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`;mouth=`<path d="M${hx+5*k} ${hy+6*k}q${5*k} ${-4*k} ${10*k} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;fx=tear(ex+2*k,ey+3*k,k)}
 else if(mood==='angry'){eye=dot+`<path d="M${ex-5*k} ${ey-8*k}l${8*k} ${3*k}" stroke="${O}" stroke-width="2.8" stroke-linecap="round"/>`;mouth=bigMouth;fx=steam(hx+8*k,hy-22*k)}
 else if(mood==='sleep'){eye=`<path d="M${ex-3*k} ${ey}q${3*k} ${2.4*k} ${6*k} 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;mouth=closed;fx=zzz(hx+10*k,hy-14*k)}
 else if(mood==='sick'){eye=`<circle cx="${ex}" cy="${ey}" r="${2.5*k}" fill="${O}"/>`+gloom(ex,ey-1*k,k)+kuma(ex,ey+4.5*k,k);mouth=`<path d="M${hx+5*k} ${hy+6*k}l${2.5*k} ${-2*k}l${2.5*k} ${2*k}l${2.5*k} ${-2*k}l${2.5*k} ${2*k}" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;fx=sweat(hx+12*k,hy-14*k,k)}
 else if(mood==='eat'){eye=arc;mouth=bigMouth}
 else if(mood==='eat2'){eye=arc;mouth=closed}
 else if(mood==='_old'){eye=arc;mouth=closed}
 else{eye=dot;mouth=o.open?bigMouth:closed}
 const brow=o.brow&&mood==='normal'?`<path d="M${hx-3*k} ${hy-9*k}l${9*k} ${2*k}" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`:'';
 const nose=`<circle cx="${hx+15*k}" cy="${hy-5*k}" r="${1.1*k}" fill="${O}"/>`;
 const cheek=`<ellipse cx="${hx+9*k}" cy="${hy+1*k}" rx="${3.2*k}" ry="${2.2*k}" fill="${mood==='angry'?'#ff7a7a':'#f6a5b8'}" opacity=".85"/>`;
 const dmask=MK&&mood!=='eat'&&mood!=='eat2'?`<path d="M${hx+3*k} ${hy+2*k}Q${hx-3*k} ${hy+1*k} ${hx-6*k} ${hy-3*k}" fill="none" stroke="${O}" stroke-width="1.4"/><rect x="${hx+2*k}" y="${hy+1*k}" width="${17*k}" height="${9*k}" rx="${3.5*k}" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M${hx+4.5*k} ${hy+4*k}h${12*k}M${hx+4.5*k} ${hy+7*k}h${12*k}" stroke="#b8c7d9" stroke-width="1.3"/>`:'';
 if(M==='back')return tail+legs+body+sp+arm+head+(o.extra||'');
 return tail+legs+body+sp+arm+head+cheek+eye+brow+nose+mouth+dmask+(o.extra||'')+fx}
const shellBot=`<path d="M28 64h44l-2 16q-20 12 -40 0z" fill="#fffaf0" ${st}/><path d="M28 64l6 6 6 -6 6 7 6 -7 6 6 6 -6 8 0" fill="none" ${st}/>`;
const GC='#9ad66b',GC2='#74b84a',GB='#fff2b8';
const fire=(x,y)=>`<path d="M${x} ${y}c6 -6 14 -4 18 -10c-1 6 4 8 8 6c-3 6 -1 10 4 10c-8 6 -20 6 -30 -6z" fill="#ffb347" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x+6} ${y-1}c4 -3 8 -2 10 -5c0 4 3 5 6 4c-2 3 0 6 3 6c-6 3 -12 2 -19 -5z" fill="#ffe680"/>`;
const GABU=[
 ()=>svg(dino({s:.62,x:50,y:66,c:GC,c2:GC2,belly:GB,spikes:0})+shellBot),
 ()=>svg(dino({s:.78,x:52,y:64,c:GC,c2:GC2,belly:GB,spikes:4,sh:.7,open:1})),
 ()=>svg(dino({s:.92,x:50,y:62,c:'#5fc4a0',c2:'#3fa07f',belly:'#e8fff4',spikes:6,sc:'#ffd23f',open:1,tooth:1})),
 // あかい おうさまティラノに！ ほのおも はける
 ()=>svg(dino({s:1.08,x:46,y:60,c:'#ff7a5c',c2:'#d9573e',belly:'#ffe9a8',spikes:7,sh:1.35,sc:'#7b5cd6',open:1,brow:1,extra:crown(60,30,.8)})+(M==='normal'||M==='angry'?fire(74,46):'')),
 ()=>svg(dino({s:1.02,x:50,y:60,c:'#e8b0a0',c2:'#d29a8a',belly:'#f6efd6',spikes:7,sh:.8,sc:'#b9a8e0',old:1,tooth:1,extra:`<path d="M84 52l-4 40" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M84 52q4 -4 8 0" fill="none" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>`})),
 ()=>svg(wings(48,60,40)+halo(64,22,10)+dino({s:.88,x:50,y:64,c:'#fff3ee',c2:'#f5ddd5',belly:'#fffbe8',spikes:5,sc:'#e9dcff',old:1})),
];

/* ---------- ⑤ りゅう：ドラゴン（プラチナの レアたまごから）。デザイン案 a/b/c ---------- */
const RYU_ST={
 a:{n:'ころりゅう',kind:'まるい ドラゴン',c:'#86d97c',c2:'#4fae54',belly:'#fff4c2',horn:'#fff0cc',wm:'#c9f2a6',acc:'#ff9ec4'},
 b:{n:'ほのりゅう',kind:'ほのおの ドラゴン',c:'#ff7a5c',c2:'#d9493a',belly:'#ffe2a0',horn:'#fff6e0',wm:'#ffb347',acc:'#ffd23f'},
 c:{n:'ほしりゅう',kind:'ほしぞらの ドラゴン',c:'#7484e6',c2:'#4a56b8',belly:'#e2eaff',horn:'#a8f2ff',wm:'#c3b2f7',acc:'#ffe066'}};
// きんいろ：グラデーションで きんぞくの ように ひかる（userSpaceOnUse なので まっすぐな くびにも つく）
const GOLD={c:'url(#rgG)',c2:'#b97a00',belly:'url(#rgB)',horn:'#fffbe8',wm:'url(#rgW)',acc:'#ff6fa8'};
const GOLD_DEFS=`<defs><linearGradient id="rgG" gradientUnits="userSpaceOnUse" x1="22" y1="14" x2="78" y2="96"><stop offset="0" stop-color="#fff7c8"/><stop offset=".26" stop-color="#ffc414"/><stop offset=".42" stop-color="#fff3a6"/><stop offset=".58" stop-color="#eba800"/><stop offset=".8" stop-color="#c98500"/><stop offset="1" stop-color="#ffd84a"/></linearGradient><linearGradient id="rgB" gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="60" y2="90"><stop offset="0" stop-color="#fffdf0"/><stop offset=".55" stop-color="#ffe88a"/><stop offset="1" stop-color="#f7c53a"/></linearGradient><linearGradient id="rgW" gradientUnits="userSpaceOnUse" x1="10" y1="36" x2="90" y2="72"><stop offset="0" stop-color="#f0b000"/><stop offset=".3" stop-color="#ffe680"/><stop offset=".5" stop-color="#ffc414"/><stop offset=".72" stop-color="#fff0a0"/><stop offset="1" stop-color="#d99000"/></linearGradient></defs>`;
// ちかちか ひかる ほし
const twk=(x,y,r,d,c='#fff8c8')=>`<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${d}s" repeatCount="indefinite"/><path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}z" fill="${c}" stroke="#d99a00" stroke-width="1"/></g>`;
const ANGEL={c:'#fff6f0',c2:'#f1ddd5',belly:'#fffbe8',horn:'#fff',wm:'#fff',acc:'#e9dcff'};
let RS='a',RO={};
const f1=n=>+n.toFixed(1);
// こうもりの はね（s:-1 ひだり／1 みぎ）
const batWing=(x,y,z,s,fill)=>{const X=d=>f1(x+s*d*z),Y=d=>f1(y+d*z);
 return`<path d="M${x} ${y}Q${X(8)} ${Y(-24)} ${X(30)} ${Y(-26)}L${X(31)} ${Y(1)}Q${X(26)} ${Y(-4)} ${X(21)} ${Y(4)}Q${X(16)} ${Y(-1)} ${X(11)} ${Y(7)}Q${X(6)} ${Y(2)} ${x} ${Y(6)}z" fill="${fill}" ${st}/><path d="M${X(2)} ${y}L${X(21)} ${Y(3)}M${X(2)} ${y}L${X(11)} ${Y(6)}M${X(3)} ${Y(-2)}L${X(30)} ${Y(-24)}" fill="none" stroke="${O}" stroke-width="1.3" opacity=".45"/>`};
const tri=(x,y,w,h,fill)=>`<path d="M${f1(x-w)} ${f1(y)}L${f1(x)} ${f1(y-h)}L${f1(x+w)} ${f1(y)}z" fill="${fill}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
// あたま（つの・かお）。k：おおきさ
function ryuHead(hx,hy,k,P,stg){const back=M==='back';let h='';
 const hs=Math.min(1,.55+stg*.15)*k; // つのは そだつと のびる
 if(RS==='a'){h+=[-1,1].map(s=>`<ellipse cx="${f1(hx+s*9*k)}" cy="${f1(hy-14*k)}" rx="${f1(3.6*hs)}" ry="${f1(6.5*hs)}" transform="rotate(${s*22} ${f1(hx+s*9*k)} ${f1(hy-14*k)})" fill="${P.horn}" ${st}/>`).join('')+`<path d="M${f1(hx-2*k)} ${f1(hy-16*k)}q${f1(3*k)} ${f1(-10*k)} ${f1(10*k)} ${f1(-7*k)}q${f1(-6*k)} ${f1(1*k)} ${f1(-6*k)} ${f1(7*k)}z" fill="${P.acc}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`}
 if(RS==='b'){h+=[-1,1].map(s=>`<path d="M${f1(hx+s*6*k)} ${f1(hy-13*k)}Q${f1(hx+s*15*k)} ${f1(hy-16*k-6*hs)} ${f1(hx+s*19*k)} ${f1(hy-13*k-17*hs)}Q${f1(hx+s*13*k)} ${f1(hy-16*k)} ${f1(hx+s*13*k)} ${f1(hy-9*k)}z" fill="${P.horn}" ${st}/>`+`<path d="M${f1(hx+s*18*k)} ${f1(hy-2*k)}l${f1(s*10*k)} ${f1(-7*k)}l${f1(-s*3*k)} ${f1(11*k)}z" fill="${P.wm}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`).join('')+tri(hx,hy-16*k,3.2*k,7*hs,P.acc)}
 if(RS==='c'){h+=[-1,1].map(s=>`<path d="M${f1(hx+s*6*k)} ${f1(hy-12*k)}L${f1(hx+s*11*k)} ${f1(hy-12*k-18*hs)}L${f1(hx+s*15*k)} ${f1(hy-11*k)}z" fill="${P.horn}" ${st}/><path d="M${f1(hx+s*9*k)} ${f1(hy-14*k)}L${f1(hx+s*11*k)} ${f1(hy-10*k-16*hs)}" stroke="#fff" stroke-width="1.6" opacity=".9"/>`).join('')}
 h+=blob(hx,hy,20*k,17*k,2,P.c);if(RO.gold&&stg<5)h+=`<path d="M${f1(hx-14*k)} ${f1(hy-4*k)}q${f1(2*k)} ${f1(-9*k)} ${f1(11*k)} ${f1(-11*k)}" fill="none" stroke="#fff" stroke-width="${f1(2.8*k)}" stroke-linecap="round" opacity=".9"/>`;
 if(back)return h+tri(hx,hy-12*k,3*k,5*k,P.acc)+tri(hx,hy-3*k,3*k,5*k,P.acc);
 if(RS==='c')h+=`<path d="M${f1(hx)} ${f1(hy-15*k)}l${f1(3*k)} ${f1(3.5*k)}l${f1(-3*k)} ${f1(3.5*k)}l${f1(-3*k)} ${f1(-3.5*k)}z" fill="${P.acc}" stroke="${O}" stroke-width="1.6"/>`;
 h+=`<ellipse cx="${hx}" cy="${f1(hy+6.5*k)}" rx="${f1(10*k)}" ry="${f1(6.5*k)}" fill="${P.belly}" stroke="${O}" stroke-width="2"/><circle cx="${f1(hx-3*k)}" cy="${f1(hy+2.6*k)}" r="${f1(1*k)}" fill="${O}"/><circle cx="${f1(hx+3*k)}" cy="${f1(hy+2.6*k)}" r="${f1(1*k)}" fill="${O}"/>`;
 h+=stg===4?oldFace(hx,hy-1.5*k,.85*k)+`<path d="M${f1(hx-12*k)} ${f1(hy-9*k)}l${f1(7*k)} ${f1(2*k)}M${f1(hx+12*k)} ${f1(hy-9*k)}l${f1(-7*k)} ${f1(2*k)}" stroke="#fff" stroke-width="${f1(3*k)}" stroke-linecap="round"/>`+beard(hx,hy+12*k,.9*k):face(hx,hy-1.5*k,.85*k);
 return h}
function ryu(stg){const P=stg===5?ANGEL:RO.gold?GOLD:RYU_ST[RS],back=M==='back',n=Math.max(1,Math.min(3,RO.heads||1));
 const z=[.6,.66,.78,.9,.88,.8][stg],wz=[0,.35,.55,.92,.8,0][stg];
 let wingsS=wz?batWing(40,64,wz,-1,P.wm)+batWing(60,64,wz,1,P.wm):'';
 let tail=`<path d="M60 80Q80 88 82 68" fill="none" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M60 80Q80 88 82 68" fill="none" stroke="${P.c}" stroke-width="6" stroke-linecap="round"/>`;
 tail+=RS==='a'?`<path d="M82 68c-6 -4 -6 -12 0 -14c6 2 6 10 0 14z" fill="${P.acc}" stroke="${O}" stroke-width="2"/>`:RS==='b'?`<path d="M82 69c-6 -2 -8 -10 -2 -16c0 4 3 5 4 2c3 4 5 10 -2 14z" fill="#ffb347" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M82 66c-2 -1 -3 -4 -1 -7c1 2 3 3 3 2c1 2 0 4 -2 5z" fill="#ffe680"/>`:star(82,64,6,P.acc,2);
 let body=blob(50,70,19,17,3,P.c);
 if(!back){body+=`<ellipse cx="50" cy="73" rx="11" ry="12" fill="${P.belly}" stroke="none"/><path d="M42 68q8 3 16 0M41 74q9 3 18 0M42 80q8 3 16 0" fill="none" stroke="${P.c2}" stroke-width="1.6" opacity=".55"/>`;
  if(RS==='c')body+=`<circle cx="37" cy="66" r="1.6" fill="#fff"/><circle cx="64" cy="76" r="1.3" fill="#fff"/><circle cx="62" cy="63" r="1" fill="#fff"/>`}
 else body+=[62,70,78].map(y=>tri(50,y+3,3.4,6,P.acc)).join('');
 const arms=back?'':`<ellipse cx="33" cy="72" rx="4.5" ry="6" transform="rotate(25 33 72)" fill="${P.c}" ${st}/><ellipse cx="67" cy="72" rx="4.5" ry="6" transform="rotate(-25 67 72)" fill="${P.c}" ${st}/>`;
 const H=n===1?[[50,45,1]]:n===2?[[36,44,.8],[64,44,.8]]:[[50,38,.78],[27,50,.66],[73,50,.66]];
 const necks=n===1?'':H.map(([x,y])=>`<path d="M50 62L${x} ${y}" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M50 62L${x} ${y}" stroke="${P.c}" stroke-width="8" stroke-linecap="round"/>`).join('');
 const heads=H.slice().reverse().map(([x,y,k])=>ryuHead(x,y,k,P,stg)).join('');
 let out=back?tail+body+necks+heads+wingsS+feet(50,86,10,P.c2):wingsS+tail+feet(50,86,10,P.c2)+body+arms+necks+heads;
 if(stg===0)out+=`<path d="M26 74h48l-2 12q-22 10 -44 0z" fill="${RO.gold?'#ffe98a':'#fff3c4'}" ${st}/><path d="M26 74l6 6 6 -6 6 7 6 -7 6 6 6 -6 6 6 6 -6" fill="none" ${st}/>`;
 if(stg===3&&RS==='c'&&!back&&!RO.gold)out+=sparkle(14,30,4)+sparkle(86,24,3.5)+sparkle(90,52,2.6);
 if(RO.gold&&stg<5){if(!back)out+=`<path d="M37 62q-4 6 -2 15" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>`;out=GOLD_DEFS+out+twk(14,34,5,0)+twk(88,26,4,.6)+twk(86,62,3.5,1.2)+twk(18,66,3,.9)}
 if(stg===4&&!back)out+=`<path d="M86 56l-3 34" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M86 56q4 -4 8 0" fill="none" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>`;
 let g=`<g transform="translate(50 90) scale(${z}) translate(-50 -90)">${out}</g>`;
 if(stg===5)g=wings(50,58,38)+halo(50,16,12)+g;
 return svg(g)}
const RYU=v=>[0,1,2,3,4,5].map(i=>()=>{RS=v;return ryu(i)});
const isDragon=sp=>/^ryu/.test(sp||'');

/* ---------- たまご ---------- */
const egg=(fill,deco)=>svg(`<ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1"/><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="${fill}" ${st}/>${deco}<path d="M34 40q4 -12 12 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`);
const dots=c=>[[38,40,5],[60,34,3.5],[64,62,6],[40,70,4],[52,52,3]].map(([x,y,r],k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[k%c.length]}"/>`).join('');
const EGG={
 piko:egg('#e6fbf3',dots(['#5cc9a7','#ffd23f'])+star(50,78,5)),
 moko:egg('#f1eafe',dots(['#a98be8','#ff8fb1'])+`<path d="M30 56q20 -8 40 0" fill="none" stroke="#a98be8" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`),
 yura:egg('#fff1e6',`<path d="M24 60q7 -6 13 0t13 0t13 0t13 0" fill="none" stroke="#ff8a5c" stroke-width="4"/>`+dots(['#ffb07a','#ffd23f'])),
 gabu:egg('#eef9e4',`<path d="M26 60l8 -6 8 6 8 -6 8 6 8 -6 8 6" fill="none" stroke="#74b84a" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="38" r="4" fill="#ff9a3c"/><circle cx="60" cy="76" r="5" fill="#9ad66b"/><circle cx="58" cy="36" r="3" fill="#9ad66b"/>`),
};
/* レアたまご（プラチナコインの ガチャから。少し大きく キラキラ。なかの キャラは これから きめる） */
const RARE_EGG=svg(`<defs><linearGradient id="reG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffe066"/><stop offset="1" stop-color="#ffb3dc"/></linearGradient><clipPath id="reC"><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z"/></clipPath></defs><ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1"/><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="url(#reG)"/><g clip-path="url(#reC)" fill="none" stroke-width="5"><path d="M18 58q32 -12 64 0" stroke="#ff8fb1"/><path d="M18 64q32 -12 64 0" stroke="#7fd3ff"/><path d="M18 70q32 -12 64 0" stroke="#b28cff"/></g><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="none" ${st}/>${star(40,38,6,'#fff',1.8)}${star(63,80,4.5,'#fff',1.6)}${star(62,34,3.5,'#fff7b0',1.4)}<path d="M34 40q4 -12 12 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>`);
/* きんの ドラゴンの たまご */
const GOLD_EGG=svg(`<defs><linearGradient id="goG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7c8"/><stop offset=".3" stop-color="#ffc414"/><stop offset=".46" stop-color="#fff3a6"/><stop offset=".64" stop-color="#eba800"/><stop offset="1" stop-color="#a86c00"/></linearGradient><clipPath id="goC"><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z"/></clipPath></defs><ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1"/><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="url(#goG)"/><g clip-path="url(#goC)" fill="none" stroke="#c98a12" stroke-width="2" opacity=".55">${[44,56,68,80].map((y,i)=>[0,1,2,3,4,5].map(j=>`<path d="M${16+j*12+(i%2)*6} ${y}q6 -7 12 0"/>`).join('')).join('')}</g><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="none" ${st}/><path d="M50 30l6 8l-6 8l-6 -8z" fill="#ff8fb1" stroke="${O}" stroke-width="2"/>${star(64,70,4.5,'#fff',1.6)}<path d="M34 40q4 -12 12 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>${twk(30,30,5,0)}${twk(72,48,4,.7)}${twk(36,78,3.5,1.3)}`);
/* うまれる 6じかん まえの ヒビ */
const CRACK=`<path d="M24 52l7 5l5 -7l6 8l5 -6l6 7l5 -7l6 6l6 -5l6 4" fill="none" stroke="${O}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M47 59l-2 7M60 57l3 6" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/>`;
// たまごの え：e={sp, r:レア, g:きん, w:はね つき}。cr でヒビ
function eggSVG(e,cr){let s=isDragon(e.sp)?(e.g?GOLD_EGG:RARE_EGG):e.r?RARE_EGG:(EGG[e.sp]||EGG.piko);
 if(e.w)s=s.replace(/(<svg[^>]*>)/,'$1'+batWing(28,56,.55,-1,'#d8c8ff')+batWing(72,56,.55,1,'#d8c8ff'));
 if(cr)s=s.replace(/<\/svg>$/,CRACK+'</svg>');return uniq(s)}
const PET={
 piko:{n:'ぴこ',kind:'うちゅうの子',stages:PIKO,say:['ピコッ？','UFOで きたよ！','とびだした！','うちゅうへ しゅっぱつ！','むかしは よく とんだのう','ほしに なったよ']},
 moko:{n:'もこ',kind:'ゆめの けもの',stages:MOKO,say:['もこ…','ツノが はえた！','つばさが でた！','そらを とべる！','ふわぁ…ねむいのう','ゆめの せかいへ']},
 yura:{n:'ゆら',kind:'ゼリーの いきもの',stages:YURA,say:['ぷるん','はっぱ はえた！','トサカ じまん！','クラゲの おうさま！','ぷるぷる…のう','すけすけ てんし']},
 gabu:{n:'がぶ',kind:'ちびティラノ',stages:GABU,say:['ピィ！','がおっ','ガオー！','おうさまだ！ ゴォォ','がお…（はが ぬけた）','てんごくへ ガオ']},
 ryu:{n:RYU_ST.a.n,kind:RYU_ST.a.kind,stages:RYU('a'),say:['ピギャ？','はねが ある！','ちょっと とべた！','ドラゴンの おとなだ！ ガォォ','わしも むかしは よく とんだのう','そらの かなたへ']},
 ryub:{n:RYU_ST.b.n,kind:RYU_ST.b.kind,stages:RYU('b'),say:['ピギャ？','はねが ある！','ちょっと とべた！','ドラゴンの おとなだ！ ガォォ','わしも むかしは よく とんだのう','そらの かなたへ']},
 ryuc:{n:RYU_ST.c.n,kind:RYU_ST.c.kind,stages:RYU('c'),say:['ピギャ？','はねが ある！','ちょっと とべた！','ドラゴンの おとなだ！ ガォォ','わしも むかしは よく とんだのう','そらの かなたへ']},
};
const STAGE=['あかちゃん','ようじ','こども','おとな','おとしより','てんし'];
const MOODS={normal:'ふつう',happy:'よろこぶ',sad:'かなしい',angry:'おこる',sleep:'ねる',sick:'びょうき',eat:'たべる'};
// グラデーションの id を 絵ごとに かえる（かくれた がめんに おなじ id が あると 色が きえるため）
let UID=0;const uniq=t=>{if(!t.includes(' id="'))return t;const n=++UID;return t.replace(/ id="([\w-]+)"/g,(_,x)=>` id="${x}_${n}"`).replace(/url\(#([\w-]+)\)/g,(_,x)=>`url(#${x}_${n})`)};
// o：{mask:マスク, back:うしろむき, wing:はね（ドラゴンとの こ）, gold:きんいろ, heads:くびの かず（ドラゴン）}
const WZ=[.45,.55,.7,.85,.85,.7],WY=[66,58,58,56,56,58];
function drawPet(id,stage,mood='normal',o={}){M=o.back?'back':mood;MK=!!o.mask;RO={gold:o.gold,heads:o.heads};let s=PET[id].stages[stage]();M='normal';MK=false;RO={};
 if(o.wing&&!isDragon(id)){const w=WZ[stage],y=WY[stage],P=stage===5?'#fff':'#d8c8ff';s=o.back?s.replace(/<\/svg>$/,batWing(40,y,w,-1,P)+batWing(60,y,w,1,P)+'</svg>'):s.replace(/(<svg[^>]*>)/,'$1'+batWing(40,y,w,-1,P)+batWing(60,y,w,1,P))}
 return uniq(s)}
const api={PET,STAGE,EGG,RARE_EGG,GOLD_EGG,MOODS,drawPet,eggSVG,RYU_ST,isDragon};if(typeof module!=='undefined')module.exports=api;else Object.assign(window,api);
})();
