/* ---------- phần Đặt quà: giỏ quà trên bệ sơn mài, trống đồng ép kim sau lưng, dê Mùi chúc Tết ---------- */
const NEEDQ=['c0','c7','trong'];let CT=null;
function veDatQua(){
  const T=st.T,W=st.W,H=st.H,low=st.low,sr=CT.s.getBoundingClientRect(),r=CT.art.getBoundingClientRect(),u=r.width/600,ox=r.left-sr.left,oy=r.top-sr.top;
  const top=max(0,-sr.top-90),bot=min(H,innerHeight-sr.top+90);if(bot<=top)return;
  n=0;nDraw=0;cur=null;touch();gl.disable(gl.SCISSOR_TEST);gl.clearColor(.71,.157,.11,1);gl.clear(gl.COLOR_BUFFER_BIT);atA=TX.c0;atB=TX.c7;st.scene=8;st.ga=1;st.artB=0;st.focus=null;st.sp=null;st.clip=[0,0,0];
  win(0,top,W,bot);WN=[0,top,W,bot];
  const cx=ox+320*u,cy=oy+288*u,R=318*u,f=1+.03*n1(T*3),L=[cx+190*u*sin(T*.24-1.2),cy-120*u*cos(T*.31),190*u,330*u];
  nenTrong(cx,cy,R,-T*.5,L,f,{g:.94});
  const gb=gust(1),S={ox,oy,u,cam:[0,0,0],par:[0,0,0],ctr:[300,300]};
  set({...S,amb:[.36,.265,.27],key:[.34,.255,.21],kd:[-.40,.92],rd:[.62,-.4],rim:hex('#FFC27A',1.2),fog:hex('#6E140D'),sc:[.08,.01,.0],sa:.52,exp:1.05,pl:[[330,330,210,330,.80*f,.56*f,.27*f],[130,60,170,300,.95,.42,.20],[170,470,230,260,.42,.33,.24]]});
  dot(330,330,330,hex('#FFB04E'),.20*f);fx('rays',[-ox/u-20,-oy/u-20,W/u+40,H/u+40],[[330,330,2.0,520],[.48,.80,0,0],hex('#FFC06A').concat(.32),[-1.2,-.9,0,-1]]);
  // mây, đèn lồng
  spr('ma',X(40+8*sin(T*.16),250+4*sin(T*.23),0,.9),{g:24,r:.9});spr('mb',X(560+10*sin(T*.13+2),330+4*sin(T*.2+1),0,.55),{g:20,r:.8,c:[.86,.76,.72]});
  {const a=2.6*sin(T*.85);spr('dl',X(120,-92,a,.86),{g:34,e:.40,c:[1.2,1.02,.95],r:.6});dot(120-a*1.7,2,170,hex('#FF6A35'),.32)}
  // cành mai từ góc phải
  const N7=mm(X(0,0,.6*gb*sin(T*.7),1,1,680,-24),[-.66,0,0,.66,574,-52]);spr('nm7',N7,{g:24,r:.8});NU7.forEach(([x,y],i)=>spr('mn',mm(N7,X(x,y,-40+i*28,1)),{g:8}));
  BL7.forEach(([x,y,s],i)=>spr('m'+(i%3+1),mm(N7,X(x,y,3*sin(T*1.1+i)+i*31,s*.92)),{g:16,r:.9}));
  // bệ sơn mài, bánh chưng, quất, giỏ quà
  shade(300,560,330,22,.8);spr('be7',X(300,520),{g:14,r:.6,t:.5});
  shade(480,524,60,8,.7);shade(552,520,40,7,.6);spr('bc7',X(494,522,0,1.02),{g:10,r:.9});spr('bc7',X(554,512,0,.86),{g:10,r:.9});
  shade(330,526,150,13,.85);gioQua(X(330,520,.35*sin(T*.8),.98,.98,0,0),{g:18,r:1,t:.7});spr('the',mm(X(330,520,.35*sin(T*.8),.98),X(0,0,2.2*sin(T*1.4),1,1,-73,-263)),{g:8,r:.8});
  [['q1',190,538,.92],['q2',222,544,.98],['q3',454,546,.95]].forEach(([k,x,y,s])=>{shade(x,y+12,17,4,.7);spr(k,X(x,y,x*.4,s),{g:5,r:.8,t:.3})});
  if(CT.foc)dot(112,486,120,hex('#FFD24A'),.7);
  goat(8,110,534,1.45);
  // hương bay, cánh mai, bụi vàng
  fx('steam',[210,40,250,300],[[1,.84,.52,.40],[.5,.16,.40,.40],[1,.72,.30,.35]],{a:.8});
  petals(low?14:30,.95,{r:.8,s:1.15});motes(low?14:30,[-ox/u,0,W/u,620],hex('#FFD890'),.6,{r:3,d:1});flush();
  set({ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],pl:[]});fx('film',[0,0,W,H],[[cx*.86,cy,W*.72,max(H*.62,W*.5)],[.6,2.0,.26,0],[.036,max(1,st.dpr*.9),24,0],[.10,.02,.01,0]]);gl.disable(gl.SCISSOR_TEST)}
function ctaLoop(t){
  CT.raf=0;if(!CT.on)return;if(dead||PH.live||!CT.vis){ctaTat();return}
  const dt=min(200,max(1,t-(CT.last||t-16)));CT.last=t;if(!manual)st.T+=min(dt,50)/1000;
  if(NEEDQ.every(k=>tex(k).ok)){
    if(cv.parentNode!==CT.s){cv.style.transition='none';cv.style.opacity='0';CT.s.insertBefore(cv,CT.s.firstChild);CT.t0=t}
    try{size(CT.s);veDatQua()}catch(e){dead=true;ctaTat();return}
    if(!CT.show){CT.show=1;void cv.offsetWidth;cv.style.transition='opacity .6s ease-out';cv.style.opacity='1';CT.s.classList.add('co-phim')}
    if(!manual&&t-CT.t0>900)pace(dt)}
  CT.raf=requestAnimationFrame(ctaLoop)}
function ctaBat(){if(CT.on||dead||!PH.ready||PH.live)return;CT.on=true;CT.last=0;CT.raf=requestAnimationFrame(ctaLoop)}
function ctaTat(){if(!CT.on)return;CT.on=false;CT.show=0;if(CT.raf)cancelAnimationFrame(CT.raf);CT.raf=0;CT.s.classList.remove('co-phim');cv.style.transition='none';cv.style.opacity=PH.phase&&!dead?'1':'0';if(cv.parentNode!==stage)stage.insertBefore(cv,hitBox)}
function datQua(){const s=document.getElementById('dat-qua'),art=s&&s.querySelector('.cta__art');if(!s||!art||!window.IntersectionObserver)return;CT={s,art,on:false,vis:false,raf:0};
  const g=art.querySelector('.goat');if(g){const go=()=>{HOP[8]=st.T};g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go()});g.addEventListener('pointerenter',()=>{HOV.g8=1});g.addEventListener('pointerleave',()=>{HOV.g8=0});g.addEventListener('focus',()=>{CT.foc=g.matches(':focus-visible')});g.addEventListener('blur',()=>{CT.foc=false})}
  new IntersectionObserver(e=>{CT.vis=e[e.length-1].isIntersecting;CT.vis?ctaBat():ctaTat()},{rootMargin:'60px'}).observe(s);
  // đứng ở phần Đặt quà mà cuộn ngược lên hành trình thì trả canvas về chỗ cũ trước khi hành trình hiện ra
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&CT.on&&!CT.raf){CT.last=0;CT.raf=requestAnimationFrame(ctaLoop)}})}
