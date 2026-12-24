"""Lá chuối thật cho giỏ 3D: đúng dáng lá đang có (760x330), thêm gân, độ bóng, vết xé và bóng đổ"""
import numpy as np, cv2
S=2.0; MX,MY=60,60; W,H=int((760+2*MX)*S),int((330+2*MY)*S)
def bez(a,b,c,d,n=1500):
    t=np.linspace(0,1,n)[:,None]; a,b,c,d=map(np.float64,(a,b,c,d)); return (1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d
TOP=bez((-370,10),(-250,-112),(250,-128),(372,-12)); BOT=bez((372,-12),(262,96),(-246,118),(-370,10))[::-1]; MID=bez((-370,10),(-160,-6),(180,-12),(372,-12))
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); X=(xx+.5)/S-MX-380; Y=(yy+.5)/S-MY-165; an=np.radians(8); x=X*np.cos(an)-Y*np.sin(an); y=X*np.sin(an)+Y*np.cos(an)
f=lambda C:np.interp(x,C[:,0],C[:,1]).astype(np.float32)
yt,yb,ym=f(TOP),f(BOT),f(MID); r=np.random.default_rng(8)
def noise(w,h,s,seed,oct=3):
    q=np.random.default_rng(seed); o=np.zeros((h,w),np.float32); a=1.;t=0
    for i in range(oct):
        k=s/2**i; g=q.standard_normal((int(h/k)+3,int(w/k)+3)).astype(np.float32); o+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC); t+=a; a*=.55
    return o/t
up=y<ym; v=np.where(up,(ym-y)/np.maximum(ym-yt,1e-3),(y-ym)/np.maximum(yb-ym,1e-3)); inside=(x>-369)&(x<371)
edge=np.where(up,y-yt,yb-y)   # khoảng tới mép (dọc)
nz=noise(W,H,240,3); n2=noise(W,H,60,4)
off=(16*v+24*v*v)*(1+.10*nz); ph=x-off+3.2*nz
# vết xé dọc gân
cut=np.zeros((H,W),np.float32)
for side,x0,dep,w in ((1,-196,.46,2.6),(1,44,.62,3.4),(1,212,.40,2.4),(0,-92,.50,3.0),(0,150,.58,3.2),(0,-262,.34,2.2)):
    m=(up if side else ~up); d=np.abs(ph-x0)/(w*np.clip((v-(1-dep))/dep,0,1)+1e-3); cut=np.maximum(cut,np.clip(1.25-d,0,1)*(v>1-dep)*m)
al=np.clip(edge*S*.9+.5,0,1)*inside*(1-np.clip(cut,0,1)); al=cv2.GaussianBlur(al.astype(np.float32),(0,0),.55)
# độ cao: gân bên, sọc mảnh, múi gấp
P=22.; k=ph/P; fr=k-np.floor(k); idx=np.floor(k).astype(int)%97; amp=r.uniform(.6,1.25,97)[idx].astype(np.float32)
gan=np.exp(-((fr-.5)/.045)**2)*amp; fine=np.sin(ph*2*np.pi/2.55+2.4*n2)*.5+.35*np.sin(ph*2*np.pi/1.55+1.7*nz)
mui=np.cos((fr-.5)*2*np.pi)*.5; big=nz*9+4*np.sin(x/61+1.3)*v
Hh=big+mui*1.35*np.clip(v*3,0,1)-gan*.95*np.clip(1-v*.55,0,1)+fine*.16*np.clip(v*5,0,1)
wm=np.interp(x,[-370,0,372],[7.2,5.6,2.0]).astype(np.float32); dm=(y-ym)/wm; rib=np.clip(1-dm*dm,0,1); Hh=Hh*(1-np.clip(rib*3,0,1))+np.sqrt(rib)*wm*1.05
Hh-=2.6*np.exp(-(np.abs(y-ym)-wm)**2/18)*(np.abs(dm)>1); Hh+=-3.2*np.clip(1-edge/9,0,1)**2
gx=cv2.Sobel(Hh.astype(np.float32),cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(Hh.astype(np.float32),cv2.CV_32F,0,1,ksize=3)/8*S
N=np.stack([-gx*.72,-gy*.72,np.ones_like(gx)],-1); N/=np.linalg.norm(N,axis=-1,keepdims=True)
L=np.float32([-.46,-.62,.64]); L/=np.linalg.norm(L); nl=np.clip(N@L,0,1); Hv=L+np.float32([0,.36,.93]); Hv/=np.linalg.norm(Hv); nh=np.clip(N@Hv,0,1)
lin=lambda h:(np.float32([int(h[i:i+2],16) for i in (1,3,5)])/255)**2.2
t=np.clip(.40*v+.16*n2+.12*nz+.24,0,1)[...,None]; c=lin('#5C9A3E')*(1-t)+lin('#1F5A2C')*t; c=c*(1+.10*fine*np.clip(v*4,0,1)+.08*n2)[...,None]
c=c*(1-np.clip(gan*.55,0,1)[...,None])+lin('#8FBF63')*(np.clip(gan*.55,0,1)[...,None])
ce=np.clip(1-edge/5.5,0,1)[...,None]; c=c*(1-.55*ce)+lin('#A9A24A')*.55*ce
cr=np.clip(rib*2.2,0,1)[...,None]; c=c*(1-cr)+lin('#C2D98B')*cr
light=(.30+.92*nl)[...,None]*np.float32([1.05,1.0,.90]); o=c*light
gloss=(np.power(nh,16)*.17+np.power(nh,70)*.22)*(1-.35*cr[...,0])*(.55+.45*np.clip(1-((x+90)/250)**2,0,1)); o+=gloss[...,None]*np.float32([1.,.98,.86])
o*=(1-.30*np.exp(-((x-10)/210)**2-((y-20)/64)**2))[...,None]   # vùng tối dưới chân giỏ
rgb=np.clip(o,0,1)**(1/2.2)
sh=cv2.warpAffine(al,np.float32([[1,0,7*S],[0,1,11*S]]),(W,H)); s1=cv2.GaussianBlur(sh,(0,0),5*S)*.50; s2=cv2.GaussianBlur(sh,(0,0),16*S)*.26; s=1-(1-s1)*(1-s2)
A=al+s*(1-al); col=(rgb*al[...,None]+np.float32([.16,.07,.02])*(s*(1-al))[...,None])/np.maximum(A,1e-4)[...,None]
out=np.dstack([np.clip(col,0,1)[...,::-1],A]); out=(out*255+.5).astype(np.uint8)
from PIL import Image
im=Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGRA2RGBA)); D='/home/claude/mui/out/them/'; im.save(D+'la-l.webp',quality=80,method=6,alpha_quality=88); im.resize((W*5//8,H*5//8),Image.LANCZOS).save(D+'la-s.webp',quality=78,method=6,alpha_quality=85)
import os; print(im.size,[os.path.getsize(D+f)//1024 for f in ('la-l.webp','la-s.webp')]); bg=Image.new('RGB',im.size,(226,200,154)); bg.paste(im,mask=im.split()[3]); bg.resize((1320,675),Image.LANCZOS).save('/tmp/la.jpg',quality=88)
