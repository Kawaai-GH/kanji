"""白い背景の標本写真から虫を切り抜き、512px の WebP にする。
使い方: python3 tools/photo_cut.py raw.jpg img/bugs/<id>.webp [--thr 228] [--hole X,Y ...]
  --hole: 脚と体のすき間など、外とつながっていない白い部分の座標（元画像のピクセル）。そこも背景として消す。
切り抜き後は必ず画像を目で見て、大あご・ツノ・脚の先が欠けていないか、白い残りがないか確認すること。
"""
import argparse, numpy as np, cv2
from PIL import Image
ap=argparse.ArgumentParser();ap.add_argument('src');ap.add_argument('dst')
ap.add_argument('--thr',type=int,default=228);ap.add_argument('--auto-holes',type=int,nargs='?',const=253,default=0,help='外とつながっていない「ほぼ真っ白」な部分も背景として消す');ap.add_argument('--hole',action='append',default=[]);ap.add_argument('--min-part',type=float,default=0,help='一番大きいかたまりに対してこの割合より小さい部品（文字など）を捨てる。例 0.01');ap.add_argument('--gray',type=int,default=0,help='白背景方式：この明るさ以上の灰色（影）も外とつながっていれば消す。例 100');ap.add_argument('--drop-light',type=int,default=0,help='白背景方式：中央値がこの明るさより明るいかたまり（影）を捨てる。例 110');ap.add_argument('--shadow',type=int,default=0,help='--ai と一緒に：この明るさ以上の灰色で、背景に接している部分（影）を消す。例 150');ap.add_argument('--fill-holes',action='store_true');ap.add_argument('--gray-wings',action='store_true');ap.add_argument('--ai',action='store_true',help='影や模様のある背景用：rembg(isnet)で切り抜く');ap.add_argument('--rot',type=int,default=0,help='反時計回りの回転角（頭を上にする）')
o=ap.parse_args()
src=Image.open(o.src)
if src.mode in('RGBA','LA','P'):
    src=src.convert('RGBA');bg=Image.new('RGBA',src.size,(255,255,255,255));bg.alpha_composite(src);src=bg
src=src.convert('RGB').rotate(o.rot,expand=True,fillcolor=(255,255,255))
a=np.asarray(src);mn=a.min(2).astype(np.float32)
if o.ai:
    from rembg import remove,new_session
    out=remove(src,session=new_session('isnet-general-use'))
    al=np.asarray(out)[...,3]
    n2,lab2,st,_=cv2.connectedComponentsWithStats((al>127).astype(np.uint8),connectivity=8)
    big=max(range(1,n2),key=lambda i:st[i,4]);keepm=np.zeros(al.shape,bool)
    for i in range(1,n2):
        if st[i,4]>=st[big,4]*.002:keepm|=lab2==i
    al=np.where(cv2.dilate(keepm.astype(np.uint8),np.ones((5,5),np.uint8))>0,al,0)
    if o.shadow:
        hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);bright=(mn>=o.shadow)&(hsv[...,1]<60)
        inside=cv2.erode((al>127).astype(np.uint8),np.ones((3,3),np.uint8))
        dist=cv2.distanceTransform(inside,cv2.DIST_L2,5)
        n3,lab3=cv2.connectedComponents((bright&(dist<25)).astype(np.uint8),connectivity=8)
        bgm=(al<128)
        for i in range(1,n3):
            m=lab3==i
            if cv2.dilate(m.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)[bgm].any():al=np.where(m,0,al)
    al=np.clip((al.astype(np.float32)-64)*255/128,0,255).astype(np.uint8)
    if o.fill_holes:  # 翅の白い模様など、内側の抜けを埋める
        m=(al>127).astype(np.uint8);ff=m.copy();h_,w_=m.shape;mask=np.zeros((h_+2,w_+2),np.uint8)
        cv2.floodFill(ff,mask,(0,0),2);holes=(ff==0)
        al=np.where(holes,255,al).astype(np.uint8)
    if o.gray_wings:  # すけた翅にうつった背景の色を灰色にする
        hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);g=(hsv[...,0]>30)&(hsv[...,0]<95)&(hsv[...,1]>40)
        gray=a.mean(2,keepdims=True).repeat(3,2);a=np.where(g[...,None],(gray*0.6+235*0.4),a).astype(np.uint8)
    im=Image.fromarray(np.dstack([a,al]).astype(np.uint8),'RGBA');im=im.crop(im.getbbox())
    w,h=im.size;s_=max(w,h);pad=int(s_*.03);S=s_+2*pad
    c=Image.new('RGBA',(S,S),(0,0,0,0));c.paste(im,((S-w)//2,(S-h)//2),im)
    c.resize((512,512),Image.LANCZOS).save(o.dst,'WEBP',quality=86,method=6);raise SystemExit
cand=(mn>=o.thr)
if o.gray:  # 影：彩度の低い明るめの灰色も、外とつながっていれば背景あつかい
    sat=cv2.cvtColor(a,cv2.COLOR_RGB2HSV)[...,1];cand|=(mn>=o.gray)&(sat<80)
cand=cand.astype(np.uint8)
n,lab=cv2.connectedComponents(cand,connectivity=4)
ids=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
if o.auto_holes:
    for i in range(1,n):
        if i in ids:continue
        m=lab==i
        if m.sum()>=8 and (mn[m]>=o.auto_holes).mean()>.75:ids.add(i)
for h in o.hole:
    x,y=map(int,h.split(','));ids.add(int(lab[y,x]))
ids.discard(0)
fg=~np.isin(lab,list(ids))
n2,lab2,st,_=cv2.connectedComponentsWithStats(fg.astype(np.uint8),connectivity=8)
keep=np.zeros_like(fg)
big=max(st[1:,4]) if n2>1 else 0
for i in range(1,n2):
    if st[i,4]<60 or st[i,4]<big*o.min_part:continue
    m=lab2==i
    if o.drop_light and np.median(mn[m])>o.drop_light:continue  # 影など明るい灰色のかたまりは捨てる
    keep|=m
edge=keep&~cv2.erode(keep.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
alpha=keep.astype(np.float32);alpha[edge]=np.clip((255-mn[edge])/60,0,1)
rgb=a.astype(np.float32);sel=(alpha>0)&(alpha<1);A=alpha[sel][:,None]
rgb[sel]=np.clip((rgb[sel]-255*(1-A))/np.maximum(A,.05),0,255)
im=Image.fromarray(np.dstack([rgb,alpha*255]).astype(np.uint8),'RGBA');im=im.crop(im.getbbox())
w,h=im.size;s=max(w,h);pad=int(s*.03);S=s+2*pad
c=Image.new('RGBA',(S,S),(0,0,0,0));c.paste(im,((S-w)//2,(S-h)//2),im)
c.resize((512,512),Image.LANCZOS).save(o.dst,'WEBP',quality=86,method=6)
