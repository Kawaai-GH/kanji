"""白い背景の標本写真から虫を切り抜き、512px の WebP にする。
使い方: python3 tools/photo_cut.py raw.jpg img/bugs/<id>.webp [--thr 228] [--hole X,Y ...]
  --hole: 脚と体のすき間など、外とつながっていない白い部分の座標（元画像のピクセル）。そこも背景として消す。
切り抜き後は必ず画像を目で見て、大あご・ツノ・脚の先が欠けていないか、白い残りがないか確認すること。
"""
import argparse, numpy as np, cv2
from PIL import Image
ap=argparse.ArgumentParser();ap.add_argument('src');ap.add_argument('dst')
ap.add_argument('--thr',type=int,default=228);ap.add_argument('--hole',action='append',default=[])
o=ap.parse_args()
a=np.asarray(Image.open(o.src).convert('RGB'));mn=a.min(2).astype(np.float32)
cand=(mn>=o.thr).astype(np.uint8)
n,lab=cv2.connectedComponents(cand,connectivity=4)
ids=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
for h in o.hole:
    x,y=map(int,h.split(','));ids.add(int(lab[y,x]))
ids.discard(0)
fg=~np.isin(lab,list(ids))
n2,lab2,st,_=cv2.connectedComponentsWithStats(fg.astype(np.uint8),connectivity=8)
keep=np.zeros_like(fg)
for i in range(1,n2):
    if st[i,4]>=60: keep|=lab2==i
edge=keep&~cv2.erode(keep.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
alpha=keep.astype(np.float32);alpha[edge]=np.clip((255-mn[edge])/60,0,1)
rgb=a.astype(np.float32);sel=(alpha>0)&(alpha<1);A=alpha[sel][:,None]
rgb[sel]=np.clip((rgb[sel]-255*(1-A))/np.maximum(A,.05),0,255)
im=Image.fromarray(np.dstack([rgb,alpha*255]).astype(np.uint8),'RGBA');im=im.crop(im.getbbox())
w,h=im.size;s=max(w,h);pad=int(s*.03);S=s+2*pad
c=Image.new('RGBA',(S,S),(0,0,0,0));c.paste(im,((S-w)//2,(S-h)//2),im)
c.resize((512,512),Image.LANCZOS).save(o.dst,'WEBP',quality=86,method=6)
