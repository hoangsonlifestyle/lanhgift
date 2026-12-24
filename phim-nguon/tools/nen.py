"""Dựng ảnh nền tĩnh bằng chính máy vẽ của phim giấy: python3 nen.py"""
import asyncio, sys, json, glob, io, base64, threading, http.server, functools, re, os
sys.path.insert(0,'/home/claude/mui/tools'); import chup
from playwright.async_api import async_playwright
from PIL import Image
src='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('/home/claude/mui/engine/*.js'))); fr=json.load(open('/home/claude/mui/art/frames.json'))
SITE='/home/claude/mui/out/site'; js=open(glob.glob(SITE+'/phim/phim.*.js')[0],encoding='utf-8').read(); VER=re.search(r'const VER=(\{.*?\});',js).group(1)
JS="(()=>{'use strict';window.__phimKeep=1;const FR="+json.dumps(fr['F'],ensure_ascii=False)+";const DIM="+json.dumps(fr['D'])+";const VER="+VER+";\n"+src+"\nDIR='/phim/';window.__run=c=>eval(c)})();"
PRE="""(()=>{A={mobile:false,m:[0,0],G:{ox:0,oy:0,u:1}};big=true;const c=document.createElement('canvas');document.body.appendChild(c);initGL(c);F={};for(const k in FR){const f=FR[k],D_=DIM[f[0]];F[k]=[f[0],f[1],[f[2][0]/D_[0],f[2][1]/D_[1],f[2][2]/D_[0],f[2][3]/D_[1]]]}
 window.__frame=(W,H,fn)=>{c.width=W;c.height=H;Object.assign(st,{W,H,dpr:1,T:6,mob:false,low:false,ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[W/2,H/2],clip:[0,0,0],pl:[],sp:null,focus:null,ga:1,artB:0});gl.viewport(0,0,W,H);n=0;cur=null;touch();gl.disable(gl.SCISSOR_TEST);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT);fn();flush();return c.toDataURL('image/png')}})()"""
async def render(jobs):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(chup.H,directory=SITE)); threading.Thread(target=srv.serve_forever,daemon=True).start(); port=srv.server_address[1]; out=[]
    async with async_playwright() as p:
        b,pg=await chup.page(p,'desk'); await pg.goto(f'http://127.0.0.1:{port}/anh/',wait_until='load'); await pg.add_script_tag(content=JS); await pg.evaluate("c=>__run(c)",PRE)
        for name,need,W,H,code in jobs:
            await pg.evaluate("n=>__run('('+JSON.stringify(n)+').forEach(tex)')",need)
            for _ in range(200):
                if await pg.evaluate("n=>__run('('+JSON.stringify(n)+').every(k=>tex(k).ok)')",need): break
                await pg.wait_for_timeout(100)
            d=await pg.evaluate("([W,H,c])=>__run('__frame('+W+','+H+',()=>{'+c+'})')",[W,H,code]); out.append((name,Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')))
        await b.close()
    return out
NEN="""const W=st.W,H=st.H,E=EDGE;
 set({amb:[.60,.575,.535],key:[.42,.385,.32],kd:[.55,.84],rd:[-.6,-.8],rim:hex('#FFF3DA',.8),fog:hex('#EFE0C2'),sc:[.15,.08,.04],sa:.40,exp:1.0,pl:[[W*.34,H*.08,W*.30,W*.55,.36,.32,.24]]});
 fx('paper',[0,0,W,E+20],[[...hex('#EFE3C9'),0],[...hex('#E9D9B8'),0],[.9,.18,0,0]]);
 atA=TX.c0;fx('gobo',[0,0,W,E+20],[[1/1200,.2,.1,0],[.40,.27,.13,0],[W*WX,E*.36,W*WW,E*.86],[-.46,4,.14,.30]],{tx:TX.bongla,a:.80});
 // mặt bàn gỗ sáng, đúng góc nhìn của giỏ 3D
 const yh=PO-1500*KV*.3839;fx('floor',[0,E,W,H-E],[[yh,760*KV,CX,1608*KV],[1/300,1/300,.8,4],[CX,E,W*.42,H*.62],hex('#FFF0D2',.20)],{tx:TX.go6});
 fx('flat',[0,E,W,H-E],[[.62,.50,.36,.16]]);
 shade(W/2,E+3,W*.8,12,.46);fx('flat',[0,E-2,W,3],[[.55,.38,.20,.5]]);fx('haze',[0,E-110,W,220],[hex('#FFF4DE').map(Math.sqrt).concat(.34),[.5,.5,.6,1]]);
 atB=TX.c7;const QS=QSC,M=mm(X(QX,E+QDY,0,QS),X(-124,-818));shade(QX,E+QDY+2,120*QS*.8,15*QS,.40);const kq={b:BL,g:14,r:.9,c:[.94,.88,.80],t:0,f:.10};spr('cq7',M,kq);spr('tq7',M,{...kq,g:20});
 for(let i=0;i<10;i++){const a=rnd(i+700)*TAU,q=Math.sqrt(rnd(i+720)),p=ap(M,124+80*q*cos(a),592+94*q*sin(a));dot(p[0],p[1],16*QS,hex('#FFD98E'),.40*rnd(i+12))}
 flush();fx('paper',[0,H-LIP,W,LIP],[[...hex('#C49A62'),0],[...hex('#9C7342'),0],[1.1,.3,0,0]]);fx('flat',[0,H-LIP-1.5,W,2],[[1,.95,.84,.7]]);
 fx('film',[0,0,W,H],[[W*.5,H*.52,W*.74,H*.80],[.6,2.2,.18,0],[0,1.6,24,0],[.22,.12,.04,0]]);
"""
def net(im,y0,y1,lip,lo=5.5,hi=4.0):
    """vùng nét của ống kính: rõ ở khoảng đặt giỏ, mờ dần về phía sau và phía trước"""
    import numpy as np, cv2
    a=np.array(im).astype(np.float32); h,w=a.shape[:2]; y=np.arange(h)/h; k=np.where(y<y0,(y0-y)/y0*lo*1.6,np.where(y>y1,(y-y1)/(1-y1)*hi,0)); k=np.clip(k,0,lo); L=[a,cv2.GaussianBlur(a,(0,0),1.6),cv2.GaussianBlur(a,(0,0),3.2),cv2.GaussianBlur(a,(0,0),5.5)]; S=[0,1.6,3.2,5.5]; o=np.zeros_like(a)
    for i in range(3): t=np.clip((k-S[i])/(S[i+1]-S[i]),0,1); m=((k>=S[i])&(k<=S[i+1]+(1 if i==2 else 0)))|((i==0)&(k<=0)); m&=(k>S[i])|(i==0); o+=((L[i]*(1-t)[:,None,None]+L[i+1]*t[:,None,None])*m[:,None,None])
    o[h-lip:]=a[h-lip:]; n=np.random.default_rng(3).standard_normal((h,w)).astype(np.float32); o+=(cv2.GaussianBlur(n,(0,0),.7)*2.6)[...,None]
    return Image.fromarray(np.clip(o,0,255).astype(np.uint8))
def job(name,W,H,**k):
    c=NEN
    for a,b in k.items(): c=c.replace(a,str(b))
    return (name,['c0','c7','hoathi','bongla','go6'],W,H,c)
BONG="""gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT);fx('gobo',[0,0,st.W,st.H],[[1/900,.30,.05,0],[0,0,0,1],[st.W/2,st.H/2,st.W,st.H],[0,0,.3,0]],{tx:TX.bongla,a:1});"""
if __name__=='__main__':
    D='/home/claude/mui/out/them/'
    J=[job('ban-l',1920,1080,EDGE=464,PO=324,KV=1.2,CX=1037,QSC=1.22,QX=1782,QDY=92,BL=5.5,LIP=14,WX=.42,WW=.40),job('ban-s',780,1560,EDGE=764,PO=530,KV=1.2,CX=390,QSC=1.0,QX=742,QDY=60,BL=5,LIP=14,WX=.40,WW=.62),('bong',['bongla'],1200,560,BONG)]
    for n,im in asyncio.run(render(J)):
        if n=='bong':
            import numpy as np, cv2; a=255-np.array(im)[...,0]; a=cv2.GaussianBlur(a,(0,0),3.2).astype(np.float32); h,w=a.shape; X=np.linspace(0,1,w)[None]; Y=np.linspace(0,1,h)[:,None]; m=np.clip(X/.12,0,1)*np.clip((1-X)/.12,0,1)*np.clip((1-Y)/.25,0,1); a=np.clip((a/max(1,a.max())-.10)/.90,0,1)*255*m*m*(3-2*m)*np.clip((1-Y)/.55,0,1); a=a.astype(np.uint8); o=np.dstack([np.full((h,w),84,np.uint8),np.full((h,w),46,np.uint8),np.full((h,w),14,np.uint8),a]); Image.fromarray(o,'RGBA').save(D+'bong.webp',quality=60,method=6,alpha_quality=55)
        else: im=net(im,.52 if n=='ban-l' else .56,.80,14); im.save(D+n+'.webp',quality=78,method=6)
        im.save('/tmp/'+n+'.png')
    print({f:os.path.getsize(D+f)//1024 for f in os.listdir(D)})
