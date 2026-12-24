"""Chặng 5: xưởng đan dưới ngọn đèn"""
from do import *
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L5=(.12,.99)
def cyl(sp,x,y,w,h,cols,vert=True,t=2.4,hl=-.35,seed=0,grain=1.):
    """thân tre, cột tròn: sáng theo mặt trụ"""
    m,rc=rect(sp,x,y,w,h); 
    if m is None: return None,None
    hh,ww=m.shape; u=(np.linspace(-1,1,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32)) if vert else (np.linspace(-1,1,hh,dtype=np.float32)[:,None]*np.ones((1,ww),np.float32)); l=np.clip(1-((u-hl)/1.25)**2,0,1); c=srgb(cols[0])*(1-l[...,None])+srgb(cols[1])*l[...,None]; c+=srgb(cols[2])*(.12*np.exp(-((u-hl)/.26)**2))[...,None]; g=wood(hh,ww,sp.S,90 if vert else 0,np.random.default_rng(seed),fine=2.2,amp=.7*grain); sp.sheet(m,c*g[...,None],rc,t=t,curl=0,edge=.2,mott=.05); return m,rc
def build():
    # cột tre sẫm, sào treo
    sp=reg('cotr',Sp((-20,-70,20,812),1.15,L=L5)); cyl(sp,-12,-80,24,892,('#4C8A64','#6FAE84','#C6E6B4'),seed=1)
    for y in (20,196,372,548,724): m,rc=rect(sp,-14,y,28,9,4); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#5E9C74')*(.92+.18*np.exp(-((X+.35)/.5)**2))[...,None],rc,t=1.6,curl=.1,cw=2)
    W=320; sp=reg('sao',Sp((-40,-12,W+40,12),1.5,L=L5)); cyl(sp,-44,-6.5,W+88,13,('#A67A50','#CFA476','#F3D9A8'),vert=False,seed=2)
    for x in (30,190,350): m,rc=rect(sp,x-4,-7.5,8,15,3); sp.sheet(m,srgb('#B98A5C'),rc,t=1.4,curl=.1,cw=2)
    feather(sp)
    # đèn chụp: nón đèn đan tre, bóng đèn
    sp=reg('den',Sp((406,120,594,236),1.9,L=L5)); m,rc=sp.poly([(462,146),(538,146),(584,214),(416,214)]); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=((X+rc[0])/sp.S+sp.box[0]-500); y=((Y+rc[1])/sp.S+sp.box[1]-146)/68; hw=38+46*np.clip(y,0,1); u=x/hw; rib=.5+.5*np.cos(np.arcsin(np.clip(u,-1,1))*26); ring=.5+.5*np.cos(y*2*math.pi*7); c=srgb('#EDBE62')*(.90+.14*np.exp(-((u+.28)/.5)**2)+.03*ring-.05*rib+.12*np.clip(y,0,1)**3)[...,None]; sp.sheet(m,c,rc,t=2.6,curl=.02,edge=.6)
    m,rc=rect(sp,478,130,44,18,5); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#C2904A')*(.92+.18*np.exp(-((X+.3)/.45)**2))[...,None],rc,t=2,curl=.05,cw=3)
    m,rc=sp.draw(lambda c:(c.save(),c.translate(500,214),c.scale(84,8),c.arc(0,0,1,0,7),c.restore(),c.fill()),(414,204,586,224)); sp.sheet(m,srgb('#FFEFC0'),rc,t=1.2,curl=0,edge=.4)
    # bàn đan
    sp=reg('ba5',Sp((88,708,912,824),1.5,L=L5)); 
    for x in (160,812): plank(sp,x,744,28,70,'#A87C56',ang=90,t=2.4,seed=x)
    plank(sp,188,776,624,12,'#98704C',t=1.6,seed=3); plank(sp,100,738,800,16,'#B08258',t=2.4,seed=5); plank(sp,100,718,800,22,'#CC9C6E',r=4,t=2.8,seed=6,amp=1.3)
    # bó nan tre và cuộn lạt
    sp=reg('bn5',Sp((38,330,236,734),1.5,L=L5)); a=math.radians(-11); r=np.random.default_rng(4)
    for i,(x,y,h) in enumerate(((118,360,360),(132,340,380),(146,372,348),(160,350,370),(174,380,340),(125,366,354),(153,346,374),(168,362,358))):
        q=lambda px_,py_:(150+(px_-150)*math.cos(a)-(py_-720)*math.sin(a),720+(px_-150)*math.sin(a)+(py_-720)*math.cos(a)); P=[q(x,y),q(x+9.5,y-3),q(x+9.5,y+h),q(x,y+h)]; m,rc=sp.poly(P); hh,ww=m.shape; sp.sheet(m,srgb(('#EBCD96','#F4DEAE','#E8C890')[i%3])*wood(hh,ww,sp.S,79,r,fine=2,amp=.9)[...,None],rc,t=1.3,curl=.05,cw=2,edge=.6)
    for i,y in enumerate((712,706,700,694,688)): quai(sp,lambda t,y=y:(176+46*math.cos(2*math.pi*t),y+11*math.sin(2*math.pi*t)),4.6,twist=16,t=1.)
    # nan đứng và nan đang luồn
    sp=reg('sk',Sp((-8,-182,8,6),1.7,L=L5)); m,rc=rect(sp,-4,-176,8,178,2); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#F4DEAE')*(1.01-.08*X)[...,None]*wood(h,w,sp.S,90,r,fine=2,amp=.8)[...,None],rc,t=1.2,curl=.04,cw=2,edge=.6)
    sp=reg('wv5',Sp((336,-16,664,16),1.7,L=L5))
    for i,(dy,c) in enumerate(((5,'#E8C890'),(-1,'#F8E8C0'),(-7,'#F0D6A2'))): 
        P=[(344+312*t,dy+3.4*math.sin(t*2*math.pi*5+i*math.pi)) for t in np.linspace(0,1,80)]; m,rc=sp.poly([(x,y-3.2) for x,y in P]+[(x,y+3.2) for x,y in P[::-1]]); sp.sheet(m,srgb(c),rc,t=1.2,curl=.06,cw=2,edge=.6)
    return R
def tiles(tile):
    # cót ép nhuộm xanh: đan lóng đôi
    S=2.25; N=12; p=13.; W=N*p; sp=Sp((0,0,W,W),S,L=(.3,.95)); n=sp.W; Y,X=np.mgrid[0:n,0:n].astype(np.float32); x=(X+.5)/S; y=(Y+.5)/S; i=np.floor(x/p); j=np.floor(y/p); over=((i+j)%4)<2
    fx=(x/p-i-.5)*2; fy=(y/p-j-.5)*2; r=np.random.default_rng(6); tv=r.normal(0,.07,(N,)).astype(np.float32); th=r.normal(0,.07,(N,)).astype(np.float32)
    def st(c,u,v,tone,ph): # u: ngang nan, v: dọc nan
        fib=cv2.remap(FINE,((v*0+ph[1]*3.1)%1024).astype(np.float32),((u*36+ph[0]*61)%1024).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP); return srgb(c)*((1.0-.10*u*u)*(1+tone*.42)*(1+.03*fib))[...,None]
    V=st('#4D8D6A',fx,y,tv[i.astype(int)%N],(i,y)); H_=st('#488763',fy,x,th[j.astype(int)%N],(j+50,x)); c=np.where(over[...,None],V,H_)
    # mép nan trên đổ bóng xuống nan dưới
    k=np.where(over,1-.115*np.exp(-((1-np.abs(fx))/.20)),1-.115*np.exp(-((1-np.abs(fy))/.20))); lon=np.where(over,((y/p+ (i%4)*0)%2),((x/p)%2)); c=c*k[...,None]; sp.C[:]=c; tile('nan',sp.C,q=78)
    # sàn ván
    S=2.0; W=300; sp=Sp((0,0,W,W),S,L=(.2,.98),sh=.40,tint=(.42,.40,.30)); sp.C[:]=srgb('#7E8466'); sp.A[:]=1; r=np.random.default_rng(8)
    for q in range(5):
        m,rc=rect(sp,q*60+1,-10,58,W+20); h,w=m.shape; Y=np.arange(h)[:,None]/h*2*math.pi; X=np.linspace(-1,1,w)[None]; g=np.zeros((h,w),np.float32)
        for k in range(1,6): g+=np.float32(np.sin(X*(6+k*4)+1.1*np.sin(Y*k+q)+q*1.7+k)*(.5/k))
        c=mixc('#A5A67E','#949C78',r.random())*(1+.05*g)[...,None]; sp.sheet(m,c,rc,t=1.4,curl=.04,cw=3,edge=.4,mott=0)
    lien(sp.C); tile('van',sp.C,q=74)
