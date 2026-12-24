"""Xưởng giấy: dựng từng mảnh vẽ thành mảnh giấy thật (độ dày, bóng đổ, mép cắt, thớ), rồi ghép thành hình cho từng cảnh."""
import json, math, re, numpy as np, cv2, resvg_py, glob, cairocffi as cairo
D=json.load(open('/home/claude/mui/art/scenes.json'))
FONTS=sorted(glob.glob('/home/claude/mui/font/ttf_full/*.ttf'))
rng=np.random.default_rng(7)

# ---------- nhiễu nền dùng chung ----------
def fbm(n,octs,seed,persist=.5):
    r=np.random.default_rng(seed); out=np.zeros((n,n),np.float32); a=1;tot=0
    for o in octs:
        g=r.standard_normal((o,o)).astype(np.float32); g=np.pad(g,((2,2),(2,2)),mode='wrap')
        big=cv2.resize(g,(int(n*(o+4)/o),)*2,interpolation=cv2.INTER_CUBIC); k=int(n*2/o); out+=a*big[k:k+n,k:k+n]; tot+=a*a; a*=persist
    out/=math.sqrt(tot); return out
MOT=fbm(1024,[5,11,23],3,.6); MOT=MOT/ (np.abs(MOT).max()+1e-6)
FINE=fbm(1024,[64,128,256],5,.8); FINE/=np.abs(FINE).max()
def tilecrop(T,h,w,oy,ox):
    H,W=T.shape; ys=(np.arange(h)+oy)%H; xs=(np.arange(w)+ox)%W
    return T[np.ix_(ys,xs)]

def srgb(c):
    if isinstance(c,str):
        c=c.strip()
        if c.startswith('#'):
            c=c[1:]; c=''.join(x*2 for x in c) if len(c)==3 else c
            return np.array([int(c[i:i+2],16) for i in (0,2,4)],np.float32)/255
        m=re.findall(r'[\d.]+',c); return np.array([float(x) for x in m[:3]],np.float32)/255
    return np.asarray(c,np.float32)

def shift(m,dx,dy):
    M=np.float32([[1,0,dx],[0,1,dy]]); return cv2.warpAffine(m,M,(m.shape[1],m.shape[0]),flags=cv2.INTER_LINEAR)
def blur(m,s):
    if s<.25: return m
    if s>9:
        k=max(2,int(s/4)); h,w=m.shape[:2]; sm=cv2.resize(m,(max(1,w//k),max(1,h//k)),interpolation=cv2.INTER_AREA); sm=cv2.GaussianBlur(sm,(0,0),s/k,borderType=cv2.BORDER_CONSTANT); return cv2.resize(sm,(w,h),interpolation=cv2.INTER_LINEAR)
    return cv2.GaussianBlur(m,(0,0),s,borderType=cv2.BORDER_CONSTANT)

# ---------- độ mềm chung của cả bộ hình (bản 2: sáng, mềm, ít bóng, ít gắt) ----------
BONG=1.0      # đậm của bóng giữa các mảnh giấy
VIEN=.16      # vệt sáng mép giấy
VIEN2=.07     # vệt tối mép giấy
CUON=.50      # khối cong trong tờ giấy
LIFT=.36      # nâng các mảng quá tối lên màu nâu ấm
def lift(c):
    l=(c*np.float32([.2126,.7152,.0722])).sum(-1,keepdims=True); k=np.clip(1-l/.40,0,1)**1.35*LIFT
    return c+(np.float32([.66,.47,.37])-c)*k
class Sp:
    """Một hình (sprite). box: khung theo toạ độ cảnh; S: điểm ảnh trên một đơn vị cảnh; L: hướng ánh sáng đi (bóng ngả theo hướng này)."""
    def __init__(s,box,S=1.8,L=(.55,.84),tint=(.34,.17,.15),sh=.5,seed=1):
        s.box=box; s.S=S; n=math.hypot(*L); s.L=(L[0]/n,L[1]/n); s.tint=np.float32(tint)*.62+np.float32([.36,.31,.28]); s.sh=sh
        s.W=int(math.ceil((box[2]-box[0])*S)); s.Hh=int(math.ceil((box[3]-box[1])*S))
        s.C=np.zeros((s.Hh,s.W,3),np.float32); s.A=np.zeros((s.Hh,s.W),np.float32); s.r=np.random.default_rng(seed)
    def px(s,x,y): return (x-s.box[0])*s.S,(y-s.box[1])*s.S
    def roi(s,x0,y0,x1,y1,pad):
        return max(0,int(x0-pad)),max(0,int(y0-pad)),min(s.W,int(x1+pad)+1),min(s.Hh,int(y1+pad)+1)
    # đặt một tờ giấy. m: mặt nạ 0..1 cỡ roi, col: màu (hằng hoặc ảnh), t: độ dày theo đơn vị cảnh
    def sheet(s,m,col,rc,t=1.,sh=None,mott=.05,edge=.5,curl=.07,cw=5.,mat=None,ang=0.,soft=1.,op=1.):
        if m is None or rc is None: return
        x0,y0,x1,y1=rc; S=s.S; C=s.C[y0:y1,x0:x1]; A=s.A[y0:y1,x0:x1]; h,w=m.shape
        if h==0 or w==0: return
        col=np.broadcast_to(np.float32(col),(h,w,3)).copy() if np.ndim(col)==1 else np.nan_to_num(np.float32(col))   # sin(pi) âm rất nhỏ mũ lẻ sinh điểm hỏng, thành vạch đen
        k=s.sh if sh is None else sh; Lx,Ly=s.L; col=lift(col)
        if t>0 and k>0:
            # bóng gần (sát mép) và bóng xa (mềm)
            o1=t*.7*S; a=blur(shift(m,Lx*o1,Ly*o1),max(1.0,t*1.25*S*soft)); o2=t*2.1*S; b=blur(shift(m,Lx*o2,Ly*o2),max(2.0,t*3.6*S*soft))
            q=np.clip((a*.36+b*.62)*k*BONG,0,.52)*(1-m)
            C*= (1-q[...,None]*(1-s.tint))
        # sắc độ trong tờ giấy
        f=1+mott*.6*tilecrop(MOT,h,w,int(s.r.integers(1024)),int(s.r.integers(1024)))
        if curl and t>0:
            g=blur(m,cw*S*.5); gx=cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3)/8
            f=f*(1+np.clip((gx*Lx+gy*Ly)*cw*S*curl*5*CUON,-.13,.15))
        if mat=='wood': f=f*wood(h,w,S,ang,s.r)
        elif mat=='bamboo': f=f*wood(h,w,S,ang,s.r,fine=1.7,amp=.6)
        elif mat=='cloth': f=f*cloth(h,w,S,s.r)
        elif mat=='metal': f=f*metal(h,w,S,ang,s.r)
        col*=f[...,None]
        if edge and t>0:
            e=max(.8,min(1.5,t*.55*S)); hl=blur(np.clip(m-shift(m,Lx*e,Ly*e),0,1),.7); dk=blur(np.clip(m-shift(m,-Lx*e,-Ly*e),0,1),.7)
            col+=(hl*edge*VIEN)[...,None]*(np.float32([1,.97,.9])-col*.6); col*=(1-dk*edge*VIEN2)[...,None]
        m3=(m*op)[...,None]; C*=1-m3; C+=np.clip(col,0,1.3)*m3; A*=1-m*op; A+=m*op
    # phun màu/ánh sáng: không có độ dày
    def spray(s,rgb,a,rc):
        if a is None or rc is None: return
        x0,y0,x1,y1=rc; C=s.C[y0:y1,x0:x1]; A=s.A[y0:y1,x0:x1]; a3=a[...,None]; C*=1-a3; C+=rgb*a3; A*=1-a; A+=a
    def mul(s,f,rc=None):
        if rc is None: s.C*=f[...,None] if f.ndim==2 else f
        else: x0,y0,x1,y1=rc; s.C[y0:y1,x0:x1]*=f[...,None] if f.ndim==2 else f
    def add(s,rgb,f): s.C+=np.float32(rgb)*(f*s.A)[...,None]
    def poly(s,pts,pad=8):
        """đa giác/đường cong bất kỳ: trả về mặt nạ + roi. pts là hàm vẽ cairo hoặc danh sách điểm (toạ độ cảnh)"""
        P=np.float32([s.px(*p) for p in pts]); x0,y0=P.min(0);x1,y1=P.max(0); rc=s.roi(x0,y0,x1,y1,pad)
        w,h=rc[2]-rc[0],rc[3]-rc[1]
        if w<=0 or h<=0: return None,None
        m=np.zeros((h,w),np.uint8); cv2.fillPoly(m,[np.int32((P-[rc[0],rc[1]])*16+8-8)],255,cv2.LINE_AA,4); return m.astype(np.float32)/255,rc
    def draw(s,fn,bb,pad=10):
        """vẽ bằng cairo trong khung bb (toạ độ cảnh), trả mặt nạ"""
        a,b=s.px(bb[0],bb[1]);c,d_=s.px(bb[2],bb[3]); rc=s.roi(a,b,c,d_,pad); w,h=rc[2]-rc[0],rc[3]-rc[1]
        if w<=0 or h<=0: return None,None
        sf=cairo.ImageSurface(cairo.FORMAT_A8,w,h); cx=cairo.Context(sf); cx.translate(-rc[0],-rc[1]); cx.scale(s.S,s.S); cx.translate(-s.box[0],-s.box[1]); cx.set_source_rgba(1,1,1,1); fn(cx); sf.flush()
        return np.frombuffer(sf.get_data(),np.uint8).reshape(h,sf.get_stride())[:,:w].astype(np.float32)/255,rc
    def out(s):
        """màu không nhân alpha (đã loang màu ra ngoài mép để nén không bị viền), alpha"""
        A=np.clip(s.A,0,1); rgb=np.where(A[...,None]>1e-3,s.C/np.maximum(A[...,None],1e-3),0); rgb=np.clip(rgb,0,1)
        w=(A>.35).astype(np.float32); acc=rgb*w[...,None]; ww=w.copy(); res=rgb.copy(); filled=w>0
        for r in (1.2,3,8,20,60):
            bA=blur(ww,r); bC=blur(acc,r); ok=(bA>1e-3)&~filled; res[ok]=(bC[ok]/bA[ok][:,None]); filled|=ok
        k=np.clip((A-.35)/.3,0,1)[...,None]; return np.clip(rgb*k+res*(1-k),0,1),A

def olap(W,H,S,P,nen,**k):
    """ô vân lặp vẽ dư lề P rồi cắt phần giữa: viên gạch, cánh hoa nằm vắt qua mép ô không còn vết ghép. W*S, H*S, P*S phải là số nguyên"""
    for v in (W,H,P): assert abs(v*S-round(v*S))<1e-6,(v,S)
    sp=Sp((-P,-P,W+P,H+P),S,**k); sp.C[:]=srgb(nen); sp.A[:]=1; sp._o=(round(P*S),round(W*S),round(H*S)); return sp
def cato(sp):
    a,w,h=sp._o; return sp.C[a:a+h,a:a+w]
def wood(h,w,S,ang,r,fine=1.,amp=1.):
    """vân gỗ: nhiễu kéo dài theo thớ"""
    n=int(math.hypot(h,w))+4; L=int(max(8,n/ max(1,(46*S/fine))));  T=int(max(24,n/max(1.2,1.7*S/fine)))
    g=r.standard_normal((T,L)).astype(np.float32); a=cv2.resize(g,(n,n),interpolation=cv2.INTER_CUBIC)
    g2=r.standard_normal((max(6,T//6),max(4,L//2))).astype(np.float32); b=cv2.resize(g2,(n,n),interpolation=cv2.INTER_CUBIC)
    v=1+amp*(.026*np.clip(a,-2.2,2.2)+.042*np.clip(b,-2,2)); M=cv2.getRotationMatrix2D((n/2,n/2),-ang,1); M[0,2]+=w/2-n/2; M[1,2]+=h/2-n/2
    return cv2.warpAffine(v,M,(w,h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def cloth(h,w,S,r):
    y,x=np.mgrid[0:h,0:w].astype(np.float32); p=2.2*S/1.8*2
    return 1+.009*np.sin(x*2*math.pi/p)+.009*np.sin(y*2*math.pi/p)
def metal(h,w,S,ang,r): return wood(h,w,S,ang,r,fine=2.6,amp=.45)

# ---------- lấy mảnh vẽ từ bản đang chạy ----------
def prims(layer=None,sym=None,at=None,no=None,ids=None,use=None):
    P=D['layers'][layer]['p'] if layer else D['sym'][sym]
    def ok(p):
        if at is not None and not any(p['pt']==a or p['pt'].startswith(a+'.') or p['pt'].startswith(a+'~') for a in at): return False
        if no is not None and any(p['pt']==a or p['pt'].startswith(a+'.') or p['pt'].startswith(a+'~') for a in no): return False
        n=[c.get('id') for c in p['ch']]; u=[c.get('u') for c in p['ch']]
        if ids is not None and not any(i in n for i in ids): return False
        if use is not None and not any(i in u for i in use): return False
        return True
    return [p for p in P if ok(p)]
def apply(M,x,y): return M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]
def mulm(A,B): return [A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]]
def T(x=0,y=0,r=0,sx=1,sy=None):
    sy=sx if sy is None else sy; c,s_=math.cos(math.radians(r)),math.sin(math.radians(r)); return [c*sx,s_*sx,-s_*sy,c*sy,x,y]
def bbox(p,M=None):
    m=mulm(M,p['m']) if M else p['m']; b=p['b'] or [0,0,0,0]; sw=float(re.findall(r'[\d.]+',p['s'].get('stroke-width','0'))[0]) if p['s'].get('stroke') else 0
    x,y,w,h=b[0]-sw/2,b[1]-sw/2,b[2]+sw,b[3]+sw
    q=[apply(m,*a) for a in ((x,y),(x+w,y),(x,y+h),(x+w,y+h))]; xs=[a[0] for a in q];ys=[a[1] for a in q]; return min(xs),min(ys),max(xs),max(ys)
def bounds(ps,M=None,pad=0):
    B=[bbox(p,M) for p in ps]; return (min(b[0] for b in B)-pad,min(b[1] for b in B)-pad,max(b[2] for b in B)+pad,max(b[3] for b in B)+pad)
def esc(t): return t.replace('&','&amp;').replace('<','&lt;')
NHO={'Đường':.86,'Rõ nguồn gốc':.89,'Thủ công':.95,'An toàn':.95}   # chữ trên nhãn hơi sát mép, thu lại cho thoáng
def raster(sp,p,M=None,style=None,pad=10):
    """vẽ một mảnh bằng resvg, trả (rgba không nhân alpha, roi)"""
    m=mulm(M,p['m']) if M else p['m']; b=bbox(p,M); a=sp.px(b[0],b[1]); c=sp.px(b[2],b[3]); rc=sp.roi(a[0],a[1],c[0],c[1],pad); w,h=rc[2]-rc[0],rc[3]-rc[1]
    if w<=2 or h<=2: return None,None
    st=dict(p['s']); st.update(style or {}); txt=st.pop('txt',None)
    at=' '.join(f'{k}="{v}"' for k,v in p['a'].items() if k not in('stroke-width','text-anchor','dx','dy'))
    refs=set(re.findall(r'url\("?#([^")]+)"?\)',' '.join(str(v) for v in st.values()))); defs=''.join(D['defs'][r] for r in refs if r in D['defs'])
    for r in list(re.findall(r'(?:xlink:)?href="#([^"]+)"',defs)):
        if r in D['sym']: pass
    if txt in NHO: st['font-size']=f"{float(re.findall(r'[0-9.]+',str(st.get('font-size','17')))[0])*NHO[txt]:.2f}px"
    fill=st.get('fill'); s2=[]
    for k,v in st.items():
        if k in('clip-path','mask'): continue
        v=str(v).replace('"',''); 
        if k=='font-family': v='Be Vietnam Pro'
        s2.append(f'{k}="{v}"')
    if 'fill' not in st: s2.append('fill="none"')
    S=sp.S; vx,vy=sp.box[0]+rc[0]/S,sp.box[1]+rc[1]/S
    body=f'<{p["t"]} {at} {" ".join(s2)}'+(f'>{esc(txt)}</{p["t"]}>' if txt is not None else '/>')
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}" height="{h}" viewBox="{vx} {vy} {w/S} {h/S}"><defs>{defs}</defs><g transform="matrix({",".join(f"{x:.6f}" for x in m)})">{body}</g></svg>'
    png=resvg_py.svg_to_bytes(svg_string=svg,skip_system_fonts=True,font_files=FONTS if txt is not None else None)
    im=cv2.imdecode(np.frombuffer(bytes(png),np.uint8),cv2.IMREAD_UNCHANGED)
    im=im[...,[2,1,0,3]].astype(np.float32)/255
    if im.shape[0]!=h or im.shape[1]!=w: im=cv2.resize(im,(w,h))
    return im,rc
AIR=('g-shade','g-down','g-glow','g-fire','p-ruong')
def place(sp,ps,M=None,rule=None,tk=1.,pha=None):
    """đặt cả nhóm mảnh vào hình. rule(p,i) trả dict tuỳ chọn cho sheet(), None để bỏ qua, hoặc {'air':1} để phun màu"""
    for i,p in enumerate(ps):
        o=dict(rule(p,i) or {}) if rule else {}
        if o.get('skip'): continue
        style=o.pop('style',None); im,rc=raster(sp,p,M,style)
        if im is None: continue
        a=im[...,3]*p['o']; f=str(p['s'].get('fill','')); air=o.pop('air',any(g in f for g in AIR))
        if a.max()<.004: continue
        if o.get('col') is not None: rgb=srgb(o.pop('col'))
        else:
            o.pop('col',None); rgb=im[...,:3]
            if not air: # loang màu ra mép để không bị viền tối
                w=(im[...,3]>.5).astype(np.float32); bw=blur(w,1.5); bc=blur(rgb*w[...,None],1.5); rgb=np.where((w<1)[...,None]&(bw>1e-3)[...,None],bc/np.maximum(bw,1e-3)[...,None],rgb)
        if pha is not None: rgb=np.float32(rgb)*(1-pha[1])+srgb(pha[0])*pha[1]   # pha sáng màu gốc
        if air: sp.spray(rgb,a,rc); continue
        b=bbox(p,M); mn=min(b[2]-b[0],b[3]-b[1]); sw=0
        if p['s'].get('stroke') and not p['s'].get('fill'):
            m_=mulm(M,p['m']) if M else p['m']; sw=float(re.findall(r'[\d.]+',p['s'].get('stroke-width','1'))[0])*math.sqrt(abs(m_[0]*m_[3]-m_[1]*m_[2])); mn=sw
        t=o.pop('t',None); t=min(2.3,max(.3,.2*math.sqrt(max(mn,.1)))) if t is None else t
        sp.sheet(a,rgb,rc,t=t*tk,**o)
def save(sp,fn,bg=(236,226,206)):
    c,a=sp.out(); im=c*a[...,None]+np.float32(bg)/255*(1-a[...,None]); cv2.imwrite(fn,(np.clip(im,0,1)*255)[...,::-1].astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,90])
