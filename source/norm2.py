import cv2, numpy as np, glob, os, json
from PIL import Image, ImageFilter
SRC='/home/claude/src/site/photos/'; OUT='/home/claude/work/faces/out/'; os.makedirs(OUT+'factory-leaders',exist_ok=True)
C=[cv2.CascadeClassifier(p) for p in ['/home/claude/work/face.xml','/home/claude/work/opencv4/data/haarcascades/haarcascade_frontalface_default.xml']]
def trim_black(a):
    g=a.mean(axis=2); rows=np.where(g.mean(axis=1)>25)[0]; cols=np.where(g.mean(axis=0)>25)[0]
    return a[rows[0]:rows[-1]+1, cols[0]:cols[-1]+1]
def detect(a):
    g=cv2.equalizeHist(cv2.cvtColor(a,cv2.COLOR_RGB2GRAY)); h,w=g.shape; cand=[]
    for c in C:
        for (x,y,fw,fh) in c.detectMultiScale(g,1.05,5,minSize=(w//6,w//6)):
            cx,cy=x+fw/2,y+fh/2
            if .25*w<cx<.75*w and cy<.62*h: cand.append((fw,x,y,fw,fh))
        if cand: break
    if not cand: return None
    return max(cand)[1:]
FACE=.46; AR=1.25; CY=.40; OW=720
MAN={'abdurazakova-green-v2.png':(345,385,430,430),'shodieva-green-v2.png':(355,337,450,450)}
stats={}
for f in sorted(glob.glob(SRC+'*.png'))+sorted(glob.glob(SRC+'factory-leaders/*.png')):
    rel=f[len(SRC):]; a=trim_black(np.array(Image.open(f).convert('RGB'))); h,w=a.shape[:2]
    b=MAN.get(rel) or detect(a)
    if b is None: print('NOFACE',rel); continue
    x,y,fw,fh=b; cw=min(fw/FACE, w*1.14, h*1.1/AR); ch=cw*AR; cx=x+fw/2; cy=y+fh/2
    if ch>h: ch=h; cw=ch/AR
    x0=int(round(cx-cw/2)); y0f=min(cy-ch*CY, y-0.42*fw)
    y0f=max(0,min(y0f,h-ch))
    y0=int(round(y0f)); y1=int(round(y0+ch)); x1=int(round(x0+cw))
    pl,pt,pr,pb=max(0,-x0),max(0,-y0),max(0,x1-w),max(0,y1-h)
    pad=(pl+pr)/cw+(pt+pb)/ch
    if pl or pt or pr or pb:
        big=cv2.copyMakeBorder(a,pt,pb,pl,pr,cv2.BORDER_REPLICATE)
        mask=np.zeros(big.shape[:2],np.uint8); mask[:pt,:]=255; mask[-pb or big.shape[0]:,:]=255; mask[:,:pl]=255; mask[:,big.shape[1]-pr:]=255
        k=4; sm=cv2.resize(big,None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA); sk=cv2.resize(mask,(sm.shape[1],sm.shape[0]),interpolation=cv2.INTER_NEAREST)
        inp=cv2.inpaint(sm,sk,9,cv2.INPAINT_TELEA); inp=cv2.GaussianBlur(inp,(0,0),3)
        up=cv2.resize(inp,(big.shape[1],big.shape[0]),interpolation=cv2.INTER_CUBIC)
        fm=cv2.GaussianBlur(mask.astype(np.float32)/255,(0,0),max(4,w*.01))[...,None]
        fm=np.maximum(fm,mask[...,None]/255.)
        big=(big*(1-fm)+up*fm).astype(np.uint8)
        a=big; x0+=pl; x1+=pl; y0+=pt; y1+=pt
    crop=a[y0:y1,x0:x1]
    im=Image.fromarray(crop).resize((OW,int(OW*AR)),Image.LANCZOS)
    if w<600: im=im.filter(ImageFilter.UnsharpMask(1.6,70,2))
    im.save(OUT+rel[:-4]+'.webp','WEBP',quality=80,method=6)
    stats[rel]=round(pad,3); print(rel,'face',round(fw/w,2),'pad',round(pad,3))
json.dump(stats,open('/home/claude/work/faces/pad.json','w'))
