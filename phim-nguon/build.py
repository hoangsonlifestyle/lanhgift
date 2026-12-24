"""Ghép phim giấy vào đúng bản trang chủ đang chạy: chỉ chèn, không đổi chữ, giá, SEO"""
import re, json, hashlib, os, glob, shutil, subprocess, sys
B='/home/claude/mui/base/index.html'; O='/home/claude/mui/out'; os.makedirs(O+'/phim',exist_ok=True)
h=open(B,encoding='utf-8').read()
def one(a,b,s,cnt=1):
    assert s.count(a)==cnt,(s.count(a),a[:90]); return s.replace(a,b)
# ---- móc nối kịch bản cuộn ----
h=one("function measure(){\n","function measure(){\n  const PHc=root.classList.contains('phim-on');if(PHc)root.classList.remove('phim-on');\n",h)
h=one("  buildRail();lastCur=-2;\n}","  buildRail();lastCur=-2;if(PHc)root.classList.add('phim-on');\n}",h)
h=one("function render(P){\n","function render(P){\n  const PH=!!window.__phim&&window.__phim.take(P);\n",h)
h=one("    if(!act)continue;\n    c.cam.x=","    if(!act)continue;\n    if(PH){if(i===0)intro(P,c);continue}\n    c.cam.x=",h)
h=one("  fx(P);\n  const ro=","  if(!PH)fx(P);\n  const ro=",h)
h=one("const po=seg(P,7.5,7.9)","const po=PH?0:seg(P,7.5,7.9)",h)
h=one("    else if(chs[7].on&&!reduce){","    else if(chs[7].on&&!reduce&&!(window.__phim&&window.__phim.on)){",h)
h=one("  if(curHot&&Math.abs(Pc-shownP)>.006)hideInfo(true);\n","  if(window.__phim)window.__phim.frame(Pc,t,dt,inJ);\n  if(curHot&&Math.abs(Pc-shownP)>.006)hideInfo(true);\n",h)
h=one("||lm||introA<1)raf=","||lm||introA<1||(window.__phim&&window.__phim.busy()))raf=",h)
h=one("window.__lanh={posOf,N,total,found,G,chs};","window.__lanh={posOf,N,total,found,G,chs,hitGoat,drive,cam4,run4,gateOn,qy,rot8,flyK,QA,QB,QR,GK,XPARK,XTR,GPX,GLX,E0,E1,kick,reduce,fine,redraw(){lastP=-1;kick()},get P(){return Pc},get m(){return [mx,my]},get ptr(){return [px,py]},get ia(){return introA},get mobile(){return mobile}};",h)
h=one("    bar.dataset.ink=P<.58?'light':INK[clamp(Math.floor(P),1,N-1)];bar.classList.remove('is-solid');","    bar.dataset.ink=(window.__phim&&window.__phim.on&&window.__phim.ink)||(P<.58?'light':INK[clamp(Math.floor(P),1,N-1)]);bar.classList.remove('is-solid');",h)
CSS='''
/* ---------- phim giấy (WebGL): nằm dưới chữ, thay lớp hình SVG khi đã sẵn sàng ---------- */
.phim{position:absolute;inset:0;width:100%;height:100%;z-index:2;display:block;pointer-events:none}
.phim-on .stage .ch .art,.phim-on .stage .iris,.phim-on .stage .core,.phim-on .stage .fx,.phim-on .stage .lamp,.phim-on .stage .gate,.phim-on .stage .ring{display:none!important}
.phim-on .stage.tex::after,.phim-on .stage .tex::after{display:none}
@media (max-width:820px){.phim-on .stage.tex[data-sheet]:not([data-sheet="0"])::after{display:block;top:var(--art);border-radius:22px 22px 0 0}.phim-on .stage[data-sheet=gate] .hud{opacity:0;pointer-events:none}.hud{transition:opacity .35s ease-out}}
@media (max-width:430px){.scrolly .lock__meta{font-size:min(.68rem,2.85vw);letter-spacing:.07em}}
.phim-on .veil{inset:-34% -46% -34% -80%;background:radial-gradient(ellipse closest-side,var(--vl,transparent),transparent)}
.phim-on .ch-1{--vl:rgba(251,232,190,.80)}.phim-on .ch-2{--vl:rgba(48,12,8,.62)}.phim-on .ch-3{--vl:rgba(240,196,104,.72)}.phim-on .ch-4{--vl:rgba(252,218,176,.88)}.phim-on .ch-5{--vl:rgba(10,34,24,.60)}.phim-on .ch-6{--vl:rgba(246,236,214,.78)}.phim-on .ch-7{--vl:rgba(110,18,12,.55)}
@media (min-width:821px){.phim-on .stage[data-rail=light] .rail{color:var(--giay);--thread:#FFD98A;filter:drop-shadow(0 1px 3px rgba(38,8,4,.62))}.phim-on .stage[data-rail=light] .rail__base{stroke-opacity:.55}.phim-on .stage[data-rail=light] .rail button span{opacity:.86}.phim-on .stage[data-rail=dark] .rail{color:var(--muc);--thread:var(--do)}}
html.phim-on .bar:not(.is-solid)[data-lg=light] .bar__logo{color:var(--giay)}html.phim-on .bar:not(.is-solid)[data-lg=dark] .bar__logo{color:var(--muc)}.bar__logo{transition:color .3s ease-out}
.ph-hits{position:absolute;inset:0;z-index:2;pointer-events:none}
.ph-hits[hidden]{display:none}
.ph-hit{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
.ph-hit.hot,.ph-hit.hot:hover,.ph-hit.hot.on{transition:none}
.ph-hit.goat{z-index:2}
.ph-hit .gh{display:block;width:100%;height:100%}
.ph-hit.goat.hop .gh,.ph-hit.goat:hover .gh{animation:none;transform:none}
.ph-hit:focus-visible{box-shadow:0 0 0 3px #F4B223;border-radius:18px}
.ph-pin,.hot .ph-pin,.hot:hover .ph-pin,.hot.on .ph-pin{position:absolute;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:rgba(255,253,246,.94);transform:none;box-shadow:0 0 0 1.5px var(--do),0 6px 14px rgba(43,10,5,.34)}
.ph-pin::before,.ph-pin::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:2.4px;margin:-1.2px 0 0 -5.5px;border-radius:2px;background:var(--do)}
.ph-pin::after{transform:rotate(90deg)}
.hot:hover .ph-pin,.hot.on .ph-pin,.hot:focus-visible .ph-pin{background:var(--vang)}
.ph-hit .ph-pin{animation:phpin 2.8s ease-in-out infinite}
@keyframes phpin{0%,100%{box-shadow:0 0 0 1.5px var(--do),0 6px 14px rgba(43,10,5,.34),0 0 0 0 rgba(255,243,196,.75)}55%{box-shadow:0 0 0 1.5px var(--do),0 6px 14px rgba(43,10,5,.34),0 0 0 13px rgba(255,243,196,0)}}
'''
i=h.index('</style>',4704); h=h[:i]+CSS+h[i:]
# ---- ảnh, máy dựng hình ----
fr=json.load(open('/home/claude/mui/art/frames.json')); VER={}
for f in glob.glob(O+'/phim/*.webp'): 
    if re.search(r'\.[0-9a-f]{8}\.webp$',f): os.remove(f)
dst=O+'/site/phim'; shutil.rmtree(O+'/site',ignore_errors=True); os.makedirs(dst)
for f in sorted(glob.glob(O+'/phim/*.webp')):
    b=open(f,'rb').read(); k=os.path.basename(f)[:-5]; v='.'+hashlib.sha1(b).hexdigest()[:8]; VER[k]=v; open(f'{dst}/{k}{v}.webp','wb').write(b)
TH={}
for f in sorted(glob.glob(O+'/them/*.webp')):
    b=open(f,'rb').read(); k=os.path.basename(f)[:-5]; TH[k]=f'phim/{k}.{hashlib.sha1(b).hexdigest()[:8]}.webp'; open(O+'/site/'+TH[k],'wb').write(b)
CSS2='''
/* ---------- phần Đặt quà: khung phim cuối dùng lại đúng tấm canvas của hành trình ---------- */
.sec.tex>.phim{position:absolute;inset:0;width:100%%;height:100%%;z-index:0}
.card__buy a{white-space:nowrap;padding:0 13px;font-size:.8rem}
.cta.co-phim::after{display:none}.cta.co-phim .cta__art{opacity:0}.cta .cta__art{transition:opacity .5s ease-out}

/* ---------- giỏ 3D đặt trên bàn gỗ cạnh cửa sổ: nền và lá là ảnh dựng sẵn, bóng lá lay nhẹ ---------- */
.k3-nen{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:#E9D9B8 url(%(ban-l)s) 50%% 0/100%% 100%% no-repeat}
.k3-nen i{position:absolute;left:-7%%;top:-5%%;width:114%%;height:49%%;background:url(%(bong)s) 50%% 0/100%% 100%% no-repeat;opacity:.5;transform-origin:72%% -30%%}
.kp.tex::after{display:none}
.k3-leaf::before{content:"";position:absolute;inset:-60px;background:url(%(la-l)s) 0 0/100%% 100%% no-repeat}
.k3-bsh{width:600px;height:330px;transform:translate3d(0,-.5px,4px) rotateX(90deg) translate(-272px,-140px);background:radial-gradient(closest-side at 45%% 43%%,rgba(26,12,5,.80),rgba(26,12,5,.58) 48%%,rgba(26,12,5,.22) 76%%,rgba(30,14,6,0)),radial-gradient(closest-side at 56%% 58%%,rgba(30,14,6,.30),rgba(30,14,6,0))}
/* bóng của từng hộp trước giờ không hiện vì thẻ nằm kiểu chữ, nay đặt lại cho đúng */
.k3-ish{position:absolute;left:0;top:0;display:block;transform-origin:0 0;pointer-events:none;background:radial-gradient(closest-side at 53%% 54%%,rgba(26,12,5,.86),rgba(26,12,5,.66) 52%%,rgba(26,12,5,.30) 72%%,rgba(26,12,5,.09) 88%%,rgba(26,12,5,0))}
.kp-chips li{background:rgba(255,250,238,.62)}
@media (max-width:820px){.k3-nen{background-image:url(%(ban-s)s)}.k3-nen i{width:190%%;left:-50%%;height:56%%}.k3-leaf::before{background-image:url(%(la-s)s)}}
@media (prefers-reduced-motion:no-preference){.k3-nen i{animation:k3gio 9s ease-in-out infinite alternate}@keyframes k3gio{0%%{transform:rotate(-1.2deg) translate3d(-8px,0,0)}45%%{transform:rotate(.4deg) translate3d(3px,3px,0)}100%%{transform:rotate(1.4deg) translate3d(10px,-2px,0)}}}
'''%TH
h=one('/* @het */','/* @het */',h) if h.count('/* @het */')==1 else h
i=h.index(CSS)+len(CSS); h=h[:i]+CSS2+h[i:]
h=one('<div class="k3-scene" id="kp-stage" tabindex="-1">\n','<div class="k3-scene" id="kp-stage" tabindex="-1">\n    <div class="k3-nen" aria-hidden="true"><i></i></div>\n',h)
src='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('/home/claude/mui/engine/*.js')))
js="/* Phim giấy Mùi Lành (Tết Đinh Mùi 2027). Dựng từ bộ minh hoạ 2D của trang, chạy trên WebGL2. */\n(()=>{'use strict';\nconst FR="+json.dumps(fr['F'],separators=(',',':'),ensure_ascii=False)+";\nconst DIM="+json.dumps(fr['D'],separators=(',',':'))+";\nconst VER="+json.dumps(VER,separators=(',',':'))+";\n"+src+"\nDIR=(document.currentScript&&document.currentScript.src||location.origin+'/phim/x').replace(/[^/]*$/,'');start();\n})();\n"
v=hashlib.sha1(js.encode()).hexdigest()[:8]; open(f'{dst}/phim.{v}.js','w',encoding='utf-8').write(js)
boot="<script>\n/* phim giấy: chỉ nạp sau khi trang đã hiện, bỏ qua khi người xem giảm chuyển động hoặc bật tiết kiệm dữ liệu */\n(()=>{const c=navigator.connection;if(!window.__lanh||window.__lanh.reduce||(c&&c.saveData))return;const go=()=>{const s=document.createElement('script');s.src='phim/phim."+v+".js';document.head.appendChild(s)};const q=()=>window.requestIdleCallback?requestIdleCallback(go,{timeout:700}):setTimeout(go,120);document.readyState==='complete'?q():addEventListener('load',q)})();\n</script>\n"
i=h.rindex('</body>'); h=h[:i]+boot+h[i:]
open(O+'/site/index.html','w',encoding='utf-8').write(h)
for d in ('anh',): shutil.copytree('/home/claude/mui/base/'+d,O+'/site/'+d,dirs_exist_ok=True)
tot=lambda s:sum(os.path.getsize(f) for f in glob.glob(dst+'/*'+s))//1024
print('js',len(js)//1024,'KB | anh lon',sum(os.path.getsize(f) for f in glob.glob(dst+'/*-l.*'))//1024,'KB | nho',sum(os.path.getsize(f) for f in glob.glob(dst+'/*-s.*'))//1024,'KB | html',len(h.encode())//1024)
