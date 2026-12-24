"""Thử tương tác khi phim giấy đang chạy"""
import sys, asyncio, threading, http.server, functools; sys.path.insert(0,'/home/claude/mui/tools'); import chup
from playwright.async_api import async_playwright
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(chup.H,directory=chup.ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f'http://127.0.0.1:{srv.server_address[1]}/index.html'
OK=[];BAD=[]
def chk(n,c,x=''): (OK if c else BAD).append(n); print(('  dat  ' if c else '  HONG ')+n,x if (x!='' and not c) or x else '')
async def go(pg,P,T=6):
    await pg.evaluate('([P,T])=>{__phim.debug.set(T);scrollTo(0,__lanh.posOf(P))}',[P,T])
    for _ in range(200):
        await pg.wait_for_timeout(100)
        if await pg.evaluate('P=>Math.abs(__lanh.P-P)<.002&&__phim.phase===2',P): break
    await pg.wait_for_timeout(250)
async def moi(p,mode,init=None,**kw):
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=chup.ARGS); o=dict(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True) if mode=='mob' else dict(viewport={'width':1440,'height':900}); o.update(kw); cx=await b.new_context(**o); pg=await cx.new_page(); await cx.route('**/*',chup.route); pg.err=[]
    pg.on('console',lambda m: pg.err.append(m.text[:200]) if m.type=='error' and 'insights' not in m.text and '404' not in m.text and 'ERR_FAILED' not in m.text else None); pg.on('pageerror',lambda e: pg.err.append(str(e)[:300]))
    if init: await pg.add_init_script(init)
    await pg.goto(U,wait_until='load'); return b,pg
async def san(pg): await pg.wait_for_function('()=>window.__phim&&__phim.ready',timeout=30000); await pg.evaluate('()=>__phim.debug.set(6)')
async def tuongtac(p,mode):
    print('==',mode); b,pg=await moi(p,mode); await san(pg)
    dem=lambda: pg.evaluate("()=>document.querySelector('.hud')?.textContent.match(/(\\d)\\/7/)?.[1]")
    PG={1:1.5,2:2.5,3:3.45,4:4.32,5:5.5,6:6.5,7:7.6}
    for i,P in PG.items():
        await go(pg,P); r=await pg.evaluate("i=>{const e=document.querySelector('.ph-hit.goat[data-g=\"'+i+'\"]');if(!e||e.hidden)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2,q.width,document.elementFromPoint(q.left+q.width/2,q.top+q.height/2)===e||e.contains(document.elementFromPoint(q.left+q.width/2,q.top+q.height/2))]}",i)
        if not r: chk(f'de {i} co vung cham',False,str(P)); continue
        if mode=='mob': await pg.touchscreen.tap(r[0],r[1])
        else: await pg.mouse.click(r[0],r[1])
        await pg.wait_for_timeout(250); chk(f'bam de {i} duoc dem',(await dem())==str(i),[await dem(),[round(x) for x in r]])
    for P,ids in ((1.5,['nong']),(2.5,['hu','noi']),(3.4,['the3','hop']),(4.32,['xe']),(5.5,['gio5','nan']),(6.5,['phieu']),(7.6,['gio7'])):
        await go(pg,P)
        for k in ids:
            r=await pg.evaluate("k=>{const e=document.querySelector('.ph-hit.hot[data-info=\"'+k+'\"]');if(!e||e.hidden)return null;const q=e.getBoundingClientRect(),D={nong:[.45,.35],xe:[.3,.45],noi:[.7,.5],the3:[.12,.5],nan:[.5,.3],gio5:[.5,.6]}[k]||[.5,.5],x=Math.min(innerWidth-12,Math.max(12,q.left+q.width*D[0])),y=q.top+q.height*D[1],t=document.elementFromPoint(x,y);return [x,y,e===t||e.contains(t),t&&t.className]}",k)
            if not r: chk(f'the {k} hien',False,str(P)); continue
            if mode=='mob': await pg.touchscreen.tap(r[0],r[1])
            else: await pg.mouse.click(r[0],r[1])
            await pg.wait_for_timeout(420); s=await pg.evaluate("()=>{const i=document.querySelector('.info'),q=i.getBoundingClientRect();return [i.hidden,i.querySelector('.info__ttl').textContent,getComputedStyle(i).opacity,Math.round(q.left),Math.round(q.top),Math.round(q.right),Math.round(q.bottom)]}")
            w,h=(390,844) if mode=='mob' else (1440,900); chk(f'the {k} mo',s[0] is False and s[1]!='' and s[3]>=0 and s[5]<=w and s[4]>=0 and s[6]<=h,[s[1],s[3:],r[2],r[3]] if not(s[0] is False and s[1]) or s[3]<0 or s[5]>w else s[1]); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            chk(f'the {k} dong bang Esc',await pg.evaluate("()=>!document.querySelector('.info').classList.contains('on')&&!document.querySelector('.hot.on')"))
    chk('khong co dau + tren hinh',await pg.evaluate("()=>!document.querySelector('.ph-hit .pin,.ph-pin')"))
    if mode=='desk':
        await go(pg,2.5); q=await pg.evaluate("()=>{const q=document.querySelector('.ph-hit.hot[data-info=hu]').getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}"); await pg.mouse.move(600,300); await pg.wait_for_timeout(300); await pg.mouse.move(q[0],q[1],steps=4); await pg.wait_for_timeout(500); chk('re chuot vao la hien the',await pg.evaluate("()=>document.querySelector('.info').classList.contains('on')&&document.querySelector('.info__ttl').textContent.includes('tem')")); await pg.mouse.move(300,120,steps=3); await pg.wait_for_timeout(900); chk('roi chuot la an the',await pg.evaluate("()=>!document.querySelector('.info').classList.contains('on')"))
        await go(pg,2.5); await pg.evaluate("()=>document.querySelector('.ph-hit.hot[data-info=noi]').focus()"); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400); chk('ban phim mo the',await pg.evaluate("()=>!document.querySelector('.info').hidden")); await pg.keyboard.press('Escape')
    # phan Dat qua
    await pg.evaluate("()=>document.querySelector('#dat-qua').scrollIntoView()"); 
    for _ in range(60):
        await pg.wait_for_timeout(200)
        if await pg.evaluate("()=>document.querySelector('.phim').parentNode.id==='dat-qua'&&document.querySelector('#dat-qua').classList.contains('co-phim')"): break
    chk('canvas chuyen xuong phan Dat qua',await pg.evaluate("()=>document.querySelector('.phim').parentNode.id==='dat-qua'"))
    await pg.evaluate("()=>document.querySelector('.goat[data-g=\"8\"]').scrollIntoView({block:'center'})"); await pg.wait_for_timeout(500); r=await pg.evaluate("()=>{const q=document.querySelector('.goat[data-g=\"8\"]').getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}"); await pg.mouse.click(*r); await pg.wait_for_timeout(200); chk('de 8 chuc Tet',await pg.evaluate("()=>document.body.innerText.includes('Chúc mừng năm mới!')"))
    await pg.screenshot(path=f'/tmp/cta-{mode}.png')
    await go(pg,3.4); chk('quay lai hanh trinh, canvas ve cho cu',await pg.evaluate("()=>document.querySelector('.phim').parentNode.classList.contains('stage')&&__phim.on&&!document.querySelector('#dat-qua').classList.contains('co-phim')"))
    if mode=='desk':
        await pg.set_viewport_size({'width':1024,'height':768}); await pg.wait_for_timeout(700); await go(pg,5.5); chk('doi co cua so',await pg.evaluate("()=>{const c=document.querySelector('.phim'),r=c.getBoundingClientRect();return Math.round(r.width)===document.querySelector('.stage').clientWidth&&c.width>=1000&&__phim.on}"))
        await pg.evaluate("()=>document.querySelector('.phim').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()"); await pg.wait_for_timeout(600); chk('mat ngu canh do hoa thi ve ban 2D',await pg.evaluate("()=>!document.documentElement.classList.contains('phim-on')&&getComputedStyle(document.querySelector('.phim')).opacity==='0'&&getComputedStyle(document.querySelector('.ch-5 .art')).display!=='none'"))
        await pg.evaluate('()=>scrollTo(0,__lanh.posOf(2.5))'); await pg.wait_for_timeout(1500); chk('ban 2D van cuon duoc',await pg.evaluate("()=>Math.abs(__lanh.P-2.5)<.01&&getComputedStyle(document.querySelector('.ch-2')).visibility!=='hidden'"))
    chk('khong loi JS',not pg.err,pg.err[:3]); await b.close()
async def duphong(p):
    print('== du phong')
    b,pg=await moi(p,'desk',reduced_motion='reduce'); await pg.wait_for_timeout(1500); chk('giam chuyen dong: khong nap phim',await pg.evaluate("()=>!window.__phim&&!document.querySelector('.phim')")); chk('  khong loi',not pg.err,pg.err[:3]); await b.close()
    b,pg=await moi(p,'desk',"Object.defineProperty(navigator,'connection',{value:{saveData:true}})"); await pg.wait_for_timeout(1500); chk('tiet kiem du lieu: khong nap phim',await pg.evaluate("()=>!window.__phim")); chk('  khong loi',not pg.err,pg.err[:3]); await b.close()
    b,pg=await moi(p,'desk',"const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:g.call(this,t,...a)}"); await pg.wait_for_timeout(1800); await pg.evaluate('()=>scrollTo(0,__lanh.posOf(3.4))'); await pg.wait_for_timeout(1500); chk('khong co WebGL2: giu ban 2D',await pg.evaluate("()=>!document.documentElement.classList.contains('phim-on')&&!document.querySelector('.phim')&&getComputedStyle(document.querySelector('.ch-3 .art')).display!=='none'")); chk('  khong loi',not pg.err,pg.err[:3]); await b.close()
    b,pg=await moi(p,'desk'); await pg.context.route('**/phim/c3-*',lambda r:r.fulfill(status=404,body='')); await san(pg); await go2(pg,3.4); chk('thieu anh canh 3: canh 3 ve 2D',await pg.evaluate("()=>!__phim.on&&getComputedStyle(document.querySelector('.ch-3 .art')).display!=='none'")); await go(pg,5.5); chk('  canh 5 van la phim',await pg.evaluate("()=>__phim.on")); chk('  khong loi',not pg.err,pg.err[:3]); await b.close()
async def go2(pg,P):
    await pg.evaluate('P=>{__phim.debug.set(6);scrollTo(0,__lanh.posOf(P))}',P); await pg.wait_for_timeout(5000)
async def main():
    async with async_playwright() as p:
        for m in sys.argv[1:] or ('desk','mob','dp'): await (duphong(p) if m=='dp' else tuongtac(p,m))
    print('DAT',len(OK),'HONG',len(BAD),BAD)
asyncio.run(main())
