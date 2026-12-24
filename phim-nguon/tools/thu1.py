"""Chạy thật (không khoá đồng hồ) trên máy không có card đồ hoạ: phải tự hạ nét rồi trả về bản 2D"""
import sys; sys.path.insert(0,'/home/claude/mui/tools'); import chup, asyncio, threading, http.server, functools
from playwright.async_api import async_playwright
async def main():
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(chup.H,directory=chup.ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start(); port=srv.server_address[1]
    async with async_playwright() as p:
        b,pg=await chup.page(p,'desk'); await pg.goto(f'http://127.0.0.1:{port}/index.html',wait_until='load')
        for i in range(40):
            await pg.wait_for_timeout(1500)
            s=await pg.evaluate("()=>[window.__phim&&__phim.phase,window.__phim&&__phim.on,window.__phim&&__phim.debug.qual(),document.documentElement.className,getComputedStyle(document.querySelector('.phim')||document.body).opacity]")
            print(i,s)
            if i>4 and s[1] is False: break
        await b.close()
asyncio.run(main())
