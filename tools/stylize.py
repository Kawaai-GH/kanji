"""切り抜き済みの写真（tools/bug_src/<id>.webp）を、図鑑用のイラスト風タッチにそろえて img/bugs/<id>.webp に書き出す。
使い方: python3 tools/stylize.py            … 全部
        python3 tools/stylize.py kabuto ... … 指定した虫だけ
        python3 tools/stylize.py --fish [id ...] … 深海魚（tools/fish_src → img/fish）
加工: エッジを保ったなめらか化（edgePreservingFilter）＋細部強調（detailEnhance）＋彩度1.15・コントラスト1.08。透明部分はそのまま。
"""
import sys,os,glob,numpy as np,cv2
from PIL import Image,ImageEnhance
R=os.path.dirname(os.path.abspath(__file__))+'/..'
A=sys.argv[1:];SRC,DST=('fish_src','fish') if '--fish' in A else ('bug_src','bugs');A=[x for x in A if x!='--fish']
os.makedirs(f'{R}/img/{DST}',exist_ok=True)
ids=A or [os.path.basename(p)[:-5] for p in sorted(glob.glob(f'{R}/tools/{SRC}/*.webp'))]
for id in ids:
    im=Image.open(f'{R}/tools/{SRC}/{id}.webp').convert('RGBA');a=np.asarray(im).astype(np.float32)
    al=a[...,3:4]/255;bgc=np.array([240,236,226],np.float32)
    # 真っ黒でつぶれた写真は、暗いところを持ち上げてつやや形が見えるようにする
    m=a[...,3]>200;mean=a[...,:3][m].mean() if m.any() else 99
    if mean<40:
        lab=cv2.cvtColor(a[...,:3].astype(np.uint8),cv2.COLOR_RGB2LAB);L=lab[...,0].astype(np.float32)/255
        L=L**(0.42 if mean<22 else 0.55 if mean<30 else 0.7);lab[...,0]=np.clip(L*255,0,255).astype(np.uint8)
        lab[...,0]=cv2.createCLAHE(clipLimit=(3.0 if mean<22 else 2.0),tileGridSize=(8,8)).apply(lab[...,0])
        a=a.copy();a[...,:3]=cv2.cvtColor(lab,cv2.COLOR_LAB2RGB).astype(np.float32)
    base=(a[...,:3]*al+bgc*(1-al)).astype(np.uint8)
    big=cv2.resize(base,(1024,1024),interpolation=cv2.INTER_CUBIC)
    out=cv2.edgePreservingFilter(big,flags=1,sigma_s=50,sigma_r=0.3)
    out=cv2.detailEnhance(out,sigma_s=10,sigma_r=0.15)
    out=cv2.resize(out,(512,512),interpolation=cv2.INTER_AREA)
    o=Image.fromarray(out);o=ImageEnhance.Color(o).enhance(1.15);o=ImageEnhance.Contrast(o).enhance(1.08)
    o=o.convert('RGBA');o.putalpha(im.getchannel('A'))
    o.save(f'{R}/img/{DST}/{id}.webp','WEBP',quality=86,method=6);print('ok',id)
