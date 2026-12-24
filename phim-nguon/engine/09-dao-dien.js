/* ================= Đạo diễn: nối kịch bản cuộn với sân khấu ================= */
const TT=[null,'intro','down','pan','pan','gate','pan','seal','end'];
const PH={on:false,phase:0,ready:false};let stage=null,fading=0,want=null,loadedN={},qual=1,slow=0,fast=0,hitBox=null,hitEls={};
const suf=()=>big?'-l':'-s';
const nmOf=k=>k+suf()+(VER[k+suf()]||'')+'.webp';
function tex(k){if(!TX[k]){if(k==='trong'){TX.trong={ok:false};napTrong(TX.trong,'trong-s'+(VER['trong-s']||'')+'.webp')}else TX[k]=need(nmOf(k),REP.has(k))}return TX[k]}
const REP=new Set(['gach','gt','hoathi','nan','luoi','gachbong','hoado','bongla','van','go6']);
// cảnh nào đang được nhìn thấy ở tiến độ P (giống kịch bản gốc)
function actives(P){const L=[];for(let i=0;i<9;i++){const tau=P-i;let on;if(i===0)on=P<.74;else if(i===1)on=P>.44&&tau<1+W_+.01;else if(i===8)on=tau>-W_-.01;else on=tau>-W_-.01&&tau<1+W_+.01;
    if(on&&i>1&&i<8){if(tau<W_){const t=seg(tau,-W_,W_),ty=TT[i];if(ty==='gate'&&t<.49||ty==='seal'&&t<.1)on=false}if(tau>1-W_){const t=seg(tau,1-W_,1+W_),ty=TT[i+1];if(ty==='gate'&&t>.52||ty==='seal'&&t>.93||ty==='end'&&t>.99)on=false}}
    if(on)L.push(i)}return L}
const okScene=i=>!!Sc[i]&&(NEED[i]||[]).every(k=>tex(k).ok);
// nạp trước các cảnh gần nhất; máy tính (ảnh lớn) chỉ giữ 6 cảnh quanh chỗ đang xem để nhẹ bộ nhớ hình
function preload(P){const c=clamp(Math.round(P),0,8),o=[...Array(9).keys()].sort((a,b)=>abs(a-c-.2)-abs(b-c-.2)).filter(i=>Sc[i]);
  for(const i of big?o.slice(0,5):o){const l=NEED[i].filter(k=>!TX[k]);if(l.length){l.forEach(tex);return}if(!okScene(i))return}
  if(big){const giu=new Set(o.slice(0,6).flatMap(i=>NEED[i]).concat(NEEDQ));for(const i of o.slice(6))NEED[i].forEach(k=>{if(!giu.has(k))dropT(k)})}}
function dropT(k){const o=TX[k];if(o&&o.ok){gl.deleteTexture(o.t);delete TX[k];delete TX[nmOf(k)]}}

function size(el){el=el||stage;const W=el.clientWidth,H=el.clientHeight,cap=A.mobile?2:2,mpx=A.mobile?1.5e6:3.4e6;let d=min(window.devicePixelRatio||1,cap)*qual;d=min(d,Math.sqrt(mpx/(W*H)));d=max(d,.6);
  const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}st.W=W;st.H=H;st.dpr=w/W;st.mob=A.mobile;st.low=A.mobile||qual<.8;st.tiny=qual<.7;gl.viewport(0,0,w,h)}

function draw(P){
  const G=A.G,L=actives(P),W=st.W,H=st.H;n=0;nDraw=0;hits.length=0;cur=null;touch();
  gl.disable(gl.SCISSOR_TEST);gl.clearColor(.71,.157,.11,1);gl.clear(gl.COLOR_BUFFER_BIT);
  const sheetUp=st.mob&&P>=1&&P<7.84;st.artB=sheetUp?G.rT+G.rH+26:0;const bot=sheetUp?min(H,G.rT+G.rH+26):H;
  const mouse=A.m;
  const order=L.includes(0)&&L.includes(1)?[1,0]:L;tops=[];st.roof=undefined;
  for(const i of order){
    const tau=P-i,u=seg(tau,W_,1-W_),c={P,i,tau,u,ia:A.ia,ex:0,ey:0,edge:null,fade:0,sealT:0};let cam=[0,0,0],cl=[0,0,W,bot],clip=[0,0,0];
    const sy=Y=>G.oy+Y*G.u,sx=X_=>G.ox+X_*G.u;
    if(i===1){const m=eio(seg(P,.62,1.12));cam[1]=600*(1-m);c.introM=m;c.all=1}
    else if(tau<W_&&i>1){const t=seg(tau,-W_,W_),ty=TT[i];c.inT=t;
      if(ty==='down'){const e=eio(t),top=sy(G.yT+G.Hc*(1-e));cam[1]=G.Hc*(1-e);cl[1]=top;c.edge=G.yT+G.Hc*(1-e)}
      else if(ty==='pan'){const e=eio(t),l=sx(G.xL+G.Wd*(1-e));cam[0]=G.Wd*(1-e);cl[0]=l;c.edge=G.xL+G.Wd*(1-e)}
      else if(ty==='seal'){if(t<.92){const r=G.Rs*eio(seg(t,.1,.92));clip=[G.st.x,G.st.y,max(.01,r)];c.ring=r}}}
    if(tau>1-W_&&TT[i+1]){const t=seg(tau,1-W_,1+W_),ty=TT[i+1];c.outT=t;if(ty==='down')cam[1]=-G.Hc*eio(t);else if(ty==='pan')cam[0]=-G.Wd*eio(t);else if(ty==='seal')c.sealT=t;else if(ty==='end')c.fade=seg(t,.02,.42)}
    const drift=(clamp(tau,0,1)-.5)*(st.mob?28:38),hand=[1.6*n1(st.T*.35,3)+.7*n1(st.T*.9,4),1.3*n1(st.T*.31,5)+.6*n1(st.T*.8,6)];
    const px=[mouse[0]*-26+hand[0]*3,mouse[1]*-14+hand[1]*2.4-drift,0];c.cam=cam;
    tops.push([i,cl,clip]);win(cl[0],cl[1],cl[2],cl[3]);WN=cl;set({ox:G.ox,oy:G.oy,u:G.u,cam,par:px,ctr:[500,560],clip,sp:null,focus:null,pl:[],exp:1,sa:.30,gr:GR[i]});
    st.scene=i;st.ga=1;atA=TX.c0;atB=TX['c'+(i===0?1:i===8?7:i)]||null;
    Sc[i](c);flush();st.focus=null;st.clip=[0,0,0];
  }
  gl.disable(gl.SCISSOR_TEST);win(0,0,W,bot);set({ox:G.ox,oy:G.oy,u:G.u,cam:[0,0,0],par:[0,0,0],ctr:[500,560],clip:[0,0,0],sp:null,pl:[]});atB=TX.c1;if(Sc.fx)Sc.fx(P);flush();
  gl.disable(gl.SCISSOR_TEST)}

/* ---------- vùng chạm trong suốt: giữ đúng thẻ thuyết minh, dê Mùi, bàn phím ---------- */
const LBL={nong:'Người trồng quất',hu:'Hũ mứt dán tem',noi:'Nồi mứt cuối năm',the3:'Ba điều Lành giữ khi đóng hộp',hop:'Hộp giấy gói tay',xe:'Xe về xưởng Lành',gio5:'Giỏ tre đan tay',nan:'Nan tre',phieu:'Phiếu kiểm và dấu son',gio7:'Mở giỏ Tết'};
function mkHit(id,kind){const src=kind==='goat'?document.querySelector('.goat[data-g="'+id.slice(1)+'"]'):document.querySelector('.hot[data-info="'+id+'"]');const b=document.createElement('div');b.className='ph-hit '+(kind==='goat'?'goat':'hot');b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label',(src&&src.getAttribute('aria-label'))||LBL[id]||'Chú dê Mùi');
  if(kind==='goat'){b.dataset.g=id.slice(1);b.innerHTML='<span class="gh"></span>';const go=e=>{e.stopPropagation();HOP[b.dataset.g]=st.T;A.hitGoat(b)};b.addEventListener('click',go);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(e)}})}
  else b.dataset.info=id;
  const k=kind==='goat'?id:'h'+id;b.addEventListener('pointerenter',()=>{HOV[k]=1});b.addEventListener('pointerleave',()=>{HOV[k]=0});b.addEventListener('focus',()=>{HOV[k]=1});b.addEventListener('blur',()=>{HOV[k]=0});hitBox.appendChild(b);return hitEls[id]={el:b,on:false}}
function layHits(P){const seen={},G=A.G;for(const [id,kind,x,y,w,h,d] of hits){if(P<1.1)break;const a=scr2(x,y,d),b=scr2(x+w,y+h,d);if((a[0]+b[0])/2<-8||(a[0]+b[0])/2>st.W+8||a[1]>(st.artB||st.H)-6||b[1]<4)continue;const tau=P-Math.floor(P);if(kind==='hot'&&(tau<W_*.8||tau>1-W_*.8))continue;seen[id]=1;const o=hitEls[id]||mkHit(id,kind);
    const s='translate('+a[0].toFixed(1)+'px,'+a[1].toFixed(1)+'px)',ww=(b[0]-a[0]).toFixed(1)+'px',hh=(b[1]-a[1]).toFixed(1)+'px';if(o.s!==s){o.s=s;o.el.style.transform=s}if(o.w!==ww){o.w=ww;o.el.style.width=ww}if(o.h!==hh){o.h=hh;o.el.style.height=hh}
    if(!o.on){o.on=true;o.el.hidden=false}}
  for(const id in hitEls){const o=hitEls[id];if(o.on&&!seen[id]){o.on=false;o.el.hidden=true}}}
let camHit=null;const scr2=(x,y,d)=>{const G=A.G,s=1;return [G.ox+x*G.u,G.oy+y*G.u]};

// màu chữ đầu trang đi theo cảnh nằm ngay sau nó: logo bên trái và nút bên phải đổi màu riêng
const INKS=['light','dark','light','dark','dark','light','dark','light','light'];let tops=[];
function inkAt(P,x){if(P<1.2)return P<.58?'light':'dark';const y=34;let r='dark';for(const [i,cl,ck] of tops){if(x<cl[0]||x>cl[2]||y<cl[1]||y>cl[3])continue;if(ck[2]>0&&Math.hypot(x-ck[0],y-ck[1])>ck[2])continue;r=INKS[i]}
  if(st.roof!==undefined&&x>st.roof)r='light';return r}
let bar_=null,lgX=0,ctX=0;
function inkTop(P){if(!bar_){bar_=document.querySelector('.bar')}const a=inkAt(P,st.W<821?st.W*.13:st.W*.075),b=inkAt(P,st.W<821?st.W*.75:st.W*.885);PH.ink=b;if(bar_.dataset.lg!==a)bar_.dataset.lg=a}
/* ---------- vòng đời ---------- */
let T0=0,manual=false,fadeT=0,lastDraw=0,err=0;
// Mở màn liền một hình: trong lúc phim nạp, trang chỉ hiện nền đỏ và chữ (lớp phim-cho). Khung phim đầu tiên đúng bằng nền đỏ đó, rồi mây, mai, trống mới vào.
// Mạng quá chậm thì bản 2D hiện ra (lớp phim-tre) và đứng yên suốt màn mở đầu, không đổi hình giữa chừng.
const goc=document.documentElement;let vaoT=-1,vaoM;const vao=()=>vaoM!==undefined?vaoM:manual||vaoT<0?1:clamp((st.T-vaoT)/2.2);
const tre=()=>{if(window.__tre)window.__tre()},dangVao=()=>!manual&&vaoT>=0&&vaoM===undefined&&vao()<.98&&A.P<.10;
PH.take=P=>{ // kịch bản cuộn hỏi: khung này phim giấy lo hết được chưa?
  if(!PH.ready||dead)return false;let ok=actives(P).every(okScene);if(!ok&&treo.length){while(treo.length)treo.shift()();ok=actives(P).every(okScene)}want=ok;
  if(!ok&&PH.phase){PH.phase=0;cv.style.transition='none';cv.style.opacity='0';off()}
  return PH.phase===2&&ok};
function off(){goc.classList.remove('phim-on');PH.on=false;if(hitBox)hitBox.hidden=true}
// thước đo nhịp hình trên máy thật: thêm ?do=1 vào địa chỉ, bình thường không hiện gì
const thuoc=/[?&]do=1/.test(location.search);let dm=null,df=[],dt_=0;
function doNhip(t){if(!dm){dm=document.createElement('div');dm.setAttribute('aria-hidden','true');dm.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;padding:6px 9px;border-radius:8px;background:rgba(0,0,0,.74);color:#fff;font:600 12px/1.4 monospace;pointer-events:none;white-space:pre';document.body.appendChild(dm)}
  if(df.length&&t-df[df.length-1]>400)df=[];df.push(t);if(df.length>90)df.shift();if(t-dt_>500&&df.length>10){dt_=t;const n=df.length-1;let mx=0;for(let i=1;i<=n;i++)mx=max(mx,df[i]-df[i-1]);dm.textContent=(1000*n/(df[n]-df[0])).toFixed(0)+' hình/giây, khung chậm nhất '+mx.toFixed(0)+' ms\n'+(dead?'đã về bản 2D':'độ nét '+(qual*100).toFixed(0)+'%, '+cv.width+'x'+cv.height)}}
PH.frame=(P,t,dt,inJ)=>{if(thuoc&&inJ)doNhip(t);if(!PH.ready||dead)return;if(!inJ){PH.live=false;if(CT&&CT.vis)ctaBat();return}PH.live=true;if(CT&&CT.on)ctaTat();if(treo.length&&!dangVao())treo.shift()();
  if(!manual)st.T+=min(dt,50)/1000;st.dt=dt;preload(P);const mo=PH.phase===0&&actives(P).includes(0);if(mo&&!manual&&goc.classList.contains('phim-tre'))return;
  if(!want&&!actives(P).every(okScene))return;want=true;if(PH.phase===0&&!(xong(PS)&&xong(PF.paper)&&xong(PF.glow)&&xong(PF.trong)))return;
  if(vaoT===-1)vaoT=mo&&P<.40&&goc.classList.contains('phim-cho')?st.T:-2;
  try{size();draw(P)}catch(e){if(++err>2||!gl||gl.isContextLost()){dead=true;off();tre();cv.style.opacity='0';return}console.warn(e);return}
  if(mo){PH.phase=2;PH.on=true;cv.style.transition='none';cv.style.opacity='1';goc.classList.add('phim-on');goc.classList.remove('phim-cho');hitBox.hidden=false}
  if(PH.phase===0){PH.phase=1;fadeT=performance.now();cv.style.transition='opacity .7s ease-out';void cv.offsetWidth;cv.style.opacity='1';if(manual){fadeT-=9e3;cv.style.transition='none'}}
  if(PH.phase===1&&performance.now()-fadeT>720&&(manual||+getComputedStyle(cv).opacity>.97)){PH.phase=2;PH.on=true;goc.classList.add('phim-on');goc.classList.remove('phim-cho');hitBox.hidden=false}
  if(PH.phase===2){layHits(P);const rl=P>.8&&P<1.98||P>=3.98&&P<4.98||P>=5.98&&P<7.84?'dark':'light';if(stage.dataset.rail!==rl)stage.dataset.rail=rl;const sr=st.artB?(P>4.70&&P<5.12&&A.gateOn(P)?'gate':'1'):'0';if(stage.dataset.sheet!==sr)stage.dataset.sheet=sr;inkTop(P)}
  // dựng sẵn các hiệu ứng của những cảnh sau, mỗi khung hình một cái, để lúc chuyển cảnh không khựng
  if(PH.phase===2&&warmQ.length&&dt<40)warm([warmQ.shift()]);
  // máy yếu: hạ độ nét trước, vẫn chậm thì trả về bản 2D nhẹ
  if(!manual&&PH.phase===2&&!document.hidden)pace(dt)};
const warmQ=['sky','rays','haze','steam','wall','beam','floor','flame','jam','gobo','lacquer','vong','vien','flat'];
// giữ nhịp hình: hạ nét trước, vẫn quá chậm mới trả về bản 2D. Pin yếu hay chế độ tiết kiệm pin khoá 30 hình/giây thì không tính là máy yếu
let huge=0,bad=0,calm=0,tries=0,t2=0,cap=0,steady=0,probe=0,pq=1,pc=0,ps=0,sum=0,cnt=0;
function pace(dt){
  const now=performance.now();if(!t2)t2=now;if(now-t2<1400||loading){slow=huge=steady=0;return}   // lúc mới mở, ảnh còn đang tải thì chưa vội kết luận
  if(probe===1){pc++;ps+=dt;if(pc>26){probe=2;if(ps/pc>29){cap=1;qual=pq}else qual=.8;slow=0}return}
  if(dt>29&&dt<38)steady++;else steady=0;if(!probe&&steady>20){probe=1;pq=qual;qual=.55;return}
  if(dt>=60){if(++huge<5)return;huge=0;slow=99;sum+=dt*27;cnt+=27}else{huge=0;if(dt>(cap?42:24)){slow++;fast=0;sum+=dt;cnt++}else if(++fast>30)slow=max(0,slow-1)}
  if(dt<19)calm++;else if(dt>24)calm=0;if(calm>260&&qual<1&&tries<2){calm=0;tries++;qual=min(1,qual*1.25)}
  if(slow>26){const av=sum/max(1,cnt);slow=sum=cnt=0;if(qual>.52)qual=max(.5,qual*.8);else if(av>42&&++bad>3){dead=true;off();cv.style.transition='opacity .4s';cv.style.opacity='0';A.redraw()}}}
PH.busy=()=>PH.ready&&!dead&&PH.live!==false;
PH.debug={vao:v=>{vaoM=v},st,set:(T)=>{manual=true;st.T=T},all:()=>{for(let i=0;i<9;i++)(NEED[i]||[]).forEach(tex)},okAll:()=>[...Array(9).keys()].map(okScene),nd:()=>nDraw,F:()=>F,big:v=>{big=v},hits:()=>hits.map(h=>h[0]),qual:()=>[qual,st.dpr],TX};
function start(){
  A=window.__lanh;stage=document.querySelector('.stage');if(!A||!A.G||!A.hitGoat||!stage){tre();return}
  const c=document.createElement('canvas');c.className='phim';c.setAttribute('aria-hidden','true');c.style.opacity='0';stage.insertBefore(c,stage.querySelector('.sheet')||null);
  big=!(A.mobile||(screen.width<=820)||(navigator.deviceMemory&&navigator.deviceMemory<4));
  try{if(!initGL(c)){c.remove();tre();return}}catch(e){c.remove();tre();return}
  F={};for(const k in FR){const f=FR[k],D_=DIM[f[0]];F[k]=[f[0],f[1],[f[2][0]/D_[0],f[2][1]/D_[1],f[2][2]/D_[0],f[2][3]/D_[1]]]}
  hitBox=document.createElement('div');hitBox.className='ph-hits';hitBox.hidden=true;stage.insertBefore(hitBox,c.nextSibling);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;off();tre();PH.phase=0;c.style.opacity='0';A.kick&&A.kick()});
  PH.ready=true;window.__phim=PH;datQua();A.kick()}
