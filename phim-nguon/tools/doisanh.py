"""Đối sánh bản 2D đang chạy với bản phim giấy: chụp cùng mốc P, đo độ sáng, mảng tối, tương phản, độ gắt.
python3 doisanh.py cu|moi [--vp 1920x989|mob] P P P ...   -> /tmp/ds/{cu|moi}-{vp}-{P}.jpg và bảng số"""
import sys,os; sys.path.insert(0,'/home/claude/mui/tools'); import chup,asyncio,threading,http.server,functools,io,json
from playwright.async_api import async_playwright
from PIL import Image
import numpy as np, cv2
def do(im):
    a=np.asarray(im.convert('RGB')).astype(np.float32); L=a@np.float32([.2126,.7152,.0722]); s=1440/L.shape[1]; l=cv2.resize(L,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    lap=np.abs(cv2.Laplacian(l,cv2.CV_32F,ksize=3)); loc=np.abs(l-cv2.GaussianBlur(l,(0,0),6))
    hsv=cv2.cvtColor(np.clip(a,0,255).astype(np.uint8),cv2.COLOR_RGB2HSV)
    return dict(sang=round(float(l.mean()),1),toi=round(float((l<45).mean()*100),1),p5=round(float(np.percentile(l,5)),1),tp=round(float(l.std()),1),gat=round(float(lap.mean()),2),cb=round(float(loc.mean()),2),bh=round(float(hsv[...,1].mean()),1))
async def main():
    a=sys.argv[1:]; k=a.pop(0); vp='1920x989'
    if a[0]=='--vp': a.pop(0); vp=a.pop(0)
    mob=vp=='mob'; root={'cu':'/home/claude/mui/base','moi':'/home/claude/mui/out/site'}[k]; moi=k=='moi'
    if not mob: chup.VP=[int(x) for x in vp.split('x')]
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(chup.H,directory=root)); threading.Thread(target=srv.serve_forever,daemon=True).start(); R={}
    async with async_playwright() as p:
        b,pg=await chup.page(p,'mob' if mob else 'desk',1.5 if mob else 1); await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html',wait_until='load')
        if moi: await pg.wait_for_function('()=>window.__phim&&__phim.ready'); await pg.evaluate('()=>__phim.debug.set(6)')
        else: await pg.wait_for_timeout(1500)
        for i,x in enumerate(a):
            P=float(x); await pg.evaluate('([P,T,m])=>{if(m)__phim.debug.set(T);scrollTo(0,__lanh.posOf(P))}',[P,6+i*.4,moi])
            for _ in range(200):
                await pg.wait_for_timeout(100)
                if await pg.evaluate('([P,m])=>(m?Math.abs(__lanh.P-P)<.002&&__phim.phase===2&&__phim.on:true)',[P,moi]): break
            await pg.wait_for_timeout(450 if moi else 1700); im=Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=94))).convert('RGB'); im.save(f'/tmp/ds/{k}-{vp}-{x}.jpg',quality=93); R[x]=do(im)
        await b.close()
    f=f'/tmp/ds/{k}-{vp}.json'; o=json.load(open(f)) if os.path.exists(f) else {}; o.update(R); json.dump(o,open(f,'w')); g='/tmp/ds/'+('moi' if k=='cu' else 'cu')+f'-{vp}.json'; q=json.load(open(g)) if os.path.exists(g) else {}
    print('P      sáng        tối<45%      p5         tương phản   gắt         cục bộ      bão hoà   (bản này / bản kia)')
    for x in a:
        r=R[x]; z=q.get(x,{}); print(f'{x:6}',' '.join(f"{r[c]:5}/{z.get(c,'-'):<6}" for c in ('sang','toi','p5','tp','gat','cb','bh')))
if __name__=='__main__': asyncio.run(main())
