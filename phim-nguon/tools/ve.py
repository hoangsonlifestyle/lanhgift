"""Các mẫu vẽ thủ công dùng lại nhiều lần: lá, cỏ, quất, hoa mai, nan tre..."""
from giay import *
def mixc(a,b,t): return srgb(a)*(1-t)+srgb(b)*t
def leafpts(L,W,bend=0.,n=12,tip=1.25):
    """lá nhọn hai đầu dọc trục x, gốc ở 0"""
    up=[];dn=[]
    for i in range(n+1):
        t=i/n; w=W*math.sin(math.pi*t**(.78))**tip; y=bend*math.sin(math.pi*t)
        up.append((L*t,y-w/2)); dn.append((L*t,y+w/2))
    return up,dn,[(L*i/n,bend*math.sin(math.pi*i/n)) for i in range(n+1)]
def xf(pts,x,y,r,s=1.):
    c,k=math.cos(r)*s,math.sin(r)*s; return [(x+px*c-py*k,y+px*k+py*c) for px,py in pts]
def leaf(sp,x,y,r,L,W,col,bend=0.,t=.9,fold=.13,rib=True,sh=None,edge=.45):
    """một chiếc lá giấy: hai nửa gập theo gân, nửa hứng sáng nhạt hơn"""
    up,dn,mid=leafpts(L,W,bend); full=up+dn[::-1]; m,rc=sp.poly(xf(full,x,y,r))
    if m is None: return
    col=srgb(col); hu=xf(up+mid[::-1],x,y,r); P=np.float32([sp.px(*p) for p in hu]); h=np.zeros(m.shape,np.uint8); cv2.fillPoly(h,[np.int32((P-[rc[0],rc[1]])*16)],255,cv2.LINE_AA,4); h=h.astype(np.float32)/255
    ny=(-math.sin(r-math.pi/2)*0+math.cos(r+math.pi/2)*sp.L[0]+math.sin(r+math.pi/2)*sp.L[1]) # nửa trên quay về phía sáng?
    k=fold*.8*(1 if ny>0 else -1); f=1+blur(k*h-k*(1-h)*.7,.5*sp.S)
    c=col[None,None]*f[...,None]
    if rib:
        P2=np.int32((np.float32([sp.px(*p) for p in xf(mid,x,y,r)])-[rc[0],rc[1]])*16); g=np.zeros(m.shape,np.uint8); cv2.polylines(g,[P2],False,255,max(1,int(round(.7*sp.S))),cv2.LINE_AA,4); c=c*(1-.10*blur(g.astype(np.float32)/255,.35*sp.S)[...,None])
    sp.sheet(m,c,rc,t=t,curl=0,edge=edge,sh=sh,mott=.04)
def tan(sp,cx,cy,R,n,pal,L=(24,34),W=(10,14),seed=0,sq=.92,light=(-.55,-.84),dens=1.,jit=.35):
    """một cụm tán lá: xếp lá từ ngoài/dưới (tối) vào trong/trên (sáng)"""
    r=np.random.default_rng(seed); items=[]
    base=srgb(pal[0]); m,rc=sp.poly([(cx+R*.8*math.cos(a),cy+R*.8*sq*math.sin(a)) for a in np.linspace(0,2*math.pi,40,endpoint=False)],pad=14); sp.sheet(m,base*.92,rc,t=1.2,curl=0,edge=0)
    for ring in range(3):
        k=int(n*(.5,.32,.18)[ring]); rr=(1.0,.74,.42)[ring]
        for i in range(k):
            a=2*math.pi*(i+r.random()*.8)/k; q=R*rr*(1 if ring==0 else .55+.45*math.sqrt(r.random()))*(.9+.16*r.random()); x,y=cx+q*.78*math.cos(a),cy+q*.78*sq*math.sin(a)
            ang=a+r.normal(0,jit)+.25*math.sin(a); lit=(math.cos(a)*light[0]+math.sin(a)*light[1])*q/R
            items.append((ring*10+lit*3+r.random()*2,x,y,ang,r.uniform(*L)*(1-.12*ring),r.uniform(*W),lit,ring))
    items.sort()
    for _,x,y,ang,l,w,lit,ring in items:
        t=np.clip(.36+.42*lit+.12*ring+r.normal(0,.10),0,1); n_=len(pal)-1; j=min(n_-1,int(t*n_)); c=mixc(pal[j],pal[j+1],t*n_-j)
        leaf(sp,x,y,ang,l,w,c,bend=r.normal(0,l*.05),t=.85,fold=.10+.05*r.random())
def quat(sp,x,y,R,kind='chin',stem=True,seed=0,leafy=False,gloss=1.,pores=1.):
    """trái quất dựng khối cầu thật: lỗ tinh dầu, ánh bóng, cuống"""
    S=sp.S; a=sp.px(x,y); rp=R*S; rc=sp.roi(a[0]-rp,a[1]-rp*1.02,a[0]+rp,a[1]+rp*1.02,int(6+R*.5*S)); w,h=rc[2]-rc[0],rc[3]-rc[1]
    if w<=2 or h<=2: return
    Y,X=np.mgrid[0:h,0:w].astype(np.float32); nx=(X+.5+rc[0]-a[0])/rp; ny=(Y+.5+rc[1]-a[1])/(rp*.985); r2=nx*nx+ny*ny; d=np.sqrt(r2); m=np.clip((1-d)*rp+.5,0,1); nz=np.sqrt(np.clip(1-r2,0,1))
    r=np.random.default_rng(seed+11); n=int(max(8,R*3.2)); 
    # lỗ tinh dầu trên vỏ: chấm lõm nhỏ, thưa dần ở mép theo phối cảnh cầu
    pn=np.zeros((h,w),np.float32)
    if pores and R*S>14:
        cnt=int(150*pores*min(1.6,(R*S/70))); 
        for _ in range(cnt):
            z=r.random(); th=r.random()*2*math.pi; q=math.sqrt(1-z*z); px_,py_=q*math.cos(th)*rp+a[0]-rc[0],q*math.sin(th)*rp+a[1]-rc[1]; cv2.circle(pn,(int(px_*16),int(py_*16)),int(max(.55,rp*.013*(.6+.7*z)*r.uniform(.6,1.3))*16),float(.6+.5*r.random()),-1,cv2.LINE_AA,4)
        pn=blur(pn,max(.9,rp*.014))
    bx=cv2.Sobel(pn,cv2.CV_32F,1,0,ksize=3)*.05; by=cv2.Sobel(pn,cv2.CV_32F,0,1,ksize=3)*.05
    lum=tilecrop(FINE,h,w,int(r.integers(1024)),int(r.integers(1024)))*.03+tilecrop(MOT,h,w,int(r.integers(1024)),int(r.integers(1024)))*.07
    Nx,Ny=nx+bx+lum*.10,ny+by+lum*.10; l=np.float32([-sp.L[0]*.62,-sp.L[1]*.62,.0]); l[2]=math.sqrt(max(0,1-l[0]**2-l[1]**2)); ndl=np.clip(Nx*l[0]+Ny*l[1]+nz*l[2],-1,1)
    wrap=np.clip((ndl+.62)/1.62,0,1); 
    c0,c1,c2,c3={'chin':('#E4781E','#F38E2C','#FBA440','#FFBE66'),'xanh':('#7C9A3A','#9DB84A','#BACD62','#DCE58E'),'hong':('#DB6A1C','#EE812A','#F8993E','#FFB862')}[kind]
    t=wrap[...,None]; col=np.where(t<.45,srgb(c0)+(srgb(c1)-srgb(c0))*(t/.45),np.where(t<.8,srgb(c1)+(srgb(c2)-srgb(c1))*((t-.45)/.35),srgb(c2)+(srgb(c3)-srgb(c2))*((t-.8)/.2)))
    # ánh xuyên vỏ ở mép tối (màu cam sáng) và phản quang từ dưới
    rim=np.clip(1-nz,0,1)**2.4; col=col+srgb('#FF8A2A' if kind!='xanh' else '#9FC04A')*(rim*np.clip(-ndl+.35,0,1)*.24)[...,None]
    col*=(1-.035*pn[...,None])*(1+lum[...,None]*.4)
    hv=np.float32([l[0],l[1],l[2]+1]); hv/=np.linalg.norm(hv); sp1=np.clip(Nx*hv[0]+Ny*hv[1]+nz*hv[2],0,1); sa=np.clip((sp1**22)*.42*gloss+(sp1**6)*.16*gloss,0,.7)[...,None]; col=col*(1-sa)+np.float32([1,.93,.80])*sa
    sp.sheet(m,np.clip(col,0,1.15),rc,t=min(2.4,.5+R*.045),curl=0,edge=0,mott=0)
    if stem:
        # núm cuống xanh 5 cánh
        q=R*.20; cx,cy=x+R*.04,y-R*.80
        for i in range(5):
            leaf(sp,cx,cy,-math.pi/2+i*2*math.pi/5+.3,q*1.1,q*.62,'#3E6B2A' if kind!='xanh' else '#4F7A30',t=.35,rib=False,fold=.08)
        m,rc=sp.draw(lambda c:(c.arc(cx,cy,q*.30,0,7),c.fill()),(cx-q,cy-q,cx+q,cy+q)); sp.sheet(m,srgb('#8A7A3E'),rc,t=.4,curl=0)
def co(sp,x,y,n,H,W,pal,seed=0,spread=.5,w0=3.2):
    """bụi cỏ: lá cong nhọn"""
    r=np.random.default_rng(seed); its=[]
    for i in range(n):
        bx=x+r.uniform(-W,W); h=H*r.uniform(.55,1.05); ln=(bx-x)/max(W,1)*spread+r.normal(0,.22); its.append((h,bx,ln,r.random()))
    its.sort(reverse=True)
    for h,bx,ln,q in its:
        k=10; L=[];R_=[]
        for j in range(k+1):
            t=j/k; cx=bx+h*ln*t*t; cy=y-h*t*(1-.12*abs(ln)*t); w=w0*(1-t)**.8*.5+.12; L.append((cx-w,cy)); R_.append((cx+w,cy))
        m,rc=sp.poly(L+R_[::-1]); 
        if m is None: continue
        c=mixc(pal[0],pal[-1],np.clip(q*.8+.2*(1-h/H),0,1)); hh=m.shape[0]; g=np.linspace(1.08,.88,hh,dtype=np.float32)[:,None]; sp.sheet(m,(c[None,None]*g[...,None]*np.ones((1,m.shape[1],1),np.float32)),rc,t=.6,curl=0,edge=.35)
def mai(sp,x,y,R,rot=0.,seed=0,pal=('#F0A326','#FBC232','#FFDB62'),bud=False):
    """hoa mai năm cánh"""
    r=np.random.default_rng(seed)
    if bud:
        for a in (-.5,.5,0): leaf(sp,x,y+R*.4,-math.pi/2+a+rot,R*1.2,R*.75,mixc(pal[1],pal[2],r.random()),t=.6,rib=False,fold=.1)
        leaf(sp,x,y+R*.55,-math.pi/2+rot-.5,R*.6,R*.35,'#5C7A2A',t=.4,rib=False); leaf(sp,x,y+R*.55,-math.pi/2+rot+.5,R*.6,R*.35,'#5C7A2A',t=.4,rib=False); return
    for i in range(5):
        a=rot+i*2*math.pi/5-math.pi/2; pts=[]
        for j in range(26):
            t=j/25*2*math.pi; rx=R*.5*(1+.07*math.sin(3*t+i)); ry=R*.40*(1+.05*math.cos(4*t)); pts.append((R*.54+rx*math.cos(t),ry*math.sin(t)))
        m,rc=sp.poly(xf(pts,x,y,a)); 
        if m is None: continue
        h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); cx,cy=sp.px(x,y); d=np.hypot(X+rc[0]-cx,Y+rc[1]-cy)/(R*sp.S); ang=np.arctan2(Y+rc[1]-cy,X+rc[0]-cx)-a
        t=np.clip(d,0,1)[...,None]; c=srgb(pal[0])*(1-t)+srgb(pal[2])*t; c=c*(1+.035*r.normal())*(1-.03*np.clip(np.cos(ang*26),0,1)*np.clip(1-d,0,1))[...,None]; sp.sheet(m,c,rc,t=.9,curl=.05,cw=3,edge=.4)
    for i in range(11):
        a=r.random()*7; q=R*r.uniform(.16,.34); P=(x+q*math.cos(a),y+q*math.sin(a)); m,rc=sp.draw(lambda c:(c.set_line_width(R*.035),c.move_to(x,y),c.line_to(*P),c.stroke()),(min(x,P[0])-1,min(y,P[1])-1,max(x,P[0])+1,max(y,P[1])+1)); sp.sheet(m,srgb('#F7C23A'),rc,t=.25,curl=0,edge=0)
        m,rc=sp.draw(lambda c:(c.arc(P[0],P[1],R*.055,0,7),c.fill()),(P[0]-3,P[1]-3,P[0]+3,P[1]+3)); sp.sheet(m,srgb('#B5281C'),rc,t=.35,curl=0,edge=.3)
