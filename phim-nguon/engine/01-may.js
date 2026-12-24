/* Phim giấy Mùi Lành: máy dựng hình.
   Mỗi cảnh là một sân khấu giấy nhiều lớp, có đèn, bóng đổ, độ sâu trường ảnh. Cùng kịch bản cuộn với bản SVG. */
const TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>clamp((t-a)/(b-a));
const lin=t=>t,eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>1-Math.pow(1-t,3),ei=t=>t*t*t,ss=t=>t*t*(3-2*t);
const back=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
function K(t){const a=arguments;let p=a[1];if(t<=p[0])return p[1];for(let i=2;i<a.length;i++){const q=a[i];if(t<=q[0])return p[1]+(q[1]-p[1])*(q[2]||lin)((t-p[0])/(q[0]-p[0]));p=q}return p[1]}
const RND=(()=>{const r=new Float32Array(4096);let s=20270206;for(let i=0;i<4096;i++){s=(s*1664525+1013904223)>>>0;r[i]=s/4294967296}return r})();
const rnd=i=>RND[((i|0)%4096+4096)%4096];
// nhiễu 1 chiều mượt, dùng cho lửa, gió, tay máy
const n1=(x,s=0)=>{const i=Math.floor(x),f=x-i;return lerp(rnd(i+s*131),rnd(i+1+s*131),ss(f))*2-1};
const hex=(h,g=1)=>{const n=parseInt(h.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255].map(v=>v*v*g)};

/* ---------- ma trận 2 chiều [a,b,c,d,e,f] ---------- */
const M1=[1,0,0,1,0,0];
const mm=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
// dịch, xoay (độ), co giãn quanh điểm tựa, giống hàm tf của kịch bản gốc
const X=(x=0,y=0,r=0,sx=1,sy=sx,px=0,py=0)=>{const a=r*PI/180,c=cos(a),s=sin(a),A=c*sx,B=s*sx,C=-s*sy,D=c*sy;return [A,B,C,D,x+px-A*px-C*py,y+py-B*px-D*py]};
const ap=(M,x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]];

/* ---------- shader ---------- */
const HEAD='#version 300 es\nprecision highp float;precision highp int;\n';
const CAM=`uniform vec4 uCam;uniform vec4 uPar;uniform vec4 uView;uniform vec2 uRes;uniform vec2 uCtr;uniform float uT;
vec2 cam(vec2 w,float d){float s=1./max(.05,1.-uCam.z*d-uPar.z*(d-1.));vec2 p=uCtr+(w-uCtr)*s+uCam.xy*d*s+uPar.xy*(d-1.)*s;return p;}
vec2 toPx(vec2 p){return uView.xy+p*uView.z;}
vec4 toClip(vec2 px){return vec4(px.x/uRes.x*2.-1.,1.-px.y/uRes.y*2.,0.,1.);}
`;
const VS_S=HEAD+CAM+`layout(location=0) in vec2 q;layout(location=1) in vec4 a0;layout(location=2) in vec4 a1;layout(location=3) in vec4 rc;layout(location=4) in vec4 ur;layout(location=5) in vec4 pa;layout(location=6) in vec4 co;layout(location=7) in vec4 mi;layout(location=8) in vec4 ex;
out vec2 vUv;out vec2 vP;out vec2 vW;flat out vec4 vR;flat out vec4 vPa;flat out vec4 vCo;flat out vec4 vMi;flat out vec4 vEx;flat out vec2 vTx;out vec2 vQ;
uniform vec4 uAt;
void main(){float e=pa.y*1.5;vec2 p=mix(rc.xy-e,rc.xy+rc.zw+e,q);vec2 uvw=(p-rc.xy)/rc.zw;vP=p;vQ=uvw*2.-1.;
 // gió: ex.x biên độ, ex.y pha, ex.z điểm tựa y, ex.w rung lá
 if(ex.x!=0.||ex.w!=0.){float k=(ex.z-p.y)/rc.w;float g=sin(uT*1.15+ex.y)+.45*sin(uT*2.63+ex.y*1.7+p.y*.012)+.2*sin(uT*4.7+ex.y*2.3);p.x+=ex.x*g*sign(k)*pow(abs(k),1.55);p.y+=abs(ex.x)*.12*g*k*k;p+=ex.w*vec2(sin(uT*5.3+p.x*.09+p.y*.05+ex.y),cos(uT*4.6+p.x*.06-p.y*.08+ex.y*1.3));}
 vec2 w=vec2(a0.x*p.x+a0.z*p.y+a1.x,a0.y*p.x+a0.w*p.y+a1.y);vW=w;
 vec2 at=a1.z<.5?uAt.xy:uAt.zw;vec2 u0=ur.xy,u1=ur.zw;vUv=mix(u0,u1,uvw);vec2 pd=vec2(9.)/at;vR=vec4(min(u0,u1)-pd,max(u0,u1)+pd);vTx=(u1-u0)/rc.zw;
 vPa=pa;vCo=co;vMi=mi;vEx=vec4(a1.z,a1.w,at);
 gl_Position=toClip(toPx(cam(w,pa.x)));}`;
const LIGHT=`uniform vec3 uAmb,uKey,uFog,uRim;uniform vec2 uKd,uRd;uniform vec4 uPl[4];uniform vec3 uPc[4];uniform int uNp;uniform vec4 uClip;uniform float uExp;
vec3 lit(vec2 w,vec2 n,float d){vec3 L=uAmb+uKey*max(0.,1.-dot(n,uKd)*1.25);
 for(int i=0;i<uNp;i++){vec3 v=vec3(uPl[i].xy-w,uPl[i].z);float q=dot(v,v),r=uPl[i].w*uPl[i].w;float a=r/(r+q);v*=inversesqrt(q);L+=uPc[i]*a*a*max(0.,v.z*.7+.3+dot(n,v.xy)*1.1);}return L;}
vec3 tone(vec3 c){c*=uExp;return mix(c,.68+.32*(1.-exp(-(c-.68)/.32)),step(.68,c));}
float clipA(){if(uClip.z==0.)return 1.;float d=distance(gl_FragCoord.xy,uClip.xy);return uClip.z>0.?clamp(uClip.z-d+.5,0.,1.):clamp(d+uClip.z+.5,0.,1.);}
`;
const FS_S=HEAD+LIGHT+`uniform sampler2D uA,uB,uD;uniform float uDs;
in vec2 vUv;in vec2 vP;in vec2 vW;flat in vec4 vR;flat in vec4 vPa;flat in vec4 vCo;flat in vec4 vMi;flat in vec4 vEx;flat in vec2 vTx;in vec2 vQ;out vec4 o;
vec4 S(vec2 uv,float l){uv=clamp(uv,vR.xy,vR.zw);return vEx.x<.5?textureLod(uA,uv,l):textureLod(uB,uv,l);}
const vec2 V[7]=vec2[7](vec2(.0,.52),vec2(.45,.25),vec2(.45,-.27),vec2(0.,-.95),vec2(-.82,-.42),vec2(-.80,.48),vec2(.88,.05));
vec4 blurS(vec2 uv,float r,float al){float px=r*abs(vTx.x)*vEx.z;if(px<.75)return S(uv,al);float l=max(al,log2(max(1.,px*.62)));vec4 c=S(uv,l);for(int i=0;i<7;i++)c+=S(uv+V[i]*r*vTx,l);return c*.125;}
void main(){float cl=clipA();if(cl<=0.)discard;float k=vPa.z;
 if(k>1.5){ // chấm sáng, hạt bụi, ngôi sao: không cần ảnh
  float r=length(vQ);float f;if(k<2.5)f=exp(-r*r*4.2)-.015;else if(k<3.5){vec2 a=abs(vQ);f=clamp(1.-pow(pow(a.x,.55)+pow(a.y,.55),1.8),0.,1.);f=pow(f,.8)*1.4;}else if(k<4.5)f=smoothstep(1.,.86,r)*(.62+.38*smoothstep(.5,.95,r));else f=smoothstep(1.,.55,abs(vQ.y));
  f=clamp(f,0.,1.)*vPa.w*cl;o=vec4(vCo.rgb*f,f*(1.-vMi.w));return;}
 vec2 ts=vEx.zw;vec2 dx=dFdx(vUv)*ts,dy=dFdy(vUv)*ts;float al=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))-.25);
 vec4 c=blurS(vUv,vPa.y,al);
 if(k>.5){float a=c.a*vPa.w*cl;o=vec4(vCo.rgb*a,a);return;}
 if(c.a<.004)discard;
 vec3 alb=c.rgb/c.a;alb*=alb;
 float det=vMi.y/(1.+vPa.y*.7);vec4 t=texture(uD,(vP+vEx.y*37.)*uDs);vec2 n=(t.rg-.5)*2.*det;
 vec3 L=lit(vW,n,vPa.x);alb*=1.+(t.b-.5)*.34*det;float e=vCo.a;
 vec3 col=alb*vCo.rgb*mix(L,vec3(1.),e);
 if(vMi.x>0.){vec2 r=uRd*vTx;float q=S(vUv+r*3.2,max(al,1.)).a*.6+S(vUv+r*8.,max(al,2.)).a*.4;col+=uRim*vMi.x*max(0.,c.a-q)*(.12+alb*1.5);}
 col=mix(col,uFog,vMi.z);
 o=vec4(sqrt(max(tone(col),0.)),1.)*c.a*vPa.w*cl;}`;

/* Phông, sương, tia nắng, khói, lửa... : mỗi thứ một đoạn shader nhỏ, vẽ trên một khung chữ nhật */
const VS_F=HEAD+CAM+`layout(location=0) in vec2 q;uniform vec4 uR;uniform float uDp;uniform vec4 uM0;uniform vec2 uM1;out vec2 v;out vec2 vW;out vec2 vPx;
void main(){v=q;vec2 p=uR.xy+q*uR.zw;vec2 w=vec2(uM0.x*p.x+uM0.z*p.y+uM1.x,uM0.y*p.x+uM0.w*p.y+uM1.y);vW=w;vec2 s=toPx(cam(w,uDp));vPx=s;gl_Position=toClip(s);}`;
const FXH=HEAD+LIGHT+`uniform sampler2D uN,uD,uTx,uTy;uniform float uT,uA0,uDs;uniform vec4 uP[8];uniform vec2 uRes;uniform vec4 uR;in vec2 v;in vec2 vW;in vec2 vPx;out vec4 o;
#define N(p) texture(uN,p)
`;
const FXS={
// phông trời: 3 nấc màu + quầng nắng
sky:`void main(){float y=v.y;vec3 c=mix(uP[0].rgb,uP[1].rgb,smoothstep(0.,uP[0].a,y));c=mix(c,uP[2].rgb,smoothstep(uP[0].a,uP[1].a,y));
 vec2 d=vW-uP[3].xy;float r=length(d);c+=uP[4].rgb*exp(-r/uP[3].z)+uP[5].rgb*exp(-r/uP[3].w);float n=N(vW*.00042+uT*.0012).r-.5;c*=1.+n*uP[2].a;vec4 t=texture(uD,vW*uDs*.8);c*=1.+(t.b-.5)*.035;o=vec4(sqrt(max(tone(c),0.)),1.)*uA0*clipA();}`,
// tia nắng toả từ mặt trời, có hơi nước trôi qua
rays:`void main(){vec2 d=vW-uP[0].xy;float r=length(d),a=atan(d.y,d.x);float k1=floor(uP[0].z*6.28318+.5)/6.28318,k2=floor(uP[0].z*16.9646+.5)/6.28318;float n=textureLod(uN,vec2(a*k1,uT*.006),0.).g*.6+textureLod(uN,vec2(a*k2+.3,-uT*.01),0.).b*.4;n=smoothstep(uP[1].x,uP[1].y,n);
 float f=smoothstep(uP[0].w*.10,uP[0].w*.30,r)*exp(-r/uP[0].w*1.6);float dust=.72+.56*N(vW*.0011+vec2(-uT*.006,uT*.004)).r;f*=n*dust*uP[2].a*uA0;f*=smoothstep(uP[3].x,uP[3].y,dot(normalize(d),uP[3].zw));o=vec4(uP[2].rgb*f,0.)*clipA();}`,
// sương mỏng nằm ngang giữa hai lớp giấy
haze:`void main(){float n=N(vW*vec2(.0007,.0021)+vec2(uT*.0045,0.)).r*.6+N(vW*vec2(.0016,.0042)+vec2(-uT*.007,uT*.001)).g*.4;float y=smoothstep(0.,uP[1].x,v.y)*smoothstep(1.,uP[1].y,v.y);float a=y*mix(1.,smoothstep(.22,.72,n)*1.5,uP[1].z)*uP[0].a*uA0*clipA();a=clamp(a,0.,1.);o=vec4(uP[0].rgb*a,a*uP[1].w);}`,
// luồng sáng từ cửa sổ, chụp đèn: hình thang mềm mép, bụi bay bên trong
beam:`void main(){float t=v.y;float w=mix(uP[0].x,uP[0].y,t),c=mix(uP[0].z,uP[0].w,t);float x=(v.x-c)/max(w,1e-3);float e=mix(uP[1].x,uP[1].y,t);float f=smoothstep(1.,1.-e,abs(x));f*=mix(1.,exp(-t*uP[1].z),.9)*smoothstep(0.,.04,t)*smoothstep(1.,.72,t);
 float n=N(vW*.0013+vec2(uT*.008,-uT*.005)).r*.65+N(vW*.0034+vec2(-uT*.012,uT*.004)).g*.5;f*=.45+n*1.05;if(uP[1].w>0.){float b=abs(fract(x*uP[1].w*.5+.5)-.5)*2.;f*=smoothstep(.10,.34,b);}
 f*=uP[2].a*uA0*clipA();o=vec4(uP[2].rgb*f,0.);}`,
// hơi nước bốc: cuộn theo nhiễu, sáng dần khi ngược đèn
steam:`void main(){vec2 p=(v-.5)*vec2(uR.z/uR.w,1.);float h=1.-v.y;float t=uT*uP[1].x;vec2 q=vec2(p.x,p.y+t*.32);vec2 wv=vec2(N(q*vec2(.42,.30)+t*.05).r,N(q*vec2(.38,.33)+vec2(.37,-t*.04)).g)-.5;
 float cx=(N(vec2(.13,v.y*.35+t*.16)).b-.5)*.55*h+wv.x*.42*h;float w=mix(uP[1].y,uP[1].z,pow(h,.8));float env=exp(-pow((p.x-cx)/w,2.)*2.2);
 float n=N(q*vec2(1.1,.62)+wv*.55).r*.62+N(q*vec2(2.3,1.25)+wv*.8+vec2(0.,t*.12)).g*.42;float a=env*smoothstep(uP[1].w,.86,n)*smoothstep(0.,.10,h)*pow(1.-h,1.15)*1.9;a=clamp(a*uP[0].a*uA0,0.,1.)*clipA();
 vec3 c=mix(uP[2].rgb,uP[0].rgb,smoothstep(0.,.55,h));o=vec4(c*a,a*uP[2].a);}`,
// lửa giấy: ba lớp giấy cam, vàng, trắng liếm theo nhiễu, mép cắt rõ
flame:`float fl(vec2 p,float s,float o1){float n=N(vec2(p.x*1.15*s+o1,p.y*.55*s+uT*.62)).r*.6+N(vec2(p.x*2.4*s-o1,p.y*1.1*s+uT*.95)).g*.4;return n;}
void main(){vec2 p=vec2((v.x-.5)*uR.z/uR.w,1.-v.y);float base=uP[0].x;float x=abs(p.x)/base;float h=p.y;x/=mix(.50,1.,smoothstep(-.02,.20,h));float env=(1.-x*x)*1.05-h*1.02;vec4 r=vec4(0.);
 float f0=env+(fl(p,1.,.0)-.5)*1.15*smoothstep(0.,.35,h+.1);float f1=env-.27+(fl(p,1.15,.37)-.5)*1.05*smoothstep(0.,.3,h+.1);float f2=env-.60+(fl(p,1.35,.71)-.5)*.9*smoothstep(0.,.3,h+.1);
 float e=fwidth(f0)*1.2+.012;float a0=smoothstep(-e,e,f0),a1=smoothstep(-e,e,f1),a2=smoothstep(-e,e,f2);
 vec3 c=uP[1].rgb;c=mix(c,uP[2].rgb,a1);c=mix(c,uP[3].rgb,a2);float sh=smoothstep(-.10,.02,f1)*(1.-a1)*.30+smoothstep(-.10,.02,f2)*(1.-a2)*a1*.16;c*=1.-sh;c*=1.+(smoothstep(.0,.05,f0)*(1.-smoothstep(.05,.11,f0)))*.5;
 float a=a0*smoothstep(0.,.05,h)*uA0*clipA();o=vec4(c*a,a*.92);}`,
// mặt mứt sánh trong nồi: gợn, ánh lửa, bọt
jam:`float H(vec2 s){return N(s*.42+vec2(uT*.011,uT*.007)).r*.62+N(s*.95-vec2(uT*.017,-uT*.012)).g*.38;}
void main(){vec2 p=v*2.-1.;float r=dot(p,p);if(r>1.)discard;vec2 s=vec2(p.x*1.05,p.y*.30);float t=uT;float h=H(s);const float e=.035;vec2 g=vec2(H(s+vec2(e,0.))-H(s-vec2(e,0.)),H(s+vec2(0.,e))-H(s-vec2(0.,e)))*uP[3].x;
 vec3 c=mix(uP[0].rgb,uP[1].rgb,smoothstep(.25,.78,h+g.y*.10));c*=mix(1.12,.40,pow(r,1.7));c+=uP[1].rgb*.35*exp(-dot(p-vec2(.05,.5),p-vec2(.05,.5))*3.);
 for(int i=0;i<9;i++){float fi=float(i),q0=t*(.20+.035*fi)+fi*.37,ph=fract(q0),id=floor(q0);vec2 bp=vec2(sin(fi*2.4+id*1.9)*.66,cos(fi*1.7+id*2.3)*.56);vec2 q=(p-bp)*vec2(1.,.62);float R=(.026+.030*fract(fi*.618))*(.5+.6*ph);float d=length(q)/R;float on=smoothstep(0.,.12,ph)*smoothstep(1.,.90,ph);float dome=smoothstep(1.,.75,d),ring=smoothstep(1.06,.9,d)*smoothstep(.62,.9,d);c=mix(c,uP[1].rgb*1.25,dome*.40*on);c+=uP[2].rgb*ring*.22*on;c+=uP[2].rgb*smoothstep(.42,.05,length(q/R-vec2(-.30,-.34)))*1.0*on;}
 float sp=smoothstep(.74,1.22,.5+g.x*1.7-g.y*3.0);c+=uP[2].rgb*sp*sp*.62;float fr=pow(max(0.,-p.y*.9+.1),2.);c+=uP[2].rgb*fr*.30*(.6+h);
 float rp=uP[3].y;if(rp>0.){float d=length(p*vec2(1.,.92)-vec2(0.,.12));for(int k=0;k<3;k++){float q=d-rp*(1.-.24*float(k));c+=uP[2].rgb*exp(-q*q*900.)*(1.-rp)*(.8-.22*float(k));c-=uP[0].rgb*exp(-(q-.05)*(q-.05)*700.)*(1.-rp)*.8;}}
 c=max(c,0.)*uP[3].z;float ed=smoothstep(1.,.965,r);o=vec4(sqrt(max(tone(c),0.)),1.)*ed*uA0*clipA();}`,
// bóng lá, bóng cửa chớp lay trên tường
gobo:`void main(){vec2 p=vW*uP[0].x+uP[0].yz;p+=vec2(sin(uT*.7+p.y*4.),cos(uT*.53+p.x*4.))*.010;float lf=texture(uTx,p).r;lf=smoothstep(.12,.95,lf);
 vec2 q=(vW-uP[2].xy);q.x-=q.y*uP[3].x;vec2 e=abs(q)/uP[2].zw;float win=smoothstep(1.,1.-uP[3].z,e.x)*smoothstep(1.,1.-uP[3].z,e.y);float bar=1.;if(uP[3].y>0.){float b=abs(fract(q.x/uP[2].z*.5*uP[3].y+.5)-.5)*2.;bar=smoothstep(.05,.05+uP[3].z*.8,b);float h=abs(q.y/uP[2].w);bar*=smoothstep(.03,.03+uP[3].z*.5,h);}
 float s=mix(1.,lf,uP[1].a)*mix(1.-uP[3].w,1.,win*mix(1.,bar,.85));s=mix(1.,s,uA0);float a=(1.-s)*clipA();o=vec4(uP[1].rgb*a,a);}`,
// bàn sơn mài: mặt bóng soi tường vàng, vệt cửa sổ, chỉ vàng
lacquer:`void main(){float y=uR.y+v.y*uR.w;float t=clamp((y-uP[0].x)/(uP[0].y-uP[0].x),0.,1.);float z=1./(.32+t);vec4 d=texture(uD,vec2(vW.x*z,y*2.)*uDs*.6);float n=N(vec2(vW.x*.0011*z,y*.004)).r-.5;vec3 c;
 if(y<uP[0].y){float fr=pow(1.-t,2.2);c=uP[1].rgb*lit(vec2(vW.x,y),(d.rg-.5)*.25,1.)*(1.-.28*t);c=mix(c,uP[2].rgb*.72,fr*uP[2].a*(1.+n*.7));float x=(vW.x-uP[0].z)/(260.*(1.+t*1.3));float w=exp(-x*x)*(.5+.5*smoothstep(.12,.3,abs(fract(x*2.2+n*.35)-.5)));c+=vec3(1.,.86,.60)*w*(.34-.18*t)*(1.+n*1.6);
  float ln=smoothstep(2.2,.6,abs(y-(uP[0].y-13.)))+.7*smoothstep(1.4,.3,abs(y-(uP[0].y-21.)));c=mix(c,uP[3].rgb*(.55+.6*w+.35*lit(vec2(vW.x,y),vec2(0.),1.)),clamp(ln,0.,1.)*.9);}
 else{float k=(y-uP[0].y);float r=exp(-k/7.);c=uP[1].rgb*(.40+.35*exp(-k/90.))*lit(vec2(vW.x,y),(d.rg-.5)*.4,1.);c+=vec3(1.,.72,.45)*r*.38;float g=smoothstep(2.4,.8,abs(k-34.))+smoothstep(1.4,.4,abs(k-43.));c=mix(c,uP[3].rgb*.62,clamp(g,0.,1.)*.75);}
 o=vec4(sqrt(max(tone(c),0.)),1.)*clipA();}`,
// mặt phẳng nằm (sàn, bàn) theo phối cảnh, vân lặp
floor:`void main(){float yy=uR.y+v.y*uR.w;float z=uP[0].y/max(1.,(yy-uP[0].x));vec2 uv=vec2((vW.x-uP[0].z)*z,uP[0].w*z)*uP[1].xy;vec2 ds=vec2(textureSize(uTx,0));vec2 dx=dFdx(uv)*ds,dy=dFdy(uv)*ds;float l=max(0.,.5*log2(max(dot(dx,dx)*.6+dot(dy,dy)*.4,1.))-.3);vec3 a=textureLod(uTx,uv,l).rgb;a*=a;vec4 t=texture(uD,vec2(vW.x*z,yy*1.4)*uDs);
 vec2 n=(t.rg-.5)*uP[1].z;vec3 c=a*lit(vec2(vW.x,yy),n,1.)*(1.+(t.b-.5)*.25);
 vec2 h=vec2(vW.x-uP[2].x,yy-uP[2].y);float g=exp(-h.x*h.x/(uP[2].z*uP[2].z))*exp(-max(0.,h.y)/uP[2].w)*step(0.,h.y);c+=uP[3].rgb*g*(.35+a)*(.8+n.x*1.5+N(vec2(vW.x*.002,yy*.0006)).r*.5);
 c*=mix(1.,smoothstep(0.,1.,v.y*uP[1].w+.25),.55);o=vec4(sqrt(max(tone(c),0.)),1.)*uA0*clipA();}`,
// tường, vải, giấy dán: vân lặp phẳng, có đèn
wall:`void main(){vec2 uv=(vW-uP[0].xy)/uP[0].zw;vec4 tx=texture(uTx,uv);vec3 a=tx.rgb*tx.rgb;float big=N(vW*.00055).r*.6+N(vW*.0017+.3).g*.4;a*=1.+(big-.5)*uP[1].x;vec4 t=texture(uD,vW*uDs);vec2 n=(t.rg-.5)*2.*uP[1].y;vec3 c=a*lit(vW,n,.4)*(1.+(t.b-.5)*.3*uP[1].y);c=mix(c,uFog,uP[1].z);o=vec4(sqrt(max(tone(c),0.)),1.)*uA0*clipA();}`,
// trống đồng ép kim trên giấy đỏ: tính mặt nghiêng từ bản đồ độ cao, vệt đèn quét qua
foil:`uniform vec4 uL;void main(){vec2 p=v*2.-1.;float r=length(p);float S=float(textureSize(uTx,0).x);vec2 px=vec2(1.4/S);float l=max(0.,log2(length(dFdx(v))*S));vec2 q=v;float h=textureLod(uTx,q,l).r;float hx=textureLod(uTx,q+vec2(px.x,0.),l).r-textureLod(uTx,q-vec2(px.x,0.),l).r,hy=textureLod(uTx,q+vec2(0.,px.y),l).r-textureLod(uTx,q-vec2(0.,px.y),l).r;
 vec2 ng=vec2(uP[0].x*hx-uP[0].y*hy,uP[0].y*hx+uP[0].x*hy)*uP[0].z;vec4 t=texture(uD,vW*uDs);float m=smoothstep(.16,.46,h);vec2 fb=(t.rg-.5);
 vec3 red=uP[1].rgb*(1.+(t.b-.5)*.32*uP[3].x+(N(vW*.0009).r-.5)*uP[3].y);vec3 c=red*lit(vW,fb*2.*uP[3].x+ng*1.5,1.);
 float ao=textureLod(uTx,q-vec2(uP[0].x*uKd.x+uP[0].y*uKd.y,-uP[0].y*uKd.x+uP[0].x*uKd.y)*.0042,max(l,1.6)).r;c*=1.-.62*smoothstep(.05,.5,ao)*(1.-m);
 vec3 n=normalize(vec3(-ng*1.5-fb*.5,1.));vec3 Lv=vec3(uL.xy-vW,uL.z);float d2=dot(Lv,Lv);float at=uL.w*uL.w/(uL.w*uL.w+d2);Lv=normalize(Lv);vec3 H=normalize(Lv+vec3(0.,0.,1.));float nl=max(0.,dot(n,Lv)),nh=max(0.,dot(n,H));
 float an=textureLod(uN,vec2(atan(p.y,p.x)*.954930,r*.7),0.).r;vec3 g=uP[2].rgb*(uAmb*1.55+uKey*(at*at*(nl*.60+.16)+at*(pow(nh,10.)*1.5+pow(nh,70.)*3.6)))*(.66+.70*an);g+=vec3(1.,.86,.55)*uKey*pow(nh,160.)*at*2.2;
 c=mix(c,g,m*uP[2].a);float e=smoothstep(1.,.99,r)*uA0*clipA();o=vec4(sqrt(max(tone(c),0.))*e,e);}`,
// vòng ngắm mảnh trên tường
vong:`float ln(float d,float w){return smoothstep(w+1.1,w-.3,abs(d));}
void main(){vec2 p=vW-uP[0].xy;float r=length(p),a=atan(p.y,p.x);float m=ln(r-uP[0].w,1.2)*.75;float ds=smoothstep(.28,.36,abs(fract(a/6.28318*uP[2].y*8.+uT*.02)-.5));m=max(m,ln(r-uP[0].z,1.3)*ds);vec2 q=abs(p);m=max(m,ln(min(q.x,q.y),1.1)*step(288.,max(q.x,q.y))*step(max(q.x,q.y),378.));float al=m*uP[1].a*uA0*clipA();o=vec4(uP[1].rgb*al,al);o.rgb=sqrt(max(uP[1].rgb,0.))*al;}`,
// viền sáng của vòng son loang
vien:`void main(){vec2 p=(v*2.-1.)*uR.z*.5;float d=length(p)-uP[0].x;float g=exp(-d*d/90.)*.95+exp(-abs(d)/22.)*.35;float s=smoothstep(60.,0.,d)*step(0.,d)*.35;o=vec4(uP[1].rgb*g*clipA(),s*(1.-min(1.,g)));}`,
// quầng sáng mềm
glow:`void main(){vec2 p=(v*2.-1.);float r=length(p);float f=pow(max(0.,1.-r),uP[0].x)*uA0*clipA();o=vec4(uP[1].rgb*f,f*uP[1].a);}`,
// tối góc và hạt phim
film:`float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){vec2 p=(vPx-uP[0].xy)/uP[0].zw;float r=dot(p,p);float a=smoothstep(uP[1].x,uP[1].y,r)*uP[1].z;float g=(h(floor(gl_FragCoord.xy/uP[2].y)+floor(uT*uP[2].z)*vec2(17.1,9.7))-.5)*uP[2].x;vec3 c=uP[3].rgb*a+max(g,0.);o=vec4(c,a+max(-g,0.));}`,
// tấm che đen/đỏ chuyển cảnh
flat:`void main(){float a=uP[0].a*uA0*clipA();o=vec4(uP[0].rgb*a,a);}`,
// dải nền màu trơn có thớ giấy
paper:`void main(){vec4 t=texture(uD,vW*uDs);vec3 c=mix(uP[0].rgb,uP[1].rgb,smoothstep(0.,1.,v.y));float big=N(vW*.0009).r-.5;vec2 n=(t.rg-.5)*2.*uP[2].x;c*=lit(vW,n,1.)*(1.+(t.b-.5)*.32*uP[2].x+big*uP[2].y);c=mix(c,uFog,uP[2].z);o=vec4(sqrt(max(tone(c),0.)),1.)*uA0*clipA();}`
};
