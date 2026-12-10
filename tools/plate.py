import sys,numpy as np,cv2
from rembg import remove,new_session
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
top=float(sys.argv[3]) if len(sys.argv)>3 else .15
im=Image.open(src).convert('RGB'); W,H=im.size
im=im.crop((int(W*.10),int(H*top),int(W*.90),int(H*.84)))
a=np.asarray(im).copy()
g=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY)
th=cv2.morphologyEx(g,cv2.MORPH_TOPHAT,np.ones((7,7),np.uint8))
ridge=(th>22).astype(np.uint8)*255
hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV)
ridge[(hsv[...,1]>70)]=0
keep=np.zeros_like(g)
ls=cv2.HoughLinesP(ridge,1,np.pi/720,40,minLineLength=70,maxLineGap=6)
if ls is not None:
    for x1,y1,x2,y2 in ls.reshape(-1,4):
        cv2.line(keep,(x1,y1),(x2,y2),255,5)
fixed=cv2.inpaint(a,keep,4,cv2.INPAINT_TELEA)
out=remove(Image.fromarray(fixed),session=new_session('u2net'))
bb=out.getbbox(); out=out.crop(bb)
w,h=out.size; s=max(w,h); pad=int(s*.03); S2=s+2*pad
c=Image.new('RGBA',(S2,S2),(0,0,0,0)); c.paste(out,((S2-w)//2,(S2-h)//2),out)
c.resize((768,768),Image.LANCZOS).save(dst,optimize=True)
Image.fromarray(keep).save(dst.replace('.png','_mask.png'))
