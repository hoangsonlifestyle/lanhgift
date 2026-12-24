"""Xe tải Lành: sơn đỏ bóng, kính phản chiếu trời, lốp cao su, mâm thép"""
from do import *
def P_(fn,n=24): return [fn(t) for t in np.linspace(0,1,n)]
def paint(sp,m,rc,c0,c1,hl=(.18,.07,.55),t=2.2,edge=.6,extra=None):
    """nước sơn: chuyển sắc dọc, vệt sáng ngang như phản chiếu chân trời"""
    h,w=m.shape; Y=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb(c0)*(1-Y[...,None])+srgb(c1)*Y[...,None]; wob=.012*np.sin(X*9)+.006*np.sin(X*23+1)
    c+=srgb('#FFD9C0')*(hl[2]*.42*np.exp(-((Y-hl[0]-wob)/(hl[1]*2.0))**2)*(.80+.20*np.sin(X*5+.6)))[...,None]
    if extra is not None: c=extra(c,X,Y)
    sp.sheet(m,np.clip(c,0,1.2),rc,t=t,curl=.03,cw=4,edge=edge,mott=.03)
def xe(reg,L=(.45,.89)):
    # thùng sau: sàn, vách, cành mai
    sp=reg('xa',Sp((170,470,696,690),2.0,L=L)); 
    for a,b,c,d_,w0,w1 in (((232,654),(226,600),(250,560),(238,520),8,4),((238,560),(256,548),(270,530),(272,512),4.6,2.4),((234,600),(214,590),(206,574),(204,560),4.6,2.4)):
        bz=[tuple((1-t)**3*a[k]+3*(1-t)**2*t*b[k]+3*(1-t)*t*t*c[k]+t**3*d_[k] for k in (0,1)) for t in np.linspace(0,1,22)]; A=[];B=[]
        for i,(x,y) in enumerate(bz):
            q=bz[min(21,i+1)];p0=bz[max(0,i-1)]; an=math.atan2(q[1]-p0[1],q[0]-p0[0]); w=w0+(w1-w0)*i/21; A.append((x-math.sin(an)*w/2,y+math.cos(an)*w/2)); B.append((x+math.sin(an)*w/2,y-math.cos(an)*w/2))
        m,rc=sp.poly(A+B[::-1]); sp.sheet(m,srgb('#80502E'),rc,t=1.2,curl=.12,cw=3)
    for p in prims(sym='xe-a'):
        pass
    for x,y,a,sd in ((219,577,-.9,1),(262,529,.5,2),(243,566,.8,3)): mai(sp,x,y,7.5,bud=True,rot=a,seed=sd)
    for i,(x,y,r) in enumerate(((238,520,20),(272,512,18),(204,560,18),(252,548,16),(230,592,14))): mai(sp,x,y,r,rot=i*.7,seed=60+i)
    m,rc=rect(sp,648,556,20,104,2); paint(sp,m,rc,'#CC402D','#B33424',hl=(.06,.03,.3))
    plank(sp,216,650,452,28,'#A67A54',r=4,t=2.4,seed=3)
    # thân trước: thành thùng, cabin
    sp=reg('xb',Sp((206,528,878,724),2.0,L=L)); 
    m,rc=rect(sp,230,676,612,36,6); h,w=m.shape; sp.sheet(m,grad(m,rc,sp,'#78645A','#62524A'),rc,t=2.,curl=.04,cw=3,edge=.5)
    for x in (300,420,540,620): m,rc=rect(sp,x,682,46,22,3); sp.sheet(m,srgb('#6A5850'),rc,t=.8,curl=.05,cw=2)
    m,rc=rect(sp,216,612,452,49,6); paint(sp,m,rc,'#DC4A34','#C73D2B',hl=(.24,.06,.42))
    m,rc=rect(sp,216,609,452,12,5); paint(sp,m,rc,'#EB6E53','#DA513A',hl=(.3,.2,.4),t=1.6)
    for x in (330,560): m,rc=rect(sp,x-2,622,4,38); sp.sheet(m,srgb('#B03324'),rc,t=.3,curl=0,edge=.2); m,rc=rect(sp,x+2,622,1.4,38); sp.spray(srgb('#FF9A7A'),m*.3,rc)
    for x in (232,316,344,546,574,652):
        for y in (628,652): m,rc=sp.draw(lambda c:(c.arc(x,y,2.1,0,7),c.fill()),(x-3,y-3,x+3,y+3)); sp.sheet(m,srgb('#E8A090'),rc,t=.6,curl=.1,cw=1.5,edge=.8)
    ps=[p for p in D['sym']['xe-b'] if any(c.get('u')=='lanh' for c in p['ch'])]; im,rc=raster(sp,ps[0]); sp.sheet(im[...,3],srgb('#F8EFDC'),rc,t=.5,curl=0,edge=.3)
    def cab(c): c.move_to(668,712); c.line_to(668,566); c.curve_to(668,548,676,540,694,540); c.line_to(770,540); c.curve_to(792,540,802,546,812,566); c.line_to(842,636); c.curve_to(849,646,852,654,852,668); c.line_to(852,712); c.close_path(); c.fill()
    m,rc=sp.draw(cab,(666,538,854,714)); paint(sp,m,rc,'#E45A42','#CC402D',hl=(.10,.05,.5),t=2.4)
    # hốc bánh, khe cửa
    for cx in (320,770): m,rc=sp.draw(lambda c:(c.rectangle(cx-61,680,122,32),c.clip(),c.arc(cx,750,60,math.pi,0),c.fill()),(cx-61,688,cx+61,711)); sp.sheet(m,srgb('#5E4C44'),rc,t=0,curl=0,edge=0)
    m,rc=sp.draw(lambda c:(c.set_line_width(2),c.move_to(684,552),c.line_to(684,700),c.stroke()),(682,550,686,702)); sp.spray(srgb('#9A2A1C'),m*.6,rc)
    m,rc=sp.draw(lambda c:(c.set_line_width(2),c.move_to(816,640),c.line_to(818,700),c.stroke()),(812,638,822,702)); sp.spray(srgb('#9A2A1C'),m*.5,rc)
    # kính: trời, mây, người lái đội nón
    g=lambda c:(c.move_to(690,562),c.line_to(764,562),c.curve_to(778,562,784,566,790,580),c.line_to(809,628),c.line_to(690,628),c.close_path(),c.fill())
    m,rc=sp.draw(g,(688,560,811,630)); h,w=m.shape; Y=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb('#EDF6F2')*(1-Y[...,None])+srgb('#B4D2CC')*Y[...,None]; sp.sheet(m,c,rc,t=0,curl=0,edge=0)
    m2,r2=sp.draw(lambda c:(c.arc(742,608,17,0,7),c.fill()),(724,590,760,626)); sp.sheet(m2,srgb('#D9A678'),r2,t=1.,curl=.1,cw=6); m2,r2=sp.poly([(712,600),(742,573),(772,600),(757,604),(727,604)]); sp.sheet(m2,srgb('#D8C48A'),r2,t=1.2,curl=.05,cw=4); m2,r2=sp.draw(lambda c:(c.rectangle(722,622,42,7),c.fill()),(720,620,766,630)); sp.sheet(m2,srgb('#6E4A34'),r2,t=.8,curl=0)
    x=(X*(rc[2]-rc[0])+rc[0])/sp.S+sp.box[0]; y=(Y*(rc[3]-rc[1])+rc[1])/sp.S+sp.box[1]; q=(x-690)+(y-562)*.42; ref=np.clip(1-np.abs(q-32)/13,0,1)**.6*.42+np.clip(1-np.abs(q-58)/5,0,1)**.6*.30; sp.spray(srgb('#FFFFFF'),ref.astype(np.float32)*m,rc)
    m,rc=sp.draw(lambda c:(c.set_line_width(4),c.move_to(690,562),c.line_to(764,562),c.curve_to(778,562,784,566,790,580),c.line_to(809,628),c.line_to(690,628),c.close_path(),c.stroke()),(686,558,813,632)); sp.sheet(m,srgb('#7A4A3C'),rc,t=.7,curl=0,edge=.3)
    m,rc=rect(sp,668,648,184,10,1); sp.sheet(m,srgb('#F6EDDC'),rc,t=.6,curl=.03,cw=2); m,rc=rect(sp,700,664,28,7.5,3); sp.sheet(m,srgb('#E6E0D2'),rc,t=1.2,curl=.12,cw=2,edge=.8)
    m,rc=rect(sp,836,664,17,23,5); h,w=m.shape; Y=np.linspace(-1,1,h)[:,None]*np.ones((1,w));X=np.linspace(-1,1,w)[None]*np.ones((h,1)); c=srgb('#FFE9A6')*(1.1-.35*(X*X+Y*Y))[...,None]; sp.sheet(m,c.astype(np.float32),rc,t=1.4,curl=.04,cw=3,edge=.7)
    m,rc=rect(sp,834,694,32,17,6); h,w=m.shape; Y=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); sp.sheet(m,srgb('#D8D5CD')*(1.06-.22*Y+.10*np.exp(-((Y-.28)/.16)**2))[...,None],rc,t=2,curl=.05,cw=3,edge=.6)
    m,rc=sp.draw(lambda c:(c.set_line_width(4),c.move_to(812,560),c.line_to(830,544),c.stroke()),(808,540,834,564)); sp.sheet(m,srgb('#6E4C3C'),rc,t=.8,curl=.1,cw=2); m,rc=rect(sp,825,545,13,20,4); sp.sheet(m,srgb('#B5281C'),rc,t=1.4,curl=.12,cw=3)
    # bánh
    sp=reg('xw',Sp((-55,-55,55,55),2.2,L=L)); r=np.random.default_rng(3); m,rc=sp.draw(lambda c:(c.arc(0,0,50,0,7),c.fill()),(-51,-51,51,51)); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S-55;y=(Y+rc[1])/sp.S-55; d=np.hypot(x,y); a=np.arctan2(y,x); c=srgb('#62544C')*(1+.05*np.cos(a*30)*(d>42)-.08*np.exp(-((d-41)/1.6)**2)+.08*np.exp(-((d-36)/3)**2)+.06*np.exp(-((d-47)/2.4)**2))[...,None]; sp.sheet(m,c,rc,t=2.2,curl=.03,cw=4,edge=.5)
    m,rc=sp.draw(lambda c:(c.arc(0,0,26,0,7),c.fill()),(-27,-27,27,27)); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S-55;y=(Y+rc[1])/sp.S-55; d=np.hypot(x,y); a=np.arctan2(y,x); c=srgb('#E2DDD2')*(.96+.04*np.cos(a*2+.6)-.08*np.exp(-((d-20)/1.8)**2)+.04*np.exp(-((d-23)/1.8)**2))[...,None]; sp.sheet(m,c,rc,t=1.4,curl=.05,cw=4,edge=.7)
    for k in range(5): an=k*2*math.pi/5; m,rc=sp.draw(lambda c:(c.save(),c.translate(14*math.cos(an),14*math.sin(an)),c.rotate(an),c.scale(3.2,4.6),c.arc(0,0,1,0,7),c.restore(),c.fill()),(-22,-22,22,22)); sp.sheet(m,srgb('#7A6A60'),rc,t=.0,curl=0,edge=0)
    m,rc=sp.draw(lambda c:(c.arc(0,0,7.5,0,7),c.fill()),(-9,-9,9,9)); sp.sheet(m,srgb('#B5281C'),rc,t=1.4,curl=.12,cw=3,edge=.7)
