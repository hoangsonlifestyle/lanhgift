"""Kho hình dùng chung: dê, quất, giỏ, hộp, người, hoa mai, mây, đèn lồng"""
from do import *
import xe as _xe
R={}
def reg(k,sp,**o): R[k]=(sp,o); return sp
L0=(.5,.87)
def build():
    # dê Mùi: thân và đầu rời để gật gù
    ps=prims(sym='de',at=['0.1','0.2','0.3','0.4']); b=bounds(ps,pad=5); sp=reg('dt',Sp(b,2.6,L=L0,sh=.42)); place(sp,ps,rule=lambda p,i:{'t':.9 if p['s'].get('fill','').startswith('rgb(251') else None})
    ps=prims(sym='de',at=['0.5','0.6','0.7','0.8','0.9','0.10','0.11','0.12','0.13']); b=bounds(ps,pad=5); sp=reg('dd',Sp(b,2.6,L=L0,sh=.42)); place(sp,ps)
    # quất
    sp=reg('q',Sp((-66,-72,66,66),2.5,L=L0)); quat(sp,0,0,60,seed=4); 
    sp=reg('qx',Sp((-66,-72,66,66),1.5,L=L0)); quat(sp,0,0,60,kind='xanh',seed=4)
    for i in range(3): sp=reg(f'q{i+1}',Sp((-30,-32,30,30),2.0,L=L0)); quat(sp,0,0,26,seed=20+i,kind=('chin','hong','chin')[i],pores=.8)
    # lá quất
    for i,(c,bd) in enumerate([('#3F7F45',6),('#5E9A4A',-7),('#2F6A3C',3)]): sp=reg(f'l{i+1}',Sp((-6,-34,112,34),2.0,L=L0)); m,rc=sp.draw(lambda c_:(c_.set_line_width(3),c_.move_to(-4,0),c_.line_to(10,0),c_.stroke()),(-5,-3,11,3)); sp.sheet(m,srgb('#5A3A1C'),rc,t=.6,curl=0); leaf(sp,5,0,0,100,42,c,bend=bd,t=1.1,fold=.15)
    # thẻ dấu tích trên giỏ: dùng ở bàn kiểm, trước cửa nhà và phần Đặt quà
    ps=prims(sym='the'); sp=reg('the',Sp(bounds(ps,pad=6),2.0,L=L0)); place(sp,ps,rule=lambda p,i:{'t':1.6,'curl':.06} if i==1 else {'t':.6,'curl':.05,'cw':2})
    matroi()
    # hoa mai, nụ, cánh
    for i in range(3): sp=reg(f'm{i+1}',Sp((-42,-42,42,42),1.9,L=L0,sh=.55)); mai(sp,0,0,37,rot=.4*i,seed=30+i)
    sp=reg('mn',Sp((-16,-20,16,20),2.0,L=L0)); mai(sp,0,2,13,bud=True,seed=3)
    sp=reg('mp',Sp((-15,-13,15,13),2.4,L=L0)); pts=[(13*math.cos(t)*(1+.08*math.sin(3*t)),10*math.sin(t)) for t in np.linspace(0,6.283,30,endpoint=False)]; m,rc=sp.poly(pts); sp.sheet(m,grad(m,rc,sp,'#FFE07A','#F0A41C'),rc,t=.6,curl=.10,cw=4)
    sp=reg('nh',Sp((184,-52,392,184),1.7,L=L0)); r=np.random.default_rng(6)
    for P,w0,w1 in (([(330,-40),(320,40),(290,110),(236,170)],9,4.4),([(300,70),(330,96),(352,104),(380,104)],5.4,2.6),([(262,134),(236,150),(214,150),(192,140)],5,2.4),([(318,10),(336,4),(346,-6),(352,-20)],4,1.8)):
        bz=[tuple((1-t)**3*P[0][k]+3*(1-t)**2*t*P[1][k]+3*(1-t)*t*t*P[2][k]+t**3*P[3][k] for k in (0,1)) for t in np.linspace(0,1,26)]; A=[];B=[]
        for i,(x,y) in enumerate(bz):
            q=bz[min(25,i+1)];p0=bz[max(0,i-1)]; a=math.atan2(q[1]-p0[1],q[0]-p0[0]); w=(w0+(w1-w0)*i/25)*(1+.10*math.sin(i*1.7)); A.append((x-math.sin(a)*w/2,y+math.cos(a)*w/2)); B.append((x+math.sin(a)*w/2,y-math.cos(a)*w/2))
        m,rc=sp.poly(A+B[::-1]); sp.sheet(m,srgb('#8A5632'),rc,t=1.4,curl=.12,cw=3,mat='wood',ang=60)
    # mây
    for k,s in (('ma','may'),('mb','may2')):
        ps=prims(sym=s); b=bounds(ps,pad=6); sp=reg(k,Sp(b,1.35,L=L0,sh=.30,tint=(.55,.42,.36))); place(sp,ps,tk=1.5)
    # đèn lồng (thân riêng để toả sáng)
    ps=prims(sym='denlong'); b=bounds(ps,pad=5); sp=reg('dl',Sp(b,1.6,L=L0)); place(sp,ps)
    for i in range(2): sp=reg(f'mu{i+1}',Sp((-56,-56,56,56),2.3,L=L0)); mut(sp,0,0,47,seed=3+i)
    # hộp quà gói tay
    hop()
    gio(); nguoi(); _xe.xe(reg)
    return R
def matroi():
    sp=reg('sun',Sp((-96,-96,96,96),2.0,L=L0,sh=0)); Y,X=np.mgrid[0:sp.Hh,0:sp.W].astype(np.float32); x=(X+.5)/sp.S-96; y=(Y+.5)/sp.S-96; d=np.hypot(x,y); a=np.clip((82-d)/22,0,1); a=a*a*(3-2*a); t=np.clip(d/76,0,1)[...,None]
    c=srgb('#FFF3C4')*(1-t)+srgb('#FFCF62')*t; pts=[]
    for i in range(14): pts+= [(63*math.sin(i*math.pi/7),-63*math.cos(i*math.pi/7)),(20*math.sin((i+.5)*math.pi/7),-20*math.cos((i+.5)*math.pi/7))]
    m,rc=sp.poly(pts); s=np.zeros_like(d); s[rc[1]:rc[3],rc[0]:rc[2]]=m; s=blur(s,1.3*sp.S); k=(s*(.80-.20*t[...,0]))[...,None]; c=c*(1-k)+srgb('#FFB43E')*k; g=np.exp(-(d/20)**2)[...,None]; c=c*(1-.7*g)+srgb('#FFF8D8')*.7*g
    sp.C[:]=c*a[...,None]; sp.A[:]=a
def hop():
    b=(-134,-188,162,8); sp=reg('hop',Sp(b,1.75,L=L0,sh=.5)); ps=prims(sym='hop')
    def rule(p,i):
        f=p['s'].get('fill','')
        if i==1: return {'t':1.2,'curl':.03}
        if i in(6,): return {'t':1.8,'curl':.03}
        if i in(0,4): return {'t':.6,'curl':.02}
        if i==5: return {'t':1.,'curl':.02}
        if i in(7,): return {'t':1.1,'curl':.05,'cw':3}
        if i==8: return {'t':1.0,'curl':.04,'cw':3}
        if i==10: return {'t':1.7,'curl':.10,'cw':3}
        return {}
    place(sp,ps,rule=rule)
    # thớ giấy kraft mảnh, nếp gấp giấy gói ở cạnh hộp
    r=np.random.default_rng(2)
    for x in (-120,120):
        pass
def gio():
    # lưng giỏ và lòng giỏ
    sp=reg('gb',Sp((-156,-212,156,-160),1.7,L=L0)); m,rc=sp.draw(lambda c:(c.save(),c.translate(0,-186),c.scale(146,15),c.arc(0,0,1,0,7),c.restore(),c.fill()),(-147,-202,147,-170)); sp.sheet(m,grad(m,rc,sp,'#D2A768','#B58A4C'),rc,t=1.5,curl=0,mat='bamboo'); m,rc=sp.draw(lambda c:(c.save(),c.translate(0,-181),c.scale(134,9),c.arc(0,0,1,0,7),c.restore(),c.fill()),(-135,-191,135,-171)); sp.sheet(blur(m,1.2*sp.S),srgb('#9C6A40'),rc,t=0,curl=0,edge=0)
    # thân giỏ đan mắt cáo, hở thấy giấy rơm đỏ
    sp=reg('gt',Sp((-150,-176,150,14),1.9,L=L0)); body=[(-145,-170),(145,-170),(129,-10)]+[(129-17*(1-math.cos(a)),-10+15*math.sin(a)) for a in np.linspace(0,math.pi/2,7)]+[(-129+17*(1-math.cos(a)),-10+15*math.sin(a)) for a in np.linspace(math.pi/2,0,7)]+[(-129,-10)]
    wp=lambda x,y:(x/(1-.11*np.clip((y+170)/176,0,1)),y); shd=lambda x,y:np.clip(1.03-.15*np.clip(np.abs(x)/145,0,1)**3-.07*np.clip((y+60)/66,0,1),.4,1.1)
    kagome(sp,body,pitch=25,w=8.6,ox=0,oy=-82,inner=rom(),warp=wp,shade=shd)
    # chân đế quấn lạt
    vanh(sp,-131,131,1,13,step=9)
    for x in (-143,143):
        pass
    sp=reg('gv',Sp((-158,-198,158,-158),1.9,L=L0)); vanh(sp,-152,152,-178,25,step=11.5)
    sp=reg('gd',Sp((-54,-203,54,14),2.0,L=L0)); dai(sp,-46,-196,92,204)
    bez=lambda t:((1-t)**3*-92+3*(1-t)**2*t*-92+3*(1-t)*t*t*92+t**3*92,(1-t)**3*-180+3*(1-t)**2*t*-350+3*(1-t)*t*t*-350+t**3*-180)
    sp=reg('gq',Sp((-112,-322,112,-166),1.9,L=L0)); quai(sp,bez,17)
    # chai thuỷ tinh
    sp=reg('gc',Sp((-128,-314,-70,-140),1.9,L=L0)); m,rc=rect(sp,-120,-266,42,124,11); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb('#D08E34')*(1-np.sin(X*math.pi)[...,None]**.7)+srgb('#F0B650')*np.sin(X*math.pi)[...,None]**.7; c+=np.float32([1,.95,.8])*(.26*np.exp(-((X-.25)/.09)**2)+.10*np.exp(-((X-.80)/.06)**2))[...,None]; Y=np.linspace(0,1,h,dtype=np.float32)[:,None]; c*=(1.05-.10*Y)[...,None]; sp.sheet(m,c,rc,t=1.6,curl=0,edge=.2,mott=0)
    m,rc=rect(sp,-109,-292,20,32,4); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb('#D9A244')*(.84+.26*np.sin(X*math.pi))[...,None]+(.22*np.exp(-((X-.28)/.12)**2))[...,None]; sp.sheet(m,c,rc,t=1,curl=0,edge=.2,mott=0)
    m,rc=rect(sp,-113,-306,28,18,3); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); c=srgb('#D8D3C8')*(.84+.22*np.sin(X*math.pi*1.0)+.12*np.exp(-((X-.3)/.14)**2))[...,None]; sp.sheet(m,c,rc,t=1,curl=0,edge=.3,mott=0)
    m,rc=rect(sp,-120,-238,42,40); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#FBF3E2')*(.90+.12*np.sin(X*math.pi))[...,None],rc,t=.6,curl=0,edge=.3); lanh(sp,-114,-222,.031,'#B5281C',t=.1)
    # bó nan buộc lạt
    sp=reg('gn',Sp((62,-290,132,-140),1.9,L=L0)); r=np.random.default_rng(8)
    for i in range(34):
        t=(i*13%34)/33; x=75+t*44; dx=(t-.5)*10; m,rc=sp.draw(lambda c:(c.set_line_width(3.1),c.move_to(x,-146),c.line_to(x+dx,-272-r.uniform(0,10)),c.stroke()),(min(x,x+dx)-3,-286,max(x,x+dx)+3,-144)); sp.sheet(m,mixc('#F3E0AE','#C6A262',r.random()*.9),rc,t=.5,curl=0,edge=.45)
    m,rc=rect(sp,69,-226,56,13,3); h,w=m.shape; X=np.linspace(0,1,w,dtype=np.float32)[None]*np.ones((h,1),np.float32); sp.sheet(m,srgb('#E2B355')*(.84+.24*np.sin(X*math.pi)+.12*np.exp(-((X-.3)/.14)**2))[...,None],rc,t=1.,curl=0,edge=.4)
def nguoi():
    # chân, đầu tóc, áo dài (áo để trắng xám, tô màu khi vẽ)
    ps=prims(sym='nguoi',at=['0.0','0.1','0.2','0.3']); sp=reg('nc',Sp((-36,-86,40,8),1.8,L=L0)); place(sp,ps)
    sp=reg('na',Sp((-68,-342,68,-46),1.8,L=L0)); ps=prims(sym='nguoi',at=['0.4']); im,rc=raster(sp,ps[0]); m=im[...,3]; h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S+sp.box[0]; y=(Y+rc[1])/sp.S+sp.box[1]; t=np.clip((y+330)/270,0,1)
    f=np.ones((h,w),np.float32)*.95
    for cx,am,wd,k in ((-30,.10,7,.55),(-12,.07,9,.25),(16,.12,8,.45),(34,.09,6,.7),(2,.05,14,.1)):
        c=cx*(.62+.62*t)+4*np.sin(t*3+cx); f+=am*.52*t**.8*(np.exp(-((x-c+wd*.55)/(wd*.8))**2)-np.exp(-((x-c-wd*.45)/(wd*.8))**2))
    edge=np.clip(1-np.abs(x)/(42+18*t),0,1); f*=.92+.09*np.clip(edge*3.2,0,1); f*=1.03-.09*np.clip((x*sp.L[0]+30)/90,0,1); f*=1-.05*t; f=f*cloth(h,w,sp.S,None); sp.sheet(m,np.repeat(f[...,None],3,2),rc,t=1.6,curl=.05,edge=.35,mott=.03)
    for p in prims(sym='nguoi',at=['0.6','0.7']):
        im,rc=raster(sp,p,style={'stroke':'rgb(120,120,120)','stroke-width':'2.2px'}); sp.sheet(im[...,3]*.75,srgb('#8A8A8A'),rc,t=.4,curl=0,edge=.2)
    ps=prims(sym='nguoi',at=['0.8','0.9','0.10','0.11']); sp=reg('nd',Sp((-48,-416,40,-318),2.0,L=L0)); place(sp,ps[:2],rule=lambda p,i:{'t':1.,'curl':.09,'cw':9})
    # má hồng, tai, nét tóc
    for x in (-14,15): 
        m,rc=sp.draw(lambda c:(c.arc(x,-366,6.5,0,7),c.fill()),(x-7,-373,x+7,-359)); sp.spray(srgb('#E07A5A'),blur(m,3)*.38,rc)
    place(sp,ps[2:],rule=lambda p,i:{'t':1.3,'curl':.10,'cw':8}); r=np.random.default_rng(4)
    for i in range(9):
        a=-2.75+i*.13; m,rc=sp.draw(lambda c:(c.set_line_width(.9),c.arc(0,-370,30-r.random()*5,a,a+.5),c.stroke()),(-34,-404,34,-366)); sp.spray(srgb('#7A5A44'),m*.35,rc)
    # tay áo cong nhẹ ở khuỷu (trục x dài 100, khuỷu trễ về +y), cổ tay loe, bàn tay thò ra ngoài
    sp=reg('ta',Sp((-18,-22,118,36),1.8,L=L0)); q=lambda t:(100*t,56*t*(1-t)); up=[];dn=[]
    for i in range(41):
        t=i/40; x,y=q(t); dx,dy=100,56*(1-2*t); n=math.hypot(dx,dy); r_=14.2-1.6*t+1.2*max(0,(t-.82)/.18)**2; up.append((x+dy/n*r_,y-dx/n*r_)); dn.append((x-dy/n*r_,y+dx/n*r_))
    x0,y0=q(0); a0=math.atan2(56,100); cap=[(x0+14.2*math.cos(a0+math.pi/2+k*math.pi/16),y0+14.2*math.sin(a0+math.pi/2+k*math.pi/16)) for k in range(1,16)]; x1,y1=q(1); a1=math.atan2(-56,100); cu=[(x1+13.8*math.sin(k*math.pi/12)*.34*math.cos(a1)-13.8*math.cos(k*math.pi/12)*-math.sin(a1),y1+13.8*math.sin(k*math.pi/12)*.34*math.sin(a1)-13.8*math.cos(k*math.pi/12)*math.cos(a1)) for k in range(1,12)]
    m,rc=sp.poly(up+cu+dn[::-1]+cap); h,w=m.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32); x=(X+rc[0])/sp.S+sp.box[0]; y=(Y+rc[1])/sp.S+sp.box[1]; t=np.clip(x/100,-.15,1.12); v=(y-56*t*(1-t))/14.*np.cos(np.arctan(.56*(1-2*t)))
    f=.965-.075*v-.045*np.abs(v)**3
    for c_,k_ in ((.42,-.30),(.52,.0),(.62,.30)): z=(t-c_-k_*.10*v); f+=(.020*np.exp(-(z/.028)**2)-.028*np.exp(-((z-.045)/.04)**2))*np.clip(1.1-np.abs(v)*.7,0,1)
    f-=.05*np.exp(-((t-.955)/.02)**2)
    sp.sheet(m,np.repeat((f*cloth(h,w,sp.S,None))[...,None],3,2),rc,t=1.4,curl=.03,edge=.3,mott=.02)
    sp=reg('bt',Sp((-20,-20,20,20),1.8,L=L0)); m,rc=sp.draw(lambda c:(c.save(),c.scale(1.08,.92),c.arc(0,0,13,0,7),c.restore(),c.fill()),(-15,-15,15,15)); sp.sheet(m,srgb('#EBBF96'),rc,t=1.,curl=.07,cw=8)
if __name__=='__main__':
    build(); import sys
    ims=[]
    for k,(sp,o) in R.items():
        c,a=sp.out(); im=((c*a[...,None]+np.float32([.86,.83,.76])*(1-a[...,None]))*255).astype(np.uint8)[...,::-1]; s=min(1,300/im.shape[0],340/im.shape[1]); im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); cvs=np.full((320,350,3),(194,212,219),np.uint8); cvs[18:18+im.shape[0],4:4+im.shape[1]]=im; cv2.putText(cvs,f'{k} {sp.W}x{sp.Hh}',(4,13),0,.42,(0,0,0),1,cv2.LINE_AA); ims.append(cvs)
    while len(ims)%7: ims.append(np.full((320,350,3),(194,212,219),np.uint8))
    cv2.imwrite('/tmp/c0.jpg',np.vstack([np.hstack(ims[i:i+7]) for i in range(0,len(ims),7)]),[1,88])
