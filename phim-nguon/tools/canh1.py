"""Chặng 1: vườn quất buổi sớm"""
from do import *
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L1=(.62,.78)
def tan2(sp,cx,cy,R_,pal,Lf=(24,34),Wf=(11,15),seed=0,sq=.94,step=.50,edge_out=.10,back=True):
    """cụm lá xếp như vảy: lá dưới trước, lá trên đè lên; sáng tối theo khối cầu"""
    r=np.random.default_rng(seed); lm=sum(Lf)/2; s=lm*step; pts=[]
    if back:
        m,rc=sp.poly([(cx+R_*.86*math.cos(a)*(1+.05*math.sin(a*5+seed)),cy+R_*.86*sq*math.sin(a)*(1+.05*math.cos(a*4+seed))) for a in np.linspace(0,2*math.pi,60,endpoint=False)],pad=14); sp.sheet(m,srgb(pal[0])*.62,rc,t=1.2,curl=0,edge=0)
    y=-R_; row=0
    while y<=R_:
        x=-R_+(s*.5 if row%2 else 0)
        while x<=R_:
            px_,py_=x+r.normal(0,s*.24),y+r.normal(0,s*.22); q=math.hypot(px_,py_)/R_
            if q<1.0-edge_out*.2: pts.append((px_,py_,q))
            x+=s
        y+=s*.80; row+=1
    pts.sort(key=lambda p:-p[1]+r.normal(0,s*.35)); LL=(-sp.L[0]*.72,-sp.L[1]*.72); lz=math.sqrt(1-LL[0]**2-LL[1]**2)
    for x,y,q in pts:
        nz=math.sqrt(max(0,1-q*q)); l=x/R_*LL[0]+y/R_*LL[1]+nz*lz; t=np.clip(.10+.80*max(0,l)**1.15+r.normal(0,.085),0,.999); k=len(pal)-1; j=int(t*k); c=mixc(pal[j],pal[j+1],t*k-j)
        a=math.atan2(y*.9+R_*.55,x)+r.normal(0,.42); leaf(sp,cx+x,cy+y*sq,a,r.uniform(*Lf)*(1-.10*nz),r.uniform(*Wf),c,bend=r.normal(0,3),t=.95,fold=.09+.05*r.random(),edge=.35)
    ngon(sp,cx,cy,R_,pal,Lf,Wf,seed,sq)
TREE=['#16382A','#24583A','#357846','#57984F','#8DBB5C','#C2D777']
def ngon(sp,cx,cy,R_,pal,Lf,Wf,seed,sq=.94):
    r=np.random.default_rng(seed+500)
    for i in range(int(16+R_*.16)):
        x=r.normal(0,R_*.20);y=-R_*.58+r.normal(0,R_*.12); a=-math.pi/2+x/R_*3.2+r.normal(0,.5); t=np.clip(.62+.25*(-x/R_)+r.normal(0,.08),0,.999); k=len(pal)-1; j=int(t*k); leaf(sp,cx+x,cy+y*sq,a,r.uniform(*Lf)*.92,r.uniform(*Wf),mixc(pal[j],pal[j+1],t*k-j),bend=r.normal(0,3),t=.95,fold=.12,edge=.35)
def cay(sp,x,y,s,seed=0,pal=TREE,fruit=0,trunk='#5E3B22'):
    """cây tròn nhỏ ở xa"""
    r=np.random.default_rng(seed); m,rc=sp.draw(lambda c:(c.set_line_width(5*s),c.move_to(x,y),c.line_to(x,y-34*s),c.stroke()),(x-6*s,y-36*s,x+6*s,y)); sp.sheet(m,srgb(trunk),rc,t=.7,curl=0)
    for dx,dy,q in ((-13,-34,17),(14,-36,16),(0,-50,20)): tan2(sp,x+dx*s,y+dy*s,q*s,pal,Lf=(8*s,11*s),Wf=(4.4*s,6*s),seed=seed+int(dx)+50,step=.62)
    for i in range(fruit): a=r.random()*6.28; q=r.random()**.5*24*s; quat(sp,x+q*math.cos(a),y-42*s+q*.8*math.sin(a),3.6*s,stem=False,pores=0)
def strip(y0,y1,W,S,L=L1,**k): sp=Sp((-40,y0,W+40,y1),S,L=L,**k); sp.PW=W; return sp
def wrapx(sp,x,hw,fn):
    for d in (-sp.PW,0,sp.PW):
        if x+d+hw>sp.box[0] and x+d-hw<sp.box[2]: fn(x+d)
def ridge(W,comps,base):
    return lambda x: base+sum(a*math.sin(2*math.pi*k*x/W+p) for k,a,p in comps)
def band(sp,f,y1,col0,col1,t=1.6,n=260,**k):
    x0,x1=sp.box[0]-4,sp.box[2]+4; P=[(x0+(x1-x0)*i/n,f(x0+(x1-x0)*i/n)) for i in range(n+1)]+[(x1,y1),(x0,y1)]; m,rc=sp.poly(P,pad=12); g=grad(m,rc,sp,col0,col1); sp.sheet(m,g,rc,t=t,**k); return m,rc
def build():
    r=np.random.default_rng(11)
    # cò: thân, cánh sau, cánh trước
    for k,at in (('b0',['0.1','0.2','0.3','0.4']),('b1',['0.0']),('b2',['0.5'])):
        ps=prims(sym='co',at=at); b=bounds(ps,pad=5); sp=reg(k,Sp(b,1.7,L=L1,sh=.3,tint=(.5,.42,.36))); place(sp,ps,tk=1.2)
    W=1700
    # núi xa trong sương
    sp=reg('n1',strip(440,700,W,.62,sh=.22,tint=(.62,.55,.42))); f=ridge(W,((2,34,.4),(3,26,2.1),(5,12,.9),(11,4,.3)),545); band(sp,f,720,'#D9D6A6','#E6DFB4',t=2.4,curl=.02); f2=ridge(W,((1,18,2.6),(4,22,1.0),(7,9,2.2),(13,3,1)),590); band(sp,f2,720,'#BFCB96','#D5D8A8',t=2.4,curl=.02)
    # đồi gần hơn có rặng cây
    sp=reg('n2',strip(540,780,W,.95,sh=.34)); f=ridge(W,((1,14,.3),(3,16,2.4),(6,5,.8)),622); 
    for i in range(46):
        x=(i*W/46+r.normal(0,9))%W; s=r.uniform(.42,.72); wrapx(sp,x,40,lambda q:cay(sp,q,f(q)+5,s,seed=i,pal=['#4C7A4E','#699A5C','#8FB56E','#B9CE86']))
    band(sp,f,800,'#B4CA7F','#A2C072',t=1.8,curl=.02); f2=ridge(W,((2,10,1.1),(5,6,2.0)),668)
    for i in range(30):
        x=(i*W/30+r.normal(0,16))%W; s=r.uniform(.55,.9); wrapx(sp,x,50,lambda q:cay(sp,q,f2(q)+5,s,seed=90+i,pal=['#33633F','#4C8650','#79A95F','#A9C776']))
    band(sp,f2,800,'#9CC069','#86B258',t=1.8,curl=.02)
    # ruộng vườn giữa: luống cây
    sp=reg('n3',strip(660,860,W,1.2,sh=.42)); f=ridge(W,((1,9,2.2),(2,7,.4),(5,3,1.)),728); band(sp,f,880,'#93BE5E','#7FB04E',t=2.,curl=.02)
    for j in range(5):
        g=lambda x,j=j:f(x)+10+j*17+j*j*1.5+3*math.sin(x/90+j)
        for i in range(int(130-j*14)):
            x=i*W/(130-j*14)+r.normal(0,2); h=5+j*2.4; 
            def one(q):
                for a in (-.55,-.18,.2,.58): leaf(sp,q,g(q),-math.pi/2+a+r.normal(0,.1),h*r.uniform(.8,1.2),h*.36,mixc('#4F8A3C','#A9CB62',r.random()),t=.4,rib=False,fold=.1,edge=.25)
            wrapx(sp,x,12,one)
    # nền cỏ gần và mặt cắt đất
    sp=reg('n4',strip(748,1090,W,1.2,sh=.5)); f=ridge(W,((1,6,.2),(3,4,1.3)),804)
    for i in range(150):
        x=(i*W/150+r.normal(0,6))%W; h=r.uniform(12,30); wrapx(sp,x,34,lambda q:co(sp,q,f(q)+7,5,h,9,('#4C8538','#A6CB5C'),seed=i,w0=3))
    band(sp,f,1010,'#8CBB52','#5F9440',t=2.2,curl=.02)
    for i in range(120):
        x=r.random()*W; y=825+r.random()**1.2*120; s=.5+(y-820)/150; wrapx(sp,x,30,lambda q:co(sp,q,y,4,13*s,6*s,('#4E8A3A','#9CC659'),seed=300+i,w0=2.4*s))
    for i in range(26):
        x=r.random()*W;y=850+r.random()*90; q=r.uniform(2.2,4); c=('#FFF3D0','#F7C23A','#F6EDDC')[i%3]
        def fl(p):
            for a in range(5): m,rc=sp.draw(lambda k:(k.arc(p+q*.8*math.cos(a*1.257),y+q*.7*math.sin(a*1.257),q*.62,0,7),k.fill()),(p-9,y-9,p+9,y+9)); sp.sheet(m,srgb(c),rc,t=.35,curl=0,edge=.2)
            m,rc=sp.draw(lambda k:(k.arc(p,y,q*.42,0,7),k.fill()),(p-4,y-4,p+4,y+4)); sp.sheet(m,srgb('#E8930C'),rc,t=.3,curl=0,edge=.2)
        wrapx(sp,x,12,fl)
    g1=ridge(W,((2,5,.6),(5,3,2.)),956); band(sp,g1,1100,'#A8733F','#8E5C32',t=2.6,curl=.03); g2=ridge(W,((1,6,2.),(4,4,.6)),1012); 
    for i in range(70):
        x=r.random()*W; y=966+r.random()*40; q=r.uniform(3,13)
        def st(p): m,rc=sp.poly([(p+q*math.cos(a)*(1+.16*math.sin(3*a+i)),y+q*.55*math.sin(a)*(1+.1*math.cos(2*a+i))) for a in np.linspace(0,6.283,18,endpoint=False)]); (m is not None) and sp.sheet(m,mixc('#D8B37C','#8A7258',r.random()),rc,t=1.,curl=.08,cw=3)
        wrapx(sp,x,16,st)
    band(sp,g2,1100,'#7E5230','#6A4226',t=2.6,curl=.03)
    for i in range(40):
        x=r.random()*W; y=1026+r.random()*54; q=r.uniform(3,15)
        def st(p): m,rc=sp.poly([(p+q*math.cos(a)*(1+.16*math.sin(3*a+i)),y+q*.55*math.sin(a)) for a in np.linspace(0,6.283,18,endpoint=False)]); (m is not None) and sp.sheet(m,mixc('#B08A5E','#5E4630',r.random()),rc,t=1.,curl=.08,cw=3)
        wrapx(sp,x,18,st)
    # rễ cây
    sp=reg('re',Sp((770,940,960,1080),1.2,L=L1)); 
    for i,(x,dx,l,w) in enumerate(((862,14,110,9),(846,-34,96,7),(880,46,90,6),(834,-60,70,4),(892,70,66,4),(866,-6,126,5))):
        pts=[(x+dx*t+7*math.sin(t*7+i),946+l*t) for t in np.linspace(0,1,16)]; L_=[(p[0]-w*(1-t)**.7/2-.4,p[1]) for p,t in zip(pts,np.linspace(0,1,16))]; R_=[(p[0]+w*(1-t)**.7/2+.4,p[1]) for p,t in zip(pts,np.linspace(0,1,16))]; m,rc=sp.poly(L_+R_[::-1]); sp.sheet(m,srgb('#5A3620'),rc,t=1.2,curl=0)
    # chòi tranh, bụi tre
    ps=[p for p in prims('1.3',at=['0.2'])]; b=bounds(ps,pad=8); sp=reg('hut',Sp(b,1.5,L=L1)); place(sp,ps,rule=lambda p,i:{'mat':'wood'} if i in(0,3) else None)
    x0,y0,x1,y1=b; 
    for i in range(70):
        u=r.random(); y=666+u*30; x=70+r.uniform(-1,1)*(28+u*32); m,rc=sp.draw(lambda c:(c.set_line_width(1.5),c.move_to(x,y),c.line_to(x+r.normal(0,1)+(x-70)*.10,y+9),c.stroke()),(x-8,y-1,x+8,y+11)); sp.sheet(m,mixc('#E8CB80','#9A7436',r.random()),rc,t=.35,curl=0,edge=.3)
    ps=prims(sym='tre2'); b=bounds(ps,pad=6); sp=reg('tre',Sp(b,1.25,L=L1)); place(sp,ps)
    # thân cây và cành mang trái chính
    sp=reg('than',Sp((790,470,930,836),1.55,L=L1)); m,rc=sp.poly([(818,832),(828,806),(831,760),(826,690),(836,600),(838,480),(890,480),(892,600),(886,690),(890,760),(898,806),(912,832),(888,822),(866,826),(842,822)]); c=grad(m,rc,sp,'#7A4A2A','#5C361E'); h,w=m.shape; X=np.linspace(-1,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c*=np.clip(1.12-.42*(X*.9+.2)**2-.22*X,.4,1.3)[...,None]; sp.sheet(m,c,rc,t=2.2,curl=.02,mat='wood',ang=90)
    for i in range(26):
        x=838+r.random()*46; y=500+r.random()*300; m,rc=sp.draw(lambda k:(k.set_line_width(1.6),k.move_to(x,y),k.curve_to(x+3,y+10,x-3,y+20,x+1,y+30),k.stroke()),(x-6,y,x+6,y+31)); sp.spray(srgb('#2E170B'),m*.5,rc)
    sp=reg('canh',Sp((486,392,676,500),1.9,L=L1)); bz=lambda t:((1-t)**3*672+3*(1-t)**2*t*614+3*(1-t)*t*t*552+t**3*500,(1-t)**3*398+3*(1-t)**2*t*438+3*(1-t)*t*t*452+t**3*470); P=[bz(t) for t in np.linspace(0,1,30)]; m,rc=sp.poly([(x,y-(6.4-2.4*i/29)) for i,(x,y) in enumerate(P)]+[(x,y+(6.4-2.4*i/29)) for i,(x,y) in reversed(list(enumerate(P)))]); sp.sheet(m,grad(m,rc,sp,'#7E4A2A','#4E2A16'),rc,t=1.6,curl=0,mat='wood',ang=18); m,rc=sp.draw(lambda c:(c.set_line_width(5.4),c.move_to(500,467),c.line_to(500,492),c.stroke()),(496,466,504,493)); sp.sheet(m,srgb('#5A3A1C'),rc,t=1.,curl=0)
    # tán lá: bảy cụm rời để gió lay từng cụm
    F={0:[(936,380,30),(1000,296,26),(900,470,26),(760,250,0)],1:[(706,456,25)],3:[(766,180,24)],4:[],5:[(776,296,30)],6:[(866,204,26)],2:[(1010,470,25),(1070,400,24)]}
    C=[(890,330,214),(736,430,118),(1020,450,132),(806,236,132),(960,246,140),(776,356,86),(910,160,82)]
    for i,(x,y,q) in enumerate(C):
        sp=reg(f'c{i}',Sp((x-q-26,y-q-20,x+q+26,y+q+26),1.42,L=L1,sh=.52,seed=i)); tan2(sp,x,y,q,TREE[:5] if i in(0,2) else TREE,seed=40+i)
        for j,(a,b_,rr) in enumerate(F[i]):
            if rr: quat(sp,a,b_,rr,seed=i*7+j)
        k=np.random.default_rng(70+i)
        for a,b_,rr in F[i]:
            if rr:
                for an in (-2.5,-.7): leaf(sp,a,b_-rr*.86,an+k.normal(0,.2),30,14,mixc(TREE[3],TREE[4],k.random()),bend=3,t=1.1)
    # kéo cắt cành
    for nm,s in (('k1',-1),('k2',1)):
        sp=reg(nm,Sp((488,430,646,528),1.9,L=L1)); f=lambda y:478+(y-478)*(1 if s<0 else -1); m,rc=sp.poly([(570,f(481)),(566,f(472)),(530,f(468)),(496,f(467)),(494,f(470)),(520,f(476)),(560,f(484))]); h,w=m.shape; g=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); sp.sheet(m,srgb('#E9E6DE' if s<0 else '#C9C5BB')*(1.05-.35*np.abs(g-.45))[...,None],rc,t=1.2,curl=0,edge=.8); m,rc=sp.draw(lambda c:(c.set_line_width(8.5),c.set_line_cap(1),c.move_to(566,f(478)),c.line_to(606,f(498)),c.stroke()),(560,440,612,516)); sp.sheet(m,srgb('#D8D4CA' if s<0 else '#BFBAAE'),rc,t=1.2,curl=.08,cw=3,edge=.6); m,rc=sp.draw(lambda c:(c.set_line_width(8.5),c.arc(620,f(506),16,0,7),c.stroke()),(598,f(506)-24,642,f(506)+24)); sp.sheet(m,srgb('#C22E1F'),rc,t=1.6,curl=.10,cw=3)
        if s>0: m,rc=sp.draw(lambda c:(c.arc(566,478,5.4,0,7),c.fill()),(560,472,572,484)); sp.sheet(m,srgb('#9A9184'),rc,t=.9,curl=.1,cw=2,edge=.7)
    for k in ('n1','n2','n3','n4'): feather(R[k][0])
    nongdan(); rothung(); return R
def nongdan():
    M=[.86,0,0,.86,236,816]; L=L1; f=[p for p in prims('1.4',ids=['s1-farmer'])]; g=lambda *i:[p for p in f if p['pt'].split('~')[0] in [f'18.0.0.{k}' for k in i]]
    for nm,ids in (('f4',(1,3)),('f5',(2,4))): ps=g(*ids); sp=reg(nm,Sp(bounds(ps,pad=5),1.8,L=L)); place(sp,ps)
    # áo nâu có nếp
    ps=g(5); sp=reg('f1',Sp(bounds(ps,pad=6),1.8,L=L)); im,rc=raster(sp,ps[0]); m=im[...,3]; h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=((X+rc[0])/sp.S+sp.box[0]-236)/.86; y=((Y+rc[1])/sp.S+sp.box[1]-816)/.86; t=np.clip((y+325)/255,0,1); k=np.full((h,w),.98,np.float32)
    for cx,am,wd in ((-34,.12,7),(-12,.10,10),(12,.12,8),(34,.10,7)): c=cx*(.75+.45*t)+4*np.sin(t*3+cx); k+=am*t**.7*(np.exp(-((x-c+wd*.5)/(wd*.8))**2)-np.exp(-((x-c-wd*.5)/(wd*.8))**2))
    k*=1.10-.26*np.clip((x+20)/80,0,1); k*=.86+.16*np.clip((1-np.abs(x)/54)*4,0,1); sp.sheet(m,srgb('#8E5D3B')[None,None]*(k*cloth(h,w,sp.S,None))[...,None],rc,t=1.7,curl=.05,edge=.4)
    for x0 in (0,): m,rc=sp.draw(lambda c:(c.set_line_width(1.6),c.move_to(236,816-.86*322),c.line_to(236,816-.86*200),c.stroke()),(232,535,240,646)); sp.sheet(m,srgb('#5E3820'),rc,t=.4,curl=0)
    for q in range(4): yy=816-.86*(300-q*28); m,rc=sp.draw(lambda c:(c.arc(236,yy,2.2,0,7),c.fill()),(232,yy-3,240,yy+3)); sp.sheet(m,srgb('#D8B98A'),rc,t=.4,curl=0)
    # khăn rằn quàng cổ
    m,rc=sp.poly([(204,546),(218,536),(236,543),(254,536),(268,546),(262,560),(236,564),(210,560)]); h,w=m.shape; Y,X=np.mgrid[0:h,0:w]; ck=((X//7+Y//7)%2).astype(np.float32); sp.sheet(m,(srgb('#F6EDDC')*(1-ck[...,None]*.62)+srgb('#8E1B12')*ck[...,None]*.5),rc,t=1.3,curl=.08,cw=4)
    # đầu, nón lá chuốt vành
    ps=g(7,8); sp=reg('f2',Sp((162,424,310,556),2.0,L=L)); place(sp,ps,rule=lambda p,i:{'curl':.09,'cw':8,'t':1.1})
    for x in (224,249): m,rc=sp.draw(lambda c:(c.arc(x,504,5.4,0,7),c.fill()),(x-6,498,x+6,510)); sp.spray(srgb('#D8694A'),blur(m,2.6)*.36,rc)
    ax,ay=236,816-.86*450; hw=.86*78; by=816-.86*378; pts=[(ax-hw,by),(ax,ay),(ax+hw,by)]+[(ax+hw*math.cos(a),by+9*math.sin(a)) for a in np.linspace(0,math.pi,24)]; m,rc=sp.poly(pts); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S+sp.box[0]-ax; y=(Y+rc[1])/sp.S+sp.box[1]-ay; H=by-ay; tt=np.clip(y/H,0,1.2); an=np.where(tt>.01,x/np.maximum(hw*tt,1e-3),0); an=np.clip(an,-1,1); th=np.arcsin(an); li=np.clip(.80+.30*np.cos(th+.75),0,1.2); rib=.5+.5*np.cos(th*34); ring=.5+.5*np.cos((tt+.035*np.cos(th))*2*math.pi*13); c=srgb('#EAD9A4')[None,None]*(li*(1-.10*rib*tt)*(1-.13*ring**6))[...,None]; c*=(1+.05*tilecrop(FINE,h,w,5,5))[...,None]; sp.sheet(m,c,rc,t=1.7,curl=0,edge=.6)
    # tay và rổ quất
    cx,cy=236+.86*78,816-.86*236; sp=reg('f3',Sp((228,540,380,680),1.9,L=L)); m,rc=sp.draw(lambda c:(c.save(),c.translate(cx,cy),c.scale(67,14),c.arc(0,0,1,0,7),c.restore(),c.fill()),(cx-68,cy-15,cx+68,cy+15)); sp.sheet(m,srgb('#6E431C'),rc,t=1.,curl=0)
    for x,y,rr,s in ((272,598,20,1),(336,600,20,2),(304,592,22,3),(288,606,20,4),(322,608,20,5)): quat(sp,x,y,rr,seed=s)
    body=[(cx-67+134*i/20,cy+14*math.sqrt(max(0,1-((i-10)/10)**2))) for i in range(21)]+[(cx+58,cy+34),(cx+36,cy+48),(cx,cy+52),(cx-36,cy+48),(cx-58,cy+34)]; kagome(sp,body,pitch=13,w=6.2,ox=cx,oy=cy+20,shade=lambda x,y:np.clip(1.05-.45*np.clip(np.abs(x-cx)/67,0,1)**2.2,.4,1.1))
    P=[(cx-68+136*i/40,cy+14*math.sqrt(max(0,1-((i-20)/20)**2))) for i in range(41)]; quai(sp,lambda t:(cx-67*math.cos(math.pi*t),cy+14.5*math.sin(math.pi*t)),8.2,twist=6,t=1.4)
    # ống tay
    A=(236+.86*24,816-.86*300);B=(236+.86*62,816-.86*216); m,rc=sp.draw(lambda c:(c.set_line_width(21),c.set_line_cap(1),c.move_to(*A),c.curve_to(276,574,292,598,*B),c.stroke()),(240,540,306,642)); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); sp.sheet(m,srgb('#7E4F31')[None,None]*(1.12-.30*(X/w))[...,None],rc,t=1.8,curl=.09,cw=7)
    m,rc=sp.draw(lambda c:(c.arc(B[0],B[1]+6,11.5,0,7),c.fill()),(B[0]-13,B[1]-7,B[0]+13,B[1]+19)); sp.sheet(m,srgb('#DFAE84'),rc,t=1.3,curl=.12,cw=6)
def rothung():
    # rổ dưới gốc cây: lòng rổ và thành rổ tách rời để quất rơi vào giữa
    sp=reg('r1',Sp((676,742,864,786),1.7,L=L1)); m,rc=sp.draw(lambda c:(c.save(),c.translate(770,764),c.scale(86,15),c.arc(0,0,1,0,7),c.restore(),c.fill()),(683,748,857,780)); sp.sheet(m,grad(m,rc,sp,'#5A3414','#8E5A2A'),rc,t=1.2,curl=0,mat='bamboo')
    sp=reg('r2',Sp((672,752,868,838),1.8,L=L1)); body=[(684+172*i/24,764+15*math.sqrt(max(0,1-((i-12)/12)**2))) for i in range(25)]+[(848,794),(832,812),(806,824),(770,828),(734,824),(708,812),(692,794)]; kagome(sp,body,pitch=16,w=6.8,ox=770,oy=794,shade=lambda x,y:np.clip(1.05-.45*np.clip(np.abs(x-770)/86,0,1)**2.2,.4,1.1)); quai(sp,lambda t:(770-86*math.cos(math.pi*t),764+15.5*math.sin(math.pi*t)),9.5,twist=6.5,t=1.5)
def trong():
    """bản đồ độ cao trống đồng cho cảnh mở màn"""
    S=1400/964.; sp=Sp((-482,-482,482,482),S,L=(.5,.8)); H=np.zeros((sp.Hh,sp.W),np.float32)
    for p in prims(sym='trongdong'):
        sw=p['s'].get('stroke-width','1px'); im,rc=raster(sp,p,style={'stroke-width':f'{float(sw[:-2])*1.45}px'} if p['s'].get('stroke') else {}); a=im[...,3]; x0,y0,x1,y1=rc; H[y0:y1,x0:x1]=np.maximum(H[y0:y1,x0:x1],a)
    # ngôi sao giữa dày, có sống
    Y,X=np.mgrid[0:sp.Hh,0:sp.W].astype(np.float32); x=(X+.5)/S-482;y=(Y+.5)/S-482; r=np.hypot(x,y); star=(r<76)&(H>.5); d=cv2.distanceTransform(star.astype(np.uint8),cv2.DIST_L2,5)/S; h=H*.72; h=np.where(r<80,np.clip(H*.45+d/14,0,1),h)
    # vành trống nổi xen kẽ
    zone=np.zeros_like(r)
    for a,b,v in ((86,96,.10),(150,160,.10),(226,238,.12),(318,330,.12),(372,384,.12),(452,470,.16)): zone+=v*np.clip((r-a+2)/4,0,1)*np.clip((b-r+2)/4,0,1)
    h=np.clip(blur(h,.7)+zone*(1-H),0,1); return h
def tiles(tile): h=trong(); tile('trong',np.repeat(h[...,None],3,2),q=80,small=.55)
if __name__=='__main__':
    import time; from dong import *; t=time.time(); build(); print('ve',time.time()-t); atlas(1,R)
    h=trong(); tile('trong',np.repeat(h[...,None],3,2),q=80,small=.55); b=cv2.imread('/tmp/c1.png',cv2.IMREAD_UNCHANGED); b=b[...,:3].astype(np.float32)*(b[...,3:]/255.)+np.float32([176,226,243])*(1-b[...,3:]/255.); cv2.imwrite('/tmp/c1v.jpg',b.astype(np.uint8),[1,85]); print(b.shape,time.time()-t)
