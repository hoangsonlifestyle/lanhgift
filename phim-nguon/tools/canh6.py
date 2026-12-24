"""Chặng 6: bàn kiểm, đèn bàn, kính lúp"""
from do import *
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L6=(.62,.78)
def build():
    f=lambda layer,*a:prims(layer,at=list(a))
    # tranh dê treo tường
    sp=reg('tr6',Sp((60,140,240,356),1.6,L=L6)); 
    m,rc=rect(sp,70,150,160,196,3); sp.sheet(m,srgb('#8E1B12')*wood(*m.shape,sp.S,0,np.random.default_rng(1),amp=1.2)[...,None],rc,t=3,curl=.05,cw=5); m,rc=rect(sp,82,162,136,172,1); sp.sheet(m,srgb('#4A1A10'),rc,t=0,curl=0,edge=0); m,rc=rect(sp,85,166,131,166); sp.sheet(m,grad(m,rc,sp,'#F8ECD0','#EBD7AE'),rc,t=0,curl=0,edge=0); g=blur(1-m,6*sp.S); sp.C[rc[1]:rc[3],rc[0]:rc[2]]*=(1-.40*g*m)[...,None]
    place(sp,[p for p in f('6.0','5.0') if 'de' in str(p['ch'])],rule=lambda p,i:{'t':.8,'curl':.05}); m,rc=rect(sp,85,310,131,22); sp.spray(srgb('#D9A441'),m*.35,rc)
    # thước gỗ dựng
    sp=reg('th6',Sp((240,286,304,746),1.7,L=L6)); plank(sp,250,296,44,440,'#EBCF96',ang=90,r=4,t=2.2,seed=4,c2='#DDBB7C'); 
    for i in range(29): y=310+i*15; L=20 if i%4==0 else 11; m,rc=rect(sp,250.5,y,L,1.8); sp.spray(srgb('#6E4A22'),m*.85,rc)
    for x,y in ((285,308),): m,rc=sp.draw(lambda c:(c.arc(x,y,5,0,7),c.fill()),(x-6,y-6,x+6,y+6)); sp.sheet(m,srgb('#5E4426'),rc,t=0,curl=0,edge=0)
    # bìa kẹp phiếu kiểm
    sp=reg('pk',Sp((678,214,932,666),1.8,L=L6)); plank(sp,690,262,230,392,'#B98C4C',ang=90,r=13,t=3,seed=3,c2='#9A6E36'); m,rc=rect(sp,704,290,202,350,4); sp.sheet(m,grad(m,rc,sp,'#FFFEF8','#F6EFDF'),rc,t=1.2,curl=.02,edge=.5)
    m,rc=rect(sp,766,250,78,46,8); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); sp.sheet(m,srgb('#9A958C')*(.75+.5*np.exp(-((Y-.22)/.12)**2)+.25*np.exp(-((X+.4)/.2)**2))[...,None],rc,t=2.6,curl=.06,cw=3,edge=.8); m,rc=sp.draw(lambda c:(c.set_line_width(5),c.arc(805,244,11,0,7),c.stroke()),(788,228,822,260)); sp.sheet(m,srgb('#A9A49A'),rc,t=2,curl=.14,cw=2.5,edge=.8); m,rc=sp.draw(lambda c:(c.arc(805,270,6,0,7),c.fill()),(797,262,813,278)); sp.sheet(m,srgb('#5E594F'),rc,t=0,curl=0,edge=0)
    place(sp,f('6.1','3.0.0.5','3.0.0.6','3.0.0.7','3.0.0.8'),rule=lambda p,i:{'t':.12,'curl':0,'edge':0,'mott':0} if p['t']=='text' else {'t':.3,'curl':0,'edge':.1})
    for y in (548,572,596): m,rc=rect(sp,724,y,60 if y==596 else 78,3,1.5); sp.spray(srgb('#D8CDB6'),m*.8,rc)
    sp=reg('ck6',Sp((724,384,762,420),2.2,L=L6)); place(sp,f('6.1','3.0.0.9.0'),rule=lambda p,i:{'t':.5,'curl':.06,'cw':2,'style':{'stroke-dasharray':'none','stroke-dashoffset':'0'}})
    # dấu son và con dấu gỗ
    sp=reg('ds6',Sp((-52,-52,52,52),2.0,L=L6)); place(sp,prims(sym='dau'),rule=lambda p,i:{'t':.25,'curl':0,'edge':.05} if i==0 else {'t':0,'curl':0,'edge':0}); n=tilecrop(FINE,sp.Hh,sp.W,40,90)+.6*tilecrop(FINE,sp.Hh,sp.W,300,500); k=np.clip(1.15-np.clip(n-.42,0,1)*3.2,.15,1); sp.A*=k; sp.C*=k[...,None]
    sp=reg('cd6',Sp((-60,-190,60,40),1.7,L=L6)); m,rc=rect(sp,-40,-6,80,36,5); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#A6452C')*(.72+.5*np.exp(-((X+.35)/.4)**2))[...,None]*wood(h,w,sp.S,0,np.random.default_rng(6))[...,None],rc,t=2.6,curl=.05,cw=4); m,rc=rect(sp,-42,26,84,8,2); sp.sheet(m,srgb('#7E140D'),rc,t=1.4,curl=0)
    pr=[(0,30),(8,24),(20,13),(40,11),(70,14),(100,21),(124,25),(142,22),(156,12),(162,2)]; P=[(w_,-6-y) for y,w_ in pr]+[(-w_,-6-y) for y,w_ in pr[::-1]]; m,rc=sp.poly(P); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S+sp.box[0]; y=-(((Y+rc[1])/sp.S+sp.box[1])+6); hw=np.interp(y,[a for a,_ in pr],[b for _,b in pr]).astype(np.float32); u=np.clip(x/np.maximum(hw,1),-1,1); sp.sheet(m,srgb('#B5502F')*(.55+.62*np.exp(-((u+.35)/.45)**2)+.30*np.exp(-((u+.42)/.10)**2))[...,None],rc,t=2.6,curl=0,edge=.3)
    # đèn bàn: đế, cần, chao đỏ
    sp=reg('db1',Sp((150,396,342,764),1.6,L=L6)); m,rc=sp.draw(lambda c:(c.save(),c.translate(226,740),c.scale(64,13),c.arc(0,0,1,0,7),c.restore(),c.fill()),(161,726,291,754)); sp.sheet(m,grad(m,rc,sp,'#4A3A32','#1E1410'),rc,t=3,curl=.06,cw=4,edge=.6)
    for a,b in (((226,736),(186,520)),((186,520),(330,404))): m,rc=sp.draw(lambda c:(c.set_line_width(10.5),c.set_line_cap(1),c.move_to(*a),c.line_to(*b),c.stroke()),(min(a[0],b[0])-8,min(a[1],b[1])-8,max(a[0],b[0])+8,max(a[1],b[1])+8)); sp.sheet(m,srgb('#3A2B24'),rc,t=2,curl=.20,cw=4,edge=.6)
    for x,y,q in ((186,520,11),(226,732,8)): m,rc=sp.draw(lambda c:(c.arc(x,y,q,0,7),c.fill()),(x-q-1,y-q-1,x+q+1,y+q+1)); sp.sheet(m,srgb('#A9A294'),rc,t=1.8,curl=.16,cw=4,edge=.8)
    sp=reg('db2',Sp((270,352,400,472),1.7,L=L6)); m,rc=sp.poly([(312,372),(376,420),(338,462),(284,408)]); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S+sp.box[0]; y=(Y+rc[1])/sp.S+sp.box[1]; u=((x-330)*.80+(y-415)*.60)/46; v=((x-330)*-.60+(y-415)*.80)/40; sp.sheet(m,srgb('#BE2E1F')*(.62+.55*np.exp(-((v+.35)/.38)**2)+.25*np.exp(-((v+.45)/.09)**2))[...,None],rc,t=2.8,curl=.04,cw=4,edge=.6); m,rc=sp.draw(lambda c:(c.save(),c.translate(358,441),c.rotate(math.radians(-48)),c.scale(29,8),c.arc(0,0,1,0,7),c.restore(),c.fill()),(326,408,390,474)); sp.sheet(m,srgb('#FFF3C8'),rc,t=1,curl=0,edge=.3)
    # bàn xoay
    sp=reg('bx6',Sp((258,692,742,778),1.6,L=L6)); e=lambda cy,rx,ry:sp.draw(lambda c:(c.save(),c.translate(500,cy),c.scale(rx,ry),c.arc(0,0,1,0,7),c.restore(),c.fill()),(500-rx-1,cy-ry-1,500+rx+1,cy+ry+1))
    m,rc=e(738,232,30); sp.sheet(m,srgb('#8E7350'),rc,t=2.6,curl=0); m,rc=e(728,232,30); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(-1,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); d=np.hypot(X,Y); sp.sheet(m,srgb('#EFE2C6')*(1.02-.10*X+.03*np.cos(d*40))[...,None],rc,t=1.4,curl=.02,mat='wood',edge=.6)
    # kính lúp
    sp=reg('kl',Sp((-96,-96,158,158),1.9,L=L6)); a=math.radians(45); m,rc=sp.poly([(52,66),(66,52),(143,127),(146,140),(138,148),(126,145)]); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); v=((X+rc[0])/sp.S-96-(Y+rc[1])/sp.S+96)/14; sp.sheet(m,srgb('#5A2F1A')*(.60+.75*np.exp(-((v-.3)/.45)**2))[...,None],rc,t=2.8,curl=.05,cw=4); m,rc=sp.draw(lambda c:(c.set_line_width(13),c.arc(0,0,78,0,7),c.stroke()),(-86,-86,86,86)); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); an=np.arctan2(Y+rc[1]-96*sp.S,X+rc[0]-96*sp.S); q=np.hypot(Y+rc[1]-96*sp.S,X+rc[0]-96*sp.S)/sp.S-78; sp.sheet(m,srgb('#C99A3C')*(.55+.55*np.exp(-((q+1.5)/3)**2)+.55*np.exp(-((np.abs(np.angle(np.exp(1j*(an+2.2)))))/.5)**2)*np.exp(-((q+1)/2.4)**2)+.25*np.exp(-((np.abs(np.angle(np.exp(1j*(an-.9)))))/.4)**2))[...,None].astype(np.float32),rc,t=2.8,curl=.04,cw=3,edge=.7)
    # thẻ kiểm treo quai
    ps=prims(sym='the'); sp=reg('the',Sp(bounds(ps,pad=6),2.0,L=L6)); place(sp,ps,rule=lambda p,i:{'t':1.6,'curl':.06} if i==1 else {'t':.6,'curl':.05,'cw':2})
    # cây tre: mép cảnh
    sp=reg('tr6e',Sp((-10,-60,166,1100),1.2,L=L6))
    from canh5 import cyl
    cyl(sp,6,-70,58,1180,('#1E4A2C','#6FA75C','#E6F3B8'),seed=9,t=3)
    for y in (-30,140,310,480,650,820,990): m,rc=rect(sp,1,y,68,13,6); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#4E8A46')*(.65+.75*np.exp(-((X+.35)/.4)**2))[...,None],rc,t=2.2,curl=.12,cw=3)
    for x,y,an,l in ((62,318,-.52,104),(62,322,.22,96),(60,826,-.32,104),(62,832,.5,80)): leaf(sp,x,y,an,l,26,'#5E9A4A',bend=6,t=1.4,fold=.14)
    m,rc=rect(sp,0,506,70,17,3); sp.sheet(m,srgb('#C8301E'),rc,t=2,curl=.08,cw=4); m,rc=sp.draw(lambda c:(c.set_line_width(9),c.move_to(64,516),c.curve_to(84,522,92,536,86,556),c.stroke()),(58,508,98,562)); sp.sheet(m,srgb('#C8301E'),rc,t=1.6,curl=.10,cw=3)
    return R
def tiles(tile):
    S=2.2; W=150; sp=Sp((0,0,W,W),S,L=L6,sh=.3,tint=(.6,.5,.36)); sp.C[:]=srgb('#F4EAD2'); sp.A[:]=1
    for i in range(3):
        for h_ in (0,1): m,rc=rect(sp,i*50-1.1 if h_ else -4,-4 if h_ else i*50-1.1,2.2 if h_ else W+8,W+8 if h_ else 2.2); sp.sheet(m,srgb('#E3D3AE'),rc,t=.3,curl=0,edge=.35,mott=0)
    tile('luoi',sp.C,q=80)
    S=1.9; W=300; sp=Sp((0,0,W,W),S,L=(.2,.98),sh=.45,tint=(.45,.33,.2)); sp.C[:]=srgb('#8E7450'); sp.A[:]=1; r=np.random.default_rng(18)
    for q in range(3):
        m,rc=rect(sp,q*100+.8,-10,98.4,W+20); h,w=m.shape; Y=np.arange(h)[:,None]/h*2*math.pi; X=np.linspace(-1,1,w)[None]; g=np.zeros((h,w),np.float32)
        for k in range(1,7): g+=np.float32(np.sin(X*(9+k*7)+1.3*np.sin(Y*k+q)+q*1.7+k)*(.5/k))
        c=mixc('#E3CDA2','#D5BA88',r.random())*(1+.075*g)[...,None]; sp.sheet(m,c,rc,t=1.0,curl=.02,cw=3,edge=.4,mott=0)
    lien(sp.C); tile('go6',sp.C,q=76)
