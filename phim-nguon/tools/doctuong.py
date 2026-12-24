"""Đo tương phản chữ với nền thật phía sau (WCAG) ở từng chặng. python3 doctuong.py desk|mob [--vp WxH] P..."""
import sys,io,asyncio,threading,http.server,functools; sys.path.insert(0,'/home/claude/mui/tools'); import chup
from playwright.async_api import async_playwright
from PIL import Image
import numpy as np
JS='''()=>{const o=[],W=innerWidth,H=innerHeight;const add=(e,n)=>{const c=getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none')return;let op=1;for(let q=e;q&&q!==document.body;q=q.parentElement)op*=+getComputedStyle(q).opacity;if(op<.45)return;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(!t.data.trim())continue;const g=document.createRange();g.selectNodeContents(t);for(const r of g.getClientRects()){if(r.width<6||r.height<6||r.left<0||r.top<0||r.right>W||r.bottom>H)continue;const pc=getComputedStyle(t.parentElement);if(t.parentElement.closest('.sr'))continue;o.push({n,t:t.data.trim().slice(0,26),x:r.left,y:r.top,w:r.width,h:r.height,c:pc.color,fs:parseFloat(pc.fontSize),fw:+pc.fontWeight,op})}}};
 document.querySelectorAll('.ch').forEach(ch=>{const r=ch.querySelector('.cap');if(!r||getComputedStyle(ch).visibility==='hidden')return;ch.querySelectorAll('.cap .eyebrow,.cap .lead,.cap p,.cap .tags,.cap li,.cap .chip,.cap a,.cap button').forEach(e=>{if(e.children.length&&!e.matches('p,li,a,button'))return;add(e,'chữ chặng')})});
 document.querySelectorAll('.rail li').forEach(e=>add(e,'thanh chặng'));document.querySelectorAll('.bar a,.bar button').forEach(e=>add(e,'đầu trang'));document.querySelectorAll('.hud').forEach(e=>add(e,'đếm dê'));return o}'''
def lum(a):
    a=np.asarray(a,np.float64)/255; a=np.where(a<=.03928,a/12.92,((a+.055)/1.055)**2.4); return a@np.array([.2126,.7152,.0722])
async def main():
    a=sys.argv[1:]; mode=a.pop(0); 
    if a and a[0]=='--vp': a.pop(0); chup.VP=[int(x) for x in a.pop(0).split('x')]
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(chup.H,directory=chup.ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start(); xau=0
    async with async_playwright() as p:
        b,pg=await chup.page(p,mode,1); await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html',wait_until='load'); await pg.wait_for_function('()=>window.__phim&&__phim.ready')
        for i,x in enumerate(a):
            P=float(x); await pg.evaluate('([P,T])=>{__phim.debug.set(T);scrollTo(0,__lanh.posOf(P))}',[P,6+i*.4])
            for _ in range(200):
                await pg.wait_for_timeout(100)
                if await pg.evaluate('P=>Math.abs(__lanh.P-P)<.002&&__phim.phase===2',P): break
            await pg.wait_for_timeout(900); T=await pg.evaluate(JS)
            s=await pg.add_style_tag(content='.cap *,.rail *,.bar *,.hud *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}.cap .lt *{opacity:0!important}'); await pg.wait_for_timeout(250)
            im=np.asarray(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB')); await s.evaluate('e=>e.remove()'); seen=set()
            for t in T:
                c=[float(v) for v in t['c'][t['c'].index('(')+1:-1].split(',')]; al=(c[3] if len(c)>3 else 1)*t['op']; B=im[int(t['y']):int(t['y']+t['h']),int(t['x']):int(t['x']+t['w'])].reshape(-1,3).astype(float)
                if not len(B): continue
                F=np.array(c[:3])*al+B*(1-al); lf,lb=lum(F),lum(B); k=(np.maximum(lf,lb)+.05)/(np.minimum(lf,lb)+.05); q5,md=np.percentile(k,5),np.median(k); big=t['fs']>=24 or (t['fs']>=18.6 and t['fw']>=700); need=3 if big else 4.5
                key=(t['n'],t['t'],round(t['y'])); 
                if key in seen: continue
                seen.add(key); bad=q5<need; xau+=bad
                if bad or '--het' in sys.argv: print(f"P{x:5} {'!' if bad else ' '} {t['n']:12} {q5:5.2f} (giữa {md:5.2f}) cần {need} | {t['fs']:.0f}px {t['t']}")
        await b.close()
    print('số chữ dưới ngưỡng:',xau)
if __name__=='__main__': asyncio.run(main())
