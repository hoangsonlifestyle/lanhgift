/* ================= Các cảnh ================= */
let A=null;                 // liên kết với kịch bản cuộn (window.__lanh)
const Sc=[],NEED=[];        // cảnh và ảnh cần cho từng cảnh
const HOP={},HOV={};        // dê nhảy, vật đang được chỉ vào
const hits=[];              // vùng chạm của khung hình hiện tại
const hit=(id,kind,x,y,w,h,d=1)=>{hits.push([id,kind,x,y,w,h,d])};
const W_=.16;
// độ đậm màu từng cảnh, đo cho khớp bản 2D đang chạy: [đậm vùng trung gian, độ tươi]
const GR=[[.25,1.06],[.50,1.12],[.35,1.12],[.30,1.10],[.50,1.14],[.55,1.12],[.35,1.10],[.30,1.08],[.25,1.06]];
// vật đang được chỉ vào (hoặc đang mở thẻ) nhấc lên nhẹ, 0 đến 1. Không có dấu + trên hình, đúng như bản 2D đã chốt
const LF={};const nang=id=>{const e=hitEls[id],t=HOV['h'+id]||e&&e.on&&e.el.classList.contains('on')?1:0;let v=LF[id]||0;v+=(t-v)*(1-Math.exp(-(st.dt||16)/95));return LF[id]=abs(t-v)<.004?t:v};
const gust=(p=0)=>.62+.38*sin(st.T*.31+p)+.22*sin(st.T*.83+p*2);           // gió lúc mạnh lúc nhẹ
// ốp một dải lặp theo chiều ngang cho kín khung
function tileX(nm,PW,d,y=0,o={}){const v=vis(d,30),a=Math.floor(v[0]/PW),f=F[nm];if(!f)return;if(o.g)for(let k=a;k*PW<v[2];k++){const M=X(k*PW,y-o.g*.9);put(M,f[1],f[2],f[0]===0?0:1,d,(o.b||0)+max(1.4,o.g*.42),1,o.sa===undefined?st.sa:o.sa,st.sc,0,0,0,0,0,0,0,0,0)}for(let k=a;k*PW<v[2];k++)spr(nm,X(k*PW,y),{...o,d,g:0,r:0})}
const shade=(x,y,rx,ry,a,d=1,c=st.sc)=>put([1,0,0,ry/rx*1.15,x,y],[-rx*1.4,-rx*1.4,rx*2.8,rx*2.8],UR0,0,d,0,2,a*.58,c,0,0,0,0,0,0,0,0,0); // bóng tiếp đất mềm

function goat(id,x,y,s=1,o={}){const T=st.T,h=HOP[id]===undefined?-9:HOP[id],k=T-h,j=k<.8?abs(sin(k/.8*TAU))*26*(1-k/.8):0,hv=HOV['g'+id]?5:0,br=1+.012*sin(T*2.1+id),d=o.d||1;
  const B=mm(X(x,y-(j+hv)*s),X(0,0,(k<.8?-6*sin(k/.8*TAU):0)+(hv?-3:0),s,s));const nod=(o.graze?26+8*sin(T*2.2):4*sin(T*.9+id*2)+3*sin(T*.37+id)),tw=k<.8?10*sin(k*30):0;
  shade(x,y+1,40*s,6*s,.30*(1-j/60),d);
  const w=o.w||0;spr('dt',mm(B,X(0,0,0,1,br)),{d,g:4,r:.9,...o.k,w:w?[w,id,0]:undefined});spr('dd',mm(B,X(0,(1-br)*30,nod+tw,1,1,22,-37)),{d,g:3,r:.9,...o.k});
  hit('g'+id,'goat',x-46*s,y-84*s,96*s,88*s,d)}

/* ---------- 0: mở màn. Mặt trống Ngọc Lũ in nhũ phẳng trên giấy đỏ, nắng dịu ở giữa ---------- */
NEED[0]=['c0','trong'];
const PET=Array.from({length:46},(_,i)=>({x:rnd(i*7),y:rnd(i*7+1),z:.55+rnd(i*7+2)*1.5,s:.5+rnd(i*7+3)*.7,v:.5+rnd(i*7+4)*.8,p:rnd(i*7+5)*TAU,k:i%5===0?'l2':'mp'}));
// cánh mai / lá bay theo gió trong khung nhìn. n số cánh, a độ đậm
function petals(n,a,o={}){if(a<=.01)return;const v=[-st.ox/st.u-120,-st.oy/st.u-120,(st.W-st.ox)/st.u+120,((st.artB||st.H)-st.oy)/st.u+120],w=v[2]-v[0],h=v[3]-v[1],T=st.T;
  for(let i=0;i<n;i++){const p=PET[i%PET.length],q=(p.y+T*.035*p.v*(o.v||1))%1,yy=v[1]+q*h,xx=v[0]+((p.x+T*.012*p.z*(o.wx||1)+.045*sin(T*.7*p.v+p.p)+q*.12)%1+1)%1*w,fl=T*1.7*p.v+p.p,b=abs(p.z-1.05)*7*(o.blur||1);
    if(o.min&&p.z<o.min||o.max&&p.z>=o.max)continue;
    spr(o.k||'mp',X(xx,yy,fl*42,p.s*p.z*(o.s||1),p.s*p.z*(o.s||1)*(.25+.75*abs(cos(fl*1.3)))),{d:1,b,a:a*min(1,q*8,(1-q)*8),r:.6,c:o.c,t:.5})}}
// bụi li ti lơ lửng trong luồng sáng
function motes(n,R_,c,a,o={}){const T=st.T;for(let i=0;i<n;i++){const z=.5+rnd(i*5+900)*1.4,x=R_[0]+((rnd(i*5+901)+T*.006*z+.02*sin(T*.4+i))%1)*R_[2],y=R_[1]+(1-((rnd(i*5+902)+T*.009*z*(o.up||1))%1))*R_[3],tw=.45+.55*sin(T*(.6+rnd(i*5+903))+i*2.1);
    dot(x,y,(o.r||3)*z*(z>1.55?2.4:1),c,a*max(0,tw)*(z>1.55?.35:1),{d:o.d||z,k:z>1.55?4:2})}}
const BR0=[[236,172,1,'m1'],[380,104,.86,'m2'],[192,140,.78,'m3'],[318,40,.84,'m1'],[286,118,.72,'m2']],BU0=[[340,90],[214,150],[326,-6]];
function nhanhMai(M,d,o,list=BR0,no=null){const T=st.T,g=gust(1)*1.6;const N=mm(M,X(0,0,g*sin(T*.7),1,1,300,-60));spr('nh',N,{d,g:14,...o});BU0.forEach((b,i)=>spr('mn',mm(N,X(b[0],b[1],-30+i*30,.9)),{d,g:4,...o}));list.forEach((b,i)=>{const n=no?no(i):1;if(n>.02)spr(b[3],mm(N,X(b[0],b[1],3*sin(T*1.1+i)+i*20-50*(1-n),b[2]*n)),{d,g:9,r:.8,...o})});}
// vị trí chữ Lành ở màn mở đầu, để hạ nhẹ độ chói của kim nhũ phía sau chữ
let chuL=null,chuW=0;const chuLanh=()=>{if(chuW!==st.W){const e=document.querySelector('.ch-0 .lock__lanh'),s=document.querySelector('.stage');if(e&&s){const p=e.closest('.lock'),t=p.style.transform;const r=e.getBoundingClientRect(),q=s.getBoundingClientRect();if(r.width>20){chuL=[r.left-q.left+r.width/2,st.H/2+(r.top+r.height/2-(p.getBoundingClientRect().top+p.getBoundingClientRect().height/2)),r.width*.78];chuW=st.W}}}return chuL};
Sc[0]=c=>{
  const {P,ia}=c,e=vao(),vN=ss(seg(e,0,.6)),G=A.G,T=st.T,mob=st.mob,W=st.W,H=st.H,al=1-seg(P,.48,.66),mn=min(W,H);
  // đơn vị điểm ảnh: trống nằm giữa màn hình, quay ngược chiều kim đồng hồ theo đúng hướng bay của đàn chim Lạc
  const m=eio(seg(P,.26,.6)),z=K(P,[.24,1],[.6,G.zEnd,eio]),cx=G.C.x+(G.S0.x-G.C.x)*m,cy=G.C.y+(G.S0.y-G.C.y)*m,R=G.dz/2*z,a0=eo(clamp(ia*1.15)),mo=eo(seg(P,.26,.42));
  const dA=K(P,[.0,1],[.40,1],[.62,0]);nenTrong(cx,cy,R,-P*38-T*.35,{p:al,d:dA*al*vN,a0:lerp(.10,.64,mo),a1:lerp(.46,.52,mo),f:lerp(min(mn*.52,R*.93),R*.2,mo),s:vN,v:vN});
  // vệt sáng rất nhẹ trôi chậm qua nền giấy
  dot(W*(.5+.34*sin(T*.16-1.2)*(1-m)+.06*A.m[0]),H*(.40-.14*cos(T*.21)*(1-m)+.06*A.m[1]),mn*.78,hex('#FF9A62',.5),.10*vN*al);
  // bóng đổ mềm, nhạt của chữ MÙI
  const ex=ei(seg(P,.24,.44)),lo=1-eo(seg(P,.26,.42));if(lo>0){const s=min(H*.34,W*.25)*(1+ex*.3);put([1,0,0,.62,W*.5+s*.04,H*.46+s*.08-ex*70],[-s*1.4,-s*1.4,s*2.8,s*2.8],UR0,0,1,0,2,.20*lo*min(a0,vN),[.42,.05,.03],0,0,0,0,0,0,0,0,0)}
  // lớp mây và cành mai, máy quay lao qua
  const u0=mn/1000,ox0=(W-1000*u0)/2,oy0=H-1000*u0;const zc=lerp(1,2.4,ei(seg(P,.24,.62))),o1=1-seg(P,.42,.62);
  if(o1>0){const drf=(clamp(P,0,1)-.5)*(mob?28:38);set({gr:GR[0],ox:ox0,oy:oy0,u:u0,ctr:[(G.C.x-ox0)/u0,(G.C.y-oy0)/u0],cam:[0,0,1-1/zc],par:[A.m[0]*-22,A.m[1]*-14-drf,0],amb:[.86,.82,.79],key:[.20,.18,.15],kd:[.4,.9],rim:hex('#FFF3DC',.8),sc:[.40,.05,.03],sa:.34});
    // lần lên hình đầu tiên: mây trôi vào từ hai bên, cành mai đưa vào từ góc rồi lần lượt nở bông, cánh hoa bay sau cùng
    let nF=0;const F=(x,y,s,k,d,b)=>{const i=nF++,q=1-eo(seg(e,.03+.045*i,.74+.035*i)),a=ss(seg(e,.03+.045*i,.36+.045*i));spr(k,X(x+10*sin(T*.12+x)+(d<1?(x<500?-330:330)*q:0),y+5*sin(T*.21+x)+(d<1?0:210*q),0,s),{d,b,a:o1*a,g:22*(d<1?1:1.4),r:.5,t:.4,c:d<1?[1,.985,.96]:W3})};
    const vC=1-eo(seg(e,.08,.78)),aC=ss(seg(e,.08,.36)),no=i=>back(seg(e,.40+.07*i,.68+.07*i));
    F(-300,330,1.05,'ma',.55,.5);F(1060,170,.95,'mb',.55,.5);F(860,800,1.2,'ma',.55,.5);F(-160,880,.85,'mb',.55,.5);F(120,90,.6,'mb',.55,.5);
    nhanhMai(X(-250-120*vC,-40-90*vC,-9*vC),1,{a:o1*aC,t:.4},BR0,no);if(!mob)nhanhMai(X(1290+120*vC,1050+90*vC,180-9*vC),1,{a:o1*aC,t:.4},BR0.slice(0,4).filter((_,i)=>i!==2),no);
    motes(st.low?16:34,[-700,-60,2400,1120],hex('#FFE2A6'),.38*o1*seg(e,.5,.95),{r:3.4,d:1.1});
    petals(st.low?9:18,o1*seg(e,.55,1),{blur:.7});
    F(1240,1150,1.5,'mb',1.5,6);F(-560,1160,1.3,'ma',1.5,6)}
  // ngôi sao giữa trống thành mặt trời
  const cs=72*G.dz/1000*z/64,co=seg(P,.40,.54)*(1-seg(P,.70,.72));if(co>0){set({gr:[0,1],ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],pl:[],amb:[1,1,1],key:[0,0,0]});dot(cx,cy,cs*330,hex('#FFC468'),.34*co);spr('sun',X(cx,cy,-(T*.35+P*38),cs),{a:co,t:0,b:0,r:0,e:1,c:[1.5,1.04,.96]});dot(cx,cy,cs*150,hex('#FFE0A0'),.22*co)}
};

/* ---------- 1: vườn quất. Nắng sớm ngược sáng, sương, gió ---------- */
NEED[1]=['c0','c1'];
const CAN=[[0,890,330,1.0,.5],[2,1020,450,1.03,1.3],[1,736,430,1.05,2.1],[4,960,246,1.04,.9],[3,806,236,1.07,1.7],[5,776,356,1.10,2.9],[6,910,160,1.09,3.6]];
function sang1(k=1){set({amb:[.80,.81,.79],key:[.26,.24,.18],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFF4D0',1.1),fog:hex('#F6E8B6'),sc:[.27,.30,.14],sa:.30,sp:null,pl:[],exp:1.0})}
Sc[1]=c=>{
  const {P,u,tau}=c,T=st.T,G=A.G,m=c.introM===undefined?1:c.introM,w=eo(seg(u,.04,.4)),walk=seg(u,.04,.4),low=st.low;
  st.focus=d=>{const f=lerp(.98,1.0,seg(u,.45,.6));return max(0,abs(d-f)*(d>1?15:5.2)-.35)};
  sang1();let v=vis(.2,60);
  const sx=150+G.sunOx*(1-m),sy_=240+G.sunOy*(1-m),ss_=lerp(2.6,1,m),kp=(1-.2);
  const SX=sx,SY=sy_;
  fx('sky',[v[0],v[1],v[2]-v[0],v[3]-v[1]],[[...hex('#F7DA9C'),.44],[...hex('#F8DFA4'),.92],[...hex('#FBEBC2'),.08],[SX,SY,230*ss_,700],hex('#FFD9A0',.04).concat(0),hex('#FFCB90',.04).concat(0)],{d:.2});
  // mặt trời: quầng sáng nhiều lớp tan dần, không viền, không tia gắt
  fx('glow',[SX-620*ss_,SY-620*ss_,1240*ss_,1240*ss_],[[2.2,0,0,0],[1,.88,.58,1]],{d:.2,a:lerp(.30,.50,m)});
  fx('rays',[SX-1500,SY-1500,3000,3000],[[SX,SY,3,900],[.30,.72,.35,0],[1,.90,.62,.10*m],[-1,-.4,.6,.8]],{d:.2});
  fx('glow',[SX-260*ss_,SY-260*ss_,520*ss_,520*ss_],[[1.7,0,0,0],[1,.94,.72,.98]],{d:.2,a:lerp(.46,.64,m)});
  spr('sun',X(SX,SY,-(T*.35+P*38),ss_),{d:.2,b:.5,e:1,c:[1.5,1.04,.96],t:0});
  dot(SX,SY,54*ss_,hex('#FFF4C8'),.42,{d:.2,add:.6});
  const cl=(x,y,s,k,sp,d=.22)=>spr(k,X(((x+T*sp+900)%2900)-900,y,0,s),{d,b:.6,e:.4,r:.4,g:12,sa:.14,t:.3,c:[1.03,1.02,.99]});
  cl(300,170,.7,'ma',3.2);cl(-300,200,.9,'mb',2.2);cl(560,70,.55,'mb',4);cl(1180,140,.8,'ma',2.6);
  // đàn cò vỗ cánh
  const bx=lerp(-180,620,u)+T*0,by=sin(u*9)*14;[[360,300,.7,0],[250,350,.52,1.4],[-60,280,.6,2.6]].forEach(([x,y,s,p])=>{const f=sin(T*4.2+p),gl=f*.5+.5,M=X(x+bx+6*sin(T*.5+p),y+by+5*sin(T*4.2+p-1.2),-3,s),o={d:.4,b:.4,r:.4,g:12,sa:.12,t:.3};
    spr('b1',mm(M,X(0,0,-10+26*f,1,.55+.45*gl,-12,-3)),o);spr('b0',M,o);spr('b2',mm(M,X(0,0,12-30*f,1,.5+.5*gl,-8,-4)),o)});
  // khi máy quay còn đang hạ xuống, các lớp đồi tách nhau: nối dài chân đồi cho kín
  const chan=(d,y,col,f)=>{if(m<.995){const q=vis(d,60);if(q[3]>y)fx('paper',[q[0],y,q[2]-q[0],q[3]-y],[[...hex(col),0],[...hex(col),0],[.8,.25,f,0]],{d})}};
  chan(.28,694,'#D2DCA6',.36);tileX('n1',1700,.28,0,{f:.34,b:1.6,t:.2,g:0});
  v=vis(.34);fx('haze',[v[0],470,v[2]-v[0],230],[hex('#F9ECC0').map(Math.sqrt).concat(.54),[.45,.62,.35,1]],{d:.34});
  chan(.42,774,'#98C46C',.17);tileX('n2',1700,.42,0,{f:.17,b:.9,g:9,sa:.12,r:.2,t:.3});
  v=vis(.5);fx('haze',[v[0],560,v[2]-v[0],200],[hex('#F6EBBC').map(Math.sqrt).concat(.38),[.5,.7,.5,1]],{d:.5});
  chan(.62,854,'#96C468',.06);tileX('n3',1700,.62,0,{f:.06,g:12,sa:.18,r:.2,t:.4});
  shade(82,742,66,9,.34,.62);spr('hut',M1,{d:.62,r:.4,g:7,sa:.22,t:.4});
  const tr=(x,y,s,p)=>{shade(x,y,46*s,7*s,.3,.62);spr('tre',X(x,y,0,s),{d:.62,r:.4,g:8,sa:.20,t:.4,w:[5*gust(p),p,0,.5]})};tr(-60,738,.55,1);tr(560,720,.45,2);tr(-420,742,.62,3.2);tr(1190,738,.6,4);tr(-860,744,.6,5);
  // làn khói bếp trên chòi
  fx('steam',[30,440,150,230],[[1,1,.98,.30],[.55,.05,.16,.40],[1,.98,.93,1]],{d:.62});
  // nền cỏ
  tileX('n4',1700,1,0,{g:18,sa:.22,r:.2,t:.4});v=vis(1,60);if(v[3]>1080)fx('paper',[v[0],1080,v[2]-v[0],max(10,v[3]-1080)],[[...hex('#A97C50'),0],[...hex('#9C7048'),0],[.5,.10,0,0]]);
  spr('re',M1,{});
  // vệt nắng nằm trên cỏ, bóng cây đổ dài
  [[0,890,330],[1,736,430],[2,1020,450]].forEach(([i],k)=>spr('c'+i,mm([1,0,-.42,-.16,.42*812,812*(1+.16)],X(0,0)),{d:1,a:.0001}));
  const gs=(nm,M,k=.20,s=-.55,a=.30)=>spr(nm,mm([1,0,-s,-k,s*812,812*(1+k)],M),{d:1,a:0});
  shade(868,822,160,17,.5);shade(760,838,340,32,.26);
  // thân, tán bảy cụm lay theo gió
  const g=gust();spr('than',M1,{g:12,r:.4,t:.5,w:[1.6*g,.4,832]});
  const shk=.6*sin(P*8)*(1-seg(u,.5,.62)),cut=seg(u,.79,.80)*(1-seg(u,.80,.97));
  CAN.forEach(([i,x,y,d,p],k)=>{const a=(1.05*sin(T*.9+p)+.5*sin(T*2.3+p*2))*g*.8+shk+cut*sin(T*26)*.5;spr('c'+i,X(0,0,a,1,1,864,560),{d,g:k?15:20,sa:.26,r:.5,t:.4,w:[0,p,y,.55*g]})});
  // rổ dưới gốc và mấy trái rơi vào
  shade(770,827,108,14,.5);spr('r1',M1,{});[['q1',738,756,.98],['q2',806,754,.93]].forEach(([k,x,y,s])=>spr(k,X(x,y,0,s),{g:4,r:.6}));
  [[.3,-14,278,760,474,'q1',1.02],[.38,-22,238,826,512,'q2',.98],[.46,62,226,704,520,'q3',.98]].forEach(([s,dx,dy,x,y,k,z],i)=>{const f=seg(u,s,s+.14);spr(k,X(x+dx*f,y+dy*(f<.8?ei(f/.8):1-.05*sin((f-.8)/.2*PI)),f*150+(f?0:3*sin(T*1.6+i)),z),{g:f&&f<1?20:5,sa:f&&f<1?.18:.30,r:.4,t:.3})});
  spr('r2',M1,{g:6,r:.7});
  goat(1,420,818,.95);
  // người trồng quất: bước đi có nhịp, đứng thở nhẹ
  {const st0=walk>0&&walk<1,sw=st0?sin(w*30):0,x=lerp(-210,0,w),bob=st0?-abs(cos(w*30))*4.5:0,br=sin(T*1.5)*.9,lean=st0?1.6:.5*sin(T*.7),B=X(x,bob-6*nang('nong'));
   shade(242+x,820,74,10,.48);spr('f4',mm(B,X(0,0,sw*17,1,1,224,744)),{g:3,r:.6});spr('f5',mm(B,X(0,0,-sw*17,1,1,248,744)),{g:3,r:.6});
   const Q=mm(B,X(0,0,lean,1,1,236,750));spr('f1',mm(Q,X(0,0,0,1,1+br*.0025,236,752)),{g:12,r:1.1});const lk=K(u,[.42,0],[.56,-7,eio],[.8,-7],[.9,5,eio]);spr('f2',mm(Q,X(0,-br*.8,lk*.6+1.2*sin(T*.8),1,1,236,548)),{g:8,r:1.2});
   spr('f3',mm(Q,X(0,-br*.6,(st0?sw*2.2:1.1*sin(T*1.1)),1,1,258,560)),{g:9,r:1.0});hit('nong','hot',164+x,424,220,400)}
  // cành mang trái chính, đung đưa rồi được cắt
  const sway=4.5*sin(P*8)*(1-seg(u,.5,.62))+1.5*sin(T*1.25)*(1-seg(u,.55,.66)),SW=X(0,0,sway,1,1,500,470),lf=seg(u,.79,1);
  spr('canh',X(0,0,.5*sin(T*.9),1,1,672,398),{g:16,r:1});[[604,436,-118,.9,'l3'],[558,454,64,.8,'l1'],[640,416,-60,.74,'l2'],[584,446,122,.62,'l2']].forEach(([x,y,r,s,k],i)=>spr(k,X(x,y,r+4*sin(T*1.4+i*1.3)*g,s*.92),{g:9,r:1}));
  star_(c,true);if(P<A.QA){const un=1-seg(P,1.02,1.34);const FM=mm(SW,X(500,556,0,1.3));spr('q',FM,{g:20,sa:.24,r:.3,t:.3});if(un>0)spr('qx',FM,{a:un,r:.3,t:.3})}
  {const e=ei(lf);spr('l1',mm(X(-70*lf,260*e+30*lf,-120*lf,1,1,500,474),mm(lf?M1:SW,X(500,474,-158,.62))),{a:1-seg(lf,.6,1),g:7,r:1});spr('l2',mm(X(80*lf,240*e+40*lf,140*lf,1,1,500,474),mm(lf?M1:SW,X(500,474,-24,.56))),{a:1-seg(lf,.6,1),g:7,r:1})}
  // kéo cắt cành
  const so=K(u,[.6,0],[.66,1],[.84,1],[.9,0]);if(so>0){const ox=K(u,[.6,70],[.69,0,eo],[.84,0],[.9,50,ei]),a=K(u,[.67,17],[.79,0,ei],[.84,13,eo]);spr('k2',mm(X(ox,0),X(0,0,-a,1,1,566,478)),{a:so,g:14,r:.8});spr('k1',mm(X(ox,0),X(0,0,a,1,1,566,478)),{a:so,g:14,r:.8})}
  if(cut>0)dot(500,480,70,hex('#FFF1B8'),cut*.4);
  star_(c,false);
  // nắng xiên phủ lên mọi thứ, phấn hoa bay
  fx('rays',[SX-1700,SY-1700,3400,3400],[[SX,SY,2,1200],[.30,.75,.30,0],[1,.96,.80,.085*m],[-1,-.4,.6,.8]],{d:.5,phu:1});
  motes(low?12:26,[-620,150,1700,720],hex('#FFF6D2'),.34*m,{r:3.2,d:1.12});
  petals(low?4:9,m*.9,{k:'l2',s:.24,blur:.5,v:.7});
  st.focus=null;
};

/* lớp nối cảnh: một trái quất duy nhất rơi từ vườn xuống nồi mứt */
Sc.fx=P=>{if(P>=A.QA&&P<A.QB){atB=TX.c1;set({gr:GR[1],amb:[.82,.80,.77],key:[.24,.22,.17],kd:[.62,.78],rd:[-.62,-.7],rim:hex('#FFF0CC',1),pl:[],exp:1,sc:[.34,.18,.10],sa:.28});const k=seg(P,A.QA,A.QB);spr('q',X(500,556+A.qy(P),A.QR*k+(1-k)*0,1.3),{g:20,r:.3,t:.3})}};
