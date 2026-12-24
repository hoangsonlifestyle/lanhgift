# Tách mọi nét vẽ của các cảnh đang chạy thành danh sách mảnh (đường nét + màu + ma trận), giữ thứ tự vẽ
import asyncio, json, threading, http.server, functools
from playwright.async_api import async_playwright
ROOT='/home/claude/mui/base'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8811),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
JS=r"""()=>{
 const SH=new Set(['path','rect','circle','ellipse','line','polyline','polygon','text']);
 const GEO={path:['d'],rect:['x','y','width','height','rx','ry'],circle:['cx','cy','r'],ellipse:['cx','cy','rx','ry'],line:['x1','y1','x2','y2'],polyline:['points'],polygon:['points'],text:['x','y','text-anchor','dy','dx']};
 const P=['fill','fill-opacity','fill-rule','stroke','stroke-width','stroke-opacity','stroke-linecap','stroke-linejoin','stroke-dasharray','stroke-dashoffset','font-size','font-weight','font-family','letter-spacing','clip-path','mask'];
 const mk=m=>m?[m.a,m.b,m.c,m.d,m.e,m.f]:[1,0,0,1,0,0];
 const mul=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
 const loc=el=>{const t=el.transform&&el.transform.baseVal.consolidate();return t?mk(t.matrix):[1,0,0,1,0,0]};
 const uses=new Set();
 function walk(el,M,op,chain,out,pt){
   const t=el.tagName; if(t==='defs'||t==='title'||t==='clipPath'||t==='pattern'||t==='linearGradient'||t==='radialGradient'||t==='filter'||t==='mask')return;
   const cs=getComputedStyle(el); let m=mul(M,loc(el));
   const attO=el.hasAttribute('opacity')?+el.getAttribute('opacity'):1;
   const o=op*attO;
   const link={};if(el.id)link.id=el.id;const cl=el.className&&el.className.baseVal;if(cl)link.c=cl;
   let ch=chain;
   if(t==='use'){
     const h=(el.getAttribute('href')||el.getAttribute('xlink:href')||'').slice(1);link.u=h;ch=[...chain,link];uses.add(h);
     const x=+(el.getAttribute('x')||0),y=+(el.getAttribute('y')||0);m=mul(m,[1,0,0,1,x,y]);
     const tg=document.getElementById(h);if(!tg)return;
     // kế thừa fill/stroke/color từ use: gắn bản sao vào cây để trình duyệt tính đúng
     const g=document.createElementNS('http://www.w3.org/2000/svg','g');[...el.attributes].forEach(a=>{if(!['href','transform','id','opacity','filter','x','y'].includes(a.name))g.setAttribute(a.name,a.value)});
     const cp=tg.cloneNode(true);g.appendChild(cp);el.parentNode.insertBefore(g,el);
     walk(cp,m,o,ch,out,pt+'~');g.remove();return;
   }
   if(Object.keys(link).length)ch=[...chain,link];
   if(SH.has(t)){
     const a={};GEO[t].forEach(k=>{if(el.hasAttribute(k))a[k]=el.getAttribute(k)});
     const s={};P.forEach(k=>{const v=cs.getPropertyValue(k);if(v&&v!=='none'&&v!=='normal')s[k]=v});
     if(t==='text'){s.txt=el.textContent;s['text-anchor']=cs.textAnchor}
     let b=null;try{const bb=el.getBBox();b=[bb.x,bb.y,bb.width,bb.height]}catch(e){}
     out.push({t,a,s,m,o,ch,b,pt});
     return;
   }
   const cp=cs.clipPath&&cs.clipPath!=='none'?cs.clipPath:(el.getAttribute('clip-path')||'');
   const st=out.length;
   {let i=0;[...el.children].forEach(c=>{walk(c,m,o,ch,out,pt+'.'+i);i++})}
   if(cp){for(let i=st;i<out.length;i++)(out[i].clip=out[i].clip||[]).push({ref:cp,m})}
 }
 const res={};
 document.querySelectorAll('.ch').forEach((c,ci)=>{c.querySelectorAll('.ly').forEach((ly,li)=>{
   const out=[];[...ly.children].forEach((e,k)=>walk(e,[1,0,0,1,0,0],1,[],out,''+k));
   res[ci+'.'+li]={k:ly.dataset.k,d:+(ly.dataset.d||1),n:ly.dataset.l||'',p:out};
 })});
 const defs=document.getElementById('defs');
 const D={};defs.querySelectorAll('linearGradient,radialGradient,pattern').forEach(e=>{if(e.id)D[e.id]=e.outerHTML});
 document.querySelectorAll('.ch linearGradient,.ch radialGradient,.ch pattern,.ch clipPath').forEach(e=>{if(e.id)D[e.id]=e.outerHTML});
 const cols={};const rs=getComputedStyle(document.documentElement);['--do','--do-son','--do-tham','--do-den','--vang','--kim','--giay','--la','--quat','--muc'].forEach(k=>cols[k]=rs.getPropertyValue(k).trim());
 // toàn bộ mẫu vẽ dùng chung
 const S={};['quat','quat-xanh','mut','la','gio','hop','de','co','mai','mai-nu','tre','tre2','trongdong','matroi','denlong','caudoi','banhchung','nguoi','xe-a','xe-b','xe-banh','kieng','nia','toi','ot','sao','may','may2','may-do','dinh','nha','cong','xemay','phao','the','dau','xoan'].forEach(id=>{const e=document.getElementById(id);if(!e)return;const o=[];walk(e,[1,0,0,1,0,0],1,[{sym:id}],o,'0');S[id]=o});
 return {layers:res,defs:D,cols,uses:[...uses],sym:S,defsAll:defs.outerHTML.length};
}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={'width':1440,'height':900})
        await pg.route('**/*',lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        # không cho kịch bản chạy đụng tới hình: lấy bản vẽ gốc
        await pg.route('**/index.html',lambda r: r.fulfill(body=__import__('re').sub(r'<script>\s*\(\(\)=>\{.*?</script>','',open(ROOT+'/index.html').read(),flags=__import__('re').S),content_type='text/html; charset=utf-8'))
        await pg.goto('http://127.0.0.1:8811/index.html',wait_until='load'); await pg.wait_for_timeout(500)
        d=await pg.evaluate(JS); json.dump(d,open('/home/claude/mui/art/scenes.json','w'),ensure_ascii=False)
        print({k:(v['k'],v['d'],v['n'],len(v['p'])) for k,v in d['layers'].items()}); print(len(d['defs']),list(d['defs'])[:60]); print(d['cols']); print(d['uses']); print({k:len(v) for k,v in d['sym'].items()})
        await b.close()
asyncio.run(main())
