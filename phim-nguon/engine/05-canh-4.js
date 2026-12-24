/* ---------- 4: đường làng lúc nắng xế. Nắng ngược từ phải, bóng cây đổ dài xuống mặt đường ---------- */
NEED[4]=['c0','c4','hoathi'];
const nang4=(o={})=>set({amb:[.44,.36,.36],key:[.86,.60,.36],kd:[-.58,.81],rd:[.66,-.62],rim:hex('#FFD48A',1.7),fog:hex('#F6C79A'),sc:[.17,.07,.07],sa:.36,sp:null,pl:[],exp:1.03,...o});
// bóng dài ngả sang trái, xuống mặt đường
const dai=(nm,M,y0,o={})=>{const f=F[nm];if(!f)return;const s=o.s===undefined?1.0:o.s,k=o.k||.30;put(mm([1,0,s,-k,-s*y0,y0*(1+k)],M),f[1],f[2],f[0]===0?0:1,1,o.b||4.5,1,o.a||.30,[.13,.05,.07],0,0,0,0,0,o.w?o.w[0]:0,o.w?o.w[1]:0,o.w?o.w[2]:0,0)};
const VEN=[['tr1',-120,794,.95],['bu1',150,797,1],['cot4',420,794,1],['cau',700,794,1],['bu2',960,797,1],['cot4',1160,794,1],['tr1',1190,794,1],['cl0',1600,794,.95],['bu1',1860,797,1],['cot4',1990,794,1],['tr2',2200,794,1],['cau',2420,794,1],['bien',2440,794,1],['bu2',2650,797,1],['cot4',2840,794,1],['tr1',3080,794,1],['bu1',3260,797,1],['tr2',3760,794,1],['bu2',3980,797,1],['cot4',4140,794,1],['cau',4420,794,1],['bu1',-460,797,1],['cot4',-320,794,1],['cau',-640,794,.95]];
const COT=[-1060,-320,420,1160,1990,2840,3600,4140,4900];
function veCay(k,x,y,s,i,vx){ // một cây ven đường ở toạ độ đã trừ quãng xe chạy
  const T=st.T,g=gust(x*.01),X0=x+vx;if(X0<-1500||X0>2500)return;const o={g:12,r:1.15,sa:.30,t:.8};
  if(k==='cau'){const a=1.2*g*sin(T*.8+i),M=X(X0,y,a*.4,s);spr('ca1',M,o);spr('ca2',mm(M,X(0,-272,a*2.2+1.4*sin(T*1.7+i))),{...o,g:10,w:[0,i,0,1.6*g]})}
  else if(k==='tr1'||k==='tr2')spr(k,X(X0,y,0,s),{...o,w:[9*g,i*1.3,0,.9*g]});
  else if(k==='bu1'||k==='bu2')spr(k,X(X0,y,0,s),{...o,g:7,w:[1.6*g,i,0,.7*g]});
  else spr(k,X(X0,y,0,s),{...o,g:9,t:1})}
function veDuong(vx,al=1){ // mặt đường, bóng cây, vệ cỏ
  const v=vis(1,40);tileX('du',1040,1,0,{t:.5});}
function duongXa(vx,P){ // dùng chung cho cảnh 4 và cổng xưởng
  const v=vis(1,60),a=Math.floor((v[0]-vx)/1040);for(let k=a;k*1040+vx<v[2];k++)spr('du',X(k*1040+vx,0),{t:.7,r:0});
  VEN.forEach(([k,x,y,s],i)=>{const X0=x+vx;if(X0<-900||X0>2100)return;if(k==='cau'){dai('ca1',X(X0,y,0,s),y);dai('ca2',X(X0,y-272*s,0,s),y,{b:6})}else dai(k,X(X0,y,0,s),y,{a:k[0]==='b'?.26:.30})});
}
function coGan(vx){const v=vis(1,60),a=Math.floor((v[0]-vx)/1100);for(let k=a;k*1100+vx<v[2];k++)spr('cg',X(k*1100+vx,0),{r:.3,t:.8,w:[2.2*gust(k),k,1060]});if(v[3]>1050)fx('paper',[v[0],1050,v[2]-v[0],v[3]-1050],[[...hex('#6E7A34'),0],[...hex('#4E5A26'),0],[.8,.2,0,0]])}
function buiGan(xc){const g=gust(2);[[60,1000,1.5],[900,1010,1.3],[1900,1000,1.5],[2900,1010,1.4],[3800,1000,1.5],[4700,1006,1.4],[5400,1000,1.5],[-700,1000,1.4]].forEach(([x,y,s],i)=>{const X0=x-xc*1.7;if(X0>-1700&&X0<2300)spr(i%2?'bu1':'bu2',X(X0,y+44,0,s*1.25),{d:1.5,b:7,c:[.62,.56,.44],r:1.0,t:0,w:[3*g,i,0]})})}
Sc[4]=c=>{
  const {P,u}=c,T=st.T,G=A.G,low=st.low,[xt,xc]=A.cam4(P),run=A.run4(P),dv=A.drive(P),dx=xt-xc,gt=A.gateOn(P),mv=max(run,dv>0&&dv<G.Wd?1:0),bob=(sin(P*117)*2.0+sin(T*19)*.9)*run+sin(T*13)*.5;
  nang4();let v=vis(.2,60);const sx=-xc*.04,SX=800+sx,SY=262;
  fx('sky',[v[0],v[1],v[2]-v[0],v[3]-v[1]],[[...hex('#E99A6C'),.42],[...hex('#F6C091'),.80],[...hex('#FFE3B4'),.22],[SX,SY,200,760],hex('#FF9E50',.32).concat(0),hex('#FF9E5A',.36).concat(0)],{d:.2});
  dot(SX,SY,300,hex('#FFB45E'),.24,{d:.2});spr('sun',X(SX,SY,T*1.4,.72),{d:.2,b:.3,e:1.25,c:[1.42,.90,1.7],t:.5});dot(SX,SY,140,hex('#FFD48A'),.20,{d:.2});
  fx('rays',[SX-1700,SY-1700,3400,3400],[[SX,SY,1.5,1000],[.45,.78,0,0],hex('#FFD08A').concat(.34),[-1,-.5,-.5,.86]],{d:.2});
  [[120,200,.65,'ma'],[520,120,.6,'mb'],[1120,230,.8,'ma'],[-300,150,.75,'mb'],[1700,130,.7,'ma'],[-760,240,.6,'ma']].forEach(([x,y,s,k],i)=>spr(k,X(x+sx+(T*(2+i*.4))%60,y,0,s),{d:.22,b:1.1,c:[1.12,.90,.78],r:1.3,e:.12,t:.3,g:12,sa:.10}));
  for(let i=0;i<5;i++){const f=sin(T*5+i),x=((T*14+i*46+300)%2600)-900,y=330+i*17+(i%2)*22+8*sin(T*.7+i);spr('mp',X(x,y,20-34*f,.34,.12),{d:.3,c:[.16,.08,.08],t:0});spr('mp',X(x+9,y,-20+34*f,.34,.12),{d:.3,c:[.16,.08,.08],t:0})}
  const til=(nm,W,d,k,o)=>{const q=vis(d,60),off=-xc*k,a=Math.floor((q[0]-off)/W);for(let i=a;i*W+off<q[2];i++)spr(nm,X(i*W+off,0),{d,...o})};
  til('u1',1900,.3,.10,{b:2,f:.34,t:.4});v=vis(.35);fx('haze',[v[0],500,v[2]-v[0],220],[hex('#FFDCAE').map(Math.sqrt).concat(.70),[.5,.6,.5,1]],{d:.35});
  til('u2',1900,.5,.22,{b:1.2,f:.14,t:.6});v=vis(.5);fx('haze',[v[0],590,v[2]-v[0],170],[hex('#FFD9A2').map(Math.sqrt).concat(.55),[.5,.65,.8,1]],{d:.5});
  // ruộng lúa, xóm làng
  const m=-xc*.4,o7={d:.7,g:7,sa:.26,r:.9,t:.6,b:.35};til('u3',1500,.7,.4,{t:.6});
  [['nh1',300,1],['nh1',1180,.9],['nh1',2040,1],['nh1',-420,1],['di',1440,.95],['ro',600,1],['ro',660,.8],['ro',1700,1],['ro',-106,1]].forEach(([k,x,s])=>{const q=x+m;if(q>-1300&&q<1700){shade(q-10,714,(k==='di'?150:k==='ro'?34:88)*s,6,.30,.7);spr(k,X(q,713,0,s),o7)}});
  [[120,.5],[860,.55],[1860,.5],[2300,.55],[-700,.6]].forEach(([x,s],i)=>{const q=x+m;if(q>-1300&&q<1700)spr('tr2',X(q,714,0,s),{...o7,w:[7*gust(i),i*2,0,.6]})});
  // khói bếp chiều
  fx('steam',[230+m,430,140,190],[[1,.92,.84,.34],[.5,.06,.18,.42],[1,.86,.74,1]],{d:.7});
  v=vis(.8);fx('haze',[v[0],640,v[2]-v[0],160],[hex('#FFD69C').map(Math.sqrt).concat(.40),[.6,.8,.9,1]],{d:.8});
  // dây điện võng giữa các cột
  for(let i=0;i<COT.length-1;i++){const a=COT[i]-xc,b=COT[i+1]-xc;if(b<-1100||a>1500)continue;for(const [o1,y0] of [[-40,-321],[40,-321]]){const N_=14;for(let j=0;j<N_;j++){const t0=j/N_,t1=(j+1)/N_,sg=t=>794+y0+4*46*t*(1-t)+1.5*sin(T*1.2+i+t*3),x0=lerp(a,b,t0)+o1,x1=lerp(a,b,t1)+o1,y1=sg(t0),y2=sg(t1),L=Math.hypot(x1-x0,y2-y1);put(X(x0,y1,Math.atan2(y2-y1,x1-x0)*180/PI),[-.5,-1.1,L+1,2.2],[0,.5,1,.5],0,1,0,4,.72*(st.mob?1:lerp(.16,1,seg(x0,-90,60))),[.14,.07,.07],0,0,0,0,0,0,0,0,0)}}}
  VEN.forEach(([k,x,y,s],i)=>veCay(k,x,y,s,i,-xc));
  goat(4,880-xc,798,.9,{graze:!(HOP[4]&&T-HOP[4]<1.4)});
  duongXa(-xc,P);
  if(!gt){xeLang(P,xc,dx,xt,dv,run,mv,bob,true)}
  coGan(-xc);
  if(!gt){moto(xc,u);nangXe(SX,SY,low);buiGan(xc)}
  if(c.edge!==null){star_(c,true);tru4(c.edge)}
};
function xeLang(P,xc,dx,xt,dv,run,mv,bob,hot){const T=st.T,rot=(xt+dv)/60*57.2958;star_({cam:[0,0,0]},true);
  if(hot)bob-=6*nang('xe');const Q=X(dx,0,0,1.2,1.2,535,800);dai('xb',Q,802,{s:.9,k:.22,a:.34,b:5});dai('hop',X(500+dx,620),802,{s:.9,k:.22,a:.30,b:6});
  xeTai(dx,bob,rot,()=>spr('hop',X(500+dx,620+bob,.35*sin(T*11)*mv),{g:12,r:1.1,t:.9}),{sd:.6,wind:1+mv*2.4});
  if(mv>.01)for(let i=0;i<(st.low?10:20);i++){const s=rnd(i+500),t=(T*(.32+.25*s)+s*9)%1,x=250+dx-t*(520+260*s),y=806-t*(60+90*rnd(i+530))+6*sin(T*2+i);dot(x,y,(22+t*92)*(.7+.5*s),hex('#FFD9A6'),(1-t)*(1-t)*.34*mv*min(1,t*5),{add:.35})}
  khoi(dx,mv,hex('#FFF0DC'),.9);dot(908+dx,652+bob,64,hex('#FFE9A8'),.5);dot(908+dx,652+bob,16,hex('#FFFBE8',1.3),.9);
  if(hot)hit('xe','hot',160+dx,560,760,240)}
function moto(xc,u){const x=2500-xc*1.45;if(x<-1300||x>1700)return;const T=st.T,b=sin(T*21)*.9+sin(u*90)*2;dai('xm',X(x,902+b*.3,0,.8),904,{k:.2,s:.8,a:.32});shade(x+8,904,60,7,.5);spr('xm',X(x,902+b,sin(T*3)*.6,.8),{g:12,r:1.3,t:.6});for(let i=0;i<8;i++){const t=(T*1.1+i/8)%1;dot(x+62+t*120,890-t*22,8+t*26,hex('#FFE6C4'),(1-t)*.28,{add:.3})}}
function nangXe(SX,SY,low){fx('rays',[SX-1900,SY-1900,3800,3800],[[SX,SY,1.1,1300],[.42,.80,0,0],hex('#FFCB86').concat(.26),[-1,-.5,-.5,.86]],{d:.5,phu:1});motes(low?14:34,[-620,360,1700,560],hex('#FFE0A0'),.62,{r:3,d:1.1});const v=vis(1,40);fx('haze',[v[0],720,v[2]-v[0],230],[hex('#FFC98A').map(Math.sqrt).concat(.26),[.6,.6,1,.7]])}
// trụ tường vàng: mép cảnh đường làng
function tru4(x){const v=vis(1,60);fx('paper',[x,v[1],76,700-v[1]],[[...hex('#E9BC68'),0],[...hex('#D9A348'),0],[1.1,.3,0,0]]);const f=F.cx;put([1,0,0,1,x+70,0],[0,v[1],26,v[3]-v[1]],[0,.5,1,.5],0,1,0,4,0,[0,0,0],0,0,0,0,0,0,0,0,0);
  fx('flat',[x,v[1],9,700-v[1]],[[.45,.28,.08,.55]]);fx('flat',[x+66,v[1],10,700-v[1]],[[1,.9,.66,.5]]);fx('beam',[x+76,v[1],60,v[3]-v[1]],[[.9,.9,0,0],[.9,.9,0,0],[0,0,0,0]],{a:0});
  cat('da',X(x-4,700-868),0,858,84,950,{t:1});spr('dl',mm(X(x+38,150,2.4*sin(st.T*.9)),X(0,0,0,.72)),{g:18,e:.2,r:1.1});fx('paper',[x-4,778,84,max(4,v[3]-778)],[[...hex('#8E8068'),0],[...hex('#6E6250'),0],[1.2,.4,0,0]])}

/* ---------- cổng xưởng Lành (nối chặng 4 sang chặng 5): cửa mở, đèn trong xưởng tràn ra ---------- */
function canhCua(M,mir,ang,al,o){ // cánh cửa xoay vào trong: chia lát dọc để có phối cảnh thật
  const f=F.cl,N_=10,th=ang*PI/180,W=240,x0=560,rc=f[1],ur=f[2],D=1500;const ux=x=>ur[0]+(x-rc[0])/rc[2]*(ur[2]-ur[0]);
  for(let i=0;i<N_;i++){const a=i/N_*W,b=(i+1)/N_*W,p=q=>{const z=q*sin(th),k=D/(D+z);return [800+(x0+q*cos(th)-800)*k,k]},[xa,ka]=p(a),[xb,kb]=p(b),k=(ka+kb)/2,cy=636;
    const S=[(xb-xa)/(b-a),0,0,k,xa-(x0+a)*(xb-xa)/(b-a),cy*(1-k)],Q=mm(M,mir?mm([-1,0,0,1,1600,0],S):S),sh_=lerp(1,.42,sin(th))*(1+.05*i/N_);
    put(Q,[x0+a-(i?.8:0),rc[1],b-a+.8,rc[3]],[ux(x0+a-(i?.8:0)),ur[1],ux(x0+b),ur[3]],1,1,0,0,al,[sh_,sh_*.97,sh_*.92],0,.3,.8,0,0,0,0,0,0)}}
function congXuong(P){
  const G=A.G,T=st.T,[xt,xc]=A.cam4(P),run=A.run4(P),dv=A.drive(P),tg=seg(P,5-W_,5+W_),o=eio(seg(tg,.52,.86)),f=ei(seg(tg,.6,.98)),z=1+f*2.7,al=1-seg(tg,.88,1),bob=(sin(P*117)*2.0+sin(T*19)*.9)*run+sin(T*13)*.5;
  const gx=G.Xg-xc,M=X(gx-720,790-938*.9,0,.9),w=(x,y)=>[gx+(x-800)*.9,790+(y-938)*.9];atB=TX.c4;
  nang4({cam:[0,0,1-1/z],ctr:[gx,518],par:[0,0,0],amb:[.50,.41,.38],key:[.84,.60,.38]});const v=vis(1,80),L=max(v[0],w(-640,0)[0]);
  const wall=(x0,y0,x1,y1)=>{if(x1>x0&&y1>y0)fx('wall',[x0,y0,x1-x0,y1-y0],[[gx,0,126,126],[.32,1.0,0,0]],{tx:TX.hoathi,a:al})};
  const [dl,dt]=w(560,330),[dr,db]=w(1040,942);if(al<1)gl.blendColor(0,0,0,al);
  if(al>=1){if(L>v[0]+30){fx('flat',[L-26,v[1],70,db-v[1]],[[.10,.05,.03,.22]]);fx('paper',[L-13,v[1],14,db-v[1]],[[...hex('#B98228'),0],[...hex('#A8721E'),0],[1,.3,0,0]])}wall(L,v[1],dl,db);wall(dr,v[1],v[2],db);wall(dl,v[1],dr,dt)}
  // ánh đèn trong xưởng hắt ra khi cửa hé
  if(o>0){dot(gx,560,420,hex('#FFD884'),.55*o*al);fx('beam',[gx-420,430,840,560],[[.10+.16*o,.30+.16*o,.5,.5],[.6,.8,.4,0],hex('#FFE2A0').concat(.42*o*al)])}
  canhCua(M,false,o*88,al*(1-seg(o,.94,1)));canhCua(M,true,o*88,al*(1-seg(o,.94,1)));
  if(o<.05)shade(gx,db+4,250,10,.5*al);
  const k={a:al,t:.9};
  for(let q=Math.floor((L-gx)/288);q*288+gx<v[2];q++){const x=q*288+gx,D_=X(x,790-938*.9,0,.9),r1=(dl-8-x)/.9,l2=(dr+8-x)/.9;if(r1>0)cat('da',D_,max(0,(L-x)/.9),858,min(320,r1),950,k);if(l2<320)cat('da',D_,max(0,l2),858,320,950,k)}
  // mái, cột, liễn, bảng hiệu, đèn lồng
  const g=(nm,m,o2={})=>spr(nm,mm(M,m||M1),{...k,g:16,r:.9,...o2});
  g('li',X(396,0),{g:9});g('li',X(1146,0),{g:9});
  g('cx',X(500,0),{g:22,d:1.03});g('cx',X(1036,0),{g:22,d:1.03});g('mc',M1,{g:30,d:1.04});g('bx',M1,{g:14,d:1.05,r:.6});
  [[532,250],[1068,250]].forEach(([x,y],i)=>{const a=2.6*sin(T*.9+i*2);g('dl',mm(X(x,y+20,a),X(0,0,0,.78)),{g:26,d:1.09,e:.34,r:.9,c:[1.15,1.05,1]});const q=w(x,y+110);dot(q[0],q[1],110,hex('#FF9A4A'),.30*al,{d:1.09})});
  if(al>.5)st.roof=scr(L-46,0,1.05)[0];
  {const xs=[],fm=F.mh,y0=790-938*.9-4;for(let q=Math.floor((L-gx)/432)-1;q*432+gx<v[2];q++)if(q*432+gx+432>L-60)xs.push(q*432+gx);const l0=x=>(L-46-x)/.9;xs.forEach(x=>{const c=cutF(fm,l0(x),-99,999,999);if(c)put(X(x-14,y0+30,0,.9),c[1],c[2],1,1.05,13,1,.55*al,st.sc,0,0,0,0,0,0,0,0,0)});let y=0;while(y0-126*(y+1)+150>v[1]-140)y++;for(;y>=0;y--)xs.forEach(x=>cat('mh',X(x,y0-126*y,0,.9),l0(x),-99,999,999,{...k,d:1.05}));if(L>v[0]+30){vach(L-46,v[1],L-46,y0+154,12,[.16,.05,.03],al,1.05);vach(L-41,v[1],L-41,y0+150,3,[.62,.26,.12],al*.8,1.05)}}
  g('dl',mm(X(-180,200,2*sin(T*.8)),X(0,0,0,.78)),{g:26,d:1.09,e:.3});
  // đường, xe đậu bên tường
  if(al>=1){st.fd=1;}
  const ra=al;if(ra>.02){const v2=vis(1,60),a=Math.floor((v2[0]+xc)/1040);for(let q=a;q*1040-xc<v2[2];q++)spr('du',X(q*1040-xc,0),{t:.7,a:ra});dai('xb',X(xt-xc,0,0,1.2,1.2,535,800),802,{s:.9,k:.22,a:.34*ra,b:5});
    if(o>0)fx('beam',[gx-520,792,1040,210],[[.22,.48,.5,.5],[.5,.9,.5,0],hex('#FFD890').concat(.50*o*al)]);
    if(f<.98){const ca=st.cam;xeTai(xt-xc,bob,(xt+G.Wd)/60*57.2958,()=>spr('hop',X(500+xt-xc,620+bob),{g:12,r:1.1,t:.9,a:ra}),{sd:.6*ra,k:{a:ra}});khoi(xt-xc,run*ra,hex('#FFF0DC'),.9)}
    if(al>=1){coGan(-xc);moto(xc,seg(P-4,W_,1-W_));buiGan(xc)}else{const v3=vis(1,60),b=Math.floor((v3[0]+xc)/1100);for(let q=b;q*1100-xc<v3[2];q++)spr('cg',X(q*1100-xc,0),{t:.8,a:ra})}}
  if(P>5-W_)nangXe(800-xc*.04,262,true);
}
{const f0=Sc.fx;Sc.fx=P=>{f0(P);if(A.gateOn(P)&&P<5+W_&&okScene(4))congXuong(P)}}
