/* ================= Các cảnh ================= */
let A=null;                 // liên kết với kịch bản cuộn (window.__lanh)
const Sc=[],NEED=[];        // cảnh và ảnh cần cho từng cảnh
const HOP={},HOV={};        // dê nhảy, vật đang được chỉ vào
const hits=[];              // vùng chạm của khung hình hiện tại
const hit=(id,kind,x,y,w,h,d=1)=>{hits.push([id,kind,x,y,w,h,d])};
const W_=.16;
// vật đang được chỉ vào (hoặc đang mở thẻ) nhấc lên nhẹ, 0 đến 1. Không có dấu + trên hình, đúng như bản 2D đã chốt
const LF={};const nang=id=>{const e=hitEls[id],t=HOV['h'+id]||e&&e.on&&e.el.classList.contains('on')?1:0;let v=LF[id]||0;v+=(t-v)*(1-Math.exp(-(st.dt||16)/95));return LF[id]=abs(t-v)<.004?t:v};
const gust=(p=0)=>.62+.38*sin(st.T*.31+p)+.22*sin(st.T*.83+p*2);           // gió lúc mạnh lúc nhẹ
// ốp một dải lặp theo chiều ngang cho kín khung
function tileX(nm,PW,d,y=0,o={}){const v=vis(d,30),a=Math.floor(v[0]/PW),f=F[nm];if(!f)return;if(o.g)for(let k=a;k*PW<v[2];k++){const M=X(k*PW,y-o.g*.9);put(M,f[1],f[2],f[0]===0?0:1,d,(o.b||0)+max(1.4,o.g*.42),1,o.sa===undefined?st.sa:o.sa,st.sc,0,0,0,0,0,0,0,0,0)}for(let k=a;k*PW<v[2];k++)spr(nm,X(k*PW,y),{...o,d,g:0,r:0})}
const shade=(x,y,rx,ry,a,d=1,c=st.sc)=>put([1,0,0,ry/rx,x,y],[-rx*1.25,-rx*1.25,rx*2.5,rx*2.5],UR0,0,d,0,2,a,c,0,0,0,0,0,0,0,0,0); // bóng tiếp đất mềm

function goat(id,x,y,s=1,o={}){const T=st.T,h=HOP[id]===undefined?-9:HOP[id],k=T-h,j=k<.8?abs(sin(k/.8*TAU))*26*(1-k/.8):0,hv=HOV['g'+id]?5:0,br=1+.012*sin(T*2.1+id),d=o.d||1;
  const B=mm(X(x,y-(j+hv)*s),X(0,0,(k<.8?-6*sin(k/.8*TAU):0)+(hv?-3:0),s,s));const nod=(o.graze?26+8*sin(T*2.2):4*sin(T*.9+id*2)+3*sin(T*.37+id)),tw=k<.8?10*sin(k*30):0;
  shade(x,y+1,40*s,6*s,.30*(1-j/60),d);
  const w=o.w||0;spr('dt',mm(B,X(0,0,0,1,br)),{d,g:4,r:.9,...o.k,w:w?[w,id,0]:undefined});spr('dd',mm(B,X(0,(1-br)*30,nod+tw,1,1,22,-37)),{d,g:3,r:.9,...o.k});
  hit('g'+id,'goat',x-46*s,y-84*s,96*s,88*s,d)}

/* ---------- 0: mở màn. Trống đồng ép kim trên giấy đỏ, đèn lia qua ---------- */
NEED[0]=['c0','trong','c1'];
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
function nhanhMai(M,d,o,list=BR0){const T=st.T,g=gust(1)*1.6;const N=mm(M,X(0,0,g*sin(T*.7),1,1,300,-60));spr('nh',N,{d,g:14,...o});list.forEach((b,i)=>spr(b[3],mm(N,X(b[0],b[1],3*sin(T*1.1+i)+i*20,b[2])),{d,g:9,r:.8,...o}));BU0.forEach((b,i)=>spr('mn',mm(N,X(b[0],b[1],-30+i*30,.9)),{d,g:4,...o}))}
// vị trí chữ Lành ở màn mở đầu, để hạ nhẹ độ chói của kim nhũ phía sau chữ
let chuL=null,chuW=0;const chuLanh=()=>{if(chuW!==st.W){const e=document.querySelector('.ch-0 .lock__lanh'),s=document.querySelector('.stage');if(e&&s){const p=e.closest('.lock'),t=p.style.transform;const r=e.getBoundingClientRect(),q=s.getBoundingClientRect();if(r.width>20){chuL=[r.left-q.left+r.width/2,st.H/2+(r.top+r.height/2-(p.getBoundingClientRect().top+p.getBoundingClientRect().height/2)),r.width*.78];chuW=st.W}}}return chuL};
Sc[0]=c=>{
  const {P,ia}=c,G=A.G,T=st.T,mob=st.mob,W=st.W,H=st.H,al=1-seg(P,.48,.66);
  // đơn vị điểm ảnh: trống nằm giữa màn hình
  const m=eio(seg(P,.26,.6)),z=K(P,[.24,1],[.6,G.zEnd,eio]),cx=G.C.x+(G.S0.x-G.C.x)*m,cy=G.C.y+(G.S0.y-G.C.y)*m,R=G.dz/2*z;
  const a0=eo(clamp(ia*1.15)),sw=T*.23,lx=W*(.5+.40*sin(sw-1.5)*(1-m)+.10*A.m[0]),ly=H*(.40-.22*cos(sw*1.3)*(1-m)+.10*A.m[1]),lz=min(W,H)*(.30+.06*sin(T*.5));
  const L=[lerp(lx,cx,m),lerp(ly,cy-H*.12,m),lz,min(W,H)*lerp(.60,1.0,m)],I=a0*(1+.04*n1(T*3))*lerp(1,1.25,m);
  const dA=K(P,[.0,1],[.40,1],[.62,0]);nenTrong(cx,cy,R,P*38+T*.35,L,I,{p:al,d:dA*al,g:lerp(.96,1,m)});
  // bóng đổ mềm của chữ MÙI
  const ex=ei(seg(P,.24,.44)),lo=1-eo(seg(P,.26,.42));if(lo>0){const s=min(H*.34,W*.25)*(1+ex*.3);put([1,0,0,.62,W*.5+s*.06,H*.47+s*.10-ex*70],[-s*1.15,-s*1.15,s*2.3,s*2.3],UR0,0,1,0,2,.62*lo*a0,[.10,.0,.0],0,0,0,0,0,0,0,0,0)}
  if(lo>0&&P<.4){const l=chuLanh();if(l)put([1,0,0,.52,l[0],l[1]+l[2]*.13-ex*70],[-l[2]*1.25,-l[2]*1.25,l[2]*2.5,l[2]*2.5],UR0,0,1,0,2,.72*lo*a0,[.13,.004,.0],0,0,0,0,0,0,0,0,0)}
  dot(L[0],L[1],min(W,H)*.62,hex('#FF8A3A',.6),.13*I*al);
  // lớp mây và cành mai, máy quay lao qua
  const u0=min(W,H)/1000,ox0=(W-1000*u0)/2,oy0=H-1000*u0;const zc=lerp(1,2.4,ei(seg(P,.24,.62))),o1=1-seg(P,.42,.62);
  if(o1>0){const drf=(clamp(P,0,1)-.5)*(mob?28:38);set({ox:ox0,oy:oy0,u:u0,ctr:[(G.C.x-ox0)/u0,(G.C.y-oy0)/u0],cam:[0,0,1-1/zc],par:[A.m[0]*-22,A.m[1]*-14-drf,0],amb:[.34,.27,.27],key:[I*.72,I*.62,I*.52],pl:[[(L[0]-ox0)/u0,(L[1]-oy0)/u0,420,620,1.0*I,.86*I,.66*I]],sa:.5});
    const F=(x,y,s,k,d,b)=>spr(k,X(x+10*sin(T*.12+x),y+5*sin(T*.21+x),0,s),{d,b,a:o1*a0,g:26*(d<1?1:1.6),r:.8,c:d<1?[.82,.74,.70]:W3});
    F(-300,330,1.05,'ma',.55,1.4);F(1060,170,.95,'mb',.55,1.4);F(860,800,1.2,'ma',.55,1.4);F(-160,880,.85,'mb',.55,1.4);F(120,90,.6,'mb',.55,1.4);
    nhanhMai(X(-250,-40),1,{a:o1*a0});if(!mob)nhanhMai(X(1290,1050,180),1,{a:o1*a0},BR0.slice(0,4).filter((_,i)=>i!==2));
    motes(st.low?20:44,[-700,-60,2400,1120],hex('#FFD27A'),.55*o1*I,{r:3.2,d:1.1});
    petals(st.low?9:18,o1*a0,{blur:1.4,c:[1.05,1,.9]});
    F(1240,1150,1.5,'mb',1.5,9);F(-560,1160,1.3,'ma',1.5,9)}
  // ngôi sao giữa trống thành mặt trời
  const cs=72*G.dz/1000*z/64,co=seg(P,.40,.54)*(1-seg(P,.70,.72));if(co>0){set({ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],pl:[],amb:[1,.95,.85],key:[.25,.2,.1]});dot(cx,cy,cs*260,hex('#FFB648'),.5*co);spr('sun',X(cx,cy,(T*2+P*38),cs),{a:co,e:.35,t:.8})}
};

/* ---------- 1: vườn quất. Nắng sớm ngược sáng, sương, gió ---------- */
NEED[1]=['c0','c1'];
const CAN=[[0,890,330,1.0,.5],[2,1020,450,1.03,1.3],[1,736,430,1.05,2.1],[4,960,246,1.04,.9],[3,806,236,1.07,1.7],[5,776,356,1.10,2.9],[6,910,160,1.09,3.6]];
function sang1(k=1){set({amb:[.50,.52,.50],key:[.62,.54,.38],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFE9A8',1.5),fog:hex('#F8EBC0'),sc:[.10,.09,.05],sa:.40,sp:null,pl:[],exp:1.02})}
Sc[1]=c=>{
  const {P,u,tau}=c,T=st.T,G=A.G,m=c.introM===undefined?1:c.introM,w=eo(seg(u,.04,.4)),walk=seg(u,.04,.4),low=st.low;
  st.focus=d=>{const f=lerp(.98,1.0,seg(u,.45,.6));return max(0,abs(d-f)*(d>1?15:5.2)-.35)};
  sang1();let v=vis(.2,60);
  const sx=150+G.sunOx*(1-m),sy_=240+G.sunOy*(1-m),ss_=lerp(2.6,1,m),kp=(1-.2);
  const SX=sx,SY=sy_;
  fx('sky',[v[0],v[1],v[2]-v[0],v[3]-v[1]],[[...hex('#EDB877'),.46],[...hex('#F8DDAE'),.95],[...hex('#FFF3DC'),.16],[SX,SY,150*ss_,560],hex('#FFB262',.40).concat(0),hex('#FF9A48',.27).concat(0)],{d:.2});
  // quầng và tia nắng sau mặt trời
  dot(SX,SY,300*ss_,hex('#FFA850'),.34,{d:.2});spr('sun',X(SX,SY,T*1.6,ss_),{d:.2,b:.3,e:1.0,c:[1.34,.96,1.6],t:.5});dot(SX,SY,170*ss_,hex('#FFC070'),.20,{d:.2});
  fx('rays',[SX-1500,SY-1500,3000,3000],[[SX,SY,1.7,900],[.46,.74,0,0],hex('#FFCE88').concat(.38*m),[-1,-.4,.6,.8]],{d:.2});
  const cl=(x,y,s,k,sp,d=.22)=>spr(k,X(((x+T*sp+900)%2900)-900,y,0,s),{d,b:1,e:.25,r:.9,g:10,sa:.10,t:.5,c:[1.04,1.0,.93]});
  cl(300,170,.7,'ma',3.2);cl(-300,200,.9,'mb',2.2);cl(560,70,.55,'mb',4);cl(1180,140,.8,'ma',2.6);
  // đàn cò vỗ cánh
  const bx=lerp(-180,620,u)+T*0,by=sin(u*9)*14;[[360,300,.7,0],[250,350,.52,1.4],[-60,280,.6,2.6]].forEach(([x,y,s,p])=>{const f=sin(T*4.2+p),gl=f*.5+.5,M=X(x+bx+6*sin(T*.5+p),y+by+5*sin(T*4.2+p-1.2),-3,s),o={d:.4,b:.5,r:.8,g:14,sa:.10,t:.5};
    spr('b1',mm(M,X(0,0,-10+26*f,1,.55+.45*gl,-12,-3)),o);spr('b0',M,o);spr('b2',mm(M,X(0,0,12-30*f,1,.5+.5*gl,-8,-4)),o)});
  // khi máy quay còn đang hạ xuống, các lớp đồi tách nhau: nối dài chân đồi cho kín
  const chan=(d,y,col,f)=>{if(m<.995){const q=vis(d,60);if(q[3]>y)fx('paper',[q[0],y,q[2]-q[0],q[3]-y],[[...hex(col),0],[...hex(col),0],[.8,.25,f,0]],{d})}};
  chan(.28,694,'#D4D8A7',.45);tileX('n1',1700,.28,0,{f:.45,b:2.2,t:.4,g:0});
  v=vis(.34);fx('haze',[v[0],470,v[2]-v[0],230],[hex('#FFF3CC').map(Math.sqrt).concat(.75),[.45,.62,.55,1]],{d:.34});
  chan(.42,774,'#87B359',.16);tileX('n2',1700,.42,0,{f:.16,b:1.1,g:9,sa:.16,r:.35,t:.6});
  v=vis(.5);fx('haze',[v[0],560,v[2]-v[0],200],[hex('#FFF1C2').map(Math.sqrt).concat(.62),[.5,.7,.8,1]],{d:.5});
  chan(.62,854,'#80B04F',.04);tileX('n3',1700,.62,0,{f:.04,g:11,sa:.26,r:.35,t:.8});
  shade(82,742,66,9,.34,.62);spr('hut',M1,{d:.62,r:.6,g:7,sa:.3});
  const tr=(x,y,s,p)=>{shade(x,y,46*s,7*s,.3,.62);spr('tre',X(x,y,0,s),{d:.62,r:.7,g:8,sa:.28,w:[5*gust(p),p,0,.5]})};tr(-60,738,.55,1);tr(560,720,.45,2);tr(-420,742,.62,3.2);tr(1190,738,.6,4);tr(-860,744,.6,5);
  // làn khói bếp trên chòi
  fx('steam',[30,440,150,230],[[1,.98,.93,.34],[.55,.05,.16,.40],[1,.95,.85,1]],{d:.62});
  // nền cỏ
  tileX('n4',1700,1,0,{g:16,sa:.34,r:.4});v=vis(1,60);if(v[3]>1080)fx('paper',[v[0],1080,v[2]-v[0],max(10,v[3]-1080)],[[...hex('#6A4226'),0],[...hex('#4E2E1A'),0],[.8,.25,0,0]]);
  spr('re',M1,{});
  // vệt nắng nằm trên cỏ, bóng cây đổ dài
  [[0,890,330],[1,736,430],[2,1020,450]].forEach(([i],k)=>spr('c'+i,mm([1,0,-.42,-.16,.42*812,812*(1+.16)],X(0,0)),{d:1,a:.0001}));
  const gs=(nm,M,k=.20,s=-.55,a=.30)=>spr(nm,mm([1,0,-s,-k,s*812,812*(1+k)],M),{d:1,a:0});
  shade(868,820,150,16,.5);shade(760,836,330,30,.30);
  // thân, tán bảy cụm lay theo gió
  const g=gust();spr('than',M1,{g:14,r:.8,w:[1.6*g,.4,832]});
  const shk=.6*sin(P*8)*(1-seg(u,.5,.62)),cut=seg(u,.79,.80)*(1-seg(u,.80,.97));
  CAN.forEach(([i,x,y,d,p],k)=>{const a=(1.05*sin(T*.9+p)+.5*sin(T*2.3+p*2))*g*.8+shk+cut*sin(T*26)*.5;spr('c'+i,X(0,0,a,1,1,864,560),{d,g:k?15:22,sa:.46,r:1.0,w:[0,p,y,.55*g]})});
  // rổ dưới gốc và mấy trái rơi vào
  shade(770,826,104,13,.55);spr('r1',M1,{});[['q1',738,756,.98],['q2',806,754,.93]].forEach(([k,x,y,s])=>spr(k,X(x,y,0,s),{g:4,r:.6}));
  [[.3,-14,278,760,474,'q1',1.02],[.38,-22,238,826,512,'q2',.98],[.46,62,226,704,520,'q3',.98]].forEach(([s,dx,dy,x,y,k,z],i)=>{const f=seg(u,s,s+.14);spr(k,X(x+dx*f,y+dy*(f<.8?ei(f/.8):1-.05*sin((f-.8)/.2*PI)),f*150+(f?0:3*sin(T*1.6+i)),z),{g:f&&f<1?20:5,sa:f&&f<1?.25:.42,r:.8})});
  spr('r2',M1,{g:6,r:.7});
  goat(1,420,818,.95);
  // người trồng quất: bước đi có nhịp, đứng thở nhẹ
  {const st0=walk>0&&walk<1,sw=st0?sin(w*30):0,x=lerp(-210,0,w),bob=st0?-abs(cos(w*30))*4.5:0,br=sin(T*1.5)*.9,lean=st0?1.6:.5*sin(T*.7),B=X(x,bob-6*nang('nong'));
   shade(242+x,819,70,9,.5);spr('f4',mm(B,X(0,0,sw*17,1,1,224,744)),{g:3,r:.6});spr('f5',mm(B,X(0,0,-sw*17,1,1,248,744)),{g:3,r:.6});
   const Q=mm(B,X(0,0,lean,1,1,236,750));spr('f1',mm(Q,X(0,0,0,1,1+br*.0025,236,752)),{g:12,r:1.1});const lk=K(u,[.42,0],[.56,-7,eio],[.8,-7],[.9,5,eio]);spr('f2',mm(Q,X(0,-br*.8,lk*.6+1.2*sin(T*.8),1,1,236,548)),{g:8,r:1.2});
   spr('f3',mm(Q,X(0,-br*.6,(st0?sw*2.2:1.1*sin(T*1.1)),1,1,258,560)),{g:9,r:1.0});hit('nong','hot',164+x,424,220,400)}
  // cành mang trái chính, đung đưa rồi được cắt
  const sway=4.5*sin(P*8)*(1-seg(u,.5,.62))+1.5*sin(T*1.25)*(1-seg(u,.55,.66)),SW=X(0,0,sway,1,1,500,470),lf=seg(u,.79,1);
  spr('canh',X(0,0,.5*sin(T*.9),1,1,672,398),{g:16,r:1});[[604,436,-118,.9,'l3'],[558,454,64,.8,'l1'],[640,416,-60,.74,'l2'],[584,446,122,.62,'l2']].forEach(([x,y,r,s,k],i)=>spr(k,X(x,y,r+4*sin(T*1.4+i*1.3)*g,s*.92),{g:9,r:1}));
  star_(c,true);if(P<A.QA){const un=1-seg(P,1.02,1.34);const FM=mm(SW,X(500,556,0,1.3));spr('q',FM,{g:22,sa:.36,r:.55});if(un>0)spr('qx',FM,{a:un,r:.5})}
  {const e=ei(lf);spr('l1',mm(X(-70*lf,260*e+30*lf,-120*lf,1,1,500,474),mm(lf?M1:SW,X(500,474,-158,.62))),{a:1-seg(lf,.6,1),g:7,r:1});spr('l2',mm(X(80*lf,240*e+40*lf,140*lf,1,1,500,474),mm(lf?M1:SW,X(500,474,-24,.56))),{a:1-seg(lf,.6,1),g:7,r:1})}
  // kéo cắt cành
  const so=K(u,[.6,0],[.66,1],[.84,1],[.9,0]);if(so>0){const ox=K(u,[.6,70],[.69,0,eo],[.84,0],[.9,50,ei]),a=K(u,[.67,17],[.79,0,ei],[.84,13,eo]);spr('k2',mm(X(ox,0),X(0,0,-a,1,1,566,478)),{a:so,g:14,r:.8});spr('k1',mm(X(ox,0),X(0,0,a,1,1,566,478)),{a:so,g:14,r:.8})}
  if(cut>0)dot(500,480,60,hex('#FFF1B8'),cut*.6);
  star_(c,false);
  // nắng xiên phủ lên mọi thứ, phấn hoa bay
  fx('rays',[SX-1700,SY-1700,3400,3400],[[SX,SY,1.25,1100],[.44,.80,0,0],hex('#FFDC9C').concat(.24*m),[-1,-.4,.6,.8]],{d:.5,phu:1});
  motes(low?14:34,[-620,150,1700,720],hex('#FFF0B0'),.55*m,{r:3,d:1.12});
  petals(low?4:9,m*.9,{k:'l2',s:.24,blur:.8,v:.7});
  // tiền cảnh nhoè: lá quất và cỏ sát ống kính, nằm ở mép khung
  const g0=(P<1+W_?m:1),fg=(k,x,y,r,s,b,p,c)=>spr(k,X(x,y+(1-g0)*200,r+3.5*sin(T*.8+p)*g,s),{d:1.6,b,c:c||[.62,.66,.46],r:.9,t:0});
  fg('l3',-690,1010,-58,1.9,8,5);fg('l1',-640,1050,-84,2.1,9,6);fg('l2',-560,1060,-38,1.5,7,9);fg('l3',960,1060,-112,1.9,9,1);fg('l1',1030,1010,-138,1.8,8,2);fg('l2',905,1075,-96,1.4,7,3);
  st.focus=null;
};

/* lớp nối cảnh: một trái quất duy nhất rơi từ vườn xuống nồi mứt */
Sc.fx=P=>{if(P>=A.QA&&P<A.QB){atB=TX.c1;set({amb:[.42,.38,.34],key:[.55,.46,.34],kd:[.62,.78],rd:[-.62,-.7],rim:hex('#FFE2A6',1),pl:[],exp:1.05,sc:[.06,.03,.02],sa:.4});const k=seg(P,A.QA,A.QB);spr('q',X(500,556+A.qy(P),A.QR*k+(1-k)*0,1.3),{g:20,r:.5})}};
