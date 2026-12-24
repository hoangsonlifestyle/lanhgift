/* ================= Sân khấu: lô hình, đèn, máy quay ================= */
let gl,cv,VAO,VAO2,ib,nIdx,PS,PF={},texN,texD,F=null,DIR='',big=true,dead=false;
const NF=36,MAX=900,buf=new Float32Array(NF*MAX);let n=0,nDraw=0;
const TX={};         // ảnh theo tên: {t:texture, w, h, ok}
const st={T:0,dt:16,W:1,H:1,dpr:1,ox:0,oy:0,u:1,cam:[0,0,0],ctr:[500,560],par:[0,0],scene:-1,clip:[0,0,0],
  amb:[.6,.6,.6],key:[.5,.5,.5],kd:[.55,.84],fog:[1,1,1],rim:[1,1,1],rd:[-.6,-.8],pl:[],exp:1,sc:[.30,.16,.12],sa:.30,sp:null,mob:false,low:false,ga:1,gr:[0,1]};

function sh(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s}
function prog(vs,fs){const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,vs),b=sh(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
  return {p,a,b,l:{},done:false}}
function ready(o){if(o.done)return true;if(!gl.getProgramParameter(o.p,gl.LINK_STATUS)){const e=(gl.getShaderInfoLog(o.a)||'')+(gl.getShaderInfoLog(o.b)||'')+(gl.getProgramInfoLog(o.p)||'');throw new Error('phim: '+e)}o.done=true;return true}
const U_=(o,k)=>k in o.l?o.l[k]:(o.l[k]=gl.getUniformLocation(o.p,k));
let cur=null,kpc=null;
// máy đang dịch shader ở luồng khác thì đợi xong mới dùng, chữ đang chạy không bị khựng
const xong=o=>!!o&&(o.done||!kpc||gl.getProgramParameter(o.p,kpc.COMPLETION_STATUS_KHR));
function use(o){ready(o);if(cur!==o){gl.useProgram(o.p);cur=o}return o}

function mkTex(w,h,data,rep,mip){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return t}

// nhiễu mây lặp được: 4 kênh khác nhau
function noiseTex(){
  const S=128,out=new Uint8Array(S*S*4),g=[];
  for(let c=0;c<4;c++){const acc=new Float32Array(S*S);let amp=1,tot=0;for(const o of [4,8,16,32]){for(let y=0;y<S;y++){const fy=y/S*o,y0=fy|0,ty=ss(fy-y0);for(let x=0;x<S;x++){const fx=x/S*o,x0=fx|0,tx=ss(fx-x0),h=(a,b)=>rnd(((b%o)*o+(a%o))*7+c*977+o*61);acc[y*S+x]+=amp*lerp(lerp(h(x0,y0),h(x0+1,y0),tx),lerp(h(x0,y0+1),h(x0+1,y0+1),tx),ty)}}tot+=amp;amp*=.55}
    let mn=9,mx=-9;for(const v of acc){if(v<mn)mn=v;if(v>mx)mx=v}for(let i=0;i<acc.length;i++)out[i*4+c]=(acc[i]-mn)/(mx-mn)*255}
  return mkTex(S,S,out,true,true)}
// thớ giấy dó: sợi cong li ti + hạt mịn. R,G: mặt nghiêng, B: đậm nhạt
function fibreTex(){
  const S=512,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#808080';x.fillRect(0,0,S,S);x.lineCap='round';let k=0;
  const strand=(L,w,a)=>{const px=rnd(k++)*S,py=rnd(k++)*S,an=rnd(k++)*TAU,b=(rnd(k++)-.5)*L*.9,b2=(rnd(k++)-.5)*L*.7,v=rnd(k++)>.42?255:20;x.strokeStyle='rgba('+v+','+v+','+v+','+a+')';x.lineWidth=w;
    for(const ox of [0,px>S/2?-S:S])for(const oy of [0,py>S/2?-S:S]){x.save();x.translate(px+ox,py+oy);x.rotate(an);x.beginPath();x.moveTo(-L/2,0);x.bezierCurveTo(-L/6,b,L/6,b2,L/2,b2*.3);x.stroke();x.restore()}};
  for(let i=0;i<1500;i++)strand(10+rnd(k++)*34,.7+rnd(k++)*.8,.10+rnd(k++)*.16);
  for(let i=0;i<110;i++)strand(34+rnd(k++)*60,1.1+rnd(k++)*1.1,.20+rnd(k++)*.24);
  const im=x.getImageData(0,0,S,S).data,h=new Float32Array(S*S),o=new Uint8Array(S*S*4);
  for(let i=0;i<S*S;i++)h[i]=im[i*4]/255+(rnd(i*3+((i/S)|0)*17)-.5)*.13;
  for(let y=0;y<S;y++)for(let X_=0;X_<S;X_++){const i=y*S+X_,r=y*S+(X_+1)%S,l=y*S+(X_+S-1)%S,d=((y+1)%S)*S+X_,u=((y+S-1)%S)*S+X_;
    o[i*4]=clamp(.5+(h[r]-h[l])*.62)*255;o[i*4+1]=clamp(.5+(h[d]-h[u])*.62)*255;o[i*4+2]=clamp(.5+(h[i]-.5)*.9)*255;o[i*4+3]=255}
  return mkTex(S,S,o,true,true)}

function initGL(canvas){
  cv=canvas;gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',premultipliedAlpha:true,preserveDrawingBuffer:!!window.__phimKeep});
  if(!gl)return false;
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  PS=prog(VS_S,FS_S);
  // lưới 8x8 để uốn được lá, cành, vải
  const Q=8,v=[],ix=[];for(let y=0;y<=Q;y++)for(let x=0;x<=Q;x++)v.push(x/Q,y/Q);for(let y=0;y<Q;y++)for(let x=0;x<Q;x++){const a=y*(Q+1)+x;ix.push(a,a+1,a+Q+1,a+1,a+Q+2,a+Q+1)}nIdx=ix.length;
  const vb=gl.createBuffer(),eb=gl.createBuffer();ib=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  VAO=gl.createVertexArray();gl.bindVertexArray(VAO);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,eb);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
  for(let i=0;i<8;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,NF*4,i*16);gl.vertexAttribDivisor(i+1,1)}
  VAO2=gl.createVertexArray();gl.bindVertexArray(VAO2);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,eb);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindVertexArray(null);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  kpc=gl.getExtension('KHR_parallel_shader_compile');warm(['paper','glow','trong']);texN=noiseTex();texD=fibreTex();return true}

/* ---------- nạp ảnh ---------- */
const q_=[],treo=[];let loading=0;
// ảnh của cảnh sau tải ngay, nhưng chỉ đẩy vào bộ nhớ hình khi đoạn mở màn đã chạy xong, để mây và mai vào thật mượt
const xep=f=>{dangVao()?treo.push(f):f()};
function pump(){while(loading<3&&q_.length){const [nm,o]=q_.shift();loading++;const im=new Image();im.decoding='async';im.onload=()=>{const fin=()=>{try{
      if(!dead&&gl&&!gl.isContextLost()){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const r=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,r);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,r);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
        o.t=t;o.w=im.naturalWidth;o.h=im.naturalHeight;o.ok=true}}catch(e){o.bad=true}
      loading--;pump();if(o.cb)o.cb()};const f=()=>xep(fin);im.decode?im.decode().then(f,f):f()};
    im.onerror=()=>{o.bad=true;loading--;pump()};im.src=DIR+nm}}
// mặt trống đồng: dựng thẳng từ hình vector có sẵn trong trang (khỏi tải ảnh), không được thì mới dùng tệp dự phòng
function napTrong(o,duPhong){
  const S=big?2048:1200,cu=()=>{const im=new Image();im.onload=()=>gan(im,1);im.onerror=()=>{o.bad=true};im.src=DIR+duPhong};
  const gan=(im,lan)=>{try{if(dead||!gl||gl.isContextLost())return;const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,S,S);x.drawImage(im,0,0,S,S);
      const p=x.getImageData(S/2,S/2,1,1).data,q=x.getImageData(S*.62|0,0,4,S*.1|0).data;let m=0;for(let i=0;i<q.length;i+=4)m=max(m,q[i]);if(p[0]<200||m<90){if(!lan)cu();else o.bad=true;return}
      const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
      o.t=t;o.w=o.h=S;o.ok=true}catch(e){if(!lan)cu();else o.bad=true}};
  const d=document.getElementById('td-defs'),g=document.getElementById('trongdong');if(!d||!g){cu();return}
  const s=('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+S+'" height="'+S+'" viewBox="-482 -482 964 964"><defs>'+d.outerHTML+'</defs>'+g.outerHTML+'</svg>').replace(/#F2C25A/gi,'#fff');
  const im=new Image();im.onload=()=>gan(im,0);im.onerror=cu;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}
function need(nm,rep){let o=TX[nm];if(!o){o=TX[nm]={ok:false,rep:!!rep};q_.push([nm,o]);pump()}return o}
function drop(nm){const o=TX[nm];if(o&&o.ok){gl.deleteTexture(o.t);delete TX[nm]}}

/* ---------- gửi các biến chung cho shader ---------- */
let stamp=0;
function common(o,lights){
  if(o.k===stamp)return;o.k=stamp;const u=k=>U_(o,k);
  gl.uniform4f(u('uCam'),st.cam[0],st.cam[1],st.cam[2],0);gl.uniform4f(u('uPar'),st.par[0],st.par[1],st.par[2]||0,0);gl.uniform4f(u('uView'),st.ox,st.oy,st.u,0);gl.uniform2f(u('uRes'),st.W,st.H);gl.uniform2f(u('uCtr'),st.ctr[0],st.ctr[1]);gl.uniform1f(u('uT'),st.T);
  gl.uniform3fv(u('uAmb'),st.amb);gl.uniform3fv(u('uKey'),st.key);gl.uniform3fv(u('uFog'),st.fog);gl.uniform3fv(u('uRim'),st.rim);gl.uniform2fv(u('uKd'),st.kd);gl.uniform2fv(u('uRd'),st.rd);gl.uniform1f(u('uExp'),st.exp);gl.uniform2f(u('uGr'),st.gr[0],st.gr[1]);
  const np=min(4,st.pl.length);gl.uniform1i(u('uNp'),np);if(np){const a=new Float32Array(16),b=new Float32Array(12);for(let i=0;i<np;i++){const p=st.pl[i];a.set(p.slice(0,4),i*4);b.set(p.slice(4,7),i*3)}gl.uniform4fv(u('uPl'),a);gl.uniform3fv(u('uPc'),b)}
  gl.uniform4f(u('uClip'),st.clip[0]*st.dpr,(st.H-st.clip[1])*st.dpr,st.clip[2]*st.dpr,0);gl.uniform1f(u('uDs'),1/290);
}
const touch=()=>{stamp++};
// đổi đèn/máy quay thì phải vẽ xong lô đang chờ
function set(o){flush();Object.assign(st,o);touch()}

/* ---------- lô hình ---------- */
let atA=null,atB=null;
function flush(){
  if(!n)return;const o=use(PS);common(o);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atA&&atA.ok?atA.t:texN);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atB&&atB.ok?atB.t:texN);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texD);
  gl.uniform1i(U_(o,'uA'),0);gl.uniform1i(U_(o,'uB'),1);gl.uniform1i(U_(o,'uD'),2);gl.uniform4f(U_(o,'uAt'),atA&&atA.ok?atA.w:1,atA&&atA.ok?atA.h:1,atB&&atB.ok?atB.w:1,atB&&atB.ok?atB.h:1);
  gl.bindVertexArray(VAO);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf,0,n*NF);gl.drawElementsInstanced(gl.TRIANGLES,nIdx,gl.UNSIGNED_SHORT,0,n);nDraw++;n=0}
const W3=[1,1,1];
let iso=0;
function put(M,rc,ur,at,d,b,k,a,co,e,rim,det,fog,add,w0,w1,w2,w3){
  a*=st.ga;if(a<=.002)return;if(n>=MAX)flush();const o=n*NF;buf[o]=M[0];buf[o+1]=M[1];buf[o+2]=M[2];buf[o+3]=M[3];buf[o+4]=M[4];buf[o+5]=M[5];buf[o+6]=at;buf[o+7]=(iso=(iso+1)%97);
  buf[o+8]=rc[0];buf[o+9]=rc[1];buf[o+10]=rc[2];buf[o+11]=rc[3];buf[o+12]=ur[0];buf[o+13]=ur[1];buf[o+14]=ur[2];buf[o+15]=ur[3];
  buf[o+16]=d;buf[o+17]=b;buf[o+18]=k;buf[o+19]=a;buf[o+20]=co[0];buf[o+21]=co[1];buf[o+22]=co[2];buf[o+23]=e;buf[o+24]=rim;buf[o+25]=det;buf[o+26]=fog;buf[o+27]=add;buf[o+28]=w0;buf[o+29]=w1;buf[o+30]=w2;buf[o+31]=w3;n++}
/* đặt một hình. o: d độ sâu, b mờ (đơn vị cảnh), a mờ đục, c màu nhân, e tự sáng, r viền ngược sáng, t thớ giấy, f sương, w gió [biên độ, pha, y tựa, rung], g khoảng cách tới lớp sau (đổ bóng), gs bóng trên sàn [y, k, nghiêng, đậm, mềm] */
const O0={};
function spr(nm,M=M1,o=O0){
  const f=F[nm];if(!f)return;const d=o.d===undefined?1:o.d,a=o.a===undefined?1:o.a;if(a<=.002)return;
  let b=o.b===undefined?st.focus?st.focus(d):0:o.b;const w=o.w,w0=w?w[0]:0,w1=w?w[1]:0,w2=w?w[2]:0,w3=w?(w[3]||0):0,at=f[0]===0?0:1;
  if(o.gs){const g=o.gs,G_=[1,0,-g[2],-g[1],g[2]*g[0],g[0]*(1+g[1])];put(mm(G_,M),f[1],f[2],at,d,g[4]||3,1,a*(g[3]||.3),o.gc||st.sc,0,0,0,0,0,w0,w1,w2,w3)}
  if(o.g){const g=o.g,sa=(o.sa===undefined?st.sa:o.sa)*a*.62;let S;if(st.sp){const p=st.sp,k=1+g*.6/p[2],x=p[0]*(1-k),y=p[1]*(1-k);S=[k*M[0],k*M[1],k*M[2],k*M[3],k*M[4]+x,k*M[5]+y]}else S=[M[0],M[1],M[2],M[3],M[4]+st.kd[0]*g*.62,M[5]+st.kd[1]*g*.62];
    put(S,f[1],f[2],at,d,b+max(3.2,g*.78),1,sa,st.sc,0,0,0,0,0,w0,w1,w2,w3)}   // chỉ một lớp bóng rất mềm, sát vật
  put(M,f[1],f[2],at,d,b,0,a,o.c||W3,o.e||0,o.r===undefined?0:o.r,o.t===undefined?1:o.t,o.f||0,0,w0,w1,w2,w3)}
// chấm sáng / bụi / sao. k: 2 mềm, 3 sao bốn cánh, 4 bokeh
const UR0=[0,0,1,1];
const dot=(x,y,r,c,a,o=O0)=>put([o.rx||1,0,0,o.ry||1,x,y],[-r,-r,2*r,2*r],UR0,0,o.d===undefined?1:o.d,0,o.k||2,a,c,0,0,0,0,o.add===undefined?1:o.add,0,0,0,0);
const star=(x,y,r,rot,c,a,d=1)=>put(X(x,y,rot),[-r,-r,2*r,2*r],UR0,0,d,0,3,a,c,0,0,0,0,.35,0,0,0,0);

/* ---------- vẽ hiệu ứng khung chữ nhật ---------- */
const P8=new Float32Array(32);
function fx(nm,R,P,o=O0){
  if(o.phu&&st.tiny)return;flush();let p=PF[nm];if(!p)p=PF[nm]=prog(VS_F,FXH+FXS[nm]);use(p);common(p);const u=k=>U_(p,k),M=o.M||M1;
  gl.uniform4f(u('uR'),R[0],R[1],R[2],R[3]);gl.uniform1f(u('uDp'),o.d===undefined?1:o.d);gl.uniform4f(u('uM0'),M[0],M[1],M[2],M[3]);gl.uniform2f(u('uM1'),M[4],M[5]);gl.uniform1f(u('uA0'),(o.a===undefined?1:o.a)*st.ga);
  P8.fill(0);for(let i=0;i<P.length;i++){const q=P[i];for(let j=0;j<q.length;j++)P8[i*4+j]=q[j]}const l=u('uP')||u('uP[0]');if(l)gl.uniform4fv(l,P8);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.tx&&o.tx.ok?o.tx.t:texN);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texN);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texD);
  const a=u('uTx'),b=u('uN'),c=u('uD');if(a)gl.uniform1i(a,0);if(b)gl.uniform1i(b,1);if(c)gl.uniform1i(c,2);if(o.L)gl.uniform4fv(u('uL'),o.L);
  gl.bindVertexArray(VAO2);gl.drawElements(gl.TRIANGLES,nIdx,gl.UNSIGNED_SHORT,0);nDraw++}
const warm=l=>l.forEach(k=>{if(!PF[k])PF[k]=prog(VS_F,FXH+FXS[k])});

/* ---------- khung cắt (cửa sổ chuyển cảnh), toạ độ điểm ảnh CSS ---------- */
function win(x0,y0,x1,y1){flush();x0=max(0,x0);y0=max(0,y0);x1=max(x0,min(st.W,x1));y1=max(y0,min(st.H,y1));const k=st.dpr;gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.round(x0*k),Math.round((st.H-y1)*k),max(0,Math.round((x1-x0)*k)),max(0,Math.round((y1-y0)*k)))}
// toạ độ cảnh -> điểm ảnh CSS, đúng như shader
function scr(x,y,d=1){const s=1/max(.05,1-st.cam[2]*d-(st.par[2]||0)*(d-1));const px=st.ctr[0]+(x-st.ctr[0])*s+st.cam[0]*d*s+st.par[0]*(d-1)*s,py=st.ctr[1]+(y-st.ctr[1])*s+st.cam[1]*d*s+st.par[1]*(d-1)*s;return [st.ox+px*st.u,st.oy+py*st.u,s*st.u]}
// khung nhìn thấy tính theo toạ độ cảnh ở độ sâu d (chừa lề)
function vis(d=1,m=40){const s=1/max(.05,1-st.cam[2]*d-(st.par[2]||0)*(d-1)),inv=(px,c,o,cm,pr)=>((px-o)/st.u-c-(cm*d+pr*(d-1))*s)/s+c;return [inv(0,st.ctr[0],st.ox,st.cam[0],st.par[0])-m,inv(0,st.ctr[1],st.oy,st.cam[1],st.par[1])-m,inv(st.W,st.ctr[0],st.ox,st.cam[0],st.par[0])+m,inv(st.artB||st.H,st.ctr[1],st.oy,st.cam[1],st.par[1])+m]}
