/* ---------- nền giấy đỏ in nhũ mặt trống Ngọc Lũ: dùng cho mở màn, cảnh nhà, màn kết và phần Đặt quà ---------- */
// v: 0 là đúng màu đỏ trơn của trang (lúc phim vừa lên hình), 1 là nền giấy đủ thớ và ánh sáng.
// toạ độ điểm ảnh CSS. ro: góc xoay (độ). a0, a1: độ đậm nét ở giữa và ở ngoài, f: bán kính vùng nhạt quanh chữ, fx/fy: tâm vùng nhạt
function nenTrong(cx,cy,R,ro,o={}){
  const W=st.W,H=st.H,q=o.d===undefined?1:o.d,p=o.p===undefined?1:o.p,k=o.v===undefined?1:o.v,mau=h=>hex('#B5281C').map((c,i)=>lerp(c,hex(h)[i],k));
  set({gr:[0,1],ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],amb:[1,1,1],key:[0,0,0],kd:[.4,.9],fog:hex('#BC2F20'),pl:[],exp:1,sp:null,rim:hex('#FFE9C8',.8),rd:[-.5,-.8],sc:[.42,.05,.03]});
  if(p>0){fx('paper',[-10,-10,W+20,H+20],[[...mau('#BA2B1E'),0],[...mau('#B0261A'),0],[.55*k,.07*k,0,0]],{a:p});fx('glow',[cx-R*1.25,cy-R*1.25,R*2.5,R*2.5],[[1.35,0,0,0],[.86,.31,.20,1]],{a:.32*p*(o.s===undefined?1:o.s)})}
  if(o.mid)o.mid();
  if(q>0){const S=R*.964;fx('trong',[cx-S,cy-S,2*S,2*S],[[o.fx===undefined?cx:o.fx,o.fy===undefined?cy:o.fy,R,1/1100],[o.a0===undefined?.5:o.a0,o.a1===undefined?.5:o.a1,max(.02,(o.f||R*.02)/R),o.lod===undefined?.35:o.lod],[...hex('#F0AE3C'),0],[...hex('#FFCF74'),0]],{M:X(0,0,ro,1,1,cx,cy),a:q,tx:TX.trong})}
}
const BL7=[[300,112,1.2],[246,136,.97],[168,176,1.1],[92,332,1.2],[70,256,.97],[116,112,1.1],[250,224,1.01],[346,236,1.15],[440,172,1.1],[398,196,.92],[470,304,1.2],[404,262,.97],[24,104,1.15],[40,-30,1.01]],NU7=[[210,150],[74,200],[386,190],[296,226],[-10,60],[430,282],[452,222]];

/* ---------- 7: trước cửa nhà. Đèn trong nhà hắt ra thềm gạch bông, giỏ quà toả hương ---------- */
NEED[7]=['c0','c7','trong','hoado','gachbong'];
Sc[7]=c=>{
  const {P,u,tau}=c,G=A.G,T=st.T,low=st.low,mob=st.mob,k=A.flyK(P),out=1-(c.fade||0),PX={ox:st.ox,oy:st.oy,u:st.u,ctr:st.ctr,par:st.par,cam:st.cam};
  const gl_=seg(u,.58,.8),gs=lerp(.5,1,eo(seg(u,.58,.85)));
  // nền: giấy đỏ, hoa thị nổi, trống đồng ép kim sau lưng giỏ quà
  const cx=lerp(G.dc.x,G.C8.x,k),cy=lerp(G.dc.y,G.C8.y,k),R=lerp(340*G.u,G.R8,k)*1.0;
  const nen=o=>nenTrong(cx,cy,R,A.rot8(P)-T*.25,{a0:lerp(.40,.52,k),a1:lerp(.40,.52,k),...o});
  if(out<=0){nen();return}
  nen({mid:()=>{const p0={gr:[0,1],ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],pl:st.pl};set({...PX,gr:GR[7],amb:[.90,.885,.88],key:[.10,.09,.08],pl:[[500,520,420,720,.10,.08,.05],[800,560,300,460,.12,.08,.04]]});const v=vis(.35,60);fx('wall',[v[0],v[1],v[2]-v[0],830-v[1]],[[0,0,152,152],[.10,.5,0,0],[.94,.84,.84,1]],{d:.35,tx:TX.hoado,a:.94});
    fx('glow',[-180,-160,1360,1360],[[1.5,0,0,0],[.96,.50,.30,.8]],{d:.35,a:.26});set(p0)}});
  const f=.97+.03*n1(T*5);
  set({...PX,gr:GR[7],amb:[.83,.79,.765],key:[.16,.14,.12],kd:[-.35,.94],rd:[.62,-.3],rim:hex('#FFEBCC',1),fog:hex('#D9583F'),sc:[.44,.07,.04],sa:.34,exp:1,
    pl:[[795,590,280,440,.20*f,.14*f,.07*f],[500,560,240,340,.12*gl_,.09*gl_,.05*gl_]]});
  let v=vis(1,60);
  // nhà: ánh đèn trong nhà, khuôn cửa, mái, câu đối
  const D=.74;fx('sky',[668,350,254,466],[[...hex('#FFF3D2'),.55],[...hex('#FFE0A2'),1],[...hex('#FBC880'),0],[795,520,140,280],hex('#FFF6DE',.12).concat(0),hex('#FFE6B4',.08).concat(0)],{d:D,a:1});
  inBox(674,352,916,812,D,()=>{for(let i=0;i<9;i++)dot(700+rnd(i+60)*190+6*sin(T*.4+i),400+rnd(i+80)*260,20+26*rnd(i+90),hex(i%3?'#FFF8E2':'#FFD0A0'),.16,{d:D,k:2});spr('dl',X(795,330,1.6*sin(T*.7),.8),{d:D,b:4,e:.5,c:[1.0,.86,.8],t:0,r:0});spr('nh',X(1010,560,64,.9),{d:D,b:4.5,c:[1,.86,.76],e:.4,t:0,r:0});[[792,640,1],[826,668,.8],[846,612,.9],[770,690,.7]].forEach(([x,y,s])=>spr('m1',X(x,y,0,s),{d:D,b:4.5,e:.5,t:0,r:0}))});
  spr('kc7',M1,{d:D,g:16,r:.4,t:.4});[[618,384],[972,384]].forEach(([x,y])=>spr('cd7',X(x,y,0,.98),{d:D,g:9,r:.4,t:.3}));spr('mn7',M1,{d:.78,g:20,r:.4,t:.4});spr('ph7',X(0,0,1.6*sin(T*.9),1,1,795,180),{d:.80,g:14,r:.4,t:.3});
  dot(795,560,380,hex('#FFE0A8'),.16*f,{d:D});
  // đèn lồng
  const a0=2.6*sin(T*.85);dayTreo(560,-60,.66);spr('dl',X(560,-60,a0),{d:.66,g:26,e:.35,r:.3,t:.3});dot(560-a0*1.9,48,200,hex('#FFB48C'),.16,{d:.66});if(vis(.6,0)[1]>-210){const a1=2.2*sin(T*.8+2);dayTreo(-250,-110,.6,[.84,.62,.30],2.8);spr('dl',X(-250,-110,a1,.92),{d:.6,g:24,e:.35,r:.3,t:.3,b:.5});dot(-250,0,180,hex('#FFB48C'),.13,{d:.6})}
  // cành mai lớn trổ bông
  const gb=gust(1),N7=X(0,0,.55*gb*sin(T*.7),1,1,-160,40);spr('nm7',N7,{d:.58,g:22,r:.4,t:.4});NU7.forEach(([x,y],i)=>spr('mn',mm(N7,X(x,y,-40+i*28,1)),{d:.58,g:10}));
  BL7.forEach(([x,y,s],i)=>{const p=seg(u,.02+.045*i,.12+.045*i);if(p>0)spr('m'+(i%3+1),mm(N7,X(x,y,lerp(-60,0,eo(p))+3*sin(T*1.1+i)+i*31,back(p)*s*.80)),{d:.58+.01*(i%4),g:16,r:.4,t:.3})});
  // thềm gạch bông theo phối cảnh, vệt đèn từ cửa đổ ra
  v=vis(1,60);fx('floor',[v[0],814,v[2]-v[0],max(10,v[3]-814)],[[640,174,500,900],[1/168,1/168,.6,3.2],[790,814,240,240],hex('#FFD49A',.16*f),[.90,.66,.54,1]],{tx:TX.gachbong});
  fx('beam',[500,812,590,230],[[.26,.52,.5,.38],[.2,.6,.6,0],[1,.90,.70,.22*f]]);shade(500,817,1500,8,.26);
  const rf={a:.12,b:4,t:0,c:[1,.84,.76]};
  // chậu quất, bánh chưng
  spr('cq7',soi(M1,818,.7),rf);shade(124,820,100,11,.75);spr('cq7',M1,{g:14,r:.4,t:.3});spr('tq7',M1,{g:18,r:.5,t:.3,w:[2.2*gb,1,740,.5*gb]});
  for(let i=0;i<16;i++){const a=rnd(i+700)*TAU,q=Math.sqrt(rnd(i+720)),x=124+82*q*cos(a),y=592+96*q*sin(a),w=.5+.5*sin(T*(1.3+rnd(i+740))+i*2);dot(x,y,14,hex('#FFE3A8'),.42*w);dot(x,y,3.4,hex('#FFFAE8'),.8*w)}
  shade(944,876,54,8,.7);spr('bc7',X(940,872,0,.9),{g:12,r:.4,t:.3});spr('bc7',X(1012,884,0,.8),{g:12,r:.4,t:.3});
  // người tặng, người nhận, giỏ quà
  star_(c,true);
  const gx=(eo(seg(tau,-W_,W_*1.2))-1)*640,bx=K(u,[.5,0],[.72,34,eio]),by=K(u,[.5,0],[.61,-12,eo],[.72,0,eio])-6*nang('gio7'),br=.45*sin(T*1.3),rp=eo(seg(u,.12,.4)),rv=seg(u,.12,.22),wk=gx<-4?abs(sin(gx*.045))*5:0;
  const CV=hex('#FFFAF0',1.06),VG=hex('#F9CC70'),MG=mm(X(gx,-wk),X(262,816,K(u,[.72,0],[.88,5,eio],[1,3,eio])+br,1.02,1.02));
  if(gl_>0){fx('glow',[500+bx-430*gs,560+by-430*gs,860*gs,860*gs],[[1.8,0,0,0],[1,.86,.62,.8]],{a:.50*gl_});fx('rays',[-300,-240,1600,1600],[[500+bx,560+by,3,460],[.30,.72,.3,0],[1,.90,.70,.16*gl_],[-1.2,-.9,0,-1]])}
  shade(262+gx,820,76,10,.7);spr('na',soi(MG,818,.6),{...rf,c:[1,.92,.88]});
  // người nhận bước ra từ cửa
  star_(c,false);if(rv>0){shade(748+lerp(170,0,rp),820,76,10,.7*rv);nguoi(mm(X(lerp(170,0,rp),0,-br*.8,1,1,748,816),mm(X(748,816),[-1.02,0,0,1.02,0,0])),VG,{a:rv,g:22,nod:3+K(u,[.72,0],[.9,9,eio])+1.2*sin(T*.9+2)})}
  star_(c,true);nguoi(MG,CV,{g:22,nod:K(u,[.72,0],[.9,12,eio])+1.4*sin(T*.9)});
  // giỏ quà ở giữa
  const GB=X(500+bx,720+by,.35*sin(T*.9));shade(500+bx,824,150,12,.55*(1+by/40));gioQua(GB,{g:20,r:.5,t:.3});spr('the',mm(GB,X(0,0,1.6*sin(T*1.5),1,1,-73,-263)),{g:9,r:.4,t:.3});hit('gio7','hot',345+bx,410+by,310,320);
  {const M=X(gx+bx*(1-seg(u,.72,.82)),by,K(u,[.72,0],[.9,30,eio])+br*.4,1,1,293,494),a=ap(M,284,494),b=ap(M,340,588);tay(a[0],a[1],b[0],b[1],hex('#FFF6E6',1.04),{g:11})}
  star_(c,false);if(rv>0){const M=X(lerp(170,0,rp)+bx,by,lerp(-32,0,eio(seg(u,.36,.5)))-br*.4,1,1,717,494),a=ap(M,726,494),b=ap(M,664,588);tay(a[0],a[1],b[0],b[1],hex('#F2BE5E'),{a:rv,g:11})}
  goat(7,392,846,.86);
  // hương bay lên
  star_(c,true);const up=seg(tau,1-W_,1+W_),sm=seg(u,.6,.8);if(sm>0)fx('steam',[330+bx,60,340,420],[[1,.95,.82,.40],[.5,.16,.42,.34],[1,.88,.64,.5]],{a:sm*(1-up)});
  for(let q=0;q<7;q++){const p=eo(seg(u,.62+q*.035,.86+q*.035)),a=(q-3)*.42;if(p>0)spr('hs7',X(500+bx+sin(a)*170*p+5*sin(T*1.2+q),470+by-150*p+abs(q-3)*12*p-up*260+5*sin(T*1.5+q*2),a*30*p+6*sin(T*1.1+q),(lerp(.3,1,p)+up*.4)*(q%2?1:-1),lerp(.3,1,p)+up*.4),{a:p*(1-seg(up,.1,.6)),g:12,e:.5,r:.3,t:.2})}
  if(gl_>0)for(let i=0;i<(low?14:30);i++){const s=rnd(i+800),t=(T*(.10+.10*s)+s*9)%1;dot(500+bx+(rnd(i+830)-.5)*260+18*sin(T+i),560+by-t*430,3.4*(1-t*.5),hex('#FFF0C8'),(1-t)*gl_*(.4+.3*sin(T*3+i*2)))}
  star_(c,false);
  petals(low?12:24,.95*seg(tau,.02,.2),{r:.4,blur:.6});
  flush();if(c.fade>0)nen({p:c.fade,d:c.fade});
  if(c.ring)vienSon(c.ring);
};
// viền son loang: mép giấy sáng ánh kim khi cảnh Tết mở ra từ dấu son
function vienSon(r){const G=A.G;set({ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],clip:[0,0,0]});const q=r+70;fx('vien',[G.st.x-q,G.st.y-q,2*q,2*q],[[r,0,0,0],[...hex('#FFEBC0',.8),0]])}

/* ---------- 8: màn kết. Chỉ nền đỏ trống đồng và chữ MÙI, cánh mai rơi ---------- */
NEED[8]=['c0','c7','trong'];
Sc[8]=c=>{
  const {P}=c,G=A.G,T=st.T,W=st.W,H=st.H;if(P<A.E1-.012)return;const mn=min(W,H),cx=G.C8.x,cy=G.C8.y;
  {const q=eio(seg(P,A.E1-.02,A.E1+.10));nenTrong(cx,cy,G.R8,A.rot8(P)-T*.25,{a0:lerp(.52,.24,q),a1:.52,f:G.R8*lerp(.05,.62,q)})}
  const p=seg(P,A.E1-.02,A.E1+.10),u=mn/1000;put([1,0,0,.62,cx+18*u,cy+44*u],[-300*u,-300*u,600*u,600*u],UR0,0,1,0,2,.12,[.42,.05,.03],0,0,0,0,0,0,0,0,0);
  // cánh mai và giấy vàng rơi
  st.ox=(W-1000*u)/2;st.oy=H-1000*u;st.u=u;flush();touch();st.artB=0;petals(st.low?18:36,.95*p,{v:1.2,blur:.6});motes(st.low?14:28,[(-W/u+1000)/2,0,W/u,1000],hex('#FFF0CC'),.4*p,{r:3.4,d:1});
};
