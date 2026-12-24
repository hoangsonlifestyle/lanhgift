"""Chặng 3: bàn đóng hộp, giấy hoa thị vàng, bàn sơn mài đỏ"""
from do import *
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L3=(.62,.78)
def cot(reg,k,L,panel=True,wood_='#7A4322'):
    """cột gỗ có câu đối, dùng làm mép cảnh"""
    sp=reg(k,Sp((-14,-40,92,1080),1.3,L=L)); plank(sp,0,-60,74,1160,wood_,ang=90,t=2.8,seed=5,c2='#5E3018',amp=1.3); m,rc=rect(sp,0,-60,74,1160); X=np.linspace(-1,1,m.shape[1],dtype=np.float32)[None]*np.ones((m.shape[0],1),np.float32); x0,y0,x1,y1=rc; sp.C[y0:y1,x0:x1]*=(1.12-.42*np.abs(X+.25)**2)[...,None]
    for y in (116,896):
        m,rc=rect(sp,-6,y,86,18,4); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#D9A441')*(.62+.5*np.sin(X*math.pi)+.45*np.exp(-((X-.28)/.09)**2))[...,None],rc,t=2.4,curl=.08,cw=3,edge=.7)
    if panel:
        m,rc=rect(sp,10,168,54,644,3); sp.sheet(m,srgb('#D9A441'),rc,t=1.6,curl=.05,cw=2,edge=.6); m,rc=rect(sp,14,172,46,636,2); sp.sheet(m,grad(m,rc,sp,'#CB3423','#A32016'),rc,t=.8,curl=.02)
        for i in range(6): mai(sp,37,230+i*110,17,rot=i*.5,seed=80+i)
def build():
    # ba thẻ treo: thủ công, an toàn, rõ nguồn gốc
    for i,k in enumerate(('0','1','2')):
        ps=prims('3.0',at=[f'2.0.{k}']); b=bounds(ps,pad=7); sp=reg(f'te{i+1}',Sp(b,1.9,L=L3)); 
        place(sp,ps,rule=lambda p,j:{'t':.6,'curl':.1,'cw':2,'mat':'wood','ang':90} if j==0 else {'t':1.8,'curl':.035} if j==1 else {'t':.5,'curl':.12,'cw':1.5,'edge':.8} if j in(2,3) else {'t':.35,'curl':0,'edge':.35})
    ps=prims(sym='phao'); sp=reg('ph',Sp(bounds(ps,pad=5),1.5,L=L3)); place(sp,ps)
    sp=reg('dy',Sp((-4,-6,118,6),1.8,L=L3)); quai(sp,lambda t:(-3+120*t,0),4.2,cols=('#D8523C','#A8261A','#6E130C'),twist=5,t=1.)
    # cuộn dây đay
    sp=reg('cd',Sp((280,656,364,740),1.9,L=L3)); m,rc=sp.draw(lambda c:(c.arc(322,698,34,0,7),c.fill()),(287,663,357,733)); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=((X+rc[0])/sp.S+sp.box[0]-322)/34; y=((Y+rc[1])/sp.S+sp.box[1]-698)/34; nz=np.sqrt(np.clip(1-x*x-y*y,0,1)); l=np.clip(-.45*x-.6*y+.62*nz,0,1); sp.sheet(m,srgb('#B4905A')*(.42+.75*l)[...,None],rc,t=2.4,curl=0); r=np.random.default_rng(5)
    for g in range(6):
        a=r.uniform(-.9,.9)+(g%3)*1.05; 
        for k in range(-7,8):
            o=k*3.1; q=math.sqrt(max(0,33.4**2-o*o)); bend=r.uniform(7,11)*(1 if g%2 else -1)*(1-abs(k)/9); p0,p1=(-q,o),(q,o); c_=[( (1-t)**2*p0[0]+2*(1-t)*t*0+t*t*p1[0], (1-t)**2*p0[1]+2*(1-t)*t*(o+bend)+t*t*p1[1]) for t in np.linspace(0,1,18)]; ca,sa=math.cos(a),math.sin(a); W_=[(322+u*ca-v*sa,698+u*sa+v*ca) for u,v in c_]; W_=[(u,v) for u,v in W_ if (u-322)**2+(v-698)**2<34.5**2]
            if len(W_)<4: continue
            m,rc=sp.draw(lambda c:(c.set_line_width(2.5),c.set_line_cap(1),c.move_to(*W_[0]),[c.line_to(*z) for z in W_[1:]],c.stroke()),(286,662,358,734)); mx=W_[len(W_)//2]; dx,dy=(mx[0]-322)/34,(mx[1]-698)/34; s=.62+.55*max(0,-.5*dx-.6*dy+.55); sp.sheet(m,srgb('#DDBE84')*s*(1+r.normal()*.05),rc,t=.6,curl=.12,cw=1.6,edge=.4,mott=.03)
    # ống ruy băng lụa đỏ và dải ruy băng trên bàn
    sp=reg('rb',Sp((764,626,892,748),1.9,L=L3)); e=lambda y,rx,ry:sp.draw(lambda c:(c.save(),c.translate(828,y),c.scale(rx,ry),c.arc(0,0,1,0,7),c.restore(),c.fill()),(828-rx-1,y-ry-1,828+rx+1,y+ry+1))
    m,rc=e(733,54,12); sp.sheet(m,grad(m,rc,sp,'#A66E42','#6E4022'),rc,t=2.2,curl=.05,cw=3,mat='wood'); m,rc=e(728,54,12); sp.sheet(m,grad(m,rc,sp,'#B57A4C','#8A5430'),rc,t=1,curl=.02,mat='wood')
    pts=[(786+84*i/20,646+9*math.sqrt(max(0,1-((i-10)/10)**2))) for i in range(21)]+[(870-84*i/20,724+9*math.sqrt(max(0,1-((i-10)/10)**2))) for i in range(21)]; m,rc=sp.poly(pts); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); Y=np.linspace(0,1,h,dtype=np.float32)[:,None]*np.ones((1,w),np.float32); ln=.5+.5*np.sin((Y+.05*np.sin(X*3.1))*2*math.pi*9); c=srgb('#C62C1D')*(.44+.62*np.sin(X*math.pi)**1.2+.42*np.exp(-((X-.30)/.07)**2)+.10*ln)[...,None]; sp.sheet(m,c,rc,t=1.4,curl=0,edge=.2)
    m,rc=e(646,54,12); sp.sheet(m,grad(m,rc,sp,'#C48A58','#9A6238'),rc,t=2.2,curl=.05,cw=3,mat='wood'); m,rc=e(646,15,4); sp.sheet(m,srgb('#4A2A18'),rc,t=0,curl=0,edge=0)
    sp=reg('ry',Sp((630,704,800,764),1.8,L=L3)); f=lambda t:((1-t)**3*794+3*(1-t)**2*t*730+3*(1-t)*t*t*700+t**3*642,(1-t)**3*738+3*(1-t)**2*t*704+3*(1-t)*t*t*758+t**3*742); A=[];B=[];N=60
    for i in range(N+1):
        t=i/N; x,y=f(t); x2,y2=f(min(1,t+.01)); a=math.atan2(y2-y,x2-x); w=8.5+2.2*math.sin(t*7); A.append((x-math.sin(a)*w,y+math.cos(a)*w*.8)); B.append((x+math.sin(a)*w,y-math.cos(a)*w*.8))
    m,rc=sp.poly(A+B[::-1]); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#C62C1D')*(.80+.40*np.sin(X*13+.6)+.22*np.exp(-((X-.42)/.05)**2))[...,None],rc,t=1.4,curl=.08,cw=4,edge=.5)
    # tờ giấy lót dưới hộp
    sp=reg('gl',Sp((290,694,712,744),1.6,L=L3)); m,rc=sp.poly([(300,735),(380,705),(622,705),(702,735)]); sp.sheet(m,grad(m,rc,sp,'#EFE4CC','#FFF8E8'),rc,t=1.,curl=.02,edge=.7); 
    for a,b in (((420,705),(396,735)),((580,705),(606,735)),((340,720),(662,720))): m,rc=sp.draw(lambda c:(c.set_line_width(1.2),c.move_to(*a),c.line_to(*b),c.stroke()),(min(a[0],b[0])-2,min(a[1],b[1])-2,max(a[0],b[0])+2,max(a[1],b[1])+2)); sp.spray(srgb('#B9A887'),m*.55,rc)
    # hộp mở: lòng hộp với giấy lụa vò, thân, nắp, đai, tem
    sp=reg('ha',Sp((368,560,660,656),1.75,L=L3)); m,rc=sp.poly([(380,614),(408,596),(648,596),(620,614)]); sp.sheet(m,srgb('#8E6E3E'),rc,t=1.4,curl=0); m,rc=rect(sp,384,604,252,48); sp.sheet(m,srgb('#6E5228'),rc,t=0,curl=0,edge=0); r=np.random.default_rng(12)
    for i in range(46):
        x=392+r.random()*226; y=612+r.random()*30; h=r.uniform(18,40)*(1.-.35*abs(x-505)/115); w=r.uniform(16,30); tip=(x+r.normal(0,7),y-h); P=[(x-w/2,y),(x-w*.28,y-h*.55+r.normal(0,3)),tip,(x+w*.30,y-h*.5+r.normal(0,3)),(x+w/2,y)]; m,rc=sp.poly(P); mid=[(x-w/2,y),(x-w*.28,y-h*.55),tip,(x+r.normal(0,3),y)]; k=.90+.16*r.random(); 
        if m is None: continue
        hh=m.shape[0]; g=np.linspace(1.12,.82,hh,dtype=np.float32)[:,None]*np.ones((1,m.shape[1]),np.float32); sp.sheet(m,srgb('#FFF6E4')*k*g[...,None],rc,t=.9,curl=.04,cw=4,edge=.5); m2,r2=sp.poly(mid); sp.spray(srgb('#C9B48C'),m2*.22 if m2 is not None else None,r2)
    f=lambda *a:[p for p in prims('3.4') if p['pt'] in a]
    sp=reg('hb',Sp((370,588,658,738),1.75,L=L3)); place(sp,f('0.0.0','0.0.1','0.0.2'),rule=lambda p,i:{'t':1.2,'curl':.03} if i<2 else {}); m,rc=rect(sp,380,614,240,5); sp.sheet(m,srgb('#F6E6C4'),rc,t=.6,curl=0,edge=.6)
    sp=reg('hc',Sp((364,544,664,622),1.75,L=L3)); place(sp,f('0.0.3.0','0.0.3.1','0.0.3.2'),rule=lambda p,i:{'t':1.6,'curl':.03})
    sp=reg('hd',Sp((470,545,558,738),1.75,L=L3)); place(sp,f('0.0.4.0','0.0.4.1'),rule=lambda p,i:{'t':1.2,'curl':.05,'cw':3})
    ps=[p for p in prims('3.4') if p['pt'].startswith('0.0.5')]; sp=reg('he',Sp((464,632,536,704),2.0,L=L3)); place(sp,ps,rule=lambda p,i:{'t':1.8,'curl':.10,'cw':3} if i==0 else {'t':.3,'curl':0,'edge':.2})
    cot(reg,'co3',L3)
    return R
def tiles(tile):
    S=2.3; W=140; sp=Sp((0,0,W,W),S,L=L3,sh=.42,tint=(.62,.36,.10)); sp.C[:]=srgb('#EDB94F'); sp.A[:]=1; sp.C*=(1+.0*sp.A)[...,None]
    for j in (-1,0,1,2):
        for i in (-1,0,1,2):
            x,y=i*70,j*70
            for dx,dy in ((35,25),(35,45),(25,35),(45,35)):
                m,rc=sp.draw(lambda c:(c.arc(x+dx,y+dy,8.2,0,7),c.fill()),(x+dx-9,y+dy-9,x+dx+9,y+dy+9)); sp.sheet(m,srgb('#DFA338'),rc,t=.7,curl=.05,cw=3,edge=.45,mott=0)
            m,rc=sp.draw(lambda c:(c.arc(x+35,y+35,5.2,0,7),c.fill()),(x+29,y+29,x+41,y+41)); sp.sheet(m,srgb('#F9D67A'),rc,t=.7,curl=.08,cw=2,edge=.5,mott=0)
            m,rc=sp.poly([(x,y-7.5),(x+7.5,y),(x,y+7.5),(x-7.5,y)]); sp.sheet(m,srgb('#DFA338'),rc,t=.7,curl=.05,cw=3,edge=.45,mott=0)
    tile('hoathi',sp.C,q=80)
    # bóng lá tre và song cửa hắt lên tường (gobo), lặp được
    N=640; im=np.ones((N,N),np.float32); r=np.random.default_rng(21)
    def leafs(cx,cy,a,L,n,k,b):
        g=np.zeros((N,N),np.float32)
        for i in range(n):
            t=i/n; x,y=cx+math.cos(a)*L*t,cy+math.sin(a)*L*t+18*math.sin(t*3)
            for s in (-1,1):
                an=a+s*(.55+.3*r.random()); l=L*.20*(1-.4*t)*r.uniform(.8,1.2); up,dn,_=leafpts(l,l*.17); P=np.float32(xf(up+dn[::-1],x,y,an))
                for ox in (-N,0,N):
                    for oy in (-N,0,N): 
                        q=P+[ox,oy]
                        if q[:,0].max()<0 or q[:,0].min()>N or q[:,1].max()<0 or q[:,1].min()>N: continue
                        cv2.fillPoly(g,[np.int32(q*16)],1,cv2.LINE_AA,4)
            p0=(cx+math.cos(a)*L*t,cy+math.sin(a)*L*t+18*math.sin(t*3)); t2=(i+1)/n; p1=(cx+math.cos(a)*L*t2,cy+math.sin(a)*L*t2+18*math.sin(t2*3))
            for ox in (-N,0,N):
                for oy in (-N,0,N): cv2.line(g,(int((p0[0]+ox)*16),int((p0[1]+oy)*16)),(int((p1[0]+ox)*16),int((p1[1]+oy)*16)),1,2,cv2.LINE_AA,4)
        g=np.tile(g,(3,3)); g=cv2.GaussianBlur(g,(0,0),b)[N:2*N,N:2*N]; return 1-k*g
    for a in ((60,40,.55,330,9,.75,3.2),(420,-20,1.0,300,8,.7,4.2),(560,300,2.4,320,9,.6,6),(200,420,-.3,300,8,.55,7),(20,560,.2,260,7,.5,8)): im*=leafs(*a)
    tile('bongla',np.repeat(np.clip(im,0,1)[...,None],3,2),q=70,small=.6)
