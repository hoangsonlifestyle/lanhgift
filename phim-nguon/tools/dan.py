"""Đan tre mắt cáo như giỏ thật, và các chi tiết của giỏ quà"""
from ve import *
def kagome(sp,poly,pitch=27.,w=8.2,ox=0.,oy=0.,cols=('#F8E6BC','#E6C78C','#C9A062'),inner=None,warp=None,shade=None):
    """đan tre ba hướng (0, 60, 120 độ), nan đè nan so le. poly: khung thân giỏ theo toạ độ cảnh"""
    m,rc=sp.poly(poly,pad=4); h,wd=m.shape; S=sp.S; Y,X=np.mgrid[0:h,0:wd].astype(np.float32); x=(X+.5+rc[0])/S+sp.box[0]; y=(Y+.5+rc[1])/S+sp.box[1]
    if warp is not None: x,y=warp(x,y)
    x=x-ox;y=y-oy; r=np.random.default_rng(5); H=np.zeros((h,wd),np.float32)-1; C=np.zeros((h,wd,3),np.float32); cov=np.zeros((h,wd),np.float32); cand=[]
    for k in range(3):
        a=math.radians((0,60,120)[k]); ux,uy=math.cos(a),math.sin(a); s=x*ux+y*uy; d=-x*uy+y*ux; q=d/pitch+(.5 if k==0 else .25 if k==1 else .25); i=np.floor(q); t=(q-i-.5)*pitch # khoảng cách tới tim nan
        a_=np.clip((w/2-np.abs(t))*S+.5,0,1); prof=np.sqrt(np.clip(1-(t/(w/2))**2,0,1)); 
        und=np.cos((s/pitch+ (i%2)*.5+k*.333)*2*math.pi)  # lên xuống dọc nan
        z=.55+.30*und+.16*prof; tone=np.sin(i*12.9898+k*78.233)*43758.5453; tone=(tone-np.floor(tone))-.5
        # thớ tre chạy dọc nan
        fib=cv2.remap(FINE,((s*1.1+i*37+k*211)%1024).astype(np.float32),((t*7.5+i*53)%1024).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
        c=srgb(cols[1])[None,None]*(1+.09*tone[...,None]+.05*fib[...,None]); lit=(-sp.L[0]*(-uy)-sp.L[1]*ux)*(t/(w/2)); c=c*(1+.10*np.clip(lit,-1,1)[...,None])
        ek=np.clip((np.abs(t)-(w/2-1.1))/1.1,0,1)*a_; c=c*(1-.10*ek[...,None]); hl=np.clip(1-np.abs(t/(w/2)-(-.35 if lit.mean()>0 else .35))/.35,0,1); c=c+(srgb(cols[0])-c)*(.30*hl*np.clip(und*.5+.5,0,1))[...,None]; c=c*(.90+.10*np.clip(und*.6+.6,0,1))[...,None]
        cand.append((z,a_,c))
    inn=np.broadcast_to(srgb('#8A5A38'),(h,wd,3)).copy() if inner is None else inner(h,wd,x+ox,y+oy,S)
    # xếp nan theo độ cao, đổ bóng nan trên xuống nan dưới
    Z=np.stack([z*(a>.02)-9*(a<=.02) for z,a,_ in cand]); order=np.argsort(Z,axis=0); top=Z.max(0); union=np.clip(np.stack([a for _,a,_ in cand]).max(0),0,1)
    sh=blur(shift(union,sp.L[0]*5*S,sp.L[1]*5*S),3.4*S); inn=inn*(1-.26*sh[...,None]); out=inn
    hmap=np.zeros((h,wd),np.float32)
    for lv in range(3):
        idx=order[lv]
        z=np.take_along_axis(np.stack([c[0] for c in cand]),idx[None],0)[0]; a=np.take_along_axis(np.stack([c[1] for c in cand]),idx[None],0)[0]; col=np.take_along_axis(np.stack([c[2] for c in cand]),idx[None,...,None],0)[0]
        if lv>0:
            aa=a; s1=blur(shift(aa,sp.L[0]*1.4*S,sp.L[1]*1.4*S),1.5*S); out=out*(1-.26*np.clip(s1-aa,0,1)[...,None])
        out=out*(1-a[...,None])+col*a[...,None]
    if shade is not None: out=out*shade(x+ox,y+oy)[...,None]
    sp.sheet(m,np.clip(out,0,1.2),rc,t=1.6,curl=0,edge=0,mott=.03); return m,rc
def rom(col=('#DE5540','#BC3A2A')):
    """giấy rơm đỏ lấp ló sau mắt đan"""
    def f(h,w,x,y,S):
        im=np.zeros((h,w,3),np.uint8); c0=(srgb(col[1])*255*.92); im[:]=c0.astype(np.uint8); r=np.random.default_rng(3)
        for i in range(int(h*w/260)):
            c=srgb(col[0])*(1-r.random()*.22)*255; p=r.random(2)*[w,h]; a=r.random()*6.28; L=r.uniform(8,22)*S/1.8; q=p+[math.cos(a)*L,math.sin(a)*L]; cv2.line(im,tuple(int(v) for v in p),tuple(int(v) for v in q),tuple(float(v) for v in c),max(1,int(1.2*S)),cv2.LINE_AA)
        return im.astype(np.float32)/255
    return f
def quai(sp,fn,w,cols=('#F4DBA6','#DDB878','#BF9558'),n=60,twist=9.,t=2.2):
    """quai bện: các vòng quấn chéo quanh lõi. fn(t)->(x,y)"""
    P=[fn(i/200) for i in range(201)]; L=[0]
    for i in range(200): L.append(L[-1]+math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]))
    def at(s):
        j=min(199,max(0,int(np.searchsorted(L,s)-1))); f=(s-L[j])/max(1e-6,L[j+1]-L[j]); x=P[j][0]+(P[j+1][0]-P[j][0])*f; y=P[j][1]+(P[j+1][1]-P[j][1])*f; a=math.atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0]); return x,y,a
    core=[];b2=[]
    for i in range(121):
        x,y,a=at(L[-1]*i/120); core.append((x-math.sin(a)*w*.62,y+math.cos(a)*w*.62)); b2.append((x+math.sin(a)*w*.62,y-math.cos(a)*w*.62))
    # lõi tròn, trên đó các lạt quấn chéo: tính theo khoảng cách dọc trục cho mịn
    m,rc=sp.poly(core+b2[::-1],pad=6); hh,ww=m.shape; Y,X=np.mgrid[0:hh,0:ww].astype(np.float32); px_=(X+.5+rc[0])/sp.S+sp.box[0]; py_=(Y+.5+rc[1])/sp.S+sp.box[1]
    N=400; pts=np.float32([at(L[-1]*i/(N-1)) for i in range(N)]); bd=np.full((hh,ww),1e9,np.float32); bs=np.zeros((hh,ww),np.float32); bv=np.zeros((hh,ww),np.float32); ba=np.zeros((hh,ww),np.float32)
    for i in range(N):
        x,y,a=pts[i]; dx,dy=px_-x,py_-y; d=dx*dx+dy*dy; k=d<bd; bd[k]=d[k]; bs[k]=L[-1]*i/(N-1)+(dx*math.cos(a)+dy*math.sin(a))[k]; bv[k]=(-dx*math.sin(a)+dy*math.cos(a))[k]; ba[k]=a
    v=np.clip(bv/(w/2),-1,1); q=(bs+v*w*.42)/twist; i_=np.floor(q); f=q-i_; bul=np.sin(f*math.pi); cyl=np.sqrt(np.clip(1-v*v,0,1)); nx,ny=-np.sin(ba)*v,np.cos(ba)*v; nl=np.clip(.52-.62*(nx*sp.L[0]+ny*sp.L[1])*1.0+.10*cyl+.22*(bul-.5),0,1)
    tone=np.sin(i_*12.9898)*43758.5453; tone=tone-np.floor(tone)-.5; fib=tilecrop(FINE,hh,ww,7,3); c=srgb(cols[2])*(1-nl[...,None])+srgb(cols[0])*nl[...,None]; c=c*(.80+.22*bul[...,None]**.6)*(1+.06*tone[...,None])*(1+.03*fib[...,None]); m=np.clip((w/2+.7*bul-np.sqrt(np.minimum(bd,1e8)))*sp.S+.5,0,1)*np.clip(m*4,0,1)
    sp.sheet(m,np.clip(c,0,1.15),rc,t=t,curl=0,edge=.15,mott=.02)
def vanh(sp,x0,x1,y,h,cols=('#F8E6BE','#E2BF84','#BF9558'),step=11.):
    """cạp giỏ quấn lạt chéo"""
    m,rc=sp.draw(lambda c:(c.new_sub_path(),c.arc(x1-h/2,y,h/2,-math.pi/2,math.pi/2),c.arc(x0+h/2,y,h/2,math.pi/2,3*math.pi/2),c.close_path(),c.fill()),(x0,y-h/2,x1,y+h/2)); hh,ww=m.shape
    Y,X=np.mgrid[0:hh,0:ww].astype(np.float32); u=(X+rc[0])/sp.S+sp.box[0]; v=((Y+rc[1])/sp.S+sp.box[1]-y)/(h/2); q=(u+v*h*.34)/step; i=np.floor(q); f=q-i; cyl=np.sqrt(np.clip(1-v*v,0,1)); band=np.sin(f*math.pi)
    tone=np.sin(i*12.9898)*43758.5453; tone=tone-np.floor(tone)-.5; l=np.clip(.34-.62*v+.18*band,0,1); c=srgb(cols[2])*(1-l[...,None])+srgb(cols[0])*l[...,None]; c=c*(.82+.20*band[...,None])*(1+.05*tone[...,None]); fib=tilecrop(FINE,hh,ww,3,9); c*=1+.05*fib[...,None]; sp.sheet(m,np.clip(c,0,1.15),rc,t=2.2,curl=0,edge=.25,mott=.02)
def lanh(sp,x,y,s,col,t=.25,op=1.):
    """chữ Lành từ file logo gốc"""
    p=[q for q in D['sym']['gio'] if any(c.get('u')=='lanh' for c in q['ch'])][0]; q=dict(p); q['m']=[s,0,0,s,x,y]; im,rc=raster(sp,q); sp.sheet(im[...,3],srgb(col),rc,t=t,curl=0,edge=.1,mott=.0,op=op)
def grad(m,rc,sp,c0,c1,axis='y',mid=None):
    h,w=m.shape; t=(np.linspace(0,1,h)[:,None] if axis=='y' else np.linspace(0,1,w)[None])*np.ones((h,w)); t=t.astype(np.float32)[...,None]; return srgb(c0)*(1-t)+srgb(c1)*t
def rect(sp,x,y,w,h,r=0):
    def f(c):
        if r<=0: c.rectangle(x,y,w,h)
        else:
            c.new_sub_path(); c.arc(x+w-r,y+r,r,-math.pi/2,0); c.arc(x+w-r,y+h-r,r,0,math.pi/2); c.arc(x+r,y+h-r,r,math.pi/2,math.pi); c.arc(x+r,y+r,r,math.pi,1.5*math.pi); c.close_path()
        c.fill()
    return sp.draw(f,(x,y,x+w,y+h))
def dai(sp,x,y,w,h,logo=True,fold=True,c0='#D8412E',c1='#BE3023'):
    """đai giấy đỏ trước giỏ"""
    m,rc=rect(sp,x,y,w,h,1.5); hh,ww=m.shape; X=np.linspace(-1,1,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32); Y=np.linspace(0,1,hh,dtype=np.float32)[:,None]*np.ones((1,ww),np.float32); l=np.clip(.62-.30*X-.34*Y,0,1)[...,None]; c=srgb(c1)*(1-l)+srgb(c0)*l
    if fold: c*=(1-.10*np.exp(-((Y-.105)/.022)**2)+.05*np.exp(-((Y-.13)/.024)**2))[...,None]
    c*=(1+.05*np.sin(X*3.1+Y*2.))[...,None]; sp.sheet(m,c,rc,t=1.5,curl=.03,edge=.5)
    if logo: lanh(sp,x+w/2-33*(w/92),y+h*.45,.07*(w/92)*1.0,'#F8EFDC')
