/* ---------- nền giấy đỏ ép kim trống đồng: dùng cho mở màn, cảnh nhà và màn kết ---------- */
// toạ độ điểm ảnh CSS. L: [x,y,z,r] của đèn, I: độ sáng, ro: góc xoay (độ)
function nenTrong(cx,cy,R,ro,L,I,o={}){
  const W=st.W,H=st.H,RED=hex('#C02C1E'),a=ro*PI/180,am=o.amb||[.24,.18,.19];
  set({ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],amb:am,key:[I*.42,I*.36,I*.30],kd:[.4,.9],fog:hex('#7E140D'),pl:[[L[0],L[1],L[2]*2.0,L[3]*1.05,1.15*I,.92*I,.66*I]],exp:1,sp:null,rim:[1,.8,.5],rd:[-.5,-.8],sc:[.10,.0,.0]});
  if(o.p!==0)fx('paper',[-10,-10,W+20,H+20],[RED,RED,[1.1,.30,0,0]],{a:o.p===undefined?1:o.p});
  if(o.mid)o.mid();
  if(o.d!==0)fx('foil',[cx-R*.964,cy-R*.964,2*R*.964,2*R*.964],[[cos(a),sin(a),2.6,0],[...RED,0],[...hex('#F6C160'),o.g||.96],[1.1,.30,0,0]],{a:o.d===undefined?1:o.d,tx:TX.trong,L});
}
const BL7=[[300,112,1.2],[246,136,.97],[168,176,1.1],[92,332,1.2],[70,256,.97],[116,112,1.1],[250,224,1.01],[346,236,1.15],[440,172,1.1],[398,196,.92],[470,304,1.2],[404,262,.97],[24,104,1.15],[40,-30,1.01]],NU7=[[210,150],[74,200],[386,190],[296,226],[-10,60],[430,282],[452,222]];

/* ---------- 7: trước cửa nhà. Đèn trong nhà hắt ra thềm gạch bông, giỏ quà toả hương ---------- */
NEED[7]=['c0','c7','trong','hoado','gachbong'];
Sc[7]=c=>{
  const {P,u,tau}=c,G=A.G,T=st.T,low=st.low,mob=st.mob,k=A.flyK(P),out=1-(c.fade||0),PX={ox:st.ox,oy:st.oy,u:st.u,ctr:st.ctr,par:st.par,cam:st.cam};
  const gl_=seg(u,.58,.8),gs=lerp(.5,1,eo(seg(u,.58,.85)));
  // nền: giấy đỏ, hoa thị nổi, trống đồng ép kim sau lưng giỏ quà
  const cx=lerp(G.dc.x,G.C8.x,k),cy=lerp(G.dc.y,G.C8.y,k),R=lerp(340*G.u,G.R8,k)*1.0,mn=min(st.W,st.H),I=lerp(.62+.22*gl_,1,k)*(1+.03*n1(T*3));
  const L=[lerp(cx+60*G.u,cx+st.W*.22*sin(T*.23-1.5),k),lerp(cy+30*G.u,cy-mn*.18*cos(T*.3),k),lerp(mn*.42,mn*.34,k),lerp(mn*.62,mn*.64,k)];
  const nen=o=>nenTrong(cx,cy,R,A.rot8(P),L,I,{g:lerp(.80,.96,k),...o});
  if(out<=0){nen();return}
  nen({mid:()=>{const p0={ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],pl:st.pl};set({...PX,pl:[[500,520,330,560,.90*I,.70*I,.48*I],[800,560,220,360,.60,.38,.18]]});const v=vis(.35,60);fx('wall',[v[0],v[1],v[2]-v[0],830-v[1]],[[0,0,152,152],[.35,1.0,0,0]],{d:.35,tx:TX.hoado,a:.92});
    fx('rays',[-700,-700,2400,2400],[[500,500,1.35,900],[.50,.80,0,0],hex('#FF9A4A').concat(.30),[-1,-.5,0,1]],{d:.35});set(p0)}});
  const f=.97+.03*n1(T*5);
  set({...PX,amb:[.34,.255,.265],key:[.30,.225,.19],kd:[-.35,.94],rd:[.62,-.3],rim:hex('#FFC27A',1.25),fog:hex('#6E140D'),sc:[.07,.01,.0],sa:.52,exp:1.06,
    pl:[[795,590,190,300,2.0*f,1.30*f,.60*f],[560,48,150,250,1.0,.40,.18],[500,560,170,230,.95*gl_,.66*gl_,.28*gl_],[200,480,400,520,.72,.58,.44]]});
  let v=vis(1,60);
  // nhà: ánh đèn trong nhà, khuôn cửa, mái, câu đối
  const D=.74;fx('sky',[668,350,254,466],[[...hex('#FFE7AE'),.55],[...hex('#FFC868'),1],[...hex('#F39A3A'),0],[795,520,110,240],hex('#FFF0C4',.34).concat(0),hex('#FFC868',.24).concat(0)],{d:D,a:1});
  inBox(674,352,916,812,D,()=>{for(let i=0;i<9;i++)dot(700+rnd(i+60)*190+6*sin(T*.4+i),400+rnd(i+80)*260,20+26*rnd(i+90),hex(i%3?'#FFF3C8':'#FF9A4A'),.22,{d:D,k:4});spr('dl',X(795,330,1.6*sin(T*.7),.8),{d:D,b:3.2,e:.5,c:[1.0,.62,.5],t:0});spr('nh',X(1010,560,64,.9),{d:D,b:4,c:[.42,.16,.08],e:.4,t:0});[[792,640,1],[826,668,.8],[846,612,.9],[770,690,.7]].forEach(([x,y,s])=>spr('m1',X(x,y,0,s),{d:D,b:4,e:.5,c:[1,.75,.5],t:0}))});
  spr('kc7',M1,{d:D,g:18,r:.7});[[618,384],[972,384]].forEach(([x,y])=>spr('cd7',X(x,y,0,.98),{d:D,g:9,r:.7}));spr('mn7',M1,{d:.78,g:26,r:.7});spr('ph7',X(0,0,1.6*sin(T*.9),1,1,795,180),{d:.80,g:16,r:.8});
  dot(795,560,330,hex('#FFC468'),.20*f,{d:D});
  // đèn lồng
  const a0=2.6*sin(T*.85);dayTreo(560,-60,.66);spr('dl',X(560,-60,a0),{d:.66,g:40,e:.42,c:[1.2,1.02,.95],r:.6});dot(560-a0*1.9,48,190,hex('#FF6A35'),.34,{d:.66});if(vis(.6,0)[1]>-210){const a1=2.2*sin(T*.8+2);dayTreo(-250,-110,.6,[.62,.36,.07],2.8);spr('dl',X(-250,-110,a1,.92),{d:.6,g:36,e:.38,c:[1.15,1,.95],r:.6,b:.8});dot(-250,0,170,hex('#FF6A35'),.26,{d:.6})}
  // cành mai lớn trổ bông
  const gb=gust(1),N7=X(0,0,.55*gb*sin(T*.7),1,1,-160,40);spr('nm7',N7,{d:.58,g:30,r:.8});NU7.forEach(([x,y],i)=>spr('mn',mm(N7,X(x,y,-40+i*28,1)),{d:.58,g:10}));
  BL7.forEach(([x,y,s],i)=>{const p=seg(u,.02+.045*i,.12+.045*i);if(p>0)spr('m'+(i%3+1),mm(N7,X(x,y,lerp(-60,0,eo(p))+3*sin(T*1.1+i)+i*31,back(p)*s*.80)),{d:.58+.01*(i%4),g:20,r:.9})});
  // thềm gạch bông theo phối cảnh, vệt đèn từ cửa đổ ra
  v=vis(1,60);fx('floor',[v[0],814,v[2]-v[0],max(10,v[3]-814)],[[640,174,500,900],[1/168,1/168,.9,3.2],[790,814,150,190],hex('#FFB04E',.85*f)],{tx:TX.gachbong});fx('flat',[v[0],814,v[2]-v[0],max(10,v[3]-814)],[[.22,.02,.01,.34]]);
  fx('beam',[560,812,470,230],[[.30,.62,.5,.36],[.5,.8,.7,0],hex('#FFC468').concat(.42*f)]);shade(500,817,1500,8,.4);
  const rf={a:.16,b:3,t:0,c:[.9,.6,.5]};
  // chậu quất, bánh chưng
  spr('cq7',soi(M1,818,.7),rf);shade(124,820,100,11,.75);spr('cq7',M1,{g:14,r:1});spr('tq7',M1,{g:20,r:1.1,w:[2.2*gb,1,740,.5*gb]});
  for(let i=0;i<16;i++){const a=rnd(i+700)*TAU,q=Math.sqrt(rnd(i+720)),x=124+82*q*cos(a),y=592+96*q*sin(a),w=.5+.5*sin(T*(1.3+rnd(i+740))+i*2);dot(x,y,13,hex('#FFC25A'),.75*w);dot(x,y,3,hex('#FFF6D8',1.4),w)}
  shade(944,876,54,8,.7);spr('bc7',X(940,872,0,.9),{g:12,r:.9});spr('bc7',X(1012,884,0,.8),{g:12,r:.9});
  // người tặng, người nhận, giỏ quà
  star_(c,true);
  const gx=(eo(seg(tau,-W_,W_*1.2))-1)*640,bx=K(u,[.5,0],[.72,34,eio]),by=K(u,[.5,0],[.61,-12,eo],[.72,0,eio]),br=.45*sin(T*1.3),rp=eo(seg(u,.12,.4)),rv=seg(u,.12,.22),wk=gx<-4?abs(sin(gx*.045))*5:0;
  const CV=hex('#FFF6E8',1.22),VG=hex('#F6BC4A'),MG=mm(X(gx,-wk),X(262,816,K(u,[.72,0],[.88,5,eio],[1,3,eio])+br,1.02,1.02));
  if(gl_>0){dot(500+bx,560+by,300*gs,hex('#FFC25A'),.42*gl_);fx('rays',[-300,-240,1600,1600],[[500+bx,560+by,2.2,420],[.48,.78,0,0],hex('#FFD27A').concat(.44*gl_),[-1.2,-.9,0,-1]])}
  shade(262+gx,820,76,10,.7);spr('na',soi(MG,818,.6),{...rf,c:[.9,.75,.66]});
  // người nhận bước ra từ cửa
  star_(c,false);if(rv>0){shade(748+lerp(170,0,rp),820,76,10,.7*rv);nguoi(mm(X(lerp(170,0,rp),0,-br*.8,1,1,748,816),mm(X(748,816),[-1.02,0,0,1.02,0,0])),VG,{a:rv,g:26,nod:3+K(u,[.72,0],[.9,9,eio])+1.2*sin(T*.9+2)})}
  star_(c,true);nguoi(MG,CV,{g:26,nod:K(u,[.72,0],[.9,12,eio])+1.4*sin(T*.9)});
  // giỏ quà ở giữa
  const GB=X(500+bx,720+by,.35*sin(T*.9));shade(500+bx,824,150,12,.55*(1+by/40));gioQua(GB,{g:22,r:1.0,t:.7});spr('the',mm(GB,X(0,0,1.6*sin(T*1.5),1,1,-73,-263)),{g:9,r:.8});hit('gio7','hot',345+bx,410+by,310,320);
  {const M=X(gx+bx*(1-seg(u,.72,.82)),by,K(u,[.72,0],[.9,30,eio])+br*.4,1,1,293,494),a=ap(M,293,496),b=ap(M,346,596);tay(a[0],a[1],b[0],b[1],hex('#FFF3DE',1.2),{g:12})}
  star_(c,false);if(rv>0){const M=X(lerp(170,0,rp)+bx,by,lerp(-32,0,eio(seg(u,.36,.5)))-br*.4,1,1,717,494),a=ap(M,717,496),b=ap(M,656,596);tay(a[0],a[1],b[0],b[1],hex('#E9A93A'),{a:rv,g:12})}
  goat(7,392,846,.86);
  // hương bay lên
  star_(c,true);const up=seg(tau,1-W_,1+W_),sm=seg(u,.6,.8);if(sm>0)fx('steam',[330+bx,60,340,420],[[1,.84,.52,.50],[.55,.16,.42,.36],[1,.72,.30,.35]],{a:sm*(1-up)});
  for(let q=0;q<7;q++){const p=eo(seg(u,.62+q*.035,.86+q*.035)),a=(q-3)*.42;if(p>0)spr('hs7',X(500+bx+sin(a)*170*p+5*sin(T*1.2+q),470+by-150*p+abs(q-3)*12*p-up*260+5*sin(T*1.5+q*2),a*30*p+6*sin(T*1.1+q),(lerp(.3,1,p)+up*.4)*(q%2?1:-1),lerp(.3,1,p)+up*.4),{a:p*(1-seg(up,.1,.6)),g:14,e:.55,c:[1.25,1.1,.8],r:.4,t:.3})}
  if(gl_>0)for(let i=0;i<(low?14:30);i++){const s=rnd(i+800),t=(T*(.10+.10*s)+s*9)%1;dot(500+bx+(rnd(i+830)-.5)*260+18*sin(T+i),560+by-t*430,3.2*(1-t*.5),hex('#FFDC8A',1.5),(1-t)*gl_*(.5+.5*sin(T*5+i*2)))}
  star_(c,false);
  petals(low?12:26,.95*seg(tau,.02,.2),{r:.8});
  flush();if(c.fade>0)nen({p:c.fade,d:c.fade});
  if(c.ring)vienSon(c.ring);
};
// viền son loang: mép giấy sáng ánh kim khi cảnh Tết mở ra từ dấu son
function vienSon(r){const G=A.G;set({ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],clip:[0,0,0]});const q=r+70;fx('vien',[G.st.x-q,G.st.y-q,2*q,2*q],[[r,0,0,0],[...hex('#FFD27A'),0]])}

/* ---------- 8: màn kết. MÙI bay về giữa mặt trống, vàng rơi ---------- */
NEED[8]=['c0','c7','trong'];
Sc[8]=c=>{
  const {P}=c,G=A.G,T=st.T,W=st.W,H=st.H;if(P<A.E1-.012)return;const mn=min(W,H),cx=G.C8.x,cy=G.C8.y;
  const L=[cx+W*.22*sin(T*.23-1.5)+A.m[0]*W*.06,cy-mn*.18*cos(T*.3)+A.m[1]*H*.05,mn*.34,mn*.64];nenTrong(cx,cy,G.R8,A.rot8(P)+T*.25,L,1+.03*n1(T*3));
  const p=seg(P,A.E1-.02,A.E1+.10),u=mn/1000;put([1,0,0,.62,cx+18*u,cy+44*u],[-300*u,-300*u,600*u,600*u],UR0,0,1,0,2,.55,[.10,0,0],0,0,0,0,0,0,0,0,0);
  // pháo hoa giấy vàng nở hai bên chữ
  if(p>0)for(let b=0;b<4;b++){const cyc=3.6,q=T/cyc+b*.27,id=Math.floor(q),t=(q-id)*1.45;if(t>1)continue;const sd=(id+b)%2?1:-1,bx=cx+sd*W*(.20+.26*rnd(id*7+b)),by=H*(.12+.34*rnd(id*7+b+31)),Rr=mn*(.15+.11*rnd(id+b*3)),col=hex(['#FFD27A','#FFB45A','#FFF0C0'][(id+b)%3],1.5),N=st.low?18:30,e=eo(t),fa=(1-t)*(1-t)*p,w=u*1.0;
    dot(bx,by,Rr*(.6+e),col,.30*fa);for(let i=0;i<N;i++){const a=(i+.5*rnd(id+i))/N*TAU,r=Rr*e*(.62+.38*rnd(id*3+i)),g=70*w*t*t,x=bx+cos(a)*r,y=by+sin(a)*r+g,r0=r*lerp(.35,.80,t),x0=bx+cos(a)*r0,y0=by+sin(a)*r0+g*.7;vach(x0,y0,x,y,2.2*w*(1.2-t),col,fa*.75);dot(x,y,9*w*(1.2-t),col,fa*(.7+.3*sin(T*24+i*3)))}}
  // cánh mai và giấy vàng rơi
  st.ox=(W-1000*u)/2;st.oy=H-1000*u;st.u=u;flush();touch();st.artB=0;petals(st.low?18:40,.95*p,{v:1.2,blur:1.2});motes(st.low?16:36,[(-W/u+1000)/2,0,W/u,1000],hex('#FFD890'),.7*p,{r:3.4,d:1});
};
