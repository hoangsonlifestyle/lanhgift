"""Đồ vật: gỗ, đồng, thuỷ tinh, gạch, ngói, mứt"""
from dan import *
def hammered(h,w,S,seed=0,size=9.,depth=1.):
    """mặt đồng gò tay: vết lõm nhỏ, trả về độ nghiêng gx, gy"""
    r=np.random.default_rng(seed); st=size*S; H=np.zeros((h,w),np.float32); n=int(h*w/(st*st)*2.6)+4
    for _ in range(n):
        x,y=r.random()*w,r.random()*h; q=st*r.uniform(.55,1.0); x0,x1,y0,y1=int(max(0,x-q)),int(min(w,x+q+1)),int(max(0,y-q)),int(min(h,y+q+1))
        if x1<=x0 or y1<=y0: continue
        Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32); d=((X-x)**2+(Y-y)**2)/(q*q); H[y0:y1,x0:x1]=np.minimum(H[y0:y1,x0:x1],-(1-np.clip(d,0,1))*r.uniform(.5,1))
    H=blur(H,S*1.5); depth=depth*.55; return cv2.Sobel(H,cv2.CV_32F,1,0,ksize=3)*depth*S*.6,cv2.Sobel(H,cv2.CV_32F,0,1,ksize=3)*depth*S*.6
def env(u,bands,base):
    """phản chiếu theo chiều ngang: danh sách (vị trí, rộng, màu, mạnh)"""
    c=np.broadcast_to(np.float32(base),u.shape+(3,)).copy()
    for p,wd,col,a in bands: c+=srgb(col)*(a*.62*np.exp(-((u-p)/(wd*1.35))**2))[...,None]
    return c
def plank(sp,x,y,w,h,col,ang=0,r=0,t=2.,seed=0,c2=None,edge=.5,amp=1.):
    m,rc=rect(sp,x,y,w,h,r); 
    if m is None: return
    hh,ww=m.shape; c=grad(m,rc,sp,col,c2 or (srgb(col)*.90)); g=wood(hh,ww,sp.S,ang,np.random.default_rng(seed),amp=1.5*amp); g2=wood(hh,ww,sp.S,ang,np.random.default_rng(seed+9),fine=2.4,amp=.8*amp); sp.sheet(m,c*(g*g2)[...,None],rc,t=t,curl=.05,cw=3,edge=edge,mott=.04)
def jar(sp,x,y,w,h,fill,jam,lid='#B5281C',label=True,txt=None,seed=0):
    """hũ thuỷ tinh đựng mứt, nắp đỏ, nhãn giấy"""
    m,rc=rect(sp,x,y,w,h,10); hh,ww=m.shape; X=np.linspace(0,1,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32); Y=((np.arange(hh)+rc[1])/sp.S+sp.box[1]-y).astype(np.float32)[:,None]*np.ones((1,ww),np.float32); cy=np.clip(np.sin(X*math.pi),0,1)
    gl=srgb('#FFF6E4')*(.84+.16*cy)[...,None]; r=np.random.default_rng(seed); lv=fill+2.2*np.sin(X*7+seed); k=np.clip((Y-lv)*sp.S*.6+.5,0,1)[...,None]; n=tilecrop(MOT,hh,ww,int(r.integers(900)),int(r.integers(900))); jc=srgb(jam)*(.78+.34*cy+.08*n)[...,None]; jc+=srgb('#FFC46A')*(.22*np.exp(-((X-.72)/.20)**2)*np.clip((Y-lv)/20,0,1))[...,None]
    c=gl*(1-k)+jc*k; c+=(.34*np.exp(-((np.abs(Y-lv))/1.4)**2)*cy)[...,None]*srgb('#FFE7B0'); c+=(.34*np.exp(-((X-.18)/.07)**2)+.10*np.exp(-((X-.86)/.05)**2))[...,None]*np.clip((Y-6)/8,0,1)[...,None]*np.clip((h-4-Y)/8,0,1)[...,None]; sp.sheet(m,np.clip(c,0,1.2),rc,t=1.8,curl=0,edge=.35,mott=0)
    if fill<h*.95:
        for i in range(7): qx,qy,q=x+w*r.uniform(.2,.8),y+r.uniform(fill+10,h-8),r.uniform(2.4,5); mm_,rr=sp.draw(lambda c:(c.arc(qx,qy,q,0,7),c.fill()),(qx-q,qy-q,qx+q,qy+q)); sp.spray(srgb('#FFD07A'),blur(mm_,1.2)*.35,rr)
    if label:
        lw,lh=w*.64,h*.24; m,rc=rect(sp,x+(w-lw)/2,y+h*.54,lw,lh,2.5); hh,ww=m.shape; X=np.linspace(0,1,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32); sp.sheet(m,srgb('#FBF3E2')*(.90+.10*np.sin(X*math.pi))[...,None],rc,t=.7,curl=0,edge=.4); lanh(sp,x+w/2-lw*.30,y+h*.54+lh*.20,lw*.60/940,'#B5281C',t=.1)
    m,rc=rect(sp,x-3,y-12,w+6,17,4.5); hh,ww=m.shape; X=np.linspace(0,1,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32); rib=.5+.5*np.cos(X*ww/sp.S*2.2); sp.sheet(m,srgb(lid)*(.86+.26*np.sin(X*math.pi)+.05*rib+.16*np.exp(-((X-.24)/.11)**2))[...,None],rc,t=1.8,curl=.05,cw=3,edge=.5)
def mut(sp,x,y,R_,seed=0):
    """lát quất sên đường: trong, bóng, viền sánh"""
    r=np.random.default_rng(seed); S=sp.S; P=[]
    for i in range(140):
        a=i/140*2*math.pi; q=R_*(1+.055*math.cos(8*a+.4)+.02*math.sin(3*a+seed)); P.append((x+q*math.cos(a),y+q*.97*math.sin(a)))
    m,rc=sp.poly(P,pad=12); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); cx,cy=sp.px(x,y); dx=(X+rc[0]-cx)/(R_*S); dy=(Y+rc[1]-cy)/(R_*S*.97); d=np.hypot(dx,dy); a=np.arctan2(dy,dx)
    seg_=np.abs(((a/(2*math.pi)*9+.13*math.sin(seed))%1)-.5)*2; web=np.clip((seg_-.80)/.16,0,1)*np.clip((d-.20)/.1,0,1)*np.clip((.86-d)/.05,0,1); rind=np.clip((d-.83)/.05,0,1); core=np.clip((.20-d)/.05,0,1); n=cv2.remap(FINE,((d*150+seed*31)%1024).astype(np.float32),((a*46)%1024).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
    pulp=srgb('#F7A02E')*(1-.14*d[...,None])+srgb('#FFC24A')*(.34*np.clip(1-d*1.1,0,1))[...,None]; pulp=pulp*(1+.07*n[...,None]); c=pulp; c=c*(1-web[...,None]*.85)+srgb('#FFD88A')*(web*.85)[...,None]; c=c*(1-core[...,None]*.8)+srgb('#FFDFA0')*(core*.8)[...,None]; c=c*(1-rind[...,None])+(srgb('#EC8420')*(1+.05*n)[...,None])*rind[...,None]; mid=np.exp(-((d-.84)/.028)**2); c+=srgb('#FFE0A0')*(mid*.42)[...,None]
    # độ phồng và ánh si-rô
    hgt=(1-np.clip(d,0,1)**5)*1.0-.18*web+.10*n+.25*tilecrop(MOT,h,w,seed*77%900,seed*39%900); hgt=blur(hgt,1.1*S); gx=cv2.Sobel(hgt,cv2.CV_32F,1,0,ksize=3)*R_*S*.10; gy=cv2.Sobel(hgt,cv2.CV_32F,0,1,ksize=3)*R_*S*.10; nl=np.clip(gx*sp.L[0]+gy*sp.L[1],-1,1); c*=(1.03+.11*nl)[...,None]; hx,hy=-sp.L[0]*.42,-sp.L[1]*.42; sp1=blur(np.exp(-(((-gx*.6-hx)**2+(-gy*.6-hy)**2)/.05)),.8*S); c+=np.float32([1,.95,.82])*(sp1*.30)[...,None]
    sp.sheet(m,np.clip(c,0,1.25),rc,t=2.0,curl=0,edge=.25,mott=0)
    for i in range(26):
        q=R_*r.random()**.6*.92; t=r.random()*6.28; k=r.uniform(.5,1.25); px_,py_=x+q*math.cos(t),y+q*.97*math.sin(t); mm_,rr=sp.poly([(px_+k*math.cos(b),py_+k*math.sin(b)) for b in np.linspace(t,t+6.28,5)[:4]]); sp.sheet(mm_,srgb('#FFFDF4'),rr,t=.4,curl=0,edge=0,mott=0,op=.85)
def scales(sp,x0,x1,y0,rows,w=40,h=22,col='#8E3A22',seed=0,PW=None):
    """ngói vảy: hàng dưới trước, hàng trên đè"""
    r=np.random.default_rng(seed)
    for j in range(rows-1,-1,-1):
        y=y0+j*h; k0=int((x0)//w)-1; k1=int(x1//w)+2
        for i in range(k0,k1):
            x=i*w+(w/2 if j%2 else 0); q=(i%int(round(PW/w)) if PW else i); rr_=np.random.default_rng(seed*1000+j*97+int(q)); c=srgb(col)*(1+float(np.clip(rr_.normal(),-1.4,1.4))*.045)*np.float32([1,1+rr_.normal()*.025,1+rr_.normal()*.02]); 
            m,rc=sp.draw(lambda c_:(c_.move_to(x+1,y-h*.6),c_.line_to(x+w-1,y-h*.6),c_.line_to(x+w-1,y+h*.55),c_.curve_to(x+w-1,y+h*1.35,x+1,y+h*1.35,x+1,y+h*.55),c_.close_path(),c_.fill()),(x,y-h,x+w,y+h*1.4))
            if m is None: continue
            hh,ww=m.shape; Y=np.linspace(0,1,hh,dtype=np.float32)[:,None]*np.ones((1,ww),np.float32); X=np.linspace(-1,1,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32); sp.sheet(m,c*(.94+.14*Y-.05*X*X)[...,None],rc,t=1.6,curl=.03,edge=.5,mott=.06)
def feather(sp,w=36):
    """làm mềm mép trái để ốp liền dải"""
    n=int(w*sp.S); a=np.ones(sp.W,np.float32); a[:n]=ss_(np.linspace(0,1,n,dtype=np.float32)); sp.A*=a[None]; sp.C*=a[None,:,None]
def ss_(t): return t*t*(3-2*t)

def lien(C,k=5,b=40):
    """khử vệt nối trên dưới của ô vân lặp: bỏ mép sáng, hoà dần hai đầu"""
    C[:k]=C[k:k+1]; C[-k:]=C[-k-1:-k]; a=C[0].copy(); z=C[-1].copy(); m=(a+z)/2; w=np.linspace(1,0,b)[:,None,None]**2
    C[:b]+=w*(m-a)[None]; C[-b:]+=w[::-1]*(m-z)[None]
