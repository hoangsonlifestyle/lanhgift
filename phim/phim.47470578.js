/* Phim giấy Mùi Lành (Tết Đinh Mùi 2027). Dựng từ bộ minh hoạ 2D của trang, chạy trên WebGL2. */
(()=>{'use strict';
const FR={"u1":[4,[-40,430,1980.0,310.0],[20,2593,1010,2748]],"u2":[4,[-40,560,1980.0,240.0],[20,1761,1604,1953]],"u3":[4,[-40,672,1580.0,150.48],[20,2395,1679,2553]],"du":[4,[-40,782,1120.0,132.17],[20,2788,1308,2940]],"cg":[4,[-40,872,1180.0,188.57],[20,1523,1259,1721]],"nh1":[4,[-87.0,-125.0,174.38,132.5],[537,1271,816,1483]],"di":[4,[-149.0,-155.5,298.12,162.5],[20,999,497,1259]],"cl0":[4,[-173.0,-300.0,346.0,307.33],[1283,524,1802,985]],"ro":[4,[-36,-92,72.35,100.0],[1842,428,1965,598]],"tr1":[4,[-87.27,-348.55,173.33,359.26],[924,20,1158,505]],"tr2":[4,[-69.31,-283.65,146.4,294.4],[1842,20,2025,388]],"ca1":[4,[-14,-284,28.12,292.5],[1198,20,1243,488]],"ca2":[4,[-136,-118,272.41,214.48],[579,920,974,1231]],"bu1":[4,[-84,-92,174.0,104.0],[1719,1323,1980,1479]],"bu2":[4,[-84,-92,174.0,104.0],[1719,1519,1980,1675]],"cot4":[4,[-54,-338,108.28,346.21],[727,20,884,522]],"bien":[4,[-122,-282,242.5,290.0],[1283,20,1671,484]],"xm":[4,[-76.0,-172.0,177.22,186.11],[924,545,1243,880]],"mh":[4,[-40,-8,560.0,198.46],[1014,1025,1742,1283]],"mc":[4,[378,166,844.0,108.0],[20,1993,1286,2155]],"cx":[4,[-14,240,92.31,722.31],[20,20,140,959]],"li":[4,[-8,342,74.48,536.55],[579,20,687,798]],"bx":[4,[608,256,384.21,84.21],[20,2195,750,2355]],"cl":[4,[552,322,256.43,628.57],[180,20,539,900]],"da":[4,[-40,858,400.0,92.31],[1348,2593,1868,2713]],"b0":[1,[-76.1,-21.31,158.24,35.88],[380,2836,649,2897]],"b1":[1,[-79.0,-53.0,76.47,55.29],[1881,2829,2011,2923]],"b2":[1,[-36.0,-77.0,40.0,79.41],[1773,2829,1841,2964]],"n1":[1,[-40,440,1780.65,261.29],[629,2634,1733,2796]],"n2":[1,[-40,540,1780.0,240.0],[20,2161,1711,2389]],"n3":[1,[-40,660,1780.0,200.0],[20,1881,2156,2121]],"n4":[1,[-40,748,1780.0,342.5],[20,989,2156,1400]],"re":[1,[770,940,190.0,140.0],[361,2429,589,2597]],"hut":[1,[-1.5,655.5,143.33,90.67],[20,2656,235,2792]],"tre":[1,[-68.31,-282.65,144.8,292.8],[469,1440,650,1806]],"than":[1,[790,470,140.0,366.45],[742,20,959,588]],"canh":[1,[486,392,190.0,108.42],[1751,2161,2112,2367]],"c0":[1,[650,96,480.28,474.65],[20,20,702,694]],"c1":[1,[592,292,288.03,282.39],[20,1440,429,1841]],"c2":[1,[862,298,316.2,310.56],[1511,20,1960,461]],"c3":[1,[648,84,316.2,310.56],[1511,501,1960,942]],"c4":[1,[794,86,332.39,326.06],[999,20,1471,483]],"c5":[1,[664,250,224.65,218.31],[690,1440,1009,1750]],"c6":[1,[802,58,216.2,210.56],[1049,1440,1356,1739]],"k1":[1,[488,430,158.42,98.42],[1751,2407,2052,2594]],"k2":[1,[488,430,158.42,98.42],[20,2429,321,2616]],"f4":[1,[208.64,738.76,37.78,85.0],[361,2637,429,2790]],"f5":[1,[234.44,738.76,37.78,85.0],[469,2637,537,2790]],"f1":[1,[183.56,527.06,105.0,236.67],[999,523,1188,949]],"f2":[1,[162,424,148.0,132.0],[1725,1440,2021,1704]],"f3":[1,[228,540,152.11,140.0],[1396,1440,1685,1706]],"r1":[1,[676,742,188.24,44.12],[20,2832,340,2907]],"r2":[1,[672,752,196.11,86.11],[1773,2634,2126,2789]],"cs":[2,[78,160,272.26,340.0],[20,20,442,547]],"ke":[2,[640,330,360.0,70.32],[1330,833,1888,942]],"h1":[2,[668,228,80.0,118.33],[1883,20,2027,233]],"h2":[2,[758,250,72.22,96.11],[1495,298,1625,471]],"h3":[2,[840,214,86.11,132.22],[1031,298,1186,536]],"to":[2,[-23.75,-6.25,47.65,89.41],[1762,298,1843,450]],"ot":[2,[-16.53,-6.25,33.53,95.29],[1665,298,1722,460]],"mo":[2,[796,352,48.12,118.12],[1883,273,1960,462]],"dg":[2,[26,652,138.24,162.35],[756,20,991,296]],"ni":[2,[718,768,276.47,72.35],[1495,670,1965,793]],"cu":[2,[372,770,260.0,66.47],[848,812,1290,925]],"kg":[2,[412.0,746.5,176.25,80.0],[1665,502,1947,630]],"nb":[2,[254,644,492.5,100.0],[20,812,808,972]],"nt":[2,[222,680,556.0,112.0],[482,576,1455,772]],"th":[2,[520,430,156.0,332.0],[482,20,716,518]],"mg":[2,[-40,-34,560.0,164.14],[1031,20,1843,258]],"te1":[3,[159.0,189.5,182.11,145.79],[985,20,1331,297]],"te2":[3,[409.0,193.5,182.11,145.79],[1371,20,1717,297]],"te3":[3,[641.0,189.5,218.42,145.79],[530,20,945,297]],"ph":[3,[-32.54,-6.5,65.33,297.33],[198,20,296,466]],"dy":[3,[-4,-6,122.22,12.22],[1639,640,1859,662]],"cd":[3,[280,656,84.21,84.21],[1757,292,1917,452]],"rb":[3,[764,626,128.42,122.11],[1757,20,2001,252]],"ry":[3,[630,704,170.0,60.0],[1639,492,1945,600]],"gl":[3,[290,694,422.5,50.0],[198,640,874,720]],"ha":[3,[368,560,292.0,96.0],[1074,337,1585,505]],"hb":[3,[370,588,288.0,150.29],[530,337,1034,600]],"hc":[3,[364,544,300.0,78.29],[1074,545,1599,682]],"hd":[3,[470,545,88.0,193.14],[336,20,490,358]],"he":[3,[464,632,72.0,72.0],[336,398,480,542]],"co3":[3,[-14,-40,106.15,1120.0],[20,20,158,1476]],"cotr":[5,[-20,-70,40.0,882.61],[20,20,66,1035]],"sao":[5,[-40,-12,400.0,24.0],[1041,495,1641,531]],"den":[5,[406,120,188.42,116.32],[511,20,869,241]],"ba5":[5,[88,708,824.0,116.0],[511,281,1747,455]],"bn5":[5,[38,330,198.0,404.0],[106,20,403,626]],"sk":[5,[-8,-182,16.47,188.24],[443,20,471,340]],"wv5":[5,[336,-16,328.24,32.35],[443,495,1001,550]],"mn7":[7,[594,276,402.5,70.0],[20,822,664,934]],"kc7":[7,[640,322,312.0,508.0],[20,20,488,782]],"cd7":[7,[-31.5,-7.5,63.33,319.33],[1426,20,1521,499]],"ph7":[7,[735,176,120.0,120.0],[1561,492,1777,708]],"cq7":[7,[52,718,144.44,108.33],[528,573,788,768]],"tq7":[7,[8,470,236.25,270.0],[1561,20,1939,452]],"nm7":[7,[-186,-60,686.4,410.4],[528,20,1386,533]],"be7":[7,[-316,-52,632.0,126.0],[828,748,1776,937]],"bc7":[7,[-41.2,-70.0,82.78,86.11],[1817,492,1966,647]],"hs7":[7,[-22,-58,48.0,74.0],[1817,687,1913,835]],"dt":[0,[-45.3,-59.0,80.38,64.23],[20,1633,229,1800]],"dd":[0,[6.0,-79.04,49.62,58.08],[1283,1793,1412,1944]],"q":[0,[-66,-72,132.0,138.0],[1119,900,1449,1245]],"qx":[0,[-66,-72,132.0,138.0],[1813,1554,2011,1761]],"q1":[0,[-30,-32,60.0,62.0],[1860,1801,1980,1925]],"q2":[0,[-30,-32,60.0,62.0],[296,1833,416,1957]],"q3":[0,[-30,-32,60.0,62.0],[1452,1854,1572,1978]],"l1":[0,[-6,-34,118.0,68.0],[769,1810,1005,1946]],"l2":[0,[-6,-34,118.0,68.0],[20,1840,256,1976]],"l3":[0,[-6,-34,118.0,68.0],[1045,1984,1281,2120]],"the":[0,[-125.0,-270.5,74.0,115.5],[1813,1283,1961,1514]],"sun":[0,[-84,-84,168.0,168.0],[20,920,356,1256]],"m1":[0,[-42,-42,84.21,84.21],[269,1633,429,1793]],"m2":[0,[-42,-42,84.21,84.21],[1460,1654,1620,1814]],"m3":[0,[-42,-42,84.21,84.21],[1660,1801,1820,1961]],"mn":[0,[-16,-20,32.0,40.0],[1860,1965,1924,2045]],"mp":[0,[-15,-13,30.0,26.25],[298,2109,370,2172]],"nh":[0,[184,-52,208.24,236.47],[1601,20,1955,422]],"ma":[0,[-20.0,-118.0,279.26,126.67],[486,1599,863,1770]],"mb":[0,[-28.0,-98.0,192.59,106.67],[469,1810,729,1954]],"dl":[0,[-51.0,-6.5,102.5,241.25],[305,494,469,880]],"mu1":[0,[-56,-56,112.17,112.17],[1119,1285,1377,1543]],"mu2":[0,[-56,-56,112.17,112.17],[486,1301,744,1559]],"hop":[0,[-134,-188,296.0,196.0],[1489,900,2007,1243]],"gb":[0,[-156,-212,312.35,52.35],[456,1994,987,2083]],"gt":[0,[-150,-176,300.0,190.0],[509,900,1079,1261]],"gv":[0,[-158,-198,316.32,40.0],[1321,2085,1922,2161]],"gd":[0,[-54,-203,108.0,217.0],[305,20,521,454]],"gq":[0,[-112,-322,224.21,156.32],[20,1296,446,1593]],"gc":[0,[-128,-314,58.42,174.21],[1489,1283,1600,1614]],"gn":[0,[62,-290,70.0,150.0],[1640,1283,1773,1568]],"nc":[0,[-36,-86,76.11,94.44],[1283,1583,1420,1753]],"na":[0,[-68,-342,136.11,296.11],[20,20,265,553]],"nd":[0,[-48,-416,88.0,98.0],[1067,1583,1243,1779]],"ta":[0,[-16,-20,132.22,40.0],[20,2016,258,2088]],"bt":[0,[-20,-20,40.0,40.0],[298,1997,370,2069]],"xa":[0,[190,486,500.0,204.0],[561,20,1561,428]],"xb":[0,[206,528,672.0,196.0],[561,468,1905,860]],"xw":[0,[-55,-55,110.45,110.45],[784,1301,1027,1544]],"tr6":[6,[60,140,180.0,216.25],[1267,543,1555,889]],"th6":[6,[240,286,64.12,460.0],[770,20,879,802]],"pk":[6,[678,214,254.44,452.22],[272,20,730,834]],"ck6":[6,[724,384,38.18,36.36],[1595,543,1679,623]],"ds6":[6,[-52,-52,104.0,104.0],[1790,451,1998,659]],"cd6":[6,[-60,-190,120.0,230.0],[1790,20,1994,411]],"db1":[6,[150,396,192.5,368.12],[919,20,1227,609]],"db2":[6,[270,352,130.0,120.0],[919,649,1140,853]],"bx6":[6,[258,692,484.38,86.25],[272,893,1047,1031]],"kl":[6,[-96,-96,254.21,254.21],[1267,20,1750,503]],"tr6e":[6,[-10,-60,176.67,1160.0],[20,20,232,1412]]};
const DIM={"0":[2048,2192],"1":[2176,2984],"2":[2048,992],"3":[2048,1496],"4":[2048,2960],"5":[2048,1056],"6":[2048,1432],"7":[2048,960]};
const VER={"bongla-l":".6ea4c94b","bongla-s":".384852fe","c0-l":".661f017f","c0-s":".244f164c","c1-l":".e4e21b06","c1-s":".0a4cc9d5","c2-l":".e98a6703","c2-s":".0d070524","c3-l":".2b37a3a7","c3-s":".bd50f00e","c4-l":".fad39655","c4-s":".cb69b987","c5-l":".0a670a5e","c5-s":".d4049c4a","c6-l":".ce2198f0","c6-s":".1daa7cfe","c7-l":".bec4f03c","c7-s":".4db317d8","gach-l":".c65bbb8e","gach-s":".90b5a8f8","gachbong-l":".d1373087","gachbong-s":".38b06f23","go6-l":".c4e91294","go6-s":".e2413f4c","gt-l":".94193e98","gt-s":".5571c8e8","hoado-l":".a290f873","hoado-s":".d0d050ef","hoathi-l":".1ac173b0","hoathi-s":".f0467160","luoi-l":".721d9144","luoi-s":".22fa076c","nan-l":".4b7ee3c3","nan-s":".612415f6","trong-l":".4255bfe5","trong-s":".9b6ad09d","van-l":".a469ae88","van-s":".a3077770"};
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

/* ================= Sân khấu: lô hình, đèn, máy quay ================= */
let gl,cv,VAO,VAO2,ib,nIdx,PS,PF={},texN,texD,F=null,DIR='',big=true,dead=false;
const NF=36,MAX=900,buf=new Float32Array(NF*MAX);let n=0,nDraw=0;
const TX={};         // ảnh theo tên: {t:texture, w, h, ok}
const st={T:0,dt:16,W:1,H:1,dpr:1,ox:0,oy:0,u:1,cam:[0,0,0],ctr:[500,560],par:[0,0],scene:-1,clip:[0,0,0],
  amb:[.6,.6,.6],key:[.5,.5,.5],kd:[.55,.84],fog:[1,1,1],rim:[1,1,1],rd:[-.6,-.8],pl:[],exp:1,sc:[.16,.07,.06],sa:.42,sp:null,mob:false,low:false,ga:1};

function sh(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s}
function prog(vs,fs){const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,vs),b=sh(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
  return {p,a,b,l:{},done:false}}
function ready(o){if(o.done)return true;if(!gl.getProgramParameter(o.p,gl.LINK_STATUS)){const e=(gl.getShaderInfoLog(o.a)||'')+(gl.getShaderInfoLog(o.b)||'')+(gl.getProgramInfoLog(o.p)||'');throw new Error('phim: '+e)}o.done=true;return true}
const U_=(o,k)=>k in o.l?o.l[k]:(o.l[k]=gl.getUniformLocation(o.p,k));
let cur=null;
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
  texN=noiseTex();texD=fibreTex();return true}

/* ---------- nạp ảnh ---------- */
const q_=[];let loading=0;
function pump(){while(loading<3&&q_.length){const [nm,o]=q_.shift();loading++;const im=new Image();im.decoding='async';im.onload=()=>{const fin=()=>{try{
      if(!dead&&gl&&!gl.isContextLost()){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const r=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,r);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,r);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
        o.t=t;o.w=im.naturalWidth;o.h=im.naturalHeight;o.ok=true}}catch(e){o.bad=true}
      loading--;pump();if(o.cb)o.cb()};(im.decode?im.decode().then(fin,fin):fin())};
    im.onerror=()=>{o.bad=true;loading--;pump()};im.src=DIR+nm}}
function need(nm,rep){let o=TX[nm];if(!o){o=TX[nm]={ok:false,rep:!!rep};q_.push([nm,o]);pump()}return o}
function drop(nm){const o=TX[nm];if(o&&o.ok){gl.deleteTexture(o.t);delete TX[nm]}}

/* ---------- gửi các biến chung cho shader ---------- */
let stamp=0;
function common(o,lights){
  if(o.k===stamp)return;o.k=stamp;const u=k=>U_(o,k);
  gl.uniform4f(u('uCam'),st.cam[0],st.cam[1],st.cam[2],0);gl.uniform4f(u('uPar'),st.par[0],st.par[1],st.par[2]||0,0);gl.uniform4f(u('uView'),st.ox,st.oy,st.u,0);gl.uniform2f(u('uRes'),st.W,st.H);gl.uniform2f(u('uCtr'),st.ctr[0],st.ctr[1]);gl.uniform1f(u('uT'),st.T);
  gl.uniform3fv(u('uAmb'),st.amb);gl.uniform3fv(u('uKey'),st.key);gl.uniform3fv(u('uFog'),st.fog);gl.uniform3fv(u('uRim'),st.rim);gl.uniform2fv(u('uKd'),st.kd);gl.uniform2fv(u('uRd'),st.rd);gl.uniform1f(u('uExp'),st.exp);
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
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atA?atA.t:texN);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atB?atB.t:texN);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texD);
  gl.uniform1i(U_(o,'uA'),0);gl.uniform1i(U_(o,'uB'),1);gl.uniform1i(U_(o,'uD'),2);gl.uniform4f(U_(o,'uAt'),atA?atA.w:1,atA?atA.h:1,atB?atB.w:1,atB?atB.h:1);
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
  if(o.g){const g=o.g,sa=(o.sa===undefined?st.sa:o.sa)*a;let S;if(st.sp){const p=st.sp,k=1+g/p[2],x=p[0]*(1-k),y=p[1]*(1-k);S=[k*M[0],k*M[1],k*M[2],k*M[3],k*M[4]+x,k*M[5]+y]}else S=[M[0],M[1],M[2],M[3],M[4]+st.kd[0]*g*.95,M[5]+st.kd[1]*g*.95];
    put(S,f[1],f[2],at,d,b+max(1.2,g*.42),1,sa,st.sc,0,0,0,0,0,w0,w1,w2,w3);if(g>9&&!st.low)put([S[0]*.4+M[0]*.6,S[1]*.4+M[1]*.6,S[2]*.4+M[2]*.6,S[3]*.4+M[3]*.6,S[4]*.4+M[4]*.6,S[5]*.4+M[5]*.6],f[1],f[2],at,d,b+max(1,g*.16),1,sa*.55,st.sc,0,0,0,0,0,w0,w1,w2,w3)}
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

/* ---------- đồ dùng chung: giỏ quà, người, tay áo, cắt hình ---------- */
// giỏ quà hoàn chỉnh, gốc (0,0) ở giữa đáy
function gioQua(M,o={}){const k={r:.9,t:.6,...o,g:0},g=o.g===undefined?14:o.g;
  if(g){for(const n of ['gt','gq'])spr(n,M,{...k,a:.0021});}
  spr('gb',M,k);spr('gc',M,{...k,g:g*.4});spr('hop',mm(M,X(0,-130,0,.5)),{...k,g:g*.3});spr('gn',M,{...k,g:g*.4});spr('gt',M,{...k,g});spr('gv',M,{...k,g:4});spr('gd',M,{...k,g:4,t:.3});spr('gq',M,{...k,g:g*.7})}
// người: chân, áo dài nhuộm màu, đầu
function nguoi(M,col,o={}){const k={r:1.1,t:.8,...o};spr('nc',M,{...k,g:6});spr('na',M,{...k,c:col});spr('nd',mm(M,X(0,0,o.nod||0,1,1,0,-330)),{...k,g:9})}
function tay(x0,y0,x1,y1,col,o={}){const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0)*180/PI;spr('bt',X(x1+cos(a*PI/180)*4,y1+sin(a*PI/180)*4),{g:6,r:.8,t:.3,...o});spr('ta',mm(X(x0,y0,a),[L/100,0,0,1,0,0]),{g:12,r:1.1,t:.8,...o,c:col})}
// chỉ lấy một phần của hình (đơn vị cảnh, toạ độ của hình)
function cutF(f,x0,y0,x1,y1){const r=f[1],u=f[2];x0=max(x0,r[0]);y0=max(y0,r[1]);x1=min(x1,r[0]+r[2]);y1=min(y1,r[1]+r[3]);if(x1<=x0||y1<=y0)return null;const U=x=>u[0]+(x-r[0])/r[2]*(u[2]-u[0]),V=y=>u[1]+(y-r[1])/r[3]*(u[3]-u[1]);return [f[0],[x0,y0,x1-x0,y1-y0],[U(x0),V(y0),U(x1),V(y1)]]}
function cat(nm,M,x0,y0,x1,y1,o={}){const f=F[nm]&&cutF(F[nm],x0,y0,x1,y1);if(f){F._c=f;spr('_c',M,o)}}
const vach=(x0,y0,x1,y1,w,c,a,d=1)=>{const L=Math.hypot(x1-x0,y1-y0);if(L>.2&&a>0)put(X(x0,y0,Math.atan2(y1-y0,x1-x0)*180/PI),[0,-w/2,L,w],UR0,0,d,0,5,a,c,0,0,0,0,0,0,0,0,0)};

// dây treo nối lên tận mép trên màn hình (màn hình dọc nhìn thấy cả phần trên)
const dayTreo=(x,y,d,c=[.62,.36,.07],w=3)=>{const t=vis(d,10)[1];if(t<y)vach(x,t,x,y+2,w,c,1,d)};

/* ---------- 5: xưởng đan. Một ngọn đèn đung đưa, bóng người lay trên vách cót ---------- */
NEED[5]=['c0','c5','nan','van'];
const AO5=[hex('#E2BD7E'),hex('#D3E2A2')];
Sc[5]=c=>{
  const {P,u,tau}=c,T=st.T,low=st.low,sw=sin(T*.92)*(1+.25*sin(T*.21)),la=4.6*sw,lx=500-Math.tan(la*PI/180)*-1*0+sin(-la*PI/180)*-614*0+(-sin(la*PI/180))*618,f=.97+.03*n1(T*9);
  set({amb:[.150,.190,.180],key:[.075,.095,.085],kd:[.1,.99],rd:[0,-1],rim:hex('#FFDF9C',.9),fog:hex('#0E2A1C'),sc:[.004,.018,.012],sa:.60,sp:[lx,190,360],exp:1.08,
    pl:[[lx,262,215,330,2.55*f,1.80*f,.88*f],[lx,640,240,400,.80*f,.58*f,.30*f]]});
  let v=vis(.4,60);fx('wall',[v[0],v[1],v[2]-v[0],796-v[1]],[[0,0,156,156],[.45,.8,0,0]],{d:.4,tx:TX.nan});
  [40,286,700,940,-220,1190,-520,1440].forEach((x,i)=>{for(let y=0;y>v[1]-880;y-=880)spr('cotr',X(x+12,y),{d:.42,g:18,r:.4,t:.5})});
  // đèn lồng xa, sào treo giỏ
  [[372,-40,.62],[628,-56,.62]].forEach(([x,y,s],i)=>{const a=2.6*sin(T*.8+i*2);dayTreo(x,y,.5,[.62,.36,.07],2);spr('dl',mm(X(x,y,a),X(0,0,0,s)),{d:.5,g:34,e:.42,c:[1.15,1.0,.95],r:.5});dot(x-a*1.2,y+108*s,120,hex('#FF6A35'),.34,{d:.5})});
  [[170,378,.34],[838,384,.36],[1150,380,.34]].forEach(([x,y,s],i)=>gioQua(X(x,y,1.8*sin(T*.7+i*1.7),s,s,0,-330*s),{d:.46,g:34,r:.7}));
  for(let q=0;q<5;q++)spr('sao',X(136+q*320,255),{d:.47,g:26,r:.8});spr('cotr',mm(X(96,255),[.5,0,0,.05,0,0]),{d:.47});
  // sàn ván, vũng sáng dưới đèn
  v=vis(1,60);fx('floor',[v[0],790,v[2]-v[0],max(10,v[3]-790)],[[600,190,500,900],[1/300,1/300,1.1,3.0],[lx,790,420,170],hex('#FFC873',.42*f)],{tx:TX.van});
  fx('haze',[v[0],700,v[2]-v[0],180],[[.05,.16,.11,.42],[.5,.6,.5,1]]);
  // chùm sáng của đèn
  fx('beam',[lx-460,216,920,620],[[.088,.44,.5,.5],[.35,.6,.55,0],hex('#FFDF9A').concat(.40*f)],{M:X(0,0,-la*.55,1,1,lx,216)});
  // hai người đan: nghiêng người, tay luồn nan
  const wp=seg(u,.22,.56),work=seg(u,.14,.22)*(1-seg(u,.57,.66)),lean=work*lerp(12,3,wp),rad=lean*PI/180,br=.6*sin(T*1.4);
  shade(236,812,74,9,.7);shade(764,812,74,9,.7);
  const ML=X(236,800,lean+br*.5),MR=mm(X(764,800,-lean-br*.5),[-1,0,0,1,0,0]);
  nguoi(ML,AO5[0],{g:44,nod:4+work*5+1.5*sin(T*.9)});nguoi(MR,AO5[1],{g:44,nod:4+work*5+1.5*sin(T*.9+2)});
  // bàn, bó nan, chồng hộp
  shade(500,818,430,11,.8);spr('ba5',M1,{g:16,r:.8});
  spr('bn5',X(0,-6*nang('nan')),{g:18,r:1});hit('nan','hot',58,336,150,384);
  spr('hop',X(846,720,0,.44),{g:12,r:1});spr('hop',X(852,642,2,.44),{g:14,r:1});
  st.mob?goat(5,634,812,.84):goat(5,946,806,.92);   // trên điện thoại dê nằm dưới gầm bàn, trong khung nhìn
  // hộp quà hạ dần vào lòng giỏ
  star_(c,true);const done=u>=.955,fl=sin(u*30)*6*seg(u,.12,.2)*(1-seg(u,.56,.62))+4*sin(T*1.3)*seg(u,.12,.2)*(1-seg(u,.58,.64));
  if(!done)spr('hop',X(500,K(u,[0,620],[.12,410,eio],[.62,410],[.74,590,ei])+fl,sin(u*22)*2*seg(u,.12,.2)*(1-seg(u,.56,.62)),K(u,[.62,1],[.74,.5])),{g:26,r:1.1,t:.8});
  star_(c,false);
  const A5=X(500,720),n5=nang('gio5');shade(500,728,176,10,.75);if(n5>0)dot(500,610,270,hex('#FFD890'),.20*n5);
  if(!done){
    if(u>.56)spr('gb',A5,{r:.5});
    [[380,358],[410,394],[440,429],[470,465],[500,500],[530,535],[560,571],[590,606],[620,642]].forEach(([a,b],k)=>{const p=eo(seg(u,.05+.012*k,.2+.012*k));if(p>.01)spr('sk',mm(X(a,722,Math.asin((b-a)/176)*180/PI),[1,0,0,p,0,0]),{g:12,r:1})});
    const c1=seg(u,.7,.72);if(c1)spr('gc',X(500,720+lerp(-340,0,ei(seg(u,.7,.79)))),{a:c1,g:14,r:1,t:.2});
    const c2=seg(u,.75,.77);if(c2)spr('gn',X(500,720+lerp(-340,0,ei(seg(u,.75,.84)))),{a:c2,g:14,r:1});
    const h=190*wp;if(h>1)cat('gt',A5,-160,2-h,160,20,{g:12,r:.9,t:.6});
    if(u>.22&&u<.565)spr('wv5',X(sin(u*110)*4,722-h),{g:8,r:1});
    if(u>.56)spr('gv',X(500,720,0,eo(seg(u,.56,.64)),1,0,-176),{g:7,r:1,t:.6});
    if(u>.84)spr('gd',X(500,720,0,1,eo(seg(u,.84,.93)),0,-194),{g:6,r:.6,t:.3});
    if(u>.6){const t=eio(seg(u,.6,.71)),q=1-t,x=q*q*q*-92-3*q*q*t*92+3*q*t*t*92+t*t*t*92;cat('gq',A5,-120,-340,t>=1?130:x+9,-150,{g:12,r:1})}
    // tay
    const sx=30*cos(rad)+316*sin(rad),sy=800-316*cos(rad)+30*sin(rad),hy=lerp(672,546,wp),wig=sin(u*110)*10*work+3*sin(T*3.1)*work;
    [[236+sx,22,352,AO5[0]],[764-sx,-22,648,AO5[1]]].forEach(([shx,rx,wx,col],i)=>tay(shx,sy,lerp(shx+rx,wx+wig,work),lerp(sy+150,hy+3*sin(T*3.7+i*2)*work,work),col))
  }else{gioQua(A5,{g:16,t:.7});
    const sx=30,sy=484;[[266,22,AO5[0]],[734,-22,AO5[1]]].forEach(([shx,rx,col])=>tay(shx,sy,shx+rx,sy+150+2*sin(T*1.4),col))}
  hit('gio5','hot',345,400,310,330);
  // đèn: dây, chao, bóng, quầng
  {const M=X(0,0,la,1,1,500,-404);dayTreo(500,-404,1,[.30,.20,.10],4.5);for(let y=-404;y<140;y+=270){const q=ap(M,500,y),q2=ap(M,500,min(140,y+270));vach(q[0],q[1],q2[0],q2[1],4.5,[.30,.20,.10],1)}
   spr('den',M,{g:0,r:0,t:.5,c:[1.35,1.2,1.05],e:.32});const b=ap(M,500,222);dot(b[0],b[1],26,hex('#FFF6D8',1.6),1,{k:4,add:.1});dot(b[0],b[1],150,hex('#FFE2A0'),.75*f);dot(b[0],b[1],420,hex('#FFC468'),.22*f)}
  motes(low?18:44,[60,230,880,560],hex('#FFE6A8'),.75*f,{r:2.6,d:1.02,up:.4});
  twinkle([[340,430,1.2],[672,470,1],[640,360,.8]],u,.86,.02);
};

/* ---------- 6: bàn kiểm. Đèn bàn, kính lúp phóng to thật, con dấu gỗ hạ xuống ---------- */
NEED[6]=['c0','c6','luoi','go6','bongla'];
function kinhLup(x,y,r,z,fn){flush();const a=scr(x,y),s={ox:st.ox,oy:st.oy,u:st.u,clip:st.clip};set({ox:a[0]-(a[0]-st.ox)*z,oy:a[1]-(a[1]-st.oy)*z,u:st.u*z,clip:[a[0],a[1],r*st.u]});fn();set(s)}
Sc[6]=c=>{
  const {P,u}=c,T=st.T,low=st.low;let v;
  const hitT=.812,kick=u>hitT?Math.exp(-(u-hitT)*70)*(1-seg(u,.86,.9)):0,sk=kick*5*sin(u*900+T*40);
  set({amb:[.60,.565,.52],key:[.42,.385,.32],kd:[.62,.78],rd:[-.5,-.8],rim:hex('#FFF6DC',.8),fog:hex('#F6ECD8'),sc:[.22,.13,.07],sa:.36,exp:1.02,pl:[[372,470,170,300,.62,.50,.31]]});
  const san=()=>{v=vis(.4,60);fx('wall',[v[0],v[1],v[2]-v[0],760-v[1]],[[0,0,150,150],[.10,.8,0,0]],{d:.4,tx:TX.luoi});
    fx('vong',[120,160,760,760],[[500,540,262,336],[...hex('#CDB68A'),.85],[T*2.2,12,0,0]],{d:.4})};
  san();
  const tr=1.1*sin(T*.7);spr('tr6',mm(X(150,150,tr),X(-150,-150)),{d:.42,g:16,r:.6});spr('th6',M1,{d:.45,g:14,r:.6});
  v=vis(.4,60);fx('gobo',[v[0],v[1],v[2]-v[0],742-v[1]],[[1/900,.3+.010*sin(T*.4),.1+.010*cos(T*.33),0],[.42,.30,.16,.42],[620,300,760,420],[-.45,4,.12,.13]],{d:.4,tx:TX.bongla});
  v=vis(1,60);const mat=()=>{v=vis(1,60);fx('floor',[v[0],737,v[2]-v[0],max(10,v[3]-737)],[[545,192,500,900],[1/300,1/300,.9,4],[470,737,330,130],hex('#FFF0C8',.30)],{tx:TX.go6})};mat();shade(500,738,1500,9,.20);
  // phiếu kiểm
  shade(812,744,130,9,.5);const pq=sk*.10,lp=-6*nang('phieu');spr('pk',X(0,sk*.25+lp,pq,1,1,805,650),{g:16,r:.8,t:.7});
  [[0,.3],[54,.46],[108,.62]].forEach(([dy,s])=>{const p=eo(seg(u,s,s+.07));if(p>0)cat('ck6',X(0,dy+sk*.25+lp),720,380,720+42*p,424,{g:2,t:.2,b:0})});hit('phieu','hot',690,232,230,424);
  // vết son và con dấu gỗ hạ xuống
  const mk=u>=hitT,pr=sin(PI*seg(c.sealT||0,0,.12))*.14;
  if(mk){dot(828,584,70+300*(1-Math.exp(-(u-hitT)*40)),hex('#FF5A3A'),.35*Math.exp(-(u-hitT)*55));spr('ds6',X(828,584+lp,-9.3,.74*(1-pr)*(1+kick*.10)),{t:.8,r:0})}
  const cdA=seg(u,.70,.74)*(1-seg(u,.87,.91));
  // đèn bàn
  shade(230,744,84,10,.55);const da=.8*sin(T*.9);spr('db1',M1,{g:14,r:.9});
  fx('beam',[-150,0,300,360],[[.11,.46,.5,.5],[.4,.65,.6,0],hex('#FFEFBE').concat(.55)],{M:X(352,436,-44+da)});
  spr('db2',X(0,0,da,1,1,330,408),{g:12,r:.8,t:.3});dot(360,442,60,hex('#FFF0C0'),.6);
  // bàn xoay, giỏ
  const gM=X(0,0,sin(u*16)*1.4*sin(PI*u)+.35*sin(T*.9),1,1,500,722),TG=K(u,[.87,46],[.93,-9,eo],[.97,0,eio]),tga=seg(u,.87,.9);
  const khay=()=>{shade(500,756,250,14,.5);spr('bx6',M1,{g:6,r:.7});for(let k=0;k<72;k++){const a=k/72*TAU+u*1.25+T*.05,x=500+214*cos(a),y=727+24*sin(a);vach(x,y-2.4*(1+.4*sin(a)),x,y+2.4*(1+.4*sin(a)),3.4,hex('#7E6A4E'),.8)}
    shade(500,730,172,13,.55);const G_=mm(gM,X(500,720));gioQua(G_,{g:16,t:.8});if(tga>0)spr('the',mm(G_,X(0,0,TG+1.5*sin(T*1.6),1,1,-73,-263)),{a:tga,g:8,r:.8})};
  star_(c,true);khay();
  // vạch đo
  const fade=1-seg(u,.86,.95),RD=hex('#C22E1F'),p1=eio(seg(u,.06,.2)),p2=eio(seg(u,.12,.26));
  if(fade>0){if(p1>0){vach(322,380,322,380+342*p1,3.4,RD,fade);vach(310,380,334,380,3.4,RD,fade*seg(p1,0,.1));vach(310,722,334,722,3.4,RD,fade*seg(p1,.9,1))}if(p2>0){vach(348,340,348+304*p2,340,3.4,RD,fade);vach(348,328,348,352,3.4,RD,fade*seg(p2,0,.1));vach(652,328,652,352,3.4,RD,fade*seg(p2,.9,1))}}
  // kính lúp: soi thấy từng nan đan
  const ma=seg(u,.1,.16)*(1-seg(u,.74,.8));if(ma>0){const mx=K(u,[.14,300],[.32,610,eio],[.5,420,eio],[.66,590,eio],[.78,960,ei])+4*sin(T*1.1),my=K(u,[.14,640],[.32,520,eio],[.5,650,eio],[.66,560,eio],[.78,470,ei])+4*sin(T*1.4+1);
    if(ma>.98){kinhLup(mx,my,74,1.75,()=>{star_(c,false);san();mat();star_(c,true);khay()});dot(mx,my,86,[1,1,1],.10);
      put(X(mx-30,my-34,-42),[-30,-7,60,14],UR0,0,1,0,2,.55,[1,1,1],0,0,0,0,.6,0,0,0,0);put(X(mx+34,my+40,-42),[-22,-4,44,8],UR0,0,1,0,2,.35,[1,1,1],0,0,0,0,.6,0,0,0,0)}
    spr('kl',X(mx,my),{a:ma,g:26,sa:.34,r:.8,t:.4})}
  star_(c,false);
  if(cdA>0){const y=K(u,[.70,-150],[.775,-120,eo],[hitT,0,ei],[.835,0],[.90,-190,eio]);shade(828+12+(-y)*.10,592+(-y)*.02,46*(1+(-y)/260),18*(1+(-y)/260),.42*(1+y/260)*cdA);spr('cd6',X(828,562+y,K(u,[.70,10],[hitT,-9,eo]),1),{a:cdA,g:12+(-y)*.12,r:1.1,t:.5})}
  goat(6,876,740,.86);
  motes(low?10:22,[250,300,560,440],hex('#FFF6DA'),.42,{r:2.4,d:1.03,up:.4});
  if(c.edge!==null){star_(c,true);cotMep('tr6e',c.edge,26)}
};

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
  const gx=(eo(seg(tau,-W_,W_*1.2))-1)*640,bx=K(u,[.5,0],[.72,34,eio]),by=K(u,[.5,0],[.61,-12,eo],[.72,0,eio])-6*nang('gio7'),br=.45*sin(T*1.3),rp=eo(seg(u,.12,.4)),rv=seg(u,.12,.22),wk=gx<-4?abs(sin(gx*.045))*5:0;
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

/* ---------- 8: màn kết. Chỉ nền đỏ trống đồng và chữ MÙI, cánh mai rơi ---------- */
NEED[8]=['c0','c7','trong'];
Sc[8]=c=>{
  const {P}=c,G=A.G,T=st.T,W=st.W,H=st.H;if(P<A.E1-.012)return;const mn=min(W,H),cx=G.C8.x,cy=G.C8.y;
  const L=[cx+W*.22*sin(T*.23-1.5)+A.m[0]*W*.06,cy-mn*.18*cos(T*.3)+A.m[1]*H*.05,mn*.34,mn*.64];nenTrong(cx,cy,G.R8,A.rot8(P)+T*.25,L,1+.03*n1(T*3));
  const p=seg(P,A.E1-.02,A.E1+.10),u=mn/1000;put([1,0,0,.62,cx+18*u,cy+44*u],[-300*u,-300*u,600*u,600*u],UR0,0,1,0,2,.55,[.10,0,0],0,0,0,0,0,0,0,0,0);
  // cánh mai và giấy vàng rơi
  st.ox=(W-1000*u)/2;st.oy=H-1000*u;st.u=u;flush();touch();st.artB=0;petals(st.low?18:40,.95*p,{v:1.2,blur:1.2});motes(st.low?16:36,[(-W/u+1000)/2,0,W/u,1000],hex('#FFD890'),.7*p,{r:3.4,d:1});
};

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

/* ================= Đạo diễn: nối kịch bản cuộn với sân khấu ================= */
const TT=[null,'intro','down','pan','pan','gate','pan','seal','end'];
const PH={on:false,phase:0,ready:false};let stage=null,fading=0,want=null,loadedN={},qual=1,slow=0,fast=0,hitBox=null,hitEls={};
const suf=()=>big?'-l':'-s';
const nmOf=k=>k+suf()+(VER[k+suf()]||'')+'.webp';
function tex(k){return TX[k]||(TX[k]=need(nmOf(k),REP.has(k)))}
const REP=new Set(['gach','gt','hoathi','nan','luoi','gachbong','hoado','bongla','van','go6']);
// cảnh nào đang được nhìn thấy ở tiến độ P (giống kịch bản gốc)
function actives(P){const L=[];for(let i=0;i<9;i++){const tau=P-i;let on;if(i===0)on=P<.74;else if(i===1)on=P>.44&&tau<1+W_+.01;else if(i===8)on=tau>-W_-.01;else on=tau>-W_-.01&&tau<1+W_+.01;
    if(on&&i>1&&i<8){if(tau<W_){const t=seg(tau,-W_,W_),ty=TT[i];if(ty==='gate'&&t<.49||ty==='seal'&&t<.1)on=false}if(tau>1-W_){const t=seg(tau,1-W_,1+W_),ty=TT[i+1];if(ty==='gate'&&t>.52||ty==='seal'&&t>.93||ty==='end'&&t>.99)on=false}}
    if(on)L.push(i)}return L}
const okScene=i=>!!Sc[i]&&(NEED[i]||[]).every(k=>tex(k).ok);
// nạp trước các cảnh gần nhất; máy tính (ảnh lớn) chỉ giữ 6 cảnh quanh chỗ đang xem để nhẹ bộ nhớ hình
function preload(P){const c=clamp(Math.round(P),0,8),o=[...Array(9).keys()].sort((a,b)=>abs(a-c-.2)-abs(b-c-.2)).filter(i=>Sc[i]);
  for(const i of big?o.slice(0,5):o){const l=NEED[i].filter(k=>!TX[k]);if(l.length){l.forEach(tex);return}if(!okScene(i))return}
  if(big){const giu=new Set(o.slice(0,6).flatMap(i=>NEED[i]).concat(NEEDQ));for(const i of o.slice(6))NEED[i].forEach(k=>{if(!giu.has(k))dropT(k)})}}
function dropT(k){const o=TX[k];if(o&&o.ok){gl.deleteTexture(o.t);delete TX[k];delete TX[nmOf(k)]}}

function size(el){el=el||stage;const W=el.clientWidth,H=el.clientHeight,cap=A.mobile?2:2,mpx=A.mobile?1.5e6:3.4e6;let d=min(window.devicePixelRatio||1,cap)*qual;d=min(d,Math.sqrt(mpx/(W*H)));d=max(d,.6);
  const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}st.W=W;st.H=H;st.dpr=w/W;st.mob=A.mobile;st.low=A.mobile||qual<.8;st.tiny=qual<.7;gl.viewport(0,0,w,h)}

function draw(P){
  const G=A.G,L=actives(P),W=st.W,H=st.H;n=0;nDraw=0;hits.length=0;cur=null;touch();
  gl.disable(gl.SCISSOR_TEST);gl.clearColor(.71,.157,.11,1);gl.clear(gl.COLOR_BUFFER_BIT);
  const sheetUp=st.mob&&P>=1&&P<7.84;st.artB=sheetUp?G.rT+G.rH+26:0;const bot=sheetUp?min(H,G.rT+G.rH+26):H;
  const mouse=A.m;
  const order=L.includes(0)&&L.includes(1)?[1,0]:L;tops=[];st.roof=undefined;
  for(const i of order){
    const tau=P-i,u=seg(tau,W_,1-W_),c={P,i,tau,u,ia:A.ia,ex:0,ey:0,edge:null,fade:0,sealT:0};let cam=[0,0,0],cl=[0,0,W,bot],clip=[0,0,0];
    const sy=Y=>G.oy+Y*G.u,sx=X_=>G.ox+X_*G.u;
    if(i===1){const m=eio(seg(P,.62,1.12));cam[1]=600*(1-m);c.introM=m;c.all=1}
    else if(tau<W_&&i>1){const t=seg(tau,-W_,W_),ty=TT[i];c.inT=t;
      if(ty==='down'){const e=eio(t),top=sy(G.yT+G.Hc*(1-e));cam[1]=G.Hc*(1-e);cl[1]=top;c.edge=G.yT+G.Hc*(1-e)}
      else if(ty==='pan'){const e=eio(t),l=sx(G.xL+G.Wd*(1-e));cam[0]=G.Wd*(1-e);cl[0]=l;c.edge=G.xL+G.Wd*(1-e)}
      else if(ty==='seal'){if(t<.92){const r=G.Rs*eio(seg(t,.1,.92));clip=[G.st.x,G.st.y,max(.01,r)];c.ring=r}}}
    if(tau>1-W_&&TT[i+1]){const t=seg(tau,1-W_,1+W_),ty=TT[i+1];c.outT=t;if(ty==='down')cam[1]=-G.Hc*eio(t);else if(ty==='pan')cam[0]=-G.Wd*eio(t);else if(ty==='seal')c.sealT=t;else if(ty==='end')c.fade=seg(t,.02,.42)}
    const drift=(clamp(tau,0,1)-.5)*(st.mob?28:38),hand=[1.6*n1(st.T*.35,3)+.7*n1(st.T*.9,4),1.3*n1(st.T*.31,5)+.6*n1(st.T*.8,6)];
    const px=[mouse[0]*-26+hand[0]*3,mouse[1]*-14+hand[1]*2.4-drift,0];c.cam=cam;
    tops.push([i,cl,clip]);win(cl[0],cl[1],cl[2],cl[3]);WN=cl;set({ox:G.ox,oy:G.oy,u:G.u,cam,par:px,ctr:[500,560],clip,sp:null,focus:null,pl:[],exp:1,sa:.42});
    st.scene=i;st.ga=1;atA=TX.c0;atB=TX['c'+(i===0?1:i===8?7:i)]||null;
    Sc[i](c);flush();st.focus=null;st.clip=[0,0,0];
  }
  gl.disable(gl.SCISSOR_TEST);win(0,0,W,bot);set({ox:G.ox,oy:G.oy,u:G.u,cam:[0,0,0],par:[0,0,0],ctr:[500,560],clip:[0,0,0],sp:null,pl:[]});atB=TX.c1;if(Sc.fx)Sc.fx(P);flush();
  // phim: tối góc, hạt mịn
  const vg=lerp(.20,.34,DARK(P));set({ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0]});fx('film',[0,0,W,bot],[[W*.5,bot*.48,W*.62,bot*.66],[.55,1.9,vg,0],[.038,max(1,st.dpr*.9),24,0],[.10,.03,.01,0]]);
  gl.disable(gl.SCISSOR_TEST)}
const DK=[.9,.1,1,.35,.2,1,.15,.7,.8],DARK=P=>{const a=clamp(P-.0,0,8),i=min(7,Math.floor(a));return lerp(DK[i],DK[i+1],ss(seg(a-i,.8,1)))};

/* ---------- vùng chạm trong suốt: giữ đúng thẻ thuyết minh, dê Mùi, bàn phím ---------- */
const LBL={nong:'Người trồng quất',hu:'Hũ mứt dán tem',noi:'Nồi mứt cuối năm',the3:'Ba điều Lành giữ khi đóng hộp',hop:'Hộp giấy gói tay',xe:'Xe về xưởng Lành',gio5:'Giỏ tre đan tay',nan:'Nan tre',phieu:'Phiếu kiểm và dấu son',gio7:'Mở giỏ Tết'};
function mkHit(id,kind){const src=kind==='goat'?document.querySelector('.goat[data-g="'+id.slice(1)+'"]'):document.querySelector('.hot[data-info="'+id+'"]');const b=document.createElement('div');b.className='ph-hit '+(kind==='goat'?'goat':'hot');b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label',(src&&src.getAttribute('aria-label'))||LBL[id]||'Chú dê Mùi');
  if(kind==='goat'){b.dataset.g=id.slice(1);b.innerHTML='<span class="gh"></span>';const go=e=>{e.stopPropagation();HOP[b.dataset.g]=st.T;A.hitGoat(b)};b.addEventListener('click',go);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(e)}})}
  else b.dataset.info=id;
  const k=kind==='goat'?id:'h'+id;b.addEventListener('pointerenter',()=>{HOV[k]=1});b.addEventListener('pointerleave',()=>{HOV[k]=0});b.addEventListener('focus',()=>{HOV[k]=1});b.addEventListener('blur',()=>{HOV[k]=0});hitBox.appendChild(b);return hitEls[id]={el:b,on:false}}
function layHits(P){const seen={},G=A.G;for(const [id,kind,x,y,w,h,d] of hits){if(P<1.1)break;const a=scr2(x,y,d),b=scr2(x+w,y+h,d);if((a[0]+b[0])/2<-8||(a[0]+b[0])/2>st.W+8||a[1]>(st.artB||st.H)-6||b[1]<4)continue;const tau=P-Math.floor(P);if(kind==='hot'&&(tau<W_*.8||tau>1-W_*.8))continue;seen[id]=1;const o=hitEls[id]||mkHit(id,kind);
    const s='translate('+a[0].toFixed(1)+'px,'+a[1].toFixed(1)+'px)',ww=(b[0]-a[0]).toFixed(1)+'px',hh=(b[1]-a[1]).toFixed(1)+'px';if(o.s!==s){o.s=s;o.el.style.transform=s}if(o.w!==ww){o.w=ww;o.el.style.width=ww}if(o.h!==hh){o.h=hh;o.el.style.height=hh}
    if(!o.on){o.on=true;o.el.hidden=false}}
  for(const id in hitEls){const o=hitEls[id];if(o.on&&!seen[id]){o.on=false;o.el.hidden=true}}}
let camHit=null;const scr2=(x,y,d)=>{const G=A.G,s=1;return [G.ox+x*G.u,G.oy+y*G.u]};

// màu chữ đầu trang đi theo cảnh nằm ngay sau nó: logo bên trái và nút bên phải đổi màu riêng
const INKS=['light','dark','light','dark','dark','light','dark','light','light'];let tops=[];
function inkAt(P,x){if(P<1.2)return P<.58?'light':'dark';const y=34;let r='dark';for(const [i,cl,ck] of tops){if(x<cl[0]||x>cl[2]||y<cl[1]||y>cl[3])continue;if(ck[2]>0&&Math.hypot(x-ck[0],y-ck[1])>ck[2])continue;r=INKS[i]}
  if(st.roof!==undefined&&x>st.roof)r='light';return r}
let bar_=null,lgX=0,ctX=0;
function inkTop(P){if(!bar_){bar_=document.querySelector('.bar')}const a=inkAt(P,st.W<821?st.W*.13:st.W*.075),b=inkAt(P,st.W<821?st.W*.75:st.W*.885);PH.ink=b;if(bar_.dataset.lg!==a)bar_.dataset.lg=a}
/* ---------- vòng đời ---------- */
let T0=0,manual=false,fadeT=0,lastDraw=0,err=0;
PH.take=P=>{ // kịch bản cuộn hỏi: khung này phim giấy lo hết được chưa?
  if(!PH.ready||dead)return false;const ok=actives(P).every(okScene);want=ok;
  if(!ok&&PH.phase){PH.phase=0;cv.style.transition='none';cv.style.opacity='0';off()}
  return PH.phase===2&&ok};
function off(){document.documentElement.classList.remove('phim-on');PH.on=false;if(hitBox)hitBox.hidden=true}
// thước đo nhịp hình trên máy thật: thêm ?do=1 vào địa chỉ, bình thường không hiện gì
const thuoc=/[?&]do=1/.test(location.search);let dm=null,df=[],dt_=0;
function doNhip(t){if(!dm){dm=document.createElement('div');dm.setAttribute('aria-hidden','true');dm.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;padding:6px 9px;border-radius:8px;background:rgba(0,0,0,.74);color:#fff;font:600 12px/1.4 monospace;pointer-events:none;white-space:pre';document.body.appendChild(dm)}
  if(df.length&&t-df[df.length-1]>400)df=[];df.push(t);if(df.length>90)df.shift();if(t-dt_>500&&df.length>10){dt_=t;const n=df.length-1;let mx=0;for(let i=1;i<=n;i++)mx=max(mx,df[i]-df[i-1]);dm.textContent=(1000*n/(df[n]-df[0])).toFixed(0)+' hình/giây, khung chậm nhất '+mx.toFixed(0)+' ms\n'+(dead?'đã về bản 2D':'độ nét '+(qual*100).toFixed(0)+'%, '+cv.width+'x'+cv.height)}}
PH.frame=(P,t,dt,inJ)=>{if(thuoc&&inJ)doNhip(t);if(!PH.ready||dead)return;if(!inJ){PH.live=false;if(CT&&CT.vis)ctaBat();return}PH.live=true;if(CT&&CT.on)ctaTat();
  if(!manual)st.T+=min(dt,50)/1000;st.dt=dt;preload(P);if(!want&&!actives(P).every(okScene))return;want=true;
  try{size();draw(P)}catch(e){if(++err>2||!gl||gl.isContextLost()){dead=true;off();cv.style.opacity='0';return}console.warn(e);return}
  if(PH.phase===0){PH.phase=1;fadeT=performance.now();cv.style.transition='opacity .7s ease-out';void cv.offsetWidth;cv.style.opacity='1';if(manual)fadeT-=9e3}
  if(PH.phase===1&&performance.now()-fadeT>720){PH.phase=2;PH.on=true;document.documentElement.classList.add('phim-on');hitBox.hidden=false}
  if(PH.phase===2){layHits(P);const rl=P>=5.98&&P<7?'dark':'light';if(stage.dataset.rail!==rl)stage.dataset.rail=rl;const sr=st.artB?(P>4.70&&P<5.12&&A.gateOn(P)?'gate':'1'):'0';if(stage.dataset.sheet!==sr)stage.dataset.sheet=sr;inkTop(P)}
  // dựng sẵn các hiệu ứng của những cảnh sau, mỗi khung hình một cái, để lúc chuyển cảnh không khựng
  if(PH.phase===2&&warmQ.length&&dt<40)warm([warmQ.shift()]);
  // máy yếu: hạ độ nét trước, vẫn chậm thì trả về bản 2D nhẹ
  if(!manual&&PH.phase===2&&!document.hidden)pace(dt)};
const warmQ=['paper','foil','sky','rays','haze','steam','wall','beam','floor','flame','jam','gobo','lacquer','vong','vien','film','flat'];
// giữ nhịp hình: hạ nét trước, vẫn quá chậm mới trả về bản 2D. Pin yếu hay chế độ tiết kiệm pin khoá 30 hình/giây thì không tính là máy yếu
let huge=0,bad=0,calm=0,tries=0,t2=0,cap=0,steady=0,probe=0,pq=1,pc=0,ps=0,sum=0,cnt=0;
function pace(dt){
  const now=performance.now();if(!t2)t2=now;if(now-t2<1400||loading){slow=huge=steady=0;return}   // lúc mới mở, ảnh còn đang tải thì chưa vội kết luận
  if(probe===1){pc++;ps+=dt;if(pc>26){probe=2;if(ps/pc>29){cap=1;qual=pq}else qual=.8;slow=0}return}
  if(dt>29&&dt<38)steady++;else steady=0;if(!probe&&steady>20){probe=1;pq=qual;qual=.55;return}
  if(dt>=60){if(++huge<5)return;huge=0;slow=99;sum+=dt*27;cnt+=27}else{huge=0;if(dt>(cap?42:24)){slow++;fast=0;sum+=dt;cnt++}else if(++fast>30)slow=max(0,slow-1)}
  if(dt<19)calm++;else if(dt>24)calm=0;if(calm>260&&qual<1&&tries<2){calm=0;tries++;qual=min(1,qual*1.25)}
  if(slow>26){const av=sum/max(1,cnt);slow=sum=cnt=0;if(qual>.52)qual=max(.5,qual*.8);else if(av>42&&++bad>3){dead=true;off();cv.style.transition='opacity .4s';cv.style.opacity='0';A.redraw()}}}
PH.busy=()=>PH.ready&&!dead&&PH.live!==false;
PH.debug={st,set:(T)=>{manual=true;st.T=T},all:()=>{for(let i=0;i<9;i++)(NEED[i]||[]).forEach(tex)},okAll:()=>[...Array(9).keys()].map(okScene),nd:()=>nDraw,F:()=>F,big:v=>{big=v},hits:()=>hits.map(h=>h[0]),qual:()=>[qual,st.dpr],TX};
function start(){
  A=window.__lanh;if(!A||!A.G||!A.hitGoat)return;stage=document.querySelector('.stage');if(!stage)return;
  const c=document.createElement('canvas');c.className='phim';c.setAttribute('aria-hidden','true');c.style.opacity='0';stage.insertBefore(c,stage.querySelector('.sheet')||null);
  big=!(A.mobile||(screen.width<=820)||(navigator.deviceMemory&&navigator.deviceMemory<4));
  try{if(!initGL(c)){c.remove();return}}catch(e){c.remove();return}
  F={};for(const k in FR){const f=FR[k],D_=DIM[f[0]];F[k]=[f[0],f[1],[f[2][0]/D_[0],f[2][1]/D_[1],f[2][2]/D_[0],f[2][3]/D_[1]]]}
  hitBox=document.createElement('div');hitBox.className='ph-hits';hitBox.hidden=true;stage.insertBefore(hitBox,c.nextSibling);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;off();PH.phase=0;c.style.opacity='0';A.kick&&A.kick()});
  PH.ready=true;window.__phim=PH;datQua();A.kick()}

DIR=(document.currentScript&&document.currentScript.src||location.origin+'/phim/x').replace(/[^/]*$/,'');start();
})();
