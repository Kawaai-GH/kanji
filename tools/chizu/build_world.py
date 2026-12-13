# せかいの 国データを つくる
# 国名（日本語）・地域：world-countries（mledoze/countries, ODbL）
# 人口：World Bank（datasets/population, 2024年）
# 首都（日本語）：下の CAP に 手で 入れたもの（有名な 国だけ）
# 国旗：flag-icons（MIT） 4x3 の SVG を chizu/flags/ に コピー
# つかいかた：python3 build_world.py <countries.json> <population.csv> <flag-icons/flags/4x3> <chizu/>
import json,csv,sys,shutil,os
cj,pc,fd,out=sys.argv[1:5]
NAME={'AE':'アラブ首長国連邦','KN':'セントクリストファー・ネービス','US':'アメリカ'}
YOMI={'JP':'にほん','CN':'ちゅうごく','KR':'かんこく','KP':'きたちょうせん','ZA':'みなみアフリカ','CF':'ちゅうおうアフリカ','GQ':'せきどうギニア','TL':'ひがしティモール','MK':'きたマケドニア','SS':'みなみスーダン','CD':'コンゴみんしゅきょうわこく','CG':'コンゴきょうわこく','DM':'ドミニカこく','DO':'ドミニカきょうわこく','MH':'マーシャルしょとう','SB':'ソロモンしょとう','AE':'アラブしゅちょうこくれんぽう'}
# 首都：[日本語, よみ（漢字のときだけ）, 英語（たしかめ用）]
CAP={'JP':['東京','とうきょう','Tokyo'],'US':['ワシントンD.C.','','Washington D.C.'],'CN':['北京','ペキン','Beijing'],'KR':['ソウル','','Seoul'],
'GB':['ロンドン','','London'],'FR':['パリ','','Paris'],'DE':['ベルリン','','Berlin'],'IT':['ローマ','','Rome'],'ES':['マドリード','','Madrid'],'PT':['リスボン','','Lisbon'],
'NL':['アムステルダム','','Amsterdam'],'BE':['ブリュッセル','','Brussels'],'CH':['ベルン','','Bern'],'AT':['ウィーン','','Vienna'],'SE':['ストックホルム','','Stockholm'],
'NO':['オスロ','','Oslo'],'FI':['ヘルシンキ','','Helsinki'],'DK':['コペンハーゲン','','Copenhagen'],'RU':['モスクワ','','Moscow'],'UA':['キーウ','','Kyiv'],
'PL':['ワルシャワ','','Warsaw'],'GR':['アテネ','','Athens'],'TR':['アンカラ','','Ankara'],'EG':['カイロ','','Cairo'],'ZA':['プレトリア','','Pretoria'],
'KE':['ナイロビ','','Nairobi'],'NG':['アブジャ','','Abuja'],'MA':['ラバト','','Rabat'],'ET':['アディスアベバ','','Addis Ababa'],'GH':['アクラ','','Accra'],
'IN':['ニューデリー','','New Delhi'],'TH':['バンコク','','Bangkok'],'VN':['ハノイ','','Hanoi'],'PH':['マニラ','','Manila'],'ID':['ジャカルタ','','Jakarta'],
'MY':['クアラルンプール','','Kuala Lumpur'],'SG':['シンガポール','','Singapore'],'MN':['ウランバートル','','Ulan Bator'],'NP':['カトマンズ','','Kathmandu'],
'SA':['リヤド','','Riyadh'],'AE':['アブダビ','','Abu Dhabi'],'IR':['テヘラン','','Tehran'],'IQ':['バグダッド','','Baghdad'],'PK':['イスラマバード','','Islamabad'],
'BD':['ダッカ','','Dhaka'],'AU':['キャンベラ','','Canberra'],'NZ':['ウェリントン','','Wellington'],'CA':['オタワ','','Ottawa'],'MX':['メキシコシティ','','Mexico City'],
'BR':['ブラジリア','','Brasília'],'AR':['ブエノスアイレス','','Buenos Aires'],'CL':['サンティアゴ','','Santiago'],'PE':['リマ','','Lima'],'CO':['ボゴタ','','Bogotá'],
'CU':['ハバナ','','Havana'],'JM':['キングストン','','Kingston'],'IE':['ダブリン','','Dublin'],'IS':['レイキャビク','','Reykjavik'],'CZ':['プラハ','','Prague'],
'HU':['ブダペスト','','Budapest'],'FJ':['スバ','','Suva'],'PG':['ポートモレスビー','','Port Moresby'],'KH':['プノンペン','','Phnom Penh'],'LA':['ビエンチャン','','Vientiane'],
'MM':['ネピドー','','Naypyidaw'],'BT':['ティンプー','','Thimphu'],'QA':['ドーハ','','Doha'],'KW':['クウェート','','Kuwait City'],'JO':['アンマン','','Amman'],
'TZ':['ドドマ','','Dodoma'],'SN':['ダカール','','Dakar'],'DZ':['アルジェ','','Algiers'],'TN':['チュニス','','Tunis'],'VE':['カラカス','','Caracas'],
'UY':['モンテビデオ','','Montevideo'],'PY':['アスンシオン','','Asunción'],'EC':['キト','','Quito'],'RO':['ブカレスト','','Bucharest'],'HR':['ザグレブ','','Zagreb']}
T1='JP US CN KR GB FR DE IT ES BR CA AU IN RU MX EG TH CH NL SE KE ZA AR NZ'.split()
reg_j={'Asia':'アジア','Europe':'ヨーロッパ','Africa':'アフリカ','Oceania':'オセアニア'}
pop={}
for r in csv.DictReader(open(pc)):
    if r['Year']=='2024':pop[r['Country Code']]=int(float(r['Value']))
L=[]
for c in json.load(open(cj)):
    if not c.get('unMember'):continue
    a2=c['cca2'];n=NAME.get(a2,c['translations']['jpn']['common'])
    reg=c['region'];rj=reg_j.get(reg) or ('南アメリカ' if c.get('subregion')=='South America' else '北アメリカ')
    e={'c':a2.lower(),'n':n,'g':rj,'t':1 if a2 in T1 else 2 if a2 in CAP else 3}
    if a2 in YOMI:e['y']=YOMI[a2]
    if a2 in CAP:
        cap=CAP[a2];e['cap']=cap[0]
        if cap[1]:e['cy']=cap[1]
        en=c['capital'][0] if c.get('capital') else ''
        if en.lower().replace('á','a').replace('ó','o').replace('í','i')[:5]!=cap[2].lower().replace('á','a').replace('ó','o').replace('í','i')[:5]:print('CHECK capital',a2,en,cap)
    if c['cca3'] in pop:e['p']=pop[c['cca3']]
    e['a']=round(c['area'])
    L.append(e)
    shutil.copy(os.path.join(fd,a2.lower()+'.svg'),os.path.join(out,'flags',a2.lower()+'.svg'))
L.sort(key=lambda e:(e['t'],e['n']))
open(os.path.join(out,'data','world.js'),'w').write('/* せかいの 国：国名・地域 world-countries（ODbL）、人口 World Bank 2024年、首都は 手入力 */\nwindow.WLD='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(L),'countries',sum(1 for e in L if 'cap' in e),'capitals',{g:sum(1 for e in L if e['g']==g) for g in set(e['g'] for e in L)})
