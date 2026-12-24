/* ---------- đồ dùng chung: giỏ quà, người, tay áo, cắt hình ---------- */
// giỏ quà hoàn chỉnh, gốc (0,0) ở giữa đáy
function gioQua(M,o={}){const k={r:.4,t:.3,...o,g:0},g=o.g===undefined?14:o.g;
  if(g){for(const n of ['gt','gq'])spr(n,M,{...k,a:.0021});}
  spr('gb',M,k);spr('gc',M,{...k,g:g*.4});spr('hop',mm(M,X(0,-130,0,.5)),{...k,g:g*.3});spr('gn',M,{...k,g:g*.4});spr('gt',M,{...k,g});spr('gv',M,{...k,g:4});spr('gd',M,{...k,g:4,t:.3});spr('gq',M,{...k,g:g*.7})}
// người: chân, áo dài nhuộm màu, đầu
function nguoi(M,col,o={}){const k={r:.5,t:.3,...o};spr('nc',M,{...k,g:6});spr('na',M,{...k,c:col});spr('nd',mm(M,X(0,0,o.nod||0,1,1,0,-330)),{...k,g:9})}
function tay(x0,y0,x1,y1,col,o={}){const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0)*180/PI,s=x1<x0?-1:1,M=mm(X(x0,y0,a),[1,0,0,s,0,0]),h=ap(M,L+9*L/Math.hypot(L,56),-9*56/Math.hypot(L,56));spr('bt',X(h[0],h[1],a-s*28),{g:7,r:.4,t:.3,...o});spr('ta',mm(M,[L/100,0,0,1,0,0]),{g:11,r:.4,t:.3,...o,c:col})}   // khuỷu tay cong ra ngoài, bàn tay thò khỏi cổ tay áo
// chỉ lấy một phần của hình (đơn vị cảnh, toạ độ của hình)
function cutF(f,x0,y0,x1,y1){const r=f[1],u=f[2];x0=max(x0,r[0]);y0=max(y0,r[1]);x1=min(x1,r[0]+r[2]);y1=min(y1,r[1]+r[3]);if(x1<=x0||y1<=y0)return null;const U=x=>u[0]+(x-r[0])/r[2]*(u[2]-u[0]),V=y=>u[1]+(y-r[1])/r[3]*(u[3]-u[1]);return [f[0],[x0,y0,x1-x0,y1-y0],[U(x0),V(y0),U(x1),V(y1)]]}
function cat(nm,M,x0,y0,x1,y1,o={}){const f=F[nm]&&cutF(F[nm],x0,y0,x1,y1);if(f){F._c=f;spr('_c',M,o)}}
const vach=(x0,y0,x1,y1,w,c,a,d=1)=>{const L=Math.hypot(x1-x0,y1-y0),w1=max(w,1.7/st.u);a*=w/w1;w=w1;if(L>.2&&a>0)put(X(x0,y0,Math.atan2(y1-y0,x1-x0)*180/PI),[0,-w/2,L,w],UR0,0,d,0,5,a,c,0,0,0,0,0,0,0,0,0)};

// dây treo nối lên tận mép trên màn hình (màn hình dọc nhìn thấy cả phần trên)
const dayTreo=(x,y,d,c=[.84,.62,.30],w=3)=>{const t=vis(d,10)[1];if(t<y)vach(x,t,x,y+2,w,c,1,d)};

/* ---------- 5: xưởng đan. Vách cót xanh ngọc, một ngọn đèn ấm đung đưa ---------- */
NEED[5]=['c0','c5','nan','van'];
const AO5=[hex('#EFD3A0'),hex('#E2EDBE')];
Sc[5]=c=>{
  const {P,u,tau}=c,T=st.T,low=st.low,sw=sin(T*.92)*(1+.25*sin(T*.21)),la=4.6*sw,lx=500-Math.tan(la*PI/180)*-1*0+sin(-la*PI/180)*-614*0+(-sin(la*PI/180))*618,f=.97+.03*n1(T*9);
  set({amb:[.80,.825,.80],key:[.10,.105,.10],kd:[.1,.99],rd:[0,-1],rim:hex('#FFF2D0',.9),fog:hex('#5E9A78'),sc:[.13,.29,.20],sa:.36,sp:[lx,190,360],exp:1,
    pl:[[lx,262,300,470,.52*f,.42*f,.22*f],[lx,640,320,480,.14*f,.11*f,.06*f]]});
  let v=vis(.4,60);fx('wall',[v[0],v[1],v[2]-v[0],796-v[1]],[[0,0,156,156],[.14,.5,0,0]],{d:.4,tx:TX.nan});
  [40,286,700,940,-220,1190,st.mob?-520:-830,1440].forEach((x,i)=>{for(let y=0;y>v[1]-880;y-=880)spr('cotr',X(x+12,y),{d:.42,g:14,r:.3,t:.3,sa:.26})});
  // đèn lồng xa, sào treo giỏ
  [[372,-40,.62],[628,-56,.62]].forEach(([x,y,s],i)=>{const a=2.6*sin(T*.8+i*2);dayTreo(x,y,.5,[.84,.62,.30],2);spr('dl',mm(X(x,y,a),X(0,0,0,s)),{d:.5,g:24,e:.35,r:.3,t:.3});dot(x-a*1.2,y+108*s,130,hex('#FFB08A'),.16,{d:.5})});
  [[170,378,.34],[838,384,.36],[1150,380,.34]].forEach(([x,y,s],i)=>gioQua(X(x,y,1.8*sin(T*.7+i*1.7),s,s,0,-330*s),{d:.46,g:22,r:.4,sa:.26}));
  for(let q=0;q<5;q++)spr('sao',X(108+q*320,255),{d:.47,g:18,r:.4,t:.3});vach(97,234,97,277,13,[.66,.47,.31],1,.47);vach(95,236,95,275,4,[.80,.61,.43],.7,.47);
  // sàn ván, vũng sáng dưới đèn
  v=vis(1,60);fx('floor',[v[0],790,v[2]-v[0],max(10,v[3]-790)],[[600,190,500,900],[1/300,1/300,.7,3.0],[lx,790,520,240],hex('#FFE3B0',.14*f),[.46,.70,.56,1]],{tx:TX.van});
  fx('haze',[v[0],700,v[2]-v[0],180],[[.50,.70,.56,.12],[.5,.6,.4,1]]);
  // chùm sáng của đèn
  fx('beam',[lx-560,210,1120,660],[[.10,.42,.5,.5],[.1,.5,.45,0],[1,.93,.74,.20*f]],{M:X(0,0,-la*.55,1,1,lx,216)});
  // hai người đan: nghiêng người, tay luồn nan
  const wp=seg(u,.22,.56),work=seg(u,.14,.22)*(1-seg(u,.57,.66)),lean=work*lerp(12,3,wp),rad=lean*PI/180,br=.6*sin(T*1.4);
  shade(236,812,74,9,.7);shade(764,812,74,9,.7);
  const ML=X(236,800,lean+br*.5),MR=mm(X(764,800,-lean-br*.5),[-1,0,0,1,0,0]);
  nguoi(ML,AO5[0],{g:26,nod:4+work*5+1.5*sin(T*.9)});nguoi(MR,AO5[1],{g:26,nod:4+work*5+1.5*sin(T*.9+2)});
  // bàn, bó nan, chồng hộp
  shade(500,818,430,11,.8);spr('ba5',M1,{g:14,r:.4,t:.4});
  spr('bn5',X(0,-6*nang('nan')),{g:16,r:.4,t:.4});hit('nan','hot',58,336,150,384);
  spr('hop',X(846,720,0,.44),{g:12,r:.4,t:.3});spr('hop',X(852,642,2,.44),{g:12,r:.4,t:.3});
  st.mob?goat(5,634,812,.84):goat(5,946,806,.92);   // trên điện thoại dê nằm dưới gầm bàn, trong khung nhìn
  // hộp quà hạ dần vào lòng giỏ
  star_(c,true);const done=u>=.955,fl=sin(u*30)*6*seg(u,.12,.2)*(1-seg(u,.56,.62))+4*sin(T*1.3)*seg(u,.12,.2)*(1-seg(u,.58,.64));
  if(!done)spr('hop',X(500,K(u,[0,620],[.12,410,eio],[.62,410],[.74,590,ei])+fl,sin(u*22)*2*seg(u,.12,.2)*(1-seg(u,.56,.62)),K(u,[.62,1],[.74,.5])),{g:22,r:.5,t:.3});
  star_(c,false);
  const A5=X(500,720),n5=nang('gio5');shade(500,728,176,10,.75);if(n5>0)dot(500,610,270,hex('#FFEBC4'),.14*n5);
  if(!done){
    if(u>.56)spr('gb',A5,{r:.5});
    [[380,358],[410,394],[440,429],[470,465],[500,500],[530,535],[560,571],[590,606],[620,642]].forEach(([a,b],k)=>{const p=eo(seg(u,.05+.012*k,.2+.012*k));if(p>.01)spr('sk',mm(X(a,722,Math.asin((b-a)/176)*180/PI),[1,0,0,p,0,0]),{g:10,r:.4,t:.3})});
    const c1=seg(u,.7,.72);if(c1)spr('gc',X(500,720+lerp(-340,0,ei(seg(u,.7,.79)))),{a:c1,g:12,r:.4,t:.2});
    const c2=seg(u,.75,.77);if(c2)spr('gn',X(500,720+lerp(-340,0,ei(seg(u,.75,.84)))),{a:c2,g:12,r:.4,t:.3});
    const h=190*wp;if(h>1)cat('gt',A5,-160,2-h,160,20,{g:12,r:.4,t:.3});
    if(u>.22&&u<.565)spr('wv5',X(sin(u*110)*4,722-h),{g:8,r:.4,t:.3});
    if(u>.56)spr('gv',X(500,720,0,eo(seg(u,.56,.64)),1,0,-176),{g:7,r:.4,t:.3});
    if(u>.84)spr('gd',X(500,720,0,1,eo(seg(u,.84,.93)),0,-194),{g:6,r:.4,t:.3});
    if(u>.6){const t=eio(seg(u,.6,.71)),q=1-t,x=q*q*q*-92-3*q*q*t*92+3*q*t*t*92+t*t*t*92;cat('gq',A5,-120,-340,t>=1?130:x+9,-150,{g:10,r:.4,t:.3})}
    // tay
    const sx=30*cos(rad)+316*sin(rad),sy=800-316*cos(rad)+30*sin(rad),hy=lerp(672,546,wp),wig=sin(u*110)*10*work+3*sin(T*3.1)*work;
    [[230+sx,22,352,AO5[0]],[770-sx,-22,648,AO5[1]]].forEach(([shx,rx,wx,col],i)=>tay(shx,sy,lerp(shx+rx,wx+wig,work),lerp(sy+150,hy+3*sin(T*3.7+i*2)*work,work),col))
  }else{gioQua(A5,{g:16,t:.3});
    const sx=30,sy=484;[[260,22,AO5[0]],[740,-22,AO5[1]]].forEach(([shx,rx,col])=>tay(shx,sy,shx+rx,sy+150+2*sin(T*1.4),col))}
  hit('gio5','hot',345,400,310,330);
  // đèn: dây, chao, bóng, quầng
  {const M=X(0,0,la,1,1,500,-404);dayTreo(500,-404,1,[.62,.48,.32],4);for(let y=-404;y<140;y+=270){const q=ap(M,500,y),q2=ap(M,500,min(140,y+270));vach(q[0],q[1],q2[0],q2[1],4,[.62,.48,.32],1)}
   spr('den',M,{g:0,r:0,t:.3,e:.45});const b=ap(M,500,222);dot(b[0],b[1],34,hex('#FFF8E2'),.9,{add:.1});dot(b[0],b[1],170,hex('#FFEFC8'),.40*f);dot(b[0],b[1],460,hex('#FFE6B4'),.13*f)}
  motes(low?14:30,[60,230,880,560],hex('#FFF4D4'),.40*f,{r:2.8,d:1.02,up:.4});
  twinkle([[340,430,1.2],[672,470,1],[640,360,.8]],u,.86,.02);
};

/* ---------- 6: bàn kiểm. Đèn bàn, kính lúp phóng to thật, con dấu gỗ hạ xuống ---------- */
NEED[6]=['c0','c6','luoi','go6','bongla'];
function kinhLup(x,y,r,z,fn){flush();const a=scr(x,y),s={ox:st.ox,oy:st.oy,u:st.u,clip:st.clip};set({ox:a[0]-(a[0]-st.ox)*z,oy:a[1]-(a[1]-st.oy)*z,u:st.u*z,clip:[a[0],a[1],r*st.u]});fn();set(s)}
Sc[6]=c=>{
  const {P,u}=c,T=st.T,low=st.low;let v;
  const hitT=.812,kick=u>hitT?Math.exp(-(u-hitT)*70)*(1-seg(u,.86,.9)):0,sk=kick*5*sin(u*900+T*40);
  set({amb:[.82,.805,.78],key:[.19,.18,.155],kd:[.62,.78],rd:[-.5,-.8],rim:hex('#FFFAEC',.8),fog:hex('#FBF5E8'),sc:[.52,.40,.27],sa:.34,exp:1,pl:[[372,470,230,380,.13,.11,.07]]});
  const san=()=>{v=vis(.4,60);fx('wall',[v[0],v[1],v[2]-v[0],760-v[1]],[[0,0,150,150],[.05,.5,0,0]],{d:.4,tx:TX.luoi});
    fx('vong',[120,160,760,760],[[500,540,262,336],[...hex('#CDB68A'),.85],[T*2.2,12,0,0]],{d:.4})};
  san();
  const tr=1.1*sin(T*.7);spr('tr6',mm(X(150,150,tr),X(-150,-150)),{d:.42,g:16,r:.4,t:.3});spr('th6',M1,{d:.45,g:14,r:.4,t:.3});
  v=vis(.4,60);fx('gobo',[v[0],v[1],v[2]-v[0],742-v[1]],[[1/900,.3+.010*sin(T*.4),.1+.010*cos(T*.33),0],[.87,.79,.64,.30],[620,300,820,480],[-.45,0,.55,.06]],{d:.4,tx:TX.bongla});
  v=vis(1,60);const mat=()=>{v=vis(1,60);fx('floor',[v[0],737,v[2]-v[0],max(10,v[3]-737)],[[545,192,500,900],[1/300,1/300,.5,4],[470,737,420,170],hex('#FFF6DE',.08),[.92,.86,.80,1]],{tx:TX.go6})};mat();shade(500,738,1500,9,.16);
  // phiếu kiểm
  shade(812,744,130,9,.5);const pq=sk*.10,lp=-6*nang('phieu');spr('pk',X(0,sk*.25+lp,pq,1,1,805,650),{g:16,r:.4,t:.3});
  [[0,.3],[54,.46],[108,.62]].forEach(([dy,s])=>{const p=eo(seg(u,s,s+.07));if(p>0)cat('ck6',X(0,dy+sk*.25+lp),720,380,720+42*p,424,{g:2,t:.2,b:0})});hit('phieu','hot',690,232,230,424);
  // vết son và con dấu gỗ hạ xuống
  const mk=u>=hitT,pr=sin(PI*seg(c.sealT||0,0,.12))*.14;
  if(mk){dot(828,584,70+300*(1-Math.exp(-(u-hitT)*40)),hex('#FFB09A'),.22*Math.exp(-(u-hitT)*55));spr('ds6',X(828,584+lp,-9.3,.74*(1-pr)*(1+kick*.10)),{t:.3,r:0})}
  const cdA=seg(u,.70,.74)*(1-seg(u,.87,.91));
  // đèn bàn
  shade(230,744,84,10,.55);const da=.8*sin(T*.9);spr('db1',M1,{g:12,r:.4,t:.3});
  fx('beam',[-200,0,400,380],[[.12,.40,.5,.5],[.1,.5,.6,0],[1,.94,.76,.18]],{M:X(352,436,-44+da)});
  spr('db2',X(0,0,da,1,1,330,408),{g:12,r:.4,t:.3});dot(360,442,80,hex('#FFF7DE'),.40);
  // bàn xoay, giỏ
  const gM=X(0,0,sin(u*16)*1.4*sin(PI*u)+.35*sin(T*.9),1,1,500,722),TG=K(u,[.87,46],[.93,-9,eo],[.97,0,eio]),tga=seg(u,.87,.9);
  const khay=()=>{shade(500,756,250,14,.5);spr('bx6',M1,{g:6,r:.4,t:.3});for(let k=0;k<72;k++){const a=k/72*TAU+u*1.25+T*.05,x=500+214*cos(a),y=727+24*sin(a);vach(x,y-2.4*(1+.4*sin(a)),x,y+2.4*(1+.4*sin(a)),3.2,hex('#C9B28C'),.8)}
    shade(500,730,172,13,.55);const G_=mm(gM,X(500,720));gioQua(G_,{g:16,t:.3});if(tga>0)spr('the',mm(G_,X(0,0,TG+1.5*sin(T*1.6),1,1,-73,-263)),{a:tga,g:8,r:.4,t:.3})};
  star_(c,true);khay();
  // vạch đo
  const fade=1-seg(u,.86,.95),RD=hex('#C22E1F'),p1=eio(seg(u,.06,.2)),p2=eio(seg(u,.12,.26));
  if(fade>0){if(p1>0){vach(322,380,322,380+342*p1,3.4,RD,fade);vach(310,380,334,380,3.4,RD,fade*seg(p1,0,.1));vach(310,722,334,722,3.4,RD,fade*seg(p1,.9,1))}if(p2>0){vach(348,340,348+304*p2,340,3.4,RD,fade);vach(348,328,348,352,3.4,RD,fade*seg(p2,0,.1));vach(652,328,652,352,3.4,RD,fade*seg(p2,.9,1))}}
  // kính lúp: soi thấy từng nan đan
  const ma=seg(u,.1,.16)*(1-seg(u,.74,.8));if(ma>0){const mx=K(u,[.14,300],[.32,610,eio],[.5,420,eio],[.66,590,eio],[.78,960,ei])+4*sin(T*1.1),my=K(u,[.14,640],[.32,520,eio],[.5,650,eio],[.66,560,eio],[.78,470,ei])+4*sin(T*1.4+1);
    if(ma>.98){kinhLup(mx,my,74,1.75,()=>{star_(c,false);san();mat();star_(c,true);khay()});dot(mx,my,86,[1,1,1],.10);
      put(X(mx-30,my-34,-42),[-30,-7,60,14],UR0,0,1,0,2,.55,[1,1,1],0,0,0,0,.6,0,0,0,0);put(X(mx+34,my+40,-42),[-22,-4,44,8],UR0,0,1,0,2,.35,[1,1,1],0,0,0,0,.6,0,0,0,0)}
    spr('kl',X(mx,my),{a:ma,g:22,sa:.26,r:.4,t:.3})}
  star_(c,false);
  if(cdA>0){const y=K(u,[.70,-150],[.775,-120,eo],[hitT,0,ei],[.835,0],[.90,-190,eio]);shade(828+12+(-y)*.10,592+(-y)*.02,46*(1+(-y)/260),18*(1+(-y)/260),.42*(1+y/260)*cdA);spr('cd6',X(828,562+y,K(u,[.70,10],[hitT,-9,eo]),1),{a:cdA,g:12+(-y)*.12,r:.5,t:.3})}
  goat(6,876,740,.86);
  motes(low?10:22,[250,300,560,440],hex('#FFFBEC'),.30,{r:2.6,d:1.03,up:.4});
  if(c.edge!==null){star_(c,true);cotMep('tr6e',c.edge,26)}
};
