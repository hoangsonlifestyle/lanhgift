"""Chụp trang ở các mốc P với đồng hồ đứng yên. python3 chup.py desk|mob|ret out.jpg [--t 6] [--cols 3] [--one] P P P"""
import asyncio, sys, threading, http.server, functools, re, io, os
from playwright.async_api import async_playwright
from PIL import Image
ROOT=os.environ.get('ROOT','/home/claude/mui/out/site'); FONT='/home/claude/mui/font/package/files'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def css():
    o=[]
    for w in (400,500,600,700,800):
        for sub,ur in (('vietnamese','U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')):
            o.append(f"@font-face{{font-family:'Be Vietnam Pro';font-weight:{w};font-style:normal;src:url(https://fonts.gstatic.com/x/be-vietnam-pro-{sub}-{w}-normal.woff2) format('woff2');unicode-range:{ur}}}")
    return ''.join(o)
async def route(r):
    u=r.request.url
    if '127.0.0.1' in u: return await r.continue_()
    if 'fonts.googleapis.com' in u: return await r.fulfill(body=css(),content_type='text/css',headers={'access-control-allow-origin':'*'})
    if 'fonts.gstatic.com/x/' in u: return await r.fulfill(body=open(FONT+'/'+u.split('/')[-1],'rb').read(),content_type='font/woff2',headers={'access-control-allow-origin':'*'})
    await r.abort()
ARGS=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-gpu-vsync"]
VP=None
async def page(p,mode,scale=None):
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=ARGS)
    kw=dict(viewport={'width':390,'height':844},device_scale_factor=scale or 2,is_mobile=True,has_touch=True) if mode=='mob' else dict(viewport={'width':1440,'height':900},device_scale_factor=scale or 1)
    if VP: kw['viewport']={'width':VP[0],'height':VP[1]}
    cx=await b.new_context(**kw); pg=await cx.new_page(); await cx.route('**/*',route); pg.on('console',lambda m: print('LOG',m.type,m.text[:900]) if m.type in('error','warning') and 'ERR_FAILED' not in m.text and 'insights' not in m.text and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e: print('ERR',str(e)[:900]))
    return b,pg
async def main():
    a=sys.argv[1:]; mode=a.pop(0); out=a.pop(0); T=6.; cols=3; one=False; scale=None; mx=None; vp=None
    while a and a[0].startswith('--'):
        k=a.pop(0)
        if k=='--t': T=float(a.pop(0))
        elif k=='--cols': cols=int(a.pop(0))
        elif k=='--one': one=True
        elif k=='--s': scale=float(a.pop(0))
        elif k=='--vp': vp=[int(x) for x in a.pop(0).split('x')]
        elif k=='--m': mx=[float(x) for x in a.pop(0).split(',')]
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start(); port=srv.server_address[1]
    global VP; VP=vp
    async with async_playwright() as p:
        b,pg=await page(p,mode,scale); await pg.goto(f'http://127.0.0.1:{port}/index.html',wait_until='load'); 
        await pg.wait_for_function('()=>window.__phim&&window.__phim.ready',timeout=30000)
        await pg.evaluate('T=>{__phim.debug.set(T)}',T)
        ims=[]
        for i,x in enumerate(a):
            P=float(x); await pg.evaluate('([P,T])=>{__phim.debug.set(T);scrollTo(0,__lanh.posOf(P))}',[P,T+i*.37])
            for _ in range(220):
                await pg.wait_for_timeout(120)
                if await pg.evaluate('P=>Math.abs(__lanh.P-P)<.002&&__phim.phase===2',P): break
            if mx: await pg.mouse.move(mx[0],mx[1]); await pg.wait_for_timeout(500)
            await pg.wait_for_timeout(350)
            ims.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=92))).convert('RGB')); 
        print('draws',await pg.evaluate('()=>[__phim.debug.nd(),__phim.on,__phim.debug.qual()]')); await b.close()
    if one: 
        for x,im in zip(a,ims): im.save(out.replace('.jpg',f'-{x}.jpg'),quality=90)
    else:
        w,h=ims[0].size; s=min(1,(1900/cols)/w); tw,th=int(w*s),int(h*s); R=(len(ims)+cols-1)//cols; sh=Image.new('RGB',(tw*cols,th*R),(30,30,30))
        for i,im in enumerate(ims): sh.paste(im.resize((tw,th),Image.LANCZOS),((i%cols)*tw,(i//cols)*th))
        sh.save(out,quality=88); print(sh.size)
if __name__=='__main__': asyncio.run(main())
