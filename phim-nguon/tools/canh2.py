"""Chặng 2: bếp mứt đỏ lửa"""
from do import *
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L2=(.62,.78)
OPT={}
def rr(p,i): return None
def build():
    # cửa sổ gỗ song tiện (ô kính để trống cho nắng chạy phía sau)
    sp=reg('cs',Sp((78,160,350,500),1.55,L=L2,sh=.6)); 
    for i,x in enumerate((144,180,216,252,288)): plank(sp,x-5,190,10,278,'#8A4A22',ang=90,r=3,t=2.2,seed=i)
    plank(sp,96,321,236,13,'#96532A',seed=9,t=2.4)
    for x,y,w,h,a in ((96,180,16,296,90),(316,180,16,296,90),(96,180,236,16,0),(90,462,248,18,0)): plank(sp,x,y,w,h,'#9A5528',ang=a,r=3,t=2.8,seed=int(x+y))
    # kệ gỗ và ba hũ mứt
    sp=reg('ke',Sp((640,330,1000,400),1.55,L=L2,sh=.6)); 
    for x in (680,960): plank(sp,x-6,350,12,42,'#7A4320',ang=90,r=3,t=2.,seed=x)
    plank(sp,650,340,340,17,'#9A5528',r=3,t=3.,seed=4)
    for k,b,a in (('h1',(668,228,748,346),(676,246,64,94,38,'#F28C1E')),('h2',(758,250,830,346),(766,268,56,72,26,'#D9902C')),('h3',(840,214,926,346),(848,232,70,108,46,'#C9580C'))): sp=reg(k,Sp(b,1.8,L=L2)); jar(sp,*a[:4],a[4],a[5],seed=len(k)+int(a[0]),label=k!='h2')
    for k,s in (('to','toi'),('ot','ot')): ps=prims(sym=s); sp=reg(k,Sp(bounds(ps,pad=5),1.7,L=L2)); place(sp,ps)
    sp=reg('mo',Sp((796,352,844,470),1.6,L=L2)); m,rc=sp.draw(lambda c:(c.set_line_width(4),c.move_to(820,358),c.line_to(820,432),c.stroke()),(816,356,824,434)); sp.sheet(m,srgb('#B88A4E'),rc,t=1,curl=.1,cw=2,mat='wood',ang=90); m,rc=sp.draw(lambda c:(c.arc(820,446,18,0,7),c.fill()),(801,427,839,465)); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); dx=(X/w-.5)*2;dy=(Y/h-.5)*2; g=hammered(h,w,sp.S,3,6,1.); c=env(dx+g[0]*.4,[(-.45,.22,'#FFE2B0',.55),(.5,.3,'#C8713A',.25)],srgb('#B0602E')); sp.sheet(m,c*(1.05-.3*(dx*dx+dy*dy))[...,None],rc,t=1.6,curl=.06,cw=3)
    # hũ đường
    sp=reg('dg',Sp((26,652,164,814),1.7,L=L2)); m,rc=rect(sp,40,676,108,130,14); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb('#F5EAD0')*(.60+.46*np.sin(X*math.pi)**.8+.12*np.exp(-((X-.22)/.08)**2))[...,None]; sp.sheet(m,c,rc,t=2,curl=.02,edge=.3); m,rc=rect(sp,36,662,116,21,6); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#B5281C')*(.62+.5*np.sin(X*math.pi)+.25*np.exp(-((X-.24)/.07)**2))[...,None],rc,t=2,curl=.05,cw=3); place(sp,prims('2.1',at=['4.0.3','4.0.4']),rule=lambda p,i:{'t':.7,'curl':0} if i==0 else {'t':.15,'curl':0,'edge':0})
    # nia tre
    ps=prims(sym='nia'); sp=reg('ni',Sp((718,768,994,840),1.7,L=L2)); cx,cy=856,800; m,rc=sp.draw(lambda c:(c.save(),c.translate(cx,cy+3),c.scale(130,24),c.arc(0,0,1,0,7),c.restore(),c.fill()),(cx-131,cy-22,cx+131,cy+28)); sp.sheet(m,srgb('#8E6530'),rc,t=2.4,curl=0)
    pl=[(cx+120*math.cos(a),cy+19*math.sin(a)) for a in np.linspace(0,6.283,60,endpoint=False)]; kagome(sp,pl,pitch=20,w=8.6,ox=cx,oy=cy,warp=lambda x,y:(x,(y-cy)*5.2+cy),inner=lambda h,w,x,y,S:np.broadcast_to(srgb('#7A4B22'),(h,w,3)).copy()); quai(sp,lambda t:(cx-125*math.cos(2*math.pi*t),cy-21.5*math.sin(2*math.pi*t)),9,twist=7,t=1.4)
    # củi, than hồng
    sp=reg('cu',Sp((372,770,632,836),1.7,L=L2)); r=np.random.default_rng(3)
    for (x0,y0,x1,y1,w) in ((392,816,612,792,19),(400,792,606,818,19),(430,822,580,812,15)):
        a=math.atan2(y1-y0,x1-x0); nx,ny=-math.sin(a)*w/2,math.cos(a)*w/2; P=[(x0+nx,y0+ny),(x1+nx,y1+ny)]+[(x1+nx*math.cos(b)+math.cos(a)*6*math.sin(b),y1+ny*math.cos(b)+math.sin(a)*6*math.sin(b)) for b in np.linspace(0,math.pi,9)]+[(x1-nx,y1-ny),(x0-nx,y0-ny)]; m,rc=sp.poly(P); hh,ww=m.shape; Y,X=np.mgrid[0:hh,0:ww].astype(np.float32); x=(X+rc[0])/sp.S+sp.box[0]; y=(Y+rc[1])/sp.S+sp.box[1]; v=((x-x0)*-math.sin(a)+(y-y0)*math.cos(a))/(w/2); c=srgb('#7A4524')*(.95-.45*v)[...,None]*wood(hh,ww,sp.S,math.degrees(a),r,amp=1.6)[...,None]; ch=np.exp(-((x-502)/62)**2); c=c*(1-.80*ch[...,None])+srgb('#1E0E08')*(.80*ch)[...,None]; cr=np.clip(tilecrop(FINE,hh,ww,int(r.integers(900)),int(r.integers(900)))*3-.55,0,1)*ch; c+=srgb('#FF6A14')*(cr*1.1)[...,None]; sp.sheet(m,c,rc,t=2.4,curl=.03)
        for ex,ey in ((x0,y0),): m,rc=sp.draw(lambda c:(c.save(),c.translate(ex,ey),c.rotate(a),c.scale(6,w/2),c.arc(0,0,1,0,7),c.restore(),c.fill()),(ex-10,ey-12,ex+10,ey+12)); hh,ww=m.shape; Y,X=np.mgrid[0:hh,0:ww].astype(np.float32); d=np.hypot((X/ww-.5)*2,(Y/hh-.5)*2); sp.sheet(m,srgb('#D8A468')*(.85+.12*np.cos(d*16))[...,None],rc,t=.8,curl=0)
    for i in range(26):
        x=500+r.normal(0,46);y=818+r.normal(0,5); q=r.uniform(3,7); m,rc=sp.poly([(x+q*math.cos(a)*r.uniform(.8,1.1),y+q*.6*math.sin(a)) for a in np.linspace(0,6.28,8)[:7]]); k=r.random(); sp.sheet(m,mixc('#2A120A','#FF7A1C',k*k),rc,t=.9,curl=.06,cw=2)
    ps=prims(sym='kieng'); M=T(500,812); sp=reg('kg',Sp(bounds(ps,M,pad=6),1.6,L=L2)); place(sp,ps,M,rule=lambda p,i:{'t':1.8,'curl':.12,'cw':3})
    noi(); 
    # muôi gỗ
    sp=reg('th',Sp((520,430,676,762),1.5,L=L2)); a=math.atan2(690-440,566-664); x0,y0,x1,y1=664,440,566,690; nx,ny=-math.sin(a),math.cos(a); m,rc=sp.poly([(x0+nx*9,y0+ny*9),(x1+nx*7,y1+ny*7),(x1-nx*7,y1-ny*7),(x0-nx*9,y0-ny*9)]); c=grad(m,rc,sp,'#A66E42','#7A4A28'); sp.sheet(m,c,rc,t=2.,curl=.10,cw=4,mat='wood',ang=math.degrees(a)); m,rc=sp.draw(lambda c:(c.save(),c.translate(558,706),c.rotate(math.radians(22)),c.scale(27,41),c.arc(0,0,1,0,7),c.restore(),c.fill()),(526,660,592,752)); sp.sheet(m,grad(m,rc,sp,'#A06A3E','#6E4022'),rc,t=2.2,curl=.12,cw=7,mat='wood',ang=112)
    # dải mái ngói và dầm gỗ ở ranh giới vườn / bếp
    W=480; sp=reg('mg',Sp((-40,-34,W+40,130),1.45,L=L2)); sp.PW=W; m,rc=rect(sp,-44,-40,W+88,60); sp.sheet(m,srgb('#4A1A0E'),rc,t=0,curl=0,edge=0); scales(sp,-60,W+60,-18,4,w=40,h=21,col='#9A4024',seed=5,PW=W)
    for k in (-1,0,1):
        pass
    m,rc=rect(sp,-44,70,W+88,34); hh,ww=m.shape; X=(np.arange(ww)+rc[0])/sp.S+sp.box[0]; g=.5+.5*np.sin(np.linspace(0,1,hh)[:,None]*22+1.2*np.sin(X[None]/W*2*math.pi*3)+.7*np.sin(X[None]/W*2*math.pi*7+1)); c=grad(m,rc,sp,'#7A4322','#4A2412')*(.86+.22*g.astype(np.float32))[...,None]; sp.sheet(m,c,rc,t=2.6,curl=.05,cw=4)
    for k in range(-1,5):
        x=20+k*120; m,rc=sp.draw(lambda c:(c.arc(x,87,5.6,0,7),c.fill()),(x-7,80,x+7,94)); sp.sheet(m,srgb('#D9A441'),rc,t=1.6,curl=.16,cw=3,edge=.8)
    feather(sp); return R
def noi():
    """chảo đồng gò"""
    sp=reg('nb',Sp((254,644,746,744),1.6,L=L2)); e=lambda cx,cy,rx,ry:sp.draw(lambda c:(c.save(),c.translate(cx,cy),c.scale(rx,ry),c.arc(0,0,1,0,7),c.restore(),c.fill()),(cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1))
    m,rc=e(500,694,236,42); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(-1,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); c=env(X,[(-.62,.16,'#FFE9C0',.55),(-.2,.3,'#FFB26A',.22),(.55,.2,'#FFC890',.35)],srgb('#B8622C')); sp.sheet(m,c*(1.05-.25*Y)[...,None],rc,t=2.4,curl=0,edge=.8); m,rc=e(500,697,218,34); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(-1,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); g=hammered(h,w,sp.S,5,12,1.1); c=env(X*.9+g[0]*.5,[(.5,.25,'#FFB070',.42),(-.55,.16,'#D87A3C',.25)],srgb('#6E2C12')); sp.sheet(m,c*(.62-.55*Y)[...,None].clip(.18,1.2),rc,t=0,curl=0,edge=0)
    sp=reg('nt',Sp((222,680,778,792),1.75,L=L2))
    for s in (-1,1):
        bz=[(500+s*236,692),(500+s*272,696),(500+s*272,718),(500+s*240,731)]; q=lambda t:tuple((1-t)**3*bz[0][k]+3*(1-t)**2*t*bz[1][k]+3*(1-t)*t*t*bz[2][k]+t**3*bz[3][k] for k in (0,1)); m,rc=sp.draw(lambda c:(c.set_line_width(12),c.move_to(*bz[0]),c.curve_to(*bz[1],*bz[2],*bz[3]),c.stroke()),(222 if s<0 else 728,682,272 if s<0 else 778,740)); sp.sheet(m,grad(m,rc,sp,'#C2743A','#7A3A18'),rc,t=2.4,curl=.14,cw=4,edge=.7)
    P=[(264,694)]+[(500-236*math.cos(a),694+42*math.sin(a)) for a in np.linspace(0,math.pi,50)]+[tuple((1-t)**2*np.float32(a)+2*(1-t)*t*np.float32(b)+t*t*np.float32(c)) for t in np.linspace(0,1,14) for a,b,c in [((736,694),(716,770),(620,778))]]+[tuple((1-t)**2*np.float32(a)+2*(1-t)*t*np.float32(b)+t*t*np.float32(c)) for t in np.linspace(0,1,14) for a,b,c in [((380,778),(284,770),(264,694))]]
    m,rc=sp.poly(P); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=((X+rc[0])/sp.S+sp.box[0]-500)/236; y=((Y+rc[1])/sp.S+sp.box[1]-694)/84; g=hammered(h,w,sp.S,8,11,1.15); u=x+g[0]*.42; c=env(u,[(-.66,.10,'#FFF0D0',.62),(-.42,.16,'#FFC98E',.32),(.08,.30,'#E08A4A',.16),(.62,.13,'#FFD7A0',.36)],srgb('#A9552A')); c*=(1.08-.50*np.clip(y+g[1]*.3,0,1.1))[...,None]*(1-.42*np.abs(x)[...,None]**4); c+=srgb('#FF7A1E')*(np.clip((y-.52)/.5,0,1)**1.4*np.exp(-(x/.62)**2)*.62*(1+g[1]*.8))[...,None]; sp.sheet(m,np.clip(c,0,1.2),rc,t=2.4,curl=0,edge=.6,mott=.05)
    m,rc=sp.draw(lambda c:(c.set_line_width(7),c.move_to(264,694),c.save(),c.translate(500,694),c.scale(236,42),c.arc_negative(0,0,1,math.pi,0),c.restore(),c.stroke()),(258,690,742,742)); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,env(X,[(-.62,.12,'#FFF4DC',.6),(.5,.18,'#FFD8A8',.45),(0,.4,'#FFB26A',.15)],srgb('#C2703A')),rc,t=1.8,curl=.10,cw=2.5,edge=.6)
def tiles(tile):
    # tường gạch nung, mỗi viên một sắc
    S=2.1; W,H=368,184; sp=Sp((0,0,W,H),S,L=L2,sh=.75,tint=(.20,.05,.04)); sp.C[:]=srgb('#35100A'); sp.A[:]=1; r=np.random.default_rng(4)
    for j in range(8):
        for i in range(-1,5):
            x=i*92+(46 if j%2 else 0)-44; y=j*23+2; k=np.random.default_rng(j*31+(i%4)*7+(1 if j%2 else 0)); c=mixc('#7A2817','#4E150C',k.random())*(1+k.normal()*.08)
            for dx in (0,W,-W):
                if x+dx+90<0 or x+dx>W: continue
                pts=[]; q=np.random.default_rng(j*31+(i%4)*7+5)
                for a,b in ((0,0),(30,0),(60,0),(88,0),(88,10),(88,19),(58,19),(28,19),(0,19),(0,9)): pts.append((x+dx+a+q.normal(0,.5),y+b+q.normal(0,.45)))
                m,rc=sp.poly(pts,pad=9)
                if m is None: continue
                hh,ww=m.shape; n=tilecrop(FINE,hh,ww,int(k.integers(900)),int(k.integers(900))); sp.sheet(blur(m,.7),c*(1+.20*n+.10*tilecrop(MOT,hh,ww,int(k.integers(900)),int(k.integers(900))))[...,None],rc,t=1.5,curl=.05,cw=3,edge=.4,mott=0)
    tile('gach',sp.C,q=76)
    # sàn gạch tàu
    S=2.4; W=240; sp=Sp((0,0,W,W),S,L=(.3,.95),sh=.7,tint=(.16,.05,.04)); sp.C[:]=srgb('#2A0C07'); sp.A[:]=1
    for j in range(3):
        for i in range(3):
            k=np.random.default_rng(j*7+i); c=mixc('#8E3A22','#6A2414',k.random()); m,rc=rect(sp,i*80+1.6,j*80+1.6,76.8,76.8,3); hh,ww=m.shape; n=tilecrop(FINE,hh,ww,int(k.integers(900)),int(k.integers(900))); n2=tilecrop(MOT,hh,ww,int(k.integers(900)),int(k.integers(900))); sp.sheet(m,c*(1+.15*n+.22*n2)[...,None],rc,t=1.4,curl=.05,cw=4,edge=.5,mott=0)
    tile('gt',sp.C,q=74)
