import asyncio, json, sys, threading, http.server, functools, os
from playwright.async_api import async_playwright
ROOT='/home/claude/mui/base'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8811),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
JS=r"""()=>{
 const out=[];
 document.querySelectorAll('.ch').forEach((ch,ci)=>{
  ch.querySelectorAll('.ly').forEach((ly,li)=>{
    out.push(`## ch${ci} ly${li} k=${ly.dataset.k} d=${ly.dataset.d||''} n=${ly.dataset.l||''} cls=${ly.className.baseVal??ly.className} children=${ly.children.length}`);
    const svg=ly.querySelector('svg')||ly; 
    const roots=[...ly.children];
    roots.forEach(r=>{
      const walk=(el,dep)=>{ [...el.children].forEach(e=>{ if(e.tagName==='title'||e.tagName==='defs')return; let b=null; try{b=e.getBBox()}catch(x){}
        const n=e.querySelectorAll('*').length;
        const at=[...e.attributes].filter(a=>!['id','class','d'].includes(a.name)).map(a=>a.name+'='+a.value.slice(0,46)).join(' ');
        out.push('  '.repeat(dep)+`<${e.tagName}${e.id?'#'+e.id:''}${e.className&&e.className.baseVal?'.'+e.className.baseVal.replace(/ /g,'.'):''}> n=${n} ${b?[b.x,b.y,b.width,b.height].map(v=>Math.round(v)).join(','):''} ${at.slice(0,150)}`);
        if(dep<2 && e.tagName==='g' && n>0 && n<400 && e.children.length<=14) walk(e,dep+1);
      })};
      out.push(` <${r.tagName}> vb=${r.getAttribute('viewBox')||''} ${r.tagName==='svg'?'':r.outerHTML.slice(0,160)}`);
      walk(r,1);
    });
  });
 });
 return out.join('\n');
}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={'width':1440,'height':900})
        await pg.route('**/*',lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        await pg.goto('http://127.0.0.1:8811/index.html',wait_until='load'); await pg.wait_for_timeout(800)
        await pg.evaluate("()=>document.querySelectorAll('.ch,.art').forEach(e=>e.style.display='')")
        t=await pg.evaluate(JS); open('/tmp/inv.txt','w').write(t); print(len(t)); await b.close()
asyncio.run(main())
