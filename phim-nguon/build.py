"""Ghép phim giấy vào đúng bản trang chủ đang chạy: chỉ chèn, không đổi chữ, giá, SEO"""
import re, json, hashlib, os, glob, shutil, subprocess, sys
B='/home/claude/mui/base/index.html'; O='/home/claude/mui/out'; os.makedirs(O+'/phim',exist_ok=True)
sys.path.insert(0,'/home/claude/mui/tools'); import trong
h=open(B,encoding='utf-8').read()
def one(a,b,s,cnt=1):
    assert s.count(a)==cnt,(s.count(a),a[:90]); return s.replace(a,b)
# ---- mặt trống đồng: thay hình cũ bằng mặt trống Ngọc Lũ vẽ đúng 16 vành, quay ngược chiều kim đồng hồ ----
i=h.index('<g id="trongdong"'); d=0
for m in re.finditer(r'<g\b|</g>',h[i:]):
    d+=1 if m.group()!='</g>' else -1
    if d==0: j=i+m.end(); break
# bóng khối của chữ MÙI lớn: thêm lớp xen kẽ cho cạnh trơn, không còn răng cưa bậc thang
for c in ('lt-c0','lt-c7-w0','lt-end'):
    a=h.index('<g class="lte"><use href="#'+c+'"'); b=h.index('</g>',a)+4
    h=h[:a]+'<g class="lte">'+''.join(f'<use href="#{c}" class="ltx" style="--k:{k/3:.4g}"/>' for k in range(33,0,-1))+'</g>'+h[b:]
# chặng 2, 5, 7 trên phim có hoa văn vách rõ hơn bản 2D: thêm màn mờ sau phần chữ như các chặng 1, 3, 4, 6
for k in (2,5,7):
    a=h.index(f'<article class="ch ch-{k}"'); b=h.index('<div class="cap">',a)+len('<div class="cap">'); assert 'veil' not in h[b:b+60]
    h=h[:b]+'\n      <i class="veil veil--p" data-r aria-hidden="true"></i>'+h[b:]
td,tb=trong.symbol(); h=h[:i]+td.replace('<g ','<g id="td-defs" ',1)+tb+h[j:]
h=one("rotate('+(P*38).toFixed(2)+'deg) scale('+z","rotate('+(-P*38).toFixed(2)+'deg) scale('+z",h)
h=one("scale('+cs.toFixed(4)+')');op(core","scale('+cs.toFixed(4)+') rotate('+(-P*38).toFixed(2)+'deg)');op(core",h)
h=one("rot8=P=>Math.max(0,P-E0)*30","rot8=P=>Math.max(0,P-E0)*-30",h)
h=one("op(drum,K(P,[.14,.22],[.4,.42],[.5,.42],[.62,0]))","op(drum,K(P,[.14,.36],[.4,.5],[.5,.5],[.62,0]))",h)
h=one("op(endDrum,.2*seg(P,E1-.07,E1-.01))","op(endDrum,.36*seg(P,E1-.07,E1-.01))",h)
h=one("o:lerp(1,.2/.28,k)","o:lerp(1,.36/.42,k)",h)
h=one('<use href="#trongdong" transform="translate(500,500) scale(.68)" opacity=".28"/>','<use href="#trongdong" transform="translate(500,500) scale(.68)" opacity=".42"/>',h)
h=one('<use href="#trongdong" transform="translate(320,300) scale(.56)" opacity=".2"/>','<use href="#trongdong" transform="translate(320,300) scale(.56)" opacity=".36"/>',h)
h=one("bar.style.setProperty('--bar-bg',s.dataset.bg)","bar.style.setProperty('--bar-bg',s.classList.contains('co-phim')&&s.dataset.phim||s.dataset.bg)",h)
h=one('id="dat-qua" data-ink="light" data-bg="#B5281C"','id="dat-qua" data-ink="light" data-bg="#B5281C" data-phim="#B5281C"',h)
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
.phim-on .veil{inset:-34% -46% -34% -80%;background:radial-gradient(ellipse closest-side,var(--vl,transparent) var(--vs,0%),transparent)}
/* bóng khối của chữ: nền sáng lên thì bóng cũng dịu theo, không còn mảng nâu đen */
.lt .ltx{transition:color .7s ease-out}.lt .dks{transition:stroke .7s ease-out}
:is(.phim-on,.phim-cho) .ch-0,.phim-on .ch-7,.phim-on .ch-8{--lt-ex:#7D1A10!important}.phim-on .ch-2{--lt-ex:#5C1B0F!important}.phim-on .ch-5{--lt-ex:#15402B!important}
:is(.phim-on,.phim-cho) .lock__lanh{filter:drop-shadow(3px 4px 0 #7D1A10)}
html:not(.phim-on) .veil--p{display:none}.phim-on .ch-7 .veil--p{bottom:-10%}
.cta__mark{transition:fill .6s ease-out}.foot{transition:background-color .6s ease-out}
.cta.co-phim{--lt-ex:#7D1A10!important;--do-den:#7D1A10;--do-tham:#8E2015}main:has(.cta.co-phim)+.foot{--do-tham:#8E2015}.cta.co-phim .count b{text-shadow:4px 5px 0 #7D1A10}
.phim-on .stage.tex::after{opacity:.45}
:is(.phim-on,.phim-cho) .ch-0,.phim-on .ch-7,.phim-on .ch-8{--do-den:#922015}
.phim-on .ch-1{--vl:rgba(249,232,184,.74)}.phim-on .ch-2{--vl:rgba(116,36,20,.50);--vs:46%}.phim-on .ch-3{--vl:rgba(242,200,106,.68)}.phim-on .ch-4{--vl:rgba(249,214,176,.82)}.phim-on .ch-5{--vl:rgba(28,74,50,.54);--vs:50%}.phim-on .ch-6{--vl:rgba(246,238,216,.74)}.phim-on .ch-7{--vl:rgba(186,44,30,.90);--vs:56%}
.drum{opacity:.36}.drum--end{opacity:.36}
:is(.phim-on,.phim-cho) .lock__tag,:is(.phim-on,.phim-cho) .lock__meta{color:#FFF5DE}:is(.phim-on,.phim-cho) .lock__meta{opacity:1;text-shadow:none}
@media (min-width:821px){.phim-on .ch-2,.phim-on .ch-5,.phim-on .ch-7{--ink:#FFFCF4!important}.phim-on .ch-2 .eyebrow,.phim-on .ch-5 .eyebrow,.phim-on .ch-7 .eyebrow{color:var(--ink)}}
/* nút trên đầu trang: thêm nền mờ cùng tông để chữ luôn rõ trên hoa văn */
html:is(.phim-on,.phim-cho) .bar:not(.is-solid)[data-ink=light] .btn{color:#FFFCF4;background:rgba(74,24,12,.26)}html.phim-on .bar:not(.is-solid)[data-ink=dark] .btn{background:rgba(255,251,240,.52)}
@media (min-width:821px){.phim-on .stage[data-rail=light] .rail{color:#FFFCF4;--thread:#FFD98A;filter:drop-shadow(0 1px 4px rgba(70,16,8,.48))}.phim-on .stage[data-rail=light] .rail__base{stroke-opacity:.55}.phim-on .stage[data-rail] .rail button span{opacity:.94}.phim-on .stage[data-rail=dark] .rail{color:var(--muc);--thread:var(--do);filter:drop-shadow(0 0 3px rgba(255,240,214,.50))}}
html.phim-on .bar:not(.is-solid)[data-lg=light] .bar__logo{color:var(--giay)}html.phim-on .bar:not(.is-solid)[data-lg=dark] .bar__logo{color:var(--muc)}.bar__logo{transition:color .3s ease-out}
.ph-hits{position:absolute;inset:0;z-index:2;pointer-events:none}
.ph-hits[hidden]{display:none}
.ph-hit{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
.ph-hit.hot,.ph-hit.hot:hover,.ph-hit.hot.on{transition:none}
.ph-hit.goat{z-index:2}
.ph-hit .gh{display:block;width:100%;height:100%}
.ph-hit.goat.hop .gh,.ph-hit.goat:hover .gh{animation:none;transform:none}
.ph-hit:focus-visible{box-shadow:0 0 0 3px #F4B223;border-radius:18px}
/* mở màn liền một hình: trước khi kịch bản chạy chỉ có nền đỏ, chữ không nhảy chỗ; trong lúc phim nạp thì không hiện lớp hình 2D rồi mới đổi */
html.mo:not(.scrolly) .ch-0{min-height:100vh;min-height:100svh}
html.mo:not(.scrolly) .ch-0 .lock__tag,html.mo:not(.scrolly) .bar__logo{opacity:0}
html.mo:not(.scrolly) .ch-0 .dki,html.mo:not(.scrolly) .ch-0 .lock__meta{opacity:0;animation:mo-hien .4s 6s forwards}
@keyframes mo-hien{to{opacity:1}}
.mo .ch-0 .dki{transition:opacity .35s ease-out}
.phim-cho .ch-0 .art,.phim-cho .ch-0 .drum,.phim-cho .ch-0 .core{visibility:hidden!important}
.phim-cho .stage.tex::after,.phim-cho .ch-0.tex::after,.phim-cho .ch-0 .tex::after{display:none}
.phim-tre .ch-0 .art,.phim-tre .ch-0 .drum{animation:phim-hien 1s ease-out}
@keyframes phim-hien{from{opacity:0}}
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

/* ---------- giỏ 3D nằm thẳng trên nền giấy của trang, đặt trên lá chuối như thiết kế đã chốt. Chỉ thêm nắng dịu, không bóng đổ trên nền ---------- */
.k3-nen{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(72%% 62%% at 22%% -4%%,rgba(255,254,247,.92),rgba(255,254,247,0) 72%%),radial-gradient(64%% 46%% at 56%% 74%%,rgba(255,252,241,.80),rgba(255,252,241,0) 74%%)}
.k3-leaf::before{content:"";position:absolute;inset:-60px;background:url(%(la-l)s) 0 0/100%% 100%% no-repeat}
.k3-bsh{width:640px;height:350px;transform:translate3d(0,-.5px,4px) rotateX(90deg) translate(-296px,-152px);background:radial-gradient(closest-side at 45%% 43%%,rgba(70,62,26,.30),rgba(70,62,26,.20) 44%%,rgba(70,62,26,.06) 76%%,rgba(70,58,22,0)),radial-gradient(closest-side at 56%% 58%%,rgba(70,58,22,.12),rgba(70,58,22,0))}
/* bóng của từng hộp trước giờ không hiện vì thẻ nằm kiểu chữ, nay đặt lại cho đúng, rất nhạt và mềm */
.k3-ish{position:absolute;left:0;top:0;display:block;transform-origin:0 0;pointer-events:none;background:radial-gradient(closest-side at 53%% 54%%,rgba(88,56,24,.34),rgba(88,56,24,.22) 48%%,rgba(88,56,24,.09) 74%%,rgba(88,56,24,.02) 90%%,rgba(88,56,24,0))}
.kp-chips li{background:rgba(255,250,238,.62)}
@media (max-width:820px){.k3-leaf::before{background-image:url(%(la-s)s)}}
'''%TH
h=one('/* @het */','/* @het */',h) if h.count('/* @het */')==1 else h
i=h.index(CSS)+len(CSS); h=h[:i]+CSS2+h[i:]
h=one('<div class="k3-scene" id="kp-stage" tabindex="-1">\n','<div class="k3-scene" id="kp-stage" tabindex="-1">\n    <div class="k3-nen" aria-hidden="true"></div>\n',h)
src='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('/home/claude/mui/engine/*.js')))
js="/* Phim giấy Mùi Lành (Tết Đinh Mùi 2027). Dựng từ bộ minh hoạ 2D của trang, chạy trên WebGL2. */\n(()=>{'use strict';\nconst FR="+json.dumps(fr['F'],separators=(',',':'),ensure_ascii=False)+";\nconst DIM="+json.dumps(fr['D'],separators=(',',':'))+";\nconst VER="+json.dumps(VER,separators=(',',':'))+";\n"+src+"\nDIR=(document.currentScript&&document.currentScript.src||location.origin+'/phim/x').replace(/[^/]*$/,'');start();\n})();\n"
v=hashlib.sha1(js.encode()).hexdigest()[:8]; open(f'{dst}/phim.{v}.js','w',encoding='utf-8').write(js)
# đầu trang: quyết định có chiếu phim không trước khi trang hiện hình, và gọi trước hai tệp phim cần cho màn mở đầu
dau="""<script>
/* mở màn liền một hình. mo: có chuyển động; phim-cho: đang chờ phim, chưa hiện lớp hình 2D; phim-tre: mạng chậm, hiện bản 2D */
(()=>{const d=document.documentElement,c=navigator.connection;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('mo');if(c&&c.saveData||!window.WebGL2RenderingContext)return;d.classList.add('phim-cho');
window.__tre=()=>{if(d.classList.contains('phim-cho')){d.classList.remove('phim-cho');d.classList.add('phim-tre')}};setTimeout(__tre,9000);
const p=(a,h,u)=>{const l=document.createElement('link');l.rel='preload';l.as=a;l.href='phim/'+h;l.fetchPriority=u;d.firstElementChild.appendChild(l)},s=innerWidth<=820||screen.width<=820||navigator.deviceMemory&&navigator.deviceMemory<4;p('script','phim.%s.js','high');p('image',s?'c0-s%s.webp':'c0-l%s.webp','high');p('image',s?'c1-s%s.webp':'c1-l%s.webp','low')})();
</script>
"""%(v,VER['c0-s'],VER['c0-l'],VER['c1-s'],VER['c1-l'])
i=re.search(r'<meta name="viewport"[^>]*>\n?',h).end(); h=h[:i]+dau+h[i:]
boot="""<script>
/* phim giấy: bỏ qua khi người xem giảm chuyển động hoặc bật tiết kiệm dữ liệu. Quá 4 giây chưa xong, hoặc khách đã cuộn gần hết màn mở đầu, thì hiện bản 2D */
(()=>{const d=document.documentElement;if(!d.classList.contains('mo')||!window.__tre)return;if(!window.__lanh){__tre();return}const s=document.createElement('script');s.src='phim/phim.%s.js';s.onerror=__tre;document.head.appendChild(s);setTimeout(__tre,4000);addEventListener('scroll',()=>{if(scrollY>innerHeight*.68)__tre()},{passive:true})})();
</script>
"""%v
i=h.rindex('</body>'); h=h[:i]+boot+h[i:]
open(O+'/site/index.html','w',encoding='utf-8').write(h)
for d in ('anh',): shutil.copytree('/home/claude/mui/base/'+d,O+'/site/'+d,dirs_exist_ok=True)
tot=lambda s:sum(os.path.getsize(f) for f in glob.glob(dst+'/*'+s))//1024
print('js',len(js)//1024,'KB | anh lon',sum(os.path.getsize(f) for f in glob.glob(dst+'/*-l.*'))//1024,'KB | nho',sum(os.path.getsize(f) for f in glob.glob(dst+'/*-s.*'))//1024,'KB | html',len(h.encode())//1024)
