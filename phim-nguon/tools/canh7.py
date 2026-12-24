"""Chặng 7: trước cửa nhà chiều ba mươi"""
from do import *
from canh1 import tan2, TREE
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L7=(-.35,.94)
def build():
    r=np.random.default_rng(17)
    # mái nhà
    sp=reg('mn7',Sp((594,276,996,346),1.6,L=L7)); P=[(616,332),(974,332),(950,290),(640,290)]; m,rc=sp.poly(P); sc=Sp((594,276,996,346),1.6,L=L7); sc.C[:]=srgb('#3E160C'); sc.A[:]=1; scales(sc,600,990,294,4,w=30,h=13,col='#8E3A22',seed=21); x0,y0,x1,y1=rc; sp.sheet(m,sc.C[y0:y1,x0:x1],rc,t=2.4,curl=.02); plank(sp,632,282,326,11,'#5E2A16',r=4,t=2.4,seed=2); plank(sp,606,329,378,10,'#5A2814',r=3,t=2.6,seed=3)
    for s in (1,-1): X_=lambda x:795+s*(x-795); m,rc=sp.poly([(X_(640),292),(X_(622),288),(X_(612),276),(X_(626),282),(X_(644),284)]); sp.sheet(m,srgb('#6E2A14'),rc,t=1.6,curl=.08,cw=3)
    # khuôn cửa và hai cánh mở (lòng cửa để trống cho ánh đèn)
    sp=reg('kc7',Sp((640,322,952,830),1.5,L=L7))
    for x,y,w,h,a in ((650,330,24,482,90),(916,330,24,482,90),(650,330,290,24,0)): plank(sp,x,y,w,h,'#6E3420',ang=a,r=2,t=3,seed=int(x+w))
    for s in (1,-1):
        X_=lambda x:795+s*(x-795); xs=sorted((X_(672),X_(736))); m,rc=sp.poly([(X_(673),354),(X_(738),366),(X_(738),800),(X_(673),810)]); hh,ww=m.shape; g=np.linspace(1.12,.72,ww,dtype=np.float32)[None]*np.ones((hh,1),np.float32); g=g if s>0 else g[:,::-1]; sp.sheet(m,srgb('#8A4426')*(wood(hh,ww,sp.S,90,r,amp=1.3)*g)[...,None],rc,t=2.4,curl=.03)
        for y,h_ in ((392,150),(566,200)): P=[(X_(684),y+2),(X_(728),y+7),(X_(728),y+h_-5),(X_(684),y+h_)]; m,rc=sp.poly(P); sp.sheet(m,srgb('#5E2A16')*wood(*m.shape,sp.S,90,r)[...,None],rc,t=0,curl=0,edge=0); g=blur(1-m,4*sp.S); sp.C[rc[1]:rc[3],rc[0]:rc[2]]*=(1-.45*g*m)[...,None]
        m,rc=sp.draw(lambda c:(c.arc(X_(727),590,6.5,0,7),c.fill()),(X_(727)-8,582,X_(727)+8,598)); sp.sheet(m,srgb('#F0B542'),rc,t=1.8,curl=.16,cw=3,edge=.9)
    plank(sp,642,806,306,17,'#4A2212',r=2,t=3,seed=9)
    ps=prims(sym='caudoi'); sp=reg('cd7',Sp(bounds(ps,pad=6),1.5,L=L7)); place(sp,[p for p in ps if p['t']=='rect'],rule=lambda p,i:{'t':1.6 if i==0 else .3,'curl':.03}); 
    for i in range(4): mai(sp,0,38+i*76,17,rot=i*.6,seed=50+i)
    sp=reg('ph7',Sp((735,176,855,296),1.8,L=L7)); m,rc=sp.poly([(795,181),(850,236),(795,291),(740,236)]); sp.sheet(m,srgb('#E8B54A'),rc,t=2,curl=.05,cw=3); m,rc=sp.poly([(795,187),(844,236),(795,285),(746,236)]); sp.sheet(m,srgb('#CE3725'),rc,t=.9,curl=.03); mai(sp,795,236,30,rot=.2,seed=70)
    # chậu quất
    sp=reg('cq7',Sp((52,718,196,826),1.8,L=L7)); m,rc=sp.poly([(78,736),(170,736),(180,776),(188,816),(60,816),(68,776)]); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); sp.sheet(m,srgb('#B2291B')*(.56+.55*np.exp(-((X-.30)/.42)**2)+.55*np.exp(-((X-.42)/.07)**2)*(1-.6*Y))[...,None],rc,t=2.6,curl=.02)
    for y in (762,796): pts=[(66+116*t,y+4*math.sin(t*math.pi)) for t in np.linspace(0,1,24)]; m,rc=sp.draw(lambda c:(c.set_line_width(2.4),c.move_to(*pts[0]),[c.line_to(*p) for p in pts[1:]],c.stroke()),(60,y-3,190,y+8)); sp.sheet(m,srgb('#E0AC44'),rc,t=.5,curl=.05,cw=1.5,edge=.6)
    for k in range(4): mai(sp,82+k*28,781,8.5,rot=k,seed=k)
    m,rc=rect(sp,68,726,112,16,6); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#D9A441')*(.58+.55*np.exp(-((X-.30)/.42)**2)+.5*np.exp(-((X-.42)/.07)**2))[...,None],rc,t=2.6,curl=.06,cw=3,edge=.6)
    plank_=rect(sp,120,700,9,30); sp.sheet(plank_[0],srgb('#5A3018'),plank_[1],t=1,curl=0)
    sp=reg('tq7',Sp((8,470,244,740),1.6,L=L7,sh=.55)); m,rc=sp.poly([(119,740),(121,640),(127,640),(130,740)]); sp.sheet(m,srgb('#5A3018'),rc,t=1.6,curl=0,mat='wood',ang=90)
    for x,y,q,s in ((124,596,84,1),(76,634,50,2),(172,630,52,3),(124,544,56,4)): tan2(sp,x,y,q,TREE,Lf=(15,21),Wf=(8,11),seed=70+s)
    for i,(x,y) in enumerate(((92,560),(150,574),(120,616),(70,612),(172,612),(110,520),(142,534),(60,646),(190,644),(150,652),(98,656),(128,580))): quat(sp,x,y,11.5,seed=i,pores=.4)
    # cành mai lớn
    sp=reg('nm7',Sp((-186,-60,500,350),1.25,L=L7)); 
    def br(P,w0,w1):
        A=[];B=[];n=len(P)
        for i,(x,y) in enumerate(P):
            q=P[min(n-1,i+1)];p0=P[max(0,i-1)]; a=math.atan2(q[1]-p0[1],q[0]-p0[0]); w=(w0+(w1-w0)*i/(n-1))*(1+.10*math.sin(i*1.3)); A.append((x-math.sin(a)*w/2,y+math.cos(a)*w/2)); B.append((x+math.sin(a)*w/2,y-math.cos(a)*w/2))
        m,rc=sp.poly(A+B[::-1]); sp.sheet(m,srgb('#4E2A16'),rc,t=2,curl=.10,cw=4,mat='wood',ang=30)
    cb=lambda a,b,c,d_,n=26:[tuple((1-t)**3*a[k]+3*(1-t)**2*t*b[k]+3*(1-t)*t*t*c[k]+t**3*d_[k] for k in (0,1)) for t in np.linspace(0,1,n)]
    for a in (((150,208),(180,150),(240,122),(300,112)),((60,124),(82,200),(62,270),(92,332)),((330,230),(360,192),(400,182),(440,172)),((-40,90),(0,60),(30,20),(40,-30)),((250,222),(262,190),(286,176),(300,150)),((400,262),(420,250),(440,240),(452,224))): br(cb(*a),7.5,3)
    br(cb((-180,40),(0,104),(120,236),(250,222),30)+cb((250,222),(330,214),(400,250),(470,304),24)[1:],17,5)
    # bệ tròn sơn mài đỏ viền vàng (phần Đặt quà)
    sp=reg('be7',Sp((-316,-52,316,74),1.5,L=L7,sh=.5)); el=lambda rx,ry,y0,a0=0,a1=360,n=120:[(rx*math.cos(math.radians(a)),y0+ry*math.sin(math.radians(a))) for a in np.linspace(a0,a1,n)]
    m,rc=sp.poly(el(306,40,0,180,360,60)+el(306,40,24,0,180,60)); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#7E1610')*(.55+.75*np.exp(-((X+.18)/.42)**2)+.55*np.exp(-((X+.30)/.06)**2))[...,None],rc,t=2,curl=.02)
    m,rc=sp.poly(el(306,40,17,0,180,80)+el(306,40,21.5,180,0,80)); sp.sheet(m,srgb('#E2AE48')*(.62+.7*np.exp(-((np.linspace(-1,1,m.shape[1],dtype=np.float32)[None]*np.ones((m.shape[0],1),np.float32)+.25)/.32)**2))[...,None],rc,t=.6,curl=.05,cw=1.5,edge=.5)
    m,rc=sp.poly(el(306,40,0)); sp.sheet(m,srgb('#E0A942'),rc,t=1.2,curl=.05,cw=2,edge=.6)
    m,rc=sp.poly(el(299,38,0)); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(-1,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); sp.sheet(m,srgb('#B4271A')*(.80+.45*np.exp(-((X+.10)/.5)**2-((Y-.1)/.8)**2))[...,None]+srgb('#FFD9A0')*(.10*np.exp(-((X+.36-.2*Y)/.09)**2)*np.clip(1-abs(Y),0,1))[...,None],rc,t=.4,curl=.01,mott=.03)
    m0=sp.draw(lambda c:(c.save(),c.scale(1,.127),c.arc(0,0,262,0,7),c.restore(),c.set_line_width(1.6),c.stroke()),(-270,-38,270,38)); sp.spray(srgb('#E2AE48'),m0[0]*.8,m0[1])
    # bánh chưng, làn hương
    ps=prims(sym='banhchung'); sp=reg('bc7',Sp(bounds(ps,pad=6),1.8,L=L7)); place(sp,ps,rule=lambda p,i:{'mat':'bamboo','ang':90,'curl':.03} if i<3 else {'t':1.1,'curl':.10,'cw':2})
    sp=reg('hs7',Sp((-22,-58,26,16),2.0,L=L7)); ps=[p for p in D['layers']['7.7']['p'] if p['pt'].startswith('2.1.')]; M=[1,0,0,1,-500,-470]
    for p in ps: im,rc=raster(sp,p,M); sp.sheet(im[...,3],srgb('#F7C95A'),rc,t=1.2,curl=.14,cw=2,edge=.8)
    return R
def tiles(tile):
    S=2.1; W=152; sp=Sp((0,0,W,W),S,L=L7,sh=.42,tint=(.28,.05,.05)); sp.C[:]=srgb('#B5281C'); sp.A[:]=1
    for j in (-1,0,1,2):
        for i in (-1,0,1,2):
            x,y=i*76,j*76
            for dx,dy in ((38,27),(38,49),(27,38),(49,38)): m,rc=sp.draw(lambda c:(c.arc(x+dx,y+dy,9.2,0,7),c.fill()),(x+dx-10,y+dy-10,x+dx+10,y+dy+10)); sp.sheet(m,srgb('#BE3021'),rc,t=.7,curl=.05,cw=3,edge=.30,mott=0)
            m,rc=sp.draw(lambda c:(c.arc(x+38,y+38,4.2,0,7),c.fill()),(x+32,y+32,x+44,y+44)); sp.sheet(m,srgb('#D9A441'),rc,t=.7,curl=.08,cw=2,edge=.5,mott=0)
            m,rc=sp.draw(lambda c:(c.arc(x,y,2.8,0,7),c.fill()),(x-4,y-4,x+4,y+4)); sp.sheet(m,srgb('#D9A441'),rc,t=.5,curl=.08,cw=2,edge=.5,mott=0)
    tile('hoado',sp.C,q=80)
    # gạch bông xi măng
    S=2.6; W=168; sp=Sp((0,0,W,W),S,L=(.2,.98),sh=.30,tint=(.35,.2,.15)); sp.C[:]=srgb('#8E7658'); sp.A[:]=1; r=np.random.default_rng(12)
    for j in range(2):
        for i in range(2):
            x,y=i*84,j*84; m,rc=rect(sp,x+.7,y+.7,82.6,82.6,1); hh,ww=m.shape; n=tilecrop(MOT,hh,ww,int(r.integers(900)),int(r.integers(900))); sp.sheet(m,srgb('#EBD8B2')*(1+.08*n)[...,None],rc,t=.8,curl=.02,cw=3,edge=.4,mott=0)
            im=sp.draw(lambda c:[(c.move_to(x+a*84,y+b*84),c.arc(x+a*84,y+b*84,22,0,7),c.fill()) for a in (0,1) for b in (0,1)],(x+1,y+1,x+83,y+83),pad=0); sp.spray(srgb('#3F6E55'),im[0]*.96,im[1])
            im=sp.draw(lambda c:[(c.save(),c.translate(x+42+dx,y+42+dy),c.scale(rx,ry),c.arc(0,0,1,0,7),c.restore(),c.fill()) for dx,dy,rx,ry in ((0,-14,7,12),(0,14,7,12),(-14,0,12,7),(14,0,12,7))],(x+1,y+1,x+83,y+83),pad=0); sp.spray(srgb('#B9402F'),im[0]*.96,im[1])
            im=sp.draw(lambda c:(c.arc(x+42,y+42,5,0,7),c.fill()),(x+30,y+30,x+54,y+54),pad=0); sp.spray(srgb('#E0A43A'),im[0],im[1])
    n=np.random.default_rng(1).standard_normal(sp.C.shape[:2]).astype(np.float32); sp.C*=(1+.02*blur(n,.8)*2)[...,None]; tile('gachbong',sp.C,q=80)
