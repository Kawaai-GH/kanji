"""切り抜き済みの写真（tools/bug_src/<id>.webp）を、図鑑用のイラスト風タッチにそろえて img/bugs/<id>.webp に書き出す。
使い方: python3 tools/stylize.py            … 全部
        python3 tools/stylize.py kabuto ... … 指定した虫だけ
加工: エッジを保ったなめらか化（edgePreservingFilter）＋細部強調（detailEnhance）＋彩度1.15・コントラスト1.08。透明部分はそのまま。
"""
import sys,os,glob,numpy as np,cv2
from PIL import Image,ImageEnhance
R=os.path.dirname(os.path.abspath(__file__))+'/..'
ids=sys.argv[1:] or [os.path.basename(p)[:-5] for p in sorted(glob.glob(R+'/tools/bug_src/*.webp'))]
for id in ids:
    im=Image.open(f'{R}/tools/bug_src/{id}.webp').convert('RGBA');a=np.asarray(im).astype(np.float32)
    al=a[...,3:4]/255;bgc=np.array([240,236,226],np.float32)
    base=(a[...,:3]*al+bgc*(1-al)).astype(np.uint8)
    big=cv2.resize(base,(1024,1024),interpolation=cv2.INTER_CUBIC)
    out=cv2.edgePreservingFilter(big,flags=1,sigma_s=50,sigma_r=0.3)
    out=cv2.detailEnhance(out,sigma_s=10,sigma_r=0.15)
    out=cv2.resize(out,(512,512),interpolation=cv2.INTER_AREA)
    o=Image.fromarray(out);o=ImageEnhance.Color(o).enhance(1.15);o=ImageEnhance.Contrast(o).enhance(1.08)
    o=o.convert('RGBA');o.putalpha(im.getchannel('A'))
    o.save(f'{R}/img/bugs/{id}.webp','WEBP',quality=86,method=6);print('ok',id)
