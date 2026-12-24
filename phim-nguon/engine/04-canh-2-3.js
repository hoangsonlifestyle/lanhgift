/* lớp "diễn viên chính": đứng yên trên màn hình khi máy quay lia sang cảnh kế (giống data-k="s" của bản gốc) */
const star_=(c,on)=>{flush();st.cam=on&&!c.all?[0,0,c.cam[2]||0]:c.cam;touch()};
// cắt trong một ô (toạ độ cảnh ở độ sâu d), giữ nguyên khung cắt chuyển cảnh
let WN=[0,0,0,0];const win0=win;
function inBox(x0,y0,x1,y1,d,fn){const a=scr(x0,y0,d),b=scr(x1,y1,d),k=WN;win0(max(k[0],a[0]),max(k[1],a[1]),min(k[2],b[0]),min(k[3],b[1]));fn();flush();win0(k[0],k[1],k[2],k[3])}
const flick=(s=0)=>.86+.12*n1(st.T*6.5,s)+.07*n1(st.T*15,s+1);
const twinkle=(L,u,a,step)=>L.forEach(([x,y,s],k)=>{const p=seg(u,a+step*k,a+.1+step*k);if(p>0)star(x,y,26*s*back(p)*(1-.25*seg(p,.7,1))*(1+.18*sin(st.T*4+k*2)),120*p+st.T*14,hex('#FFF3C4',1.3),1)});
const COOK=[[448,566,-12],[552,566,14],[500,490,4]];
// ba lát mứt treo lơ lửng, dùng chung cho cảnh bếp và cảnh đóng hộp
function latmut(k,x,y,r,s,a,o={}){spr(k%2?'mu2':'mu1',X(x,y,r,s*1.25),{a,g:o.g===undefined?20:o.g,sa:.34,r:.8,t:.15,...o})}

/* ---------- 2: bếp mứt. Đèn chính là lửa, đèn phụ là nắng xiên qua song cửa ---------- */
NEED[2]=['c0','c2','gach','gt'];
Sc[2]=c=>{
  const {P,u,tau}=c,T=st.T,low=st.low,f=flick(),D=.42;
  const cook=seg(u,.14,.32);
  set({amb:[.155,.115,.135],key:[.20,.165,.13],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFD9A0',.95),fog:hex('#3A0F0A'),sc:[.035,.008,.01],sa:.62,exp:1.06,
    pl:[[500,800,150,330,2.9*f,1.18*f,.36*f],[214,300,190,300,1.15,.86,.52],[500,690,240,520,.62*f,.27*f,.10*f]]});
  let v=vis(.4,60);const v4=v;
  fx('wall',[v[0],v[1],v[2]-v[0],808-v[1]],[[0,0,368,184],[.62,1.0,0,0]],{d:.4,tx:TX.gach});
  // ô cửa sổ: nắng ngoài trời, lá lay
  fx('sky',[100,184,232,290],[[...hex('#FFF6DC'),.5],[...hex('#FFE3A8'),1],[...hex('#FFC474'),0],[300,240,60,240],hex('#FFF3D0',.9).concat(0),hex('#FFD890',.35).concat(0)],{d:.4});
  inBox(104,190,328,470,.4,()=>{[[330,210,150,1.5],[318,300,196,1.3],[100,260,20,1.2],[336,400,170,1.4],[96,430,-30,1.1],[250,186,110,1.0]].forEach(([x,y,r,s],i)=>spr('l'+(i%3+1),X(x,y,r+5*sin(T*1.1+i*1.7),s),{d:.4,b:4.5,c:[.95,.80,.34],e:.42,t:0}))});
  spr('cs',M1,{d:.4,g:9,r:.4,sa:.7});dot(214,328,330,hex('#FFCF86'),.20,{d:.4});
  // kệ, hũ mứt, tỏi ớt đung đưa
  spr('to',X(700,356,3.2*sin(T*.9),1,1),{d:D,g:10});spr('ot',X(744,356,-4*sin(T*1.1+1),1,1),{d:D,g:10});spr('mo',X(0,0,2.6*sin(T*.8+2),1,1,820,358),{d:D,g:10});spr('to',X(900,356,3*sin(T*.85+4),1,1),{d:D,g:10});spr('ot',X(944,356,4*sin(T*1.05+3),1,1),{d:D,g:10});
  spr('ke',M1,{d:D,g:16,r:.7});const hv=-6*nang('hu');['h1','h2','h3'].forEach((k,i)=>spr(k,X(0,hv*(1+.3*i)),{d:D,g:12,r:.9,t:.25,c:[1.12,1.08,1.0]}));hit('hu','hot',673,220,248,126,D);
  // luồng nắng xiên, bụi bay
  fx('beam',[60,190,800,650],[[.135,.36,.193,.60],[.34,.55,.55,5.5],hex('#FFE0A2').concat(.44)],{d:.5});
  motes(low?14:34,[120,200,640,560],hex('#FFE6B0'),.62,{r:2.6,d:.7,up:.4});
  // sàn gạch tàu theo phối cảnh, hắt ánh lửa
  v=vis(1,60);fx('floor',[v[0],804,v[2]-v[0],max(10,v[3]-804)],[[640,166,500,900],[1/240,1/240,1.3,3.2],[500,806,250,150],hex('#FF8A2C',.95*f)],{tx:TX.gt});
  fx('haze',[v[0],700,v[2]-v[0],210],[[.42,.12,.07,.30],[.4,.6,.6,.6]]);
  // hũ đường, nia quất
  shade(98,810,74,9,.75);spr('dg',M1,{g:16,r:.9});
  shade(858,826,140,13,.75);spr('ni',M1,{g:10,r:.7});[['q1',800,776,.97],['q2',904,778,.92],['q3',852,770,1.06],['q2',830,744,.92],['q1',878,742,.88]].forEach(([k,x,y,s])=>spr(k,X(x,y,x*.3,s),{g:5,sa:.6,r:.7,t:.3}));
  goat(2,232,812,1);
  // củi, lửa giấy, kiềng
  shade(502,822,170,16,.85);dot(500,800,300,hex('#FF6A1C'),.34*f);
  fx('flame',[340,672,320,154],[[.86,0,0,0],[1.0,.34,.05,0],[1.0,.62,.10,0],[1.0,.90,.52,0]],{a:.96});
  spr('cu',M1,{g:6,e:.18,c:[1.1,1,1]});spr('kg',M1,{g:5,r:.6});
  // chảo đồng, mứt sánh
  dot(500,706,330,hex('#FF9A3C'),(.13*(.5+.5*cook)+.16*nang('noi'))*f);spr('nb',M1,{g:14,sa:.5,r:.6,t:.5});
  const spl=seg(u,.065,.24),JM=[[...hex('#9E3604'),0],[...hex('#F2951A'),0],[...hex('#FFCB6E',.92),0],[6.2,spl>0&&spl<1?eo(spl):0,lerp(.78,1.12,cook)*(.94+.08*f),0]],JR=[298,677,404,55];fx('jam',JR,JM);
  star_(c,true);
  // trái quất từ vườn rơi xuống
  if(P>=A.QB&&u<.141){const y=K(u,[0,60],[.07,146,ei],[.14,280]),r=K(u,[0,A.QR],[.14,A.QR+22]),s=K(u,[0,1],[.14,.92]);spr('q',X(500,556+4+y,r,s*1.3),{g:0,r:.55,a:1-seg(u,.135,.14)})}
  const sp_=seg(u,.2,.3)*(1-seg(u,.9,.98));if(sp_>0)spr('th',X(sin(u*34)*44+6*sin(T*1.4),lerp(-70,0,eo(seg(u,.2,.3))),sin(u*34+.9)*5+1.2*sin(T*1.4+.6),1,1,560,700),{a:sp_,g:18,sa:.4,r:.9});
  // hơi nước sau lát mứt
  const sa_=seg(u,.10,.32);if(sa_>0)fx('steam',[330,170,340,540],[[1,.93,.82,.62],[.62,.10,.30,.36],[1.0,.66,.36,.72]],{a:sa_*(1-.5*(c.outT||0))});
  const M=COOK.map((q,k)=>{const s=.42+.1*k,p=eo(seg(u,s,s+.2)),fl=(p>=1?1:0)*seg(u,s+.2,s+.3)*(1-seg(u,.9,1));return [u>s?1:0,lerp(500+(k-1)*70,q[0],p),K(u,[s,770],[s+.15,q[1]-22,eo],[s+.21,q[1],eio])+5*sin(T*1.5+k*2)*fl,lerp(-50,q[2],p)+4*sin(T*1.1+k)*fl,lerp(.55,1,p),p]});
  M.forEach((q,k)=>{if(q[0])latmut(k,q[1],q[2],q[3],q[4],1,{g:24,sa:.25})});
  // mặt mứt phía trước che phần chìm
  star_(c,false);const wl=scr(0,704)[1],k0=WN;win0(k0[0],max(k0[1],wl),k0[2],k0[3]);fx('jam',JR,JM);flush();win0(k0[0],k0[1],k0[2],k0[3]);star_(c,true);
  // tia bắn khi trái chạm mặt mứt
  if(spl>0&&spl<1)for(let i=0;i<16;i++){const a=(rnd(i+40)-.5)*2,h=70+rnd(i+60)*130,t=clamp(spl*(1.05+rnd(i+80)*.5)),x=500+a*150*t,y=694-sin(t*PI)*h;if(t<1)spr('q1',X(x,y,0,.10+.13*rnd(i+90)),{c:[1.1,.82,.55],t:0,r:.6})}
  M.forEach((q,k)=>{if(q[0]&&q[5]<1&&q[5]>.1)for(let i=0;i<4;i++){const t=seg(q[5],.1+.1*i,.7+.1*i);spr('q1',X(q[1]+(i-1.5)*13,q[2]+52+t*t*150,0,.09),{c:[1.1,.8,.5],a:1-t,t:0})}});
  star_(c,false);
  spr('nt',M1,{g:18,sa:.55,r:.8,t:.5});
  dot(500,790,190,hex('#FF8A2C'),.30*f,{ry:.5});fx('flame',[438,752,124,72],[[.78,0,0,0],[1.0,.36,.05,0],[1.0,.66,.14,0],[1.0,.92,.58,0]],{a:.92});
  hit('noi','hot',230,676,540,104);
  star_(c,true);if(sa_>0)fx('steam',[380,250,250,430],[[1,.95,.86,.34],[.85,.08,.24,.42],[1.,.72,.42,.55]],{a:sa_*(1-(c.outT||0))});
  // tàn lửa
  star_(c,false);for(let i=0;i<(low?12:26);i++){const s=rnd(i+200),t=(T*(.13+.12*s)+s*7)%1,x=500+(rnd(i+230)-.5)*300+sin(T*1.6+i)*16+(t*t)*60*(rnd(i+260)-.4),y=800-t*(330+260*s);dot(x,y,(2.6+2.2*rnd(i+280))*(1-t*.6),hex('#FF9A3C',2.2),(1-t)*(.6+.4*sin(T*9+i*3)),{d:1+.25*s})}
  star_(c,true);twinkle([[410,470,1],[600,500,.8],[540,410,1.2],[396,590,.7]],u,.8,.03);star_(c,false);
  // tiền cảnh: hơi ấm nhoè, góc dầm tối
  if(c.edge!==null)daiMai(c.edge);
};
// dải mái ngói: mép trên của gian bếp, trượt lên khi máy quay hạ xuống
function daiMai(y){const a=st.cam;set({cam:[0,0,0],pl:[],amb:[.62,.56,.52],key:[.46,.40,.32]});const v=vis(1,60);for(let k=Math.floor(v[0]/480);k*480<v[2];k++){const f=F.mg;put(X(k*480,y+14),f[1],f[2],1,1,6,1,.6,[.03,.01,.01],0,0,0,0,0,0,0,0,0)}tileX('mg',480,1,y);set({cam:a})}

/* xe tải Lành: dùng ở cảnh đóng hộp, đường làng và cổng xưởng. mid: vẽ hộp quà nằm giữa hai thành xe */
function xeTai(dx,bob,rot,mid,o={}){const B=mm(X(dx,bob),X(0,0,0,1.2,1.2,535,800)),B0=mm(X(dx,0),X(0,0,0,1.2,1.2,535,800)),k=o.k||{};
  shade(535+dx,808,430,13,o.sd||.62);spr('xa',B,{g:12,r:.8,t:.6,...k,w:[1.2*(o.wind||1),.6,690]});if(mid)mid();spr('xb',B,{g:16,r:1,t:.35,...k});
  for(const x of [320,770])spr('xw',mm(B0,X(x,750+bob*.15,rot)),{g:5,r:.5,t:.5,...k})}
// khói, bụi sau xe
function khoi(dx,run,c,big_=1){if(run<=.01)return;const T=st.T;for(let i=0;i<(st.low?9:16);i++){const s=rnd(i+400),t=(T*(.55+.3*s)+s*9)%1,x=118+dx-t*(190+120*s)*big_,y=792-t*(26+70*rnd(i+430))+8*sin(T*2+i);dot(x,y,(16+t*54)*big_*(.7+.5*s),c,(1-t)*(1-t)*.42*run*min(1,t*6),{add:.12})}}
const soi=(M,y0,k=.62)=>mm([1,0,0,-k,0,y0*(1+k)],M);   // ảnh soi xuống mặt sơn mài

/* ---------- 3: bàn đóng hộp. Nắng qua cửa sổ in bóng lá tre lên tường giấy hoa thị ---------- */
NEED[3]=['c0','c3','hoathi','bongla'];
Sc[3]=c=>{
  const {P,u}=c,T=st.T,q=clamp(u/.8),low=st.low,sun=.94+.06*n1(T*.5,9);
  set({amb:[.50,.43,.36],key:[.66*sun,.56*sun,.40*sun],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFF0C0',.9),fog:hex('#F3CF86'),sc:[.14,.05,.02],sa:.44,exp:1.04,pl:[[330,250,300,460,.34,.28,.17]]});
  let v=vis(.4,60);fx('wall',[v[0],v[1],v[2]-v[0],760-v[1]],[[0,0,140,140],[.30,1.0,0,0]],{d:.4,tx:TX.hoathi});
  // dây treo, ba thẻ, đèn lồng, dây pháo
  const D=.44,ry=x=>{const t=(x+600)/2200;return (1-t)*(1-t)*150+2*t*(1-t)*250+t*t*150};
  for(let x=Math.floor((v[0]-100)/110)*110;x<v[2]+110;x+=110)if(x>-1600&&x<2600){const a=Math.atan2(ry(x+110)-ry(x),110)*180/PI;spr('dy',X(x,ry(x),a),{d:D,g:16})}
  [['te1',250,198],['te2',500,202],['te3',750,198]].forEach(([k,x,y],i)=>{const a=sin(P*11+i*1.7)*3.5+1.7*sin(T*1.15+i*1.3)+3*nang('the3')*sin(T*5+i);spr(k,X(0,-6*nang('the3'),a,1,1,x,y),{d:D,g:30,r:1,t:.5})});hit('the3','hot',166,206,686,126,D);
  const la=2.2*sin(T*.9);dayTreo(960,-40,.5,[.62,.36,.07],2.7);spr('dl',mm(X(960,-40,la),X(0,0,0,.9)),{d:.5,g:34,e:.22,r:.9,c:[1.12,1.05,1]});dot(960+la*-1.6,58,120,hex('#FFB45A'),.32,{d:.5});
  spr('ph',mm(X(48,160,-1.8*sin(T*1.1+1)),X(0,0,0,.9)),{d:.5,g:26,r:.8});
  // nắng cửa sổ và bóng lá tre lay trên tường
  fx('gobo',[v[0],v[1],v[2]-v[0],740-v[1]],[[1/980,.012*sin(T*.4),.010*cos(T*.33),0],[.20,.07,.01,.62],[430,330,560,330],[-.42,5,.10,.30]],{d:.4,tx:TX.bongla});
  fx('beam',[-260,-160,1500,980],[[.10,.24,.13,.47],[.5,.7,.35,4.5],hex('#FFF0C4').concat(.17)],{d:.7});
  // bàn sơn mài đỏ, soi bóng
  v=vis(1,60);fx('lacquer',[v[0],712,v[2]-v[0],max(10,v[3]-712)],[[712,900,360,.55],[...hex('#A3241A'),0],[...hex('#EDB94F'),.60],[...hex('#E9B95A'),0]]);
  shade(500,716,1500,10,.35);
  const stack=(f,o)=>{spr('hop',f(X(170,730,0,.62)),o);spr('hop',f(X(180,620,-3,.6)),o)};
  const rf={a:.34,b:2.6,t:0,g:0,c:[.80,.42,.36]};stack(M=>soi(M,730),rf);spr('rb',soi(M1,743),rf);spr('cd',soi(M1,731),rf);
  shade(176,734,104,8,.7);stack(M=>M,{g:14,r:1.1,t:.8});goat(3,176,513,.8);
  shade(324,732,40,6,.7);spr('cd',M1,{g:12,r:.9});shade(828,744,62,8,.7);spr('ry',X(0,0,.3*sin(T*.9),1,1,786,736),{g:4,r:.8,t:.2});spr('rb',M1,{g:12,r:.9,t:.3});
  spr('gl',M1,{g:3,t:1.1});
  const closed=q>=.8,lift=K(q,[.84,0],[1,-110,eio]),tilt=sin(seg(q,.84,1)*PI)*-4;
  const BM=X(500,730+lift,tilt);
  if(lift>-60)spr('hop',soi(X(500,730-lift*.4),731),{...rf,a:closed?.34*(1+lift/110):.0001});
  if(!closed)spr('hb',soi(M1,731),{...rf,a:.34});
  {const nh=nang('hop');if(nh>0)dot(500,640,250,hex('#FFF1C8'),.24*nh)}shade(504,733,150*(1+lift/420),9,.72*(1+lift/170));
  if(!closed)spr('ha',M1,{g:8,r:.7});
  // ba lát mứt rơi vào hộp
  star_(c,true);const B=[[444,640,-20],[556,640,24],[500,630,0]];
  if(!closed)COOK.forEach((a,k)=>{const s=.05+.085*k,p=seg(q,s,s+.15),b=B[k],idle=1-seg(q,s-.05,s);latmut(k,lerp(a[0],b[0],eio(p)),lerp(a[1],b[1],p<.85?ei(p/.85):1)-(p>=.85?sin((p-.85)/.15*PI)*7:0)+5*sin(T*1.5+k*2)*idle,lerp(a[2],b[2],p)+4*sin(T*1.1+k)*idle,lerp(1,.86,p),1,{g:p>0&&p<1?30:18,sa:.32})});
  star_(c,false);
  if(!closed){spr('hb',M1,{g:14,r:1,t:.9});
    const la_=seg(q,.36,.4);if(la_>0)spr('hc',X(lerp(190,0,eo(seg(q,.36,.56))),K(q,[.36,-270],[.5,-40,eo],[.56,0,ei]),K(q,[.36,18],[.5,4,eo],[.56,0]),1,1,500,590),{a:la_,g:q<.55?34:7,r:1,t:.9});
    if(q>.58){const s=eo(seg(q,.58,.68));spr('hd',X(0,0,0,1,s,500,552),{g:4,r:.6,t:.3})}
    const sp_=seg(q,.68,.78);if(sp_>0)spr('he',X(0,0,lerp(-30,0,eo(sp_)),back(sp_),undefined,500,668),{g:sp_<1?14:5,r:.8,t:.4})}
  // xe tải giấy lùi vào nhận hộp
  const tx=K(u,[.8,900],[.97,0,eo]),dv=A.drive(P),run=seg(u,.8,.84)*(1-seg(u,.92,.97)),mv=max(run,dv>0&&dv<A.G.Wd?1:0);
  const box=()=>{if(closed)spr('hop',BM,{g:lift<-4?20:12,r:1.1,t:.9})};
  star_(c,true);
  if(u>.8){xeTai(tx,sin(T*17)*1.1*mv,(tx+dv)/60*57.2958,box,{sd:.7});khoi(tx,mv*.8,hex('#FFF1D6'))}else box();
  twinkle([[360,560,1],[680,590,.8],[620,500,1.1]],q,.72,.03);star_(c,false);
  if(!closed||u<.8)hit('hop','hot',374,540,284,196);
  motes(low?12:28,[-620,60,1700,700],hex('#FFF2C4'),.5*sun,{r:2.8,d:1.05,up:.5});
  if(c.edge!==null){star_(c,true);cotMep('co3',c.edge,28)}
};
// cột mép cảnh: nối dài lên trên cho màn hình dọc
function cotMep(k,x,g){const v=vis(1,0);for(let y=0;y>v[1]-1120;y-=1120){const f=F[k];put(X(x+16,y),f[1],f[2],1,1,11,1,.5,st.sc,0,0,0,0,0,0,0,0,0);spr(k,X(x,y),{r:.8,g:g*0,t:.9})}}
