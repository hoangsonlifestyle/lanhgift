/* ---------- phần Đặt quà: giỏ quà trên bệ sơn mài, mặt trống Ngọc Lũ in nhũ sau lưng, dê Mùi chúc Tết ---------- */
const NEEDQ=['c0','c7','trong'];let CT=null;
function veDatQua(){
  const T=st.T,W=st.W,H=st.H,low=st.low,sr=CT.s.getBoundingClientRect(),r=CT.art.getBoundingClientRect(),u=r.width/600,ox=r.left-sr.left,oy=r.top-sr.top;
  let top=max(0,-sr.top-90),bot=min(H,innerHeight-sr.top+90);if(bot<=top){if(CT.ve)return;top=0;bot=H}CT.ve=1;   // vẽ sẵn một khung khi phần này còn ở dưới màn hình, cuộn tới là đã có hình
  n=0;nDraw=0;cur=null;touch();gl.disable(gl.SCISSOR_TEST);gl.clearColor(.71,.157,.11,1);gl.clear(gl.COLOR_BUFFER_BIT);atA=TX.c0;atB=TX.c7;st.scene=8;st.ga=1;st.artB=0;st.focus=null;st.sp=null;st.clip=[0,0,0];
  win(0,top,W,bot);WN=[0,top,W,bot];
  const cx=ox+320*u,cy=oy+288*u,R=318*u,f=1+.03*n1(T*3);
  nenTrong(cx,cy,R,-T*.5,{a0:.26,a1:.46,f:R*.75});
  const gb=gust(1),S={ox,oy,u,cam:[0,0,0],par:[0,0,0],ctr:[300,300]};
  set({...S,gr:GR[7],amb:[.84,.80,.775],key:[.17,.15,.125],kd:[-.40,.92],rd:[.62,-.4],rim:hex('#FFEBCC',1),fog:hex('#D9583F'),sc:[.44,.07,.04],sa:.34,exp:1,pl:[[330,330,260,420,.12*f,.09*f,.05*f]]});
  fx('glow',[-90,-90,840,840],[[1.6,0,0,0],[1,.66,.40,.85]],{a:.34});fx('rays',[-ox/u-20,-oy/u-20,W/u+40,H/u+40],[[330,330,3,560],[.30,.72,.3,0],[1,.88,.66,.12],[-1.2,-.9,0,-1]]);
  // mây, đèn lồng
  spr('ma',X(40+8*sin(T*.16),250+4*sin(T*.23),0,.9),{g:20,r:.4,t:.3});spr('mb',X(560+10*sin(T*.13+2),330+4*sin(T*.2+1),0,.55),{g:18,r:.4,t:.3,c:[1,.985,.96]});
  {const a=2.6*sin(T*.85);spr('dl',X(120,-92,a,.86),{g:24,e:.35,r:.3,t:.3});dot(120-a*1.7,2,180,hex('#FFB48C'),.16)}
  // cành mai từ góc phải
  const N7=mm(X(0,0,.6*gb*sin(T*.7),1,1,680,-24),[-.66,0,0,.66,574,-52]);spr('nm7',N7,{g:18,r:.4,t:.4});NU7.forEach(([x,y],i)=>spr('mn',mm(N7,X(x,y,-40+i*28,1)),{g:8}));
  BL7.forEach(([x,y,s],i)=>spr('m'+(i%3+1),mm(N7,X(x,y,3*sin(T*1.1+i)+i*31,s*.92)),{g:14,r:.4,t:.3}));
  // bệ sơn mài, bánh chưng, quất, giỏ quà
  shade(300,560,340,24,.6);spr('be7',X(300,520),{g:14,r:.3,t:.3});
  shade(480,524,60,8,.7);shade(552,520,40,7,.6);spr('bc7',X(494,522,0,1.02),{g:10,r:.4,t:.3});spr('bc7',X(554,512,0,.86),{g:10,r:.4,t:.3});
  shade(330,527,156,14,.6);gioQua(X(330,520,.35*sin(T*.8),.98,.98,0,0),{g:18,r:.5,t:.3});spr('the',mm(X(330,520,.35*sin(T*.8),.98),X(0,0,2.2*sin(T*1.4),1,1,-73,-263)),{g:8,r:.4,t:.3});
  [['q1',190,538,.92],['q2',222,544,.98],['q3',454,546,.95]].forEach(([k,x,y,s])=>{shade(x,y+12,17,4,.7);spr(k,X(x,y,x*.4,s),{g:5,r:.4,t:.3})});
  if(CT.foc)dot(112,486,120,hex('#FFE9A0'),.6);
  goat(8,110,534,1.45);
  // hương bay, cánh mai, bụi vàng
  fx('steam',[210,40,250,300],[[1,.95,.82,.34],[.5,.16,.40,.38],[1,.88,.64,.5]],{a:.8});
  petals(low?14:28,.95,{r:.4,s:1.15,blur:.6});motes(low?12:24,[-ox/u,0,W/u,620],hex('#FFF0CC'),.36,{r:3,d:1});flush();
  gl.disable(gl.SCISSOR_TEST)}
function ctaLoop(t){
  CT.raf=0;if(!CT.on)return;if(dead||PH.live||!CT.vis){ctaTat();return}
  const dt=min(200,max(1,t-(CT.last||t-16)));CT.last=t;if(!manual)st.T+=min(dt,50)/1000;
  if(NEEDQ.every(k=>tex(k).ok)){
    if(cv.parentNode!==CT.s){cv.style.transition='none';cv.style.opacity='0';CT.s.insertBefore(cv,CT.s.firstChild);CT.t0=t}
    try{size(CT.s);veDatQua()}catch(e){dead=true;ctaTat();return}
    if(!CT.show){CT.show=1;void cv.offsetWidth;cv.style.transition='opacity .6s ease-out';cv.style.opacity='1';CT.s.classList.add('co-phim');const b=document.querySelector('.bar');if(b&&b.style.getPropertyValue('--bar-bg').trim()===CT.s.dataset.bg)b.style.setProperty('--bar-bg',CT.s.dataset.phim)}
    if(!manual&&t-CT.t0>900)pace(dt)}
  CT.raf=requestAnimationFrame(ctaLoop)}
function ctaBat(){if(CT.on||dead||!PH.ready||PH.live)return;CT.on=true;CT.last=0;CT.raf=requestAnimationFrame(ctaLoop)}
function ctaTat(){if(!CT.on)return;CT.on=false;CT.show=CT.ve=0;if(CT.raf)cancelAnimationFrame(CT.raf);CT.raf=0;CT.s.classList.remove('co-phim');cv.style.transition='none';cv.style.opacity=PH.phase&&!dead?'1':'0';if(cv.parentNode!==stage)stage.insertBefore(cv,hitBox)}
function datQua(){const s=document.getElementById('dat-qua'),art=s&&s.querySelector('.cta__art');if(!s||!art||!window.IntersectionObserver)return;CT={s,art,on:false,vis:false,raf:0};
  const g=art.querySelector('.goat');if(g){const go=()=>{HOP[8]=st.T};g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go()});g.addEventListener('pointerenter',()=>{HOV.g8=1});g.addEventListener('pointerleave',()=>{HOV.g8=0});g.addEventListener('focus',()=>{CT.foc=g.matches(':focus-visible')});g.addEventListener('blur',()=>{CT.foc=false})}
  new IntersectionObserver(e=>{CT.vis=e[e.length-1].isIntersecting;CT.vis?ctaBat():ctaTat()},{rootMargin:'80% 0px'}).observe(s);
  // đứng ở phần Đặt quà mà cuộn ngược lên hành trình thì trả canvas về chỗ cũ trước khi hành trình hiện ra
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&CT.on&&!CT.raf){CT.last=0;CT.raf=requestAnimationFrame(ctaLoop)}})}
