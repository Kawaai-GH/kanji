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

/* ① どんぐり「ころん」：どんぐり → 芽が出る → ベレーぼうの おとな → おじいさん → てんし */
const acorn=(cx,cy,rx,ry,body,cap,o={})=>`<path d="M${cx-rx} ${cy-ry*.35}Q${cx-rx} ${cy+ry} ${cx} ${cy+ry}Q${cx+rx} ${cy+ry} ${cx+rx} ${cy-ry*.35}z" fill="${body}" ${st}/>
<path d="M${cx-rx-3} ${cy-ry*.3}Q${cx-rx-2} ${cy-ry*1.05} ${cx} ${cy-ry*1.05}Q${cx+rx+2} ${cy-ry*1.05} ${cx+rx+3} ${cy-ry*.3}Q${cx} ${cy-ry*.12} ${cx-rx-3} ${cy-ry*.3}z" fill="${cap}" ${st}/>
<path d="M${cx-rx*.6} ${cy-ry*.75}l${rx*.25} ${ry*.35}M${cx-rx*.15} ${cy-ry*.95}l${rx*.25} ${ry*.45}M${cx+rx*.3} ${cy-ry*.9}l${rx*.25} ${ry*.4}" stroke="${O}" stroke-width="1.6" opacity=".35"/>
<path d="M${cx} ${cy-ry*1.05}q1 -6 5 -8" fill="none" ${st} stroke-linecap="round"/>`;
const KORON=[
 svg(acorn(50,62,15,16,'#d9a066','#8a5a32')+face(50,66,.8)),
 svg(`<ellipse cx="40" cy="88" rx="6" ry="4" fill="#8a5a32" ${st}/><ellipse cx="60" cy="88" rx="6" ry="4" fill="#8a5a32" ${st}/>`+acorn(50,60,19,22,'#d9a066','#8a5a32')+face(50,64,.95,{open:1})),
 svg(`<path d="M50 22q-2 -10 6 -14" fill="none" stroke="#4caf50" stroke-width="3" stroke-linecap="round"/><path d="M55 10q9 -6 14 2q-8 5 -14 -2z" fill="#8bd16a" ${st}/><ellipse cx="40" cy="90" rx="6" ry="4" fill="#8a5a32" ${st}/><ellipse cx="60" cy="90" rx="6" ry="4" fill="#8a5a32" ${st}/><path d="M27 62q-8 4 -6 12M73 62q8 4 6 12" fill="none" ${st} stroke-linecap="round"/>`+acorn(50,58,22,26,'#d9a066','#8a5a32')+face(50,62,1,{open:1})),
 svg(`<ellipse cx="38" cy="92" rx="7" ry="4" fill="#6b4424" ${st}/><ellipse cx="62" cy="92" rx="7" ry="4" fill="#6b4424" ${st}/><path d="M26 60q-10 2 -10 14M74 60q10 -2 14 -12" fill="none" ${st} stroke-linecap="round"/>`+acorn(50,56,24,30,'#c98b4f','#6b4424')+`<path d="M30 70q20 10 40 0l-2 7q-18 8 -36 0z" fill="#6cc24a" ${st}/><path d="M64 76l6 10l-9 -3z" fill="#6cc24a" ${st}/><path d="M40 50l7 2M60 50l-7 2" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`+face(50,57,1.05)),
 svg(`<path d="M78 50l-6 44" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M78 50q4 -4 8 0" fill="none" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><ellipse cx="40" cy="92" rx="7" ry="4" fill="#7d6a58" ${st}/><ellipse cx="60" cy="92" rx="7" ry="4" fill="#7d6a58" ${st}/><path d="M74 66q4 -4 4 -14" fill="none" ${st} stroke-linecap="round"/>`+acorn(50,58,23,28,'#b99a76','#9b8a78')+`<path d="M36 74q14 6 28 0" fill="none" stroke="${O}" stroke-width="1.6" opacity=".4"/>`+eyes(50,56,7,3,true)+cheeks(50,62,12,3.4)+`<path d="M40 64q5 -4 10 0q5 -4 10 0q-2 6 -10 4q-8 2 -10 -4z" fill="#fff" ${st}/>`),
 svg(`<g opacity=".95">${wings(50,58,40)}</g>`+halo(50,20,12)+`<g opacity=".9">`+acorn(50,60,20,24,'#f5e6cf','#e6d2b5')+`</g>`+face(50,64,.95,{happy:1})),
];

/* ② しずく「ぷるる」：しずく → なみの子 → あめぐも → しろい くも → にじの てんし */
const drop=(cx,cy,r,fill)=>`<path d="M${cx} ${cy-r*1.7}C${cx+r*.35} ${cy-r*1.05} ${cx+r} ${cy-r*.55} ${cx+r} ${cy}A${r} ${r} 0 0 1 ${cx-r} ${cy}C${cx-r} ${cy-r*.55} ${cx-r*.35} ${cy-r*1.05} ${cx} ${cy-r*1.7}z" fill="${fill}" ${st}/><path d="M${cx-r*.55} ${cy-r*.2}q0 -${r*.4} ${r*.25} -${r*.65}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>`;
const cloud=(cx,cy,s,fill)=>`<path d="M${cx-30*s} ${cy+12*s}a${11*s} ${11*s} 0 0 1 ${2*s} ${-21*s}a${15*s} ${15*s} 0 0 1 ${24*s} ${-10*s}a${13*s} ${13*s} 0 0 1 ${24*s} ${4*s}a${11*s} ${11*s} 0 0 1 ${10*s} ${27*s}z" fill="${fill}" ${st}/>`;
const PURURU=[
 svg(drop(50,66,14,'#9fdcf8')+face(50,68,.75)),
 svg(`<circle cx="76" cy="40" r="6" fill="#e3f6ff" ${st}/><circle cx="84" cy="28" r="3.5" fill="#e3f6ff" stroke="${O}" stroke-width="2"/>`+drop(50,64,19,'#86d0f5')+face(50,66,.95,{open:1})),
 svg(`<path d="M31 66q-9 0 -11 8M69 66q9 0 11 8" fill="none" ${st} stroke-linecap="round"/>`+drop(50,62,22,'#6cc3f0')+`<path d="M44 26q6 -8 12 -2q6 6 12 -2" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`+face(50,64,1,{open:1})),
 svg(`<path d="M30 80l-3 8M44 82l-3 8M58 82l-3 8M72 80l-3 8" stroke="#4aa8e0" stroke-width="3.5" stroke-linecap="round"/>`+cloud(50,62,1.15,'#cfe4f5')+face(50,58,1.05)),
 svg(cloud(50,58,1.2,'#ffffff')+`<path d="M38 70q-2 10 4 14q4 -4 8 2q4 -6 8 -2q6 -4 4 -14z" fill="#fff" ${st}/>`+eyes(50,54,7,3,true)+cheeks(50,60,12,3.4)+`<path d="M34 46l6 1M66 46l-6 1" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`),
 svg(`<path d="M14 78a36 36 0 0 1 72 0" fill="none" stroke="#ff8a8a" stroke-width="5"/><path d="M20 78a30 30 0 0 1 60 0" fill="none" stroke="#ffd36b" stroke-width="5"/><path d="M26 78a24 24 0 0 1 48 0" fill="none" stroke="#8fd47a" stroke-width="5"/><path d="M32 78a18 18 0 0 1 36 0" fill="none" stroke="#7ab8f5" stroke-width="5"/>`+wings(50,62,30)+halo(50,24,11)+drop(50,66,16,'#e6f6ff')+face(50,68,.85,{happy:1})),
];

/* ③ たね「めぶ」：たね → ふたば → つぼみ → ひまわり → たねを のこす花 → わたげの てんし */
const pot=`<path d="M32 78h36l-4 18h-28z" fill="#e07a4f" ${st}/><rect x="29" y="74" width="42" height="7" rx="2" fill="#f0905f" ${st}/>`;
const MEBU=[
 svg(`<path d="M50 50q-2 -8 4 -12q2 6 -4 12z" fill="#8bd16a" ${st}/><ellipse cx="50" cy="66" rx="14" ry="16" fill="#b07a45" ${st}/><path d="M50 52v28" stroke="${O}" stroke-width="1.4" opacity=".3"/>`+face(50,66,.75)),
 svg(`<path d="M50 52v-14" stroke="#4caf50" stroke-width="4" stroke-linecap="round"/><path d="M50 40q-14 -12 -22 -2q10 8 22 2zM50 40q14 -12 22 -2q-10 8 -22 2z" fill="#8bd16a" ${st}/><path d="M24 88q26 -12 52 0z" fill="#8a5a32" ${st}/><ellipse cx="50" cy="68" rx="17" ry="15" fill="#a8e06e" ${st}/>`+face(50,68,.85,{open:1})),
 svg(pot+`<path d="M50 74v-22" stroke="#4caf50" stroke-width="4" stroke-linecap="round"/><path d="M50 64q-16 -6 -20 6q12 4 20 -6zM50 60q16 -8 22 2q-12 6 -22 -2z" fill="#8bd16a" ${st}/><path d="M38 26q12 -14 24 0z" fill="#6cc24a" ${st}/><circle cx="50" cy="38" r="15" fill="#bfe98a" ${st}/>`+face(50,38,.85,{open:1})),
 svg(pot+`<path d="M50 74v-20" stroke="#4caf50" stroke-width="4" stroke-linecap="round"/><path d="M50 66q-16 -6 -20 6q12 4 20 -6zM50 62q16 -8 22 2q-12 6 -22 -2z" fill="#8bd16a" ${st}/>`+Array.from({length:12},(_,k)=>{const a=k*30*Math.PI/180;return`<ellipse cx="${(50+Math.cos(a)*22).toFixed(1)}" cy="${(36+Math.sin(a)*22).toFixed(1)}" rx="9" ry="5" transform="rotate(${k*30} ${(50+Math.cos(a)*22).toFixed(1)} ${(36+Math.sin(a)*22).toFixed(1)})" fill="#ffd23f" ${st}/>`}).join('')+`<circle cx="50" cy="36" r="15" fill="#a86b2d" ${st}/>`+face(50,36,.85)),
 svg(pot+`<path d="M50 74q0 -16 -6 -26" fill="none" stroke="#7aa04a" stroke-width="4" stroke-linecap="round"/><path d="M48 64q-14 0 -18 10q12 2 18 -10z" fill="#b5c97a" ${st}/>`+[200,240,280,160,120].map(d=>{const a=d*Math.PI/180,x=(42+Math.cos(a)*20).toFixed(1),y=(40+Math.sin(a)*20).toFixed(1);return`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" transform="rotate(${d} ${x} ${y})" fill="#f2b24a" ${st}/>`}).join('')+`<circle cx="42" cy="40" r="14" fill="#8a5a32" ${st}/>`+Array.from({length:8},(_,k)=>`<circle cx="${(42+Math.cos(k)*8).toFixed(1)}" cy="${(46+Math.sin(k)*3).toFixed(1)}" r="1.2" fill="#e8c890"/>`).join('')+eyes(42,38,6,2.6,true)+cheeks(42,43,10,3)+smile(42,44,3)+`<circle cx="74" cy="66" r="2.5" fill="#8a5a32"/><circle cx="80" cy="72" r="2.5" fill="#8a5a32"/>`),
 svg(Array.from({length:18},(_,k)=>{const a=k*20*Math.PI/180;return`<path d="M50 56L${(50+Math.cos(a)*24).toFixed(1)} ${(56+Math.sin(a)*24).toFixed(1)}" stroke="#d7dfe6" stroke-width="1.5"/><circle cx="${(50+Math.cos(a)*24).toFixed(1)}" cy="${(56+Math.sin(a)*24).toFixed(1)}" r="4" fill="#fff" stroke="#c9d3dc" stroke-width="1.5"/>`}).join('')+`<circle cx="50" cy="56" r="13" fill="#fffdf2" ${st}/>`+halo(50,22,11)+face(50,56,.8,{happy:1})+`<path d="M82 30l4 -6M88 40l6 -3M16 34l-5 -5" stroke="#c9d3dc" stroke-width="1.5"/><circle cx="86" cy="24" r="2.5" fill="#fff" stroke="#c9d3dc" stroke-width="1.2"/><circle cx="11" cy="29" r="2.5" fill="#fff" stroke="#c9d3dc" stroke-width="1.2"/>`),
];
const PET={koron:{n:'ころん',kind:'どんぐり',stages:KORON},pururu:{n:'ぷるる',kind:'しずく',stages:PURURU},mebu:{n:'めぶ',kind:'たね',stages:MEBU}};
const STAGE=['あかちゃん','ようじ','こども','おとな','おとしより','てんし'];
if(typeof module!=='undefined')module.exports={PET,STAGE};
/* たまご：もようで 中の子を ちょっとだけ ヒント */
const egg=(fill,deco)=>svg(`<ellipse cx="50" cy="90" rx="22" ry="4" fill="#000" opacity=".1"/><path d="M50 14C68 14 78 44 78 62C78 80 66 90 50 90C34 90 22 80 22 62C22 44 32 14 50 14z" fill="${fill}" ${st}/>${deco}<path d="M34 40q4 -12 12 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`);
const EGG={
 koron:egg('#f6e3c4',`<path d="M24 56q26 -10 52 0" fill="none" stroke="#8a5a32" stroke-width="5"/><circle cx="40" cy="72" r="4" fill="#d9a066"/><circle cx="58" cy="76" r="5" fill="#d9a066"/><circle cx="62" cy="40" r="3.5" fill="#d9a066"/>`),
 pururu:egg('#e3f4ff',`<path d="M38 58c2 -4 4 -6 4 -9c0 3 2 5 4 9a4 4 0 0 1 -8 0z" fill="#86d0f5"/><path d="M58 72c2 -4 4 -6 4 -9c0 3 2 5 4 9a4 4 0 0 1 -8 0z" fill="#86d0f5"/><path d="M56 40c1.5 -3 3 -4.5 3 -7c0 2.5 1.5 4 3 7a3 3 0 0 1 -6 0z" fill="#86d0f5"/><path d="M26 66q8 -5 16 0t16 0t16 0" fill="none" stroke="#6cc3f0" stroke-width="3"/>`),
 mebu:egg('#eaf7d8',`<path d="M40 70q-10 -8 -4 -16q8 4 4 16z" fill="#8bd16a"/><path d="M60 52q10 -8 14 0q-6 6 -14 0z" fill="#8bd16a"/><path d="M48 78q4 -8 10 -6q-2 7 -10 6z" fill="#8bd16a"/><circle cx="56" cy="34" r="3" fill="#ffd23f"/>`),
};
if(typeof module!=='undefined')module.exports.EGG=EGG;
