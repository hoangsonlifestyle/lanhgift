"""Xếp các hình của một cảnh vào một tấm ảnh lớn (atlas), nén WebP bản lớn và bản cho điện thoại"""
from giay import *
from PIL import Image
import os, json, io
OUT='/home/claude/mui/out/phim'; os.makedirs(OUT,exist_ok=True)
PAD=20
def pack(items,W):
    """skyline: items [(k,w,h)], trả vị trí và chiều cao"""
    sky=[(0,0,W)]; pos={}
    for k,w,h in sorted(items,key=lambda a:(-a[2],-a[1])):
        best=None
        for i in range(len(sky)):
            x=sky[i][0]
            if x+w>W: continue
            y=0;j=i;left=w
            while left>0: y=max(y,sky[j][1]); left-=sky[j][2]-(max(0,x-sky[j][0])); j+=1
            if best is None or (y+h,x)<best[:2]: best=(y+h,x,y,i)
        _,x,y,i=best; pos[k]=(x,y); new=[]
        for a,b,c in sky:
            if a+c<=x or a>=x+w: new.append((a,b,c)); continue
            if a<x: new.append((a,b,x-a))
            if a+c>x+w: new.append((x+w,b,a+c-x-w))
        new.append((x,y+h,w)); new.sort(); m=[new[0]]
        for a,b,c in new[1:]:
            if m[-1][1]==b: m[-1]=(m[-1][0],b,m[-1][2]+c)
            else: m.append((a,b,c))
        sky=m
    return pos,max(b for _,b,_ in sky)
def webp(im,q,aq=92):
    b=io.BytesIO(); im.save(b,'WEBP',quality=q,alpha_quality=aq,method=6,exact=True); return b.getvalue()
def atlas(n,R,W=2048,q=84,small=.56,qs=80,name=None):
    nm=name or f'c{n}'; it=[(k,sp.W+2*PAD,sp.Hh+2*PAD) for k,(sp,o) in R.items()]; W=max(W,max(w for _,w,_ in it)); pos,H=pack(it,W); H=(H+3)//4*4
    rgb=np.zeros((H,W,3),np.uint8); al=np.zeros((H,W),np.uint8); known=np.zeros((H,W),np.uint8); F={}
    for k,(sp,o) in R.items():
        c,a=sp.out(); x,y=pos[k]; x+=PAD;y+=PAD; c8=(np.clip(c,0,1)*255+.5).astype(np.uint8); a8=(np.clip(a,0,1)*255+.5).astype(np.uint8)
        P=PAD-2; rgb[y-P:y+sp.Hh+P,x-P:x+sp.W+P]=cv2.copyMakeBorder(c8,P,P,P,P,cv2.BORDER_REPLICATE); al[y:y+sp.Hh,x:x+sp.W]=a8
        F[k]=[n,[round(v,2) for v in (sp.box[0],sp.box[1],sp.W/sp.S,sp.Hh/sp.S)],[x,y,x+sp.W,y+sp.Hh]]
    im=Image.fromarray(np.dstack([rgb,al]),'RGBA'); L=webp(im,q); open(f'{OUT}/{nm}-l.webp','wb').write(L)
    # bản nhỏ: thu theo màu đã nhân alpha để mép sạch
    sw,shh=int(W*small)//4*4,int(H*small)//4*4; a=al.astype(np.float32)/255; pm=cv2.resize(rgb.astype(np.float32)*a[...,None],(sw,shh),interpolation=cv2.INTER_AREA); aa=cv2.resize(a,(sw,shh),interpolation=cv2.INTER_AREA); pl=cv2.resize(rgb,(sw,shh),interpolation=cv2.INTER_AREA).astype(np.float32); s=np.where(aa[...,None]>.02,pm/np.maximum(aa[...,None],.02),pl); ims=Image.fromarray(np.dstack([np.clip(s+.5,0,255).astype(np.uint8),(aa*255+.5).astype(np.uint8)]),'RGBA'); S_=webp(ims,qs); open(f'{OUT}/{nm}-s.webp','wb').write(S_)
    im.save(f'/tmp/{nm}.png',compress_level=1); print(f'{nm}: {W}x{H}, lon {len(L)//1024} KB, nho {len(S_)//1024} KB, {len(R)} hinh'); return {'F':F,'W':W,'H':H}
def tile(nm,im,q=82,small=.6,qs=76):
    """vân lặp (tường, sàn): ảnh màu 0..1"""
    a=(np.clip(im,0,1)*255+.5).astype(np.uint8); I=Image.fromarray(a); L=webp(I,q); open(f'{OUT}/{nm}-l.webp','wb').write(L); h,w=a.shape[:2]; s=cv2.resize(a,(int(w*small)//4*4,int(h*small)//4*4),interpolation=cv2.INTER_AREA); S_=webp(Image.fromarray(s),qs); open(f'{OUT}/{nm}-s.webp','wb').write(S_); print(f'{nm}: {w}x{h}, lon {len(L)//1024} KB, nho {len(S_)//1024} KB')
