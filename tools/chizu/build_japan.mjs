// 都道府県の かたちデータを つくる
// 元データ：jpn-atlas（国土地理院「地球地図日本」2016 をもとにした TopoJSON）
// つかいかた：node build_japan.mjs <japan.json> <out.js>   （topojson-client, topojson-simplify, d3-geo が必要）
import fs from 'fs';import * as topo from 'topojson-client';import * as simp from 'topojson-simplify';import {geoPath} from 'd3-geo';
let j=JSON.parse(fs.readFileSync(process.argv[2]));
j=simp.presimplify(j,simp.planarTriangleArea);j=simp.simplify(j,0.045);
const P=geoPath();P.digits(1);
const ar=r=>{let a=0;for(let i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(a/2)};
const r1=b=>b.map(x=>x.map(v=>+v.toFixed(1)));
const pref={};
for(const g of j.objects.prefectures.geometries){const f=topo.feature(j,g);let polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
 const mx=Math.max(...polys.map(p=>ar(p[0])));
 polys=polys.filter(p=>{const a=ar(p[0]);return a>=0.3&&a>=mx*0.003});
 if(g.id==='13')polys=polys.filter(p=>p[0][0][1]<330); // 伊豆諸島・小笠原諸島は のぞく（地図が 小さく なりすぎるため）
 const full={type:'MultiPolygon',coordinates:polys};
 // かたちクイズ用：大きい 島だけ（k=1 の ポリゴン）
 const sp=polys.filter(p=>ar(p[0])>=mx*0.03);const shp={type:'MultiPolygon',coordinates:sp};
 pref[g.id]={p:polys.map(q=>P({type:'Polygon',coordinates:q})),k:polys.map(q=>ar(q[0])>=mx*0.03?1:0),b:r1(P.bounds(full)),sb:r1(P.bounds(shp))}}
// ぜんこく地図の はんい（沖縄をのぞく）と 沖縄の はめこみ
let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const k in pref){if(k==='47')continue;const b=pref[k].b;x0=Math.min(x0,b[0][0]);y0=Math.min(y0,b[0][1]);x1=Math.max(x1,b[1][0]);y1=Math.max(y1,b[1][1])}
const ob=pref['47'].b,ow=ob[1][0]-ob[0][0],oh=ob[1][1]-ob[0][1];const box={x:x0+2,w:(x1-x0)*0.34};const sc=box.w/ow;box.h=oh*sc;box.y=y1-box.h-2; // 左下に はめこみ
const oki={tx:+(box.x-ob[0][0]*sc).toFixed(2),ty:+(box.y-ob[0][1]*sc).toFixed(2),sc:+sc.toFixed(4),box:[+box.x.toFixed(1),+box.y.toFixed(1),+box.w.toFixed(1),+box.h.toFixed(1)]};
const out={view:[+(x0-6).toFixed(1),+(y0-6).toFixed(1),+(x1-x0+12).toFixed(1),+(y1-y0+12).toFixed(1)],oki,pref};
fs.writeFileSync(process.argv[3],'/* 都道府県の かたち：出典「地球地図日本」（国土地理院）を jpn-atlas（BSD-3-Clause）で TopoJSON にしたものを かんりゃく化 */\nwindow.JPD='+JSON.stringify(out)+';\n');
console.log('bytes',fs.statSync(process.argv[3]).size,out.view,oki);
