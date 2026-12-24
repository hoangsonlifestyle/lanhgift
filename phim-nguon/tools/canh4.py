"""Chặng 4: đường làng lúc nắng xế và cổng xưởng Lành"""
from do import *
from canh1 import tan2, cay, strip, wrapx, ridge, band, TREE
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L4=(-.58,.81)      # nắng từ phải sang, bóng ngả sang trái
GOLD=['#8A9A50','#A4AE5C','#BDBF6C','#D6CF80','#ECE09A']
def build():
    r=np.random.default_rng(31)
    W=1900
    sp=reg('u1',strip(430,740,W,.5,L=L4,sh=.18,tint=(.70,.46,.40))); f=ridge(W,((2,40,.4),(3,30,2.1),(5,14,.9),(9,6,.3)),540); band(sp,f,760,'#EDBC9A','#F4CCAC',t=2.4,curl=.02); f2=ridge(W,((1,20,2.6),(4,26,1.0),(7,10,2.2)),592); band(sp,f2,760,'#E4AC8A','#EFC3A2',t=2.4,curl=.02)
    sp=reg('u2',strip(560,800,W,.8,L=L4,sh=.3,tint=(.45,.28,.18))); f=ridge(W,((1,12,.3),(3,14,2.4),(6,5,.8)),648)
    for i in range(56):
        x=(i*W/56+r.normal(0,9))%W; s=r.uniform(.42,.8); wrapx(sp,x,46,lambda q:cay(sp,q,f(q)+5,s,seed=400+i,pal=['#A3AA6A','#B5B872','#CBC57E','#E0D594'],trunk='#A07C58'))
    band(sp,f,820,'#DACB80','#D0C274',t=1.8,curl=.02)
    # ruộng lúa chín
    W=1500; sp=reg('u3',strip(672,822,W,1.05,L=L4,sh=.36,tint=(.40,.26,.12))); f=ridge(W,((1,5,2.2),(2,4,.4)),700); band(sp,f,840,'#EBD380','#D8BC64',t=1.8,curl=.02)
    for j in range(6):
        n=int(150-j*13)
        for i in range(n):
            x=i*W/n+r.normal(0,2); y=706+j*15+j*j*1.0; h=9+j*2.6
            def one(q):
                for a in (-.5,-.2,.12,.44): leaf(sp,q,y,-math.pi/2+a+r.normal(0,.12),h*r.uniform(.8,1.25),h*.24,mixc('#D2B45C','#F8E6A2',r.random()),t=.4,rib=False,fold=.12,edge=.3)
            wrapx(sp,x,14,one)
    m,rc=rect(sp,-44,716,W+88,13); 
    # mặt đường nhựa
    W=1040; sp=reg('du',strip(782,914,W,1.15,L=L4,sh=.4)); m,rc=rect(sp,-44,790,W+88,119); h,w=m.shape; n=np.random.default_rng(3).standard_normal((h,w)).astype(np.float32); n=blur(n,.7)*1.6; X=(np.arange(w)+rc[0])/sp.S+sp.box[0]; big=.5+.5*np.sin(X/W*2*math.pi*2)[None]*np.ones((h,1)); Y=np.linspace(0,1,h,dtype=np.float32)[:,None]; c=srgb('#A39C96')*(1+.022*n+.03*big.astype(np.float32)-.05*Y)[...,None]; c*=(1-.05*np.exp(-((Y-.28)/.12)**2)-.05*np.exp(-((Y-.76)/.12)**2))[...,None]; sp.sheet(m,c,rc,t=1.2,curl=0,edge=.2,mott=0)
    for k in range(-1,10):
        x=k*130; m,rc=rect(sp,x,846,70,8.5,1); 
        if m is None: continue
        hh,ww=m.shape; n=tilecrop(FINE,hh,ww,(k%8)*40+3,60); sp.sheet(m*np.clip(1.0-.9*np.clip(n*3-1.0,0,1),0,1),srgb('#F6EDDC'),rc,t=.4,curl=0,edge=.2)
    m,rc=rect(sp,-44,788,W+88,7); sp.sheet(m,srgb('#D3C2A8'),rc,t=1.2,curl=.1,cw=2)
    for i in range(80):
        x=r.random()*W; wrapx(sp,x,16,lambda q:co(sp,q,792,4,r.uniform(5,11),6,('#A4B060','#D6CE7C'),seed=900+i,w0=2.2))
    # vệ cỏ gần
    W=1100; sp=reg('cg',strip(872,1060,W,1.05,L=L4,sh=.45)); f=ridge(W,((1,2,.2),(3,2,1.3)),912)
    for i in range(130):
        x=(i*W/130+r.normal(0,6))%W; h=r.uniform(12,34); wrapx(sp,x,36,lambda q:co(sp,q,f(q)+7,5,h,9,('#9CAE56','#D6D07C'),seed=1200+i,w0=3.2))
    band(sp,f,1080,'#C0C26A','#A3AC56',t=2.,curl=.02)
    for i in range(60):
        x=r.random()*W; y=935+r.random()*90; wrapx(sp,x,30,lambda q:co(sp,q,y,4,r.uniform(12,24),8,('#96A650','#CFCB78'),seed=1500+i,w0=3))
    # nhà, đình, cổng làng
    for k,s,S in (('nh1','nha',1.6),('di','dinh',1.6),('cl0','cong',1.5)): ps=prims(sym=s); sp=reg(k,Sp(bounds(ps,pad=7),S,L=L4)); place(sp,ps,rule=lambda p,i:{'curl':.03})
    # đụn rơm
    sp=reg('ro',Sp((-42,-94,42,16),1.7,L=L4)); 
    m,rc=sp.draw(lambda c:(c.move_to(-28,0),c.curve_to(-32,-40,-16,-66,0,-68),c.curve_to(16,-66,32,-40,28,0),c.close_path(),c.fill()),(-32,-70,32,1)); sp.sheet(m,srgb('#DEBC6C'),rc,t=2,curl=.05)
    for i in range(240):
        a=r.uniform(-1,1); t=r.random(); x=a*28*(1-t**2.4*.9); y=-t*66; m,rc=sp.draw(lambda c:(c.set_line_width(1.1),c.move_to(x,y),c.line_to(x+a*5+r.normal(0,1.5),y+11),c.stroke()),(x-12,y-2,x+12,y+13)); sp.sheet(m,mixc('#CCA452','#F8E6AA',r.random()*(.7-.3*a)+.2),rc,t=.4,curl=0,edge=.3)
    m,rc=sp.draw(lambda c:(c.set_line_width(4),c.move_to(0,-66),c.line_to(0,-84),c.stroke()),(-3,-86,3,-64)); sp.sheet(m,srgb('#A88452'),rc,t=1,curl=0)
    for k,s,S in (('tr1','tre',1.35),('tr2','tre2',1.25)): ps=prims(sym=s); sp=reg(k,Sp(bounds(ps,pad=7),S,L=L4)); place(sp,ps,rule=lambda p,i:{'curl':.05},pha=('#D4DC90',.36))
    # cây cau: thân và tàu lá rời
    sp=reg('ca1',Sp((-14,-284,14,8),1.6,L=L4)); P=[];Q=[]
    for i in range(30): t=i/29; y=-t*276; x=2.6*math.sin(t*4.4); w=6.6-1.6*t; P.append((x-w,y)); Q.append((x+w,y))
    m,rc=sp.poly(P+Q[::-1]); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.arange(h,dtype=np.float32)[:,None]/sp.S; sp.sheet(m,srgb('#C4B490')*(1.0+.08*X-.09*(np.mod(Y,11)<2.2))[...,None],rc,t=1.8,curl=.06,cw=3)
    sp=reg('ca2',Sp((-136,-118,136,96),1.45,L=L4)); fr=[(-2.75,112),(-.4,112),(-2.2,104),(-.95,104),(2.75,92),(.42,92),(-1.57,100),(-1.25,90),(-1.9,90)]
    for a,Lh in fr:
        dr=.9 if abs(math.cos(a))>.5 else .45; pts=[]; x=y=0.; an=a
        for i in range(16): pts.append((x,y,an)); x+=math.cos(an)*Lh/15; y+=math.sin(an)*Lh/15; an+=(dr/15)*(1 if math.cos(a)>0 else -1)
        for i in range(1,16):
            t=i/15; l=36*math.sin(math.pi*min(1,t*.86+.12))**.8+4
            for s in (-1,1): leaf(sp,pts[i][0],pts[i][1],pts[i][2]+s*(.62+.2*t)+r.normal(0,.05),l,6.2,mixc('#8FA654','#D0D480',np.clip(.35+.3*(-math.sin(pts[i][2]+s*.6))+.25*math.cos(pts[i][2])+r.normal(0,.12),0,1)),bend=s*3,t=.7,fold=.12,rib=False,edge=.35)
        m,rc=sp.draw(lambda c:(c.set_line_width(2.4),c.move_to(0,0),[c.line_to(p[0],p[1]) for p in pts[1:]],c.stroke()),(-130,-112,130,92)); sp.sheet(m,srgb('#B4B070'),rc,t=.6,curl=0)
    for i in range(12): a=r.uniform(.2,2.9); q=r.uniform(5,16); x_,y_=q*math.cos(a),8+q*.8*math.sin(a); m,rc=sp.draw(lambda c:(c.arc(x_,y_,4.6,0,7),c.fill()),(x_-6,y_-6,x_+6,y_+6)); sp.sheet(m,mixc('#D98A24','#F3B53E',r.random()),rc,t=1.,curl=.14,cw=3)
    # bụi cây ven đường
    for k,sd in (('bu1',3),('bu2',8)):
        sp=reg(k,Sp((-104,-110,108,26),1.5,L=L4,seed=sd)); P=['#8A9C4C','#A0AE58','#B8BE68','#D0CC7C','#E8DE9C']
        for x,y,q in ((-34,-26,36),(48,-24,32),(6,-42,46)): tan2(sp,x,y,q,P,Lf=(17,24),Wf=(8,11),seed=sd+int(x)+60,sq=.86)
        for i in range(5): a=r.random()*6.28; mai(sp,6+34*math.cos(a),-36+22*math.sin(a),4.6,seed=i)
    ps=prims('4.3'); 
    # cột điện, biển chỉ đường
    sp=reg('cot4',Sp((-54,-338,54,8),1.45,L=L4)); plank(sp,-6,-330,12,332,'#B49C80',ang=90,r=2,t=2,seed=3); plank(sp,-46,-316,92,9,'#A88E74',r=3,t=2,seed=5); 
    for x in (-40,40,-14,14): m,rc=sp.draw(lambda c:(c.arc(x,-321,4.6,0,7),c.fill()),(x-6,-327,x+6,-315)); sp.sheet(m,srgb('#F6EDDC'),rc,t=1.4,curl=.14,cw=2.5,edge=.7)
    ps=[p for p in prims('4.3',at=['0.16'])]; sp=reg('bien',Sp((-122,-282,120,8),1.6,L=L4)); 
    plank(sp,-5.5,-200,11,202,'#A88E74',ang=90,t=2,seed=8); M=[1,0,0,1,-2440,-794]; place(sp,[p for p in ps if p['t']!='rect'],M,rule=lambda p,i:{'t':2.4,'curl':.03} if p['t']=='path' else {'t':.4,'curl':0,'edge':.3})
    ps=prims(sym='xemay'); sp=reg('xm',Sp(bounds(ps,pad=6),1.8,L=L4)); place(sp,[p for p in ps if p['o']>.9]); 
    cong(); 
    for k in ('u1','u2','u3','du','cg','mh','da'): feather(R[k][0])
    return R
def cong():
    """mặt tiền xưởng: mái ngói, mái cổng, cột son, liễn, bảng hiệu, cánh cửa (toạ độ bản vẽ cổng 1600x1000)"""
    L=(-.45,.89); r=np.random.default_rng(9)
    W=480; sp=reg('mh',Sp((-40,-8,W+40,190),1.3,L=L)); sp.PW=W; m,rc=rect(sp,-44,-20,W+88,170); sp.sheet(m,srgb('#A85A3E'),rc,t=0,curl=0,edge=0); scales(sp,-60,W+60,4,5,w=48,h=28,col='#C8694A',seed=7,PW=W); m,rc=rect(sp,-44,150,W+88,24); hh,ww=m.shape; sp.sheet(m,grad(m,rc,sp,'#AE744A','#8E5A38'),rc,t=2.8,curl=.06,cw=4)
    for k in range(-1,9): plank(sp,k*60+12,170,22,13,'#A4693F',ang=0,r=2,t=2.,seed=3)
    # mái nhỏ trên cửa
    sp=reg('mc',Sp((378,166,1222,274),1.5,L=L)); 
    q=lambda a,b,c:[tuple((1-t)**2*a[k]+2*(1-t)*t*b[k]+t*t*c[k] for k in (0,1)) for t in np.linspace(0,1,24)]
    P=[(470,262)]+q((470,262),(458,214),(420,206))[1:]+q((420,206),(560,208),(800,186))[1:]+q((800,186),(1040,208),(1180,206))[1:]+q((1180,206),(1142,214),(1130,262))[1:]; m,rc=sp.poly(P); sc=Sp((378,166,1222,274),1.5,L=L); sc.C[:]=srgb('#A85A3E'); sc.A[:]=1; scales(sc,380,1220,196,4,w=34,h=17,col='#CE7050',seed=11); x0,y0,x1,y1=rc; sp.sheet(m,sc.C[y0:y1,x0:x1],rc,t=2.6,curl=.02,edge=.6)
    A=q((420,206),(560,208),(800,186))+q((800,186),(1040,208),(1180,206))[1:]; m,rc=sp.draw(lambda c:(c.set_line_width(9),c.move_to(*A[0]),[c.line_to(*p) for p in A[1:]],c.stroke()),(414,178,1186,214)); sp.sheet(m,srgb('#A8603E'),rc,t=1.8,curl=.12,cw=3)
    for s in (1,-1):
        X_=lambda x:800+s*(x-800); m,rc=sp.poly([(X_(422),204),(X_(400),196),(X_(386),176),(X_(400),186),(X_(420),192),(X_(430),200)]); sp.sheet(m,srgb('#B0664A'),rc,t=1.6,curl=.08,cw=3)
    # cột son
    sp=reg('cx',Sp((-14,240,78,962),1.3,L=L)); m,rc=rect(sp,0,250,64,704); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb('#CC3F2D')*(1.02-.16*np.abs(X-.22)**2+.10*np.exp(-((X-.42)/.2)**2))[...,None]; sp.sheet(m,c,rc,t=2.8,curl=.02,mott=.05)
    for y in (294,900): m,rc=rect(sp,-8,y,80,15,4); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#E2B355')*(.86+.18*np.sin(X*math.pi)+.14*np.exp(-((X-.72)/.14)**2))[...,None],rc,t=2.4,curl=.08,cw=3,edge=.7)
    # liễn đỏ
    sp=reg('li',Sp((-8,342,66,878),1.45,L=L)); m,rc=rect(sp,0,350,58,520,2); sp.sheet(m,srgb('#D9A441'),rc,t=1.6,curl=.05,cw=2,edge=.6); m,rc=rect(sp,4,354,50,512,2); sp.sheet(m,grad(m,rc,sp,'#DE4C36','#CC3B29'),rc,t=.8,curl=.02)
    for i,y in enumerate((430,560,690,810)): mai(sp,29,y,20,rot=i*.6,seed=90+i)
    # bảng hiệu
    sp=reg('bx',Sp((608,256,992,340),1.9,L=L)); plank(sp,620,266,360,62,'#8E5434',r=6,t=2.8,seed=2); m,rc=sp.draw(lambda c:(c.set_line_width(4),c.rectangle(625,271,350,52),c.stroke()),(620,266,980,328)); sp.sheet(m,srgb('#D9A441'),rc,t=1.,curl=.08,cw=2,edge=.7)
    p={'t':'text','a':{'x':'706','y':'307'},'s':{'fill':'rgb(244,178,35)','font-size':'22px','font-weight':'700','letter-spacing':'5px','txt':'XƯỞNG','text-anchor':'middle','font-family':'Be Vietnam Pro'},'m':[1,0,0,1,0,0],'o':1,'b':[640,284,136,30],'ch':[],'pt':'0'}; im,rc=raster(sp,p); sp.sheet(im[...,3],srgb('#F4B93A'),rc,t=.7,curl=0,edge=.6); lanh(sp,782,278,.11,'#F8EFDC',t=.7)
    # cánh cửa trái (cánh phải lật gương)
    sp=reg('cl',Sp((552,322,808,950),1.4,L=L)); m,rc=rect(sp,560,330,240,612); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#CE4230')*(wood(h,w,sp.S,90,r,amp=1.0)*(1.02-.05*X))[...,None],rc,t=2.4,curl=.02)
    for y,hh in ((368,236),(640,262)):
        m,rc=rect(sp,590,y,180,hh,6); sp.sheet(m,srgb('#D9A441'),rc,t=1.6,curl=.06,cw=2,edge=.7); m,rc=rect(sp,595,y+5,170,hh-10,4); h,w=m.shape; sp.mul(1-.0*m,rc); sp.sheet(m,srgb('#BC3626')*wood(h,w,sp.S,90,r,amp=.9)[...,None],rc,t=0,curl=0,edge=0); g=blur(1-m,6*sp.S); sp.C[rc[1]:rc[3],rc[0]:rc[2]]*=(1-.16*g*m)[...,None]
    mai(sp,680,486,52,rot=.2,seed=77); mai(sp,680,771,40,rot=.6,seed=78)
    for x in (604,680,756):
        for y in (350,622,924): m,rc=sp.draw(lambda c:(c.arc(x,y,6.4,0,7),c.fill()),(x-8,y-8,x+8,y+8)); sp.sheet(m,srgb('#E8B54A'),rc,t=1.8,curl=.18,cw=3,edge=.9)
    m,rc=sp.draw(lambda c:(c.set_line_width(7),c.arc(774,642,23,0,7),c.stroke()),(746,614,802,670)); sp.sheet(m,srgb('#E0AC44'),rc,t=2.,curl=.16,cw=3,edge=.9); m,rc=sp.draw(lambda c:(c.arc(774,617,11,0,7),c.fill()),(762,605,786,629)); sp.sheet(m,srgb('#E8B54A'),rc,t=2.,curl=.16,cw=4,edge=.9)
    m,rc=rect(sp,794,330,7,612); sp.sheet(m,srgb('#A8301F'),rc,t=1.4,curl=.1,cw=2)
    # chân tường đá ong
    W=320; sp=reg('da',Sp((-40,858,W+40,950),1.3,L=L)); sp.PW=W; m,rc=rect(sp,-44,868,W+88,78); sp.sheet(m,srgb('#A89A86'),rc,t=1.6,curl=0)
    for j,(y,h_) in enumerate(((877,29),(908,34))):
        for i in range(-1,3):
            x=i*160+(80 if j else 0)-40; k=np.random.default_rng(j*9+(i%2)); m,rc=rect(sp,x+1.5,y,157,h_,3)
            if m is None: continue
            hh,ww=m.shape; n=tilecrop(FINE,hh,ww,int(k.integers(900)),int(k.integers(900))); sp.sheet(m,mixc('#C6B8A2','#B4A58E',k.random())*(1+.04*n)[...,None],rc,t=1.3,curl=.05,cw=4,mott=.08)
    m,rc=rect(sp,-44,866,W+88,11); sp.sheet(m,srgb('#DCCDB4'),rc,t=2.2,curl=.08,cw=3)
