"""Chụp các phần dưới hành trình: python3 duoi.py desk|mob out.jpg [--root dir] sel sel ..."""
import sys, os
a=sys.argv[1:]
if '--root' in a: i=a.index('--root'); os.environ['ROOT']=a[i+1]; del a[i:i+2]
sys.path.insert(0,'/home/claude/mui/tools'); import chup, asyncio, threading, http.server, functools, io
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    mode,out,*sel=a; srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(chup.H,directory=chup.ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start(); port=srv.server_address[1]; ims=[]
    async with async_playwright() as p:
        b,pg=await chup.page(p,mode); await pg.goto(f'http://127.0.0.1:{port}/index.html',wait_until='load'); await pg.wait_for_timeout(1500); await pg.evaluate('()=>{if(window.__phim&&__phim.debug)__phim.debug.set(6)}')
        for s in sel:
            dy=0
            if '+' in s: s,dy=s.split('+'); dy=int(dy)
            await pg.evaluate('([s,d])=>{const e=document.querySelector(s);scrollTo(0,e.getBoundingClientRect().top+scrollY+d)}',[s,dy]); await pg.wait_for_timeout(2600); ims.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=92))).convert('RGB'))
        await b.close()
    cols=2 if mode=='desk' else min(6,len(ims)); w,h=ims[0].size; s=min(1,(1900/cols)/w); tw,th=int(w*s),int(h*s); R=(len(ims)+cols-1)//cols; sh=Image.new('RGB',(tw*cols,th*R),(30,30,30))
    for i,im in enumerate(ims): sh.paste(im.resize((tw,th),Image.LANCZOS),((i%cols)*tw,(i//cols)*th))
    sh.save(out,quality=88); print(sh.size)
asyncio.run(main())
