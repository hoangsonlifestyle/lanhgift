/* Phim giấy Mùi Lành (Tết Đinh Mùi 2027). Dựng từ bộ minh hoạ 2D của trang, chạy trên WebGL2. */
(()=>{'use strict';
const FR={"te1":[3,[159.0,189.5,182.11,145.79],[985,20,1331,297]],"te2":[3,[409.0,193.5,182.11,145.79],[1371,20,1717,297]],"te3":[3,[641.0,189.5,218.42,145.79],[530,20,945,297]],"ph":[3,[-32.54,-6.5,65.33,297.33],[198,20,296,466]],"dy":[3,[-4,-6,122.22,12.22],[1639,640,1859,662]],"cd":[3,[280,656,84.21,84.21],[1757,292,1917,452]],"rb":[3,[764,626,128.42,122.11],[1757,20,2001,252]],"ry":[3,[630,704,170.0,60.0],[1639,492,1945,600]],"gl":[3,[290,694,422.5,50.0],[198,640,874,720]],"ha":[3,[368,560,292.0,96.0],[1074,337,1585,505]],"hb":[3,[370,588,288.0,150.29],[530,337,1034,600]],"hc":[3,[364,544,300.0,78.29],[1074,545,1599,682]],"hd":[3,[470,545,88.0,193.14],[336,20,490,358]],"he":[3,[464,632,72.0,72.0],[336,398,480,542]],"co3":[3,[-14,-40,106.15,1120.0],[20,20,158,1476]],"cotr":[5,[-20,-70,40.0,882.61],[20,20,66,1035]],"sao":[5,[-40,-12,400.0,24.0],[1041,495,1641,531]],"den":[5,[406,120,188.42,116.32],[511,20,869,241]],"ba5":[5,[88,708,824.0,116.0],[511,281,1747,455]],"bn5":[5,[38,330,198.0,404.0],[106,20,403,626]],"sk":[5,[-8,-182,16.47,188.24],[443,20,471,340]],"wv5":[5,[336,-16,328.24,32.35],[443,495,1001,550]],"tr6":[6,[60,140,180.0,216.25],[1267,543,1555,889]],"th6":[6,[240,286,64.12,460.0],[770,20,879,802]],"pk":[6,[678,214,254.44,452.22],[272,20,730,834]],"ck6":[6,[724,384,38.18,36.36],[1595,543,1679,623]],"ds6":[6,[-52,-52,104.0,104.0],[1790,451,1998,659]],"cd6":[6,[-60,-190,120.0,230.0],[1790,20,1994,411]],"db1":[6,[150,396,192.5,368.12],[919,20,1227,609]],"db2":[6,[270,352,130.0,120.0],[919,649,1140,853]],"bx6":[6,[258,692,484.38,86.25],[272,893,1047,1031]],"kl":[6,[-96,-96,254.21,254.21],[1267,20,1750,503]],"tr6e":[6,[-10,-60,176.67,1160.0],[20,20,232,1412]],"cs":[2,[78,160,272.26,340.0],[20,20,442,547]],"ke":[2,[640,330,360.0,70.32],[1330,833,1888,942]],"h1":[2,[668,228,80.0,118.33],[1883,20,2027,233]],"h2":[2,[758,250,72.22,96.11],[1495,298,1625,471]],"h3":[2,[840,214,86.11,132.22],[1031,298,1186,536]],"to":[2,[-23.75,-6.25,47.65,89.41],[1762,298,1843,450]],"ot":[2,[-16.53,-6.25,33.53,95.29],[1665,298,1722,460]],"mo":[2,[796,352,48.12,118.12],[1883,273,1960,462]],"dg":[2,[26,652,138.24,162.35],[756,20,991,296]],"ni":[2,[718,768,276.47,72.35],[1495,670,1965,793]],"cu":[2,[372,770,260.0,66.47],[848,812,1290,925]],"kg":[2,[412.0,746.5,176.25,80.0],[1665,502,1947,630]],"nb":[2,[254,644,492.5,100.0],[20,812,808,972]],"nt":[2,[222,680,556.0,112.0],[482,576,1455,772]],"th":[2,[520,430,156.0,332.0],[482,20,716,518]],"mg":[2,[-40,-34,560.0,164.14],[1031,20,1843,258]],"u1":[4,[-40,430,1980.0,310.0],[20,2637,1010,2792]],"u2":[4,[-40,560,1980.0,240.0],[20,1805,1604,1997]],"u3":[4,[-40,672,1580.0,150.48],[20,2439,1679,2597]],"du":[4,[-40,782,1120.0,132.17],[20,2832,1308,2984]],"cg":[4,[-40,872,1180.0,188.57],[20,1567,1259,1765]],"nh1":[4,[-87.0,-125.0,174.38,132.5],[537,1271,816,1483]],"di":[4,[-149.0,-155.5,298.12,162.5],[20,999,497,1259]],"cl0":[4,[-173.0,-300.0,346.0,307.33],[1283,524,1802,985]],"ro":[4,[-42,-94,84.12,110.0],[1842,428,1985,615]],"tr1":[4,[-87.27,-348.55,173.33,359.26],[924,20,1158,505]],"tr2":[4,[-69.31,-283.65,146.4,294.4],[1842,20,2025,388]],"ca1":[4,[-14,-284,28.12,292.5],[1198,20,1243,488]],"ca2":[4,[-136,-118,272.41,214.48],[579,920,974,1231]],"bu1":[4,[-104,-110,212.0,136.0],[20,1299,338,1503]],"bu2":[4,[-104,-110,212.0,136.0],[856,1323,1174,1527]],"cot4":[4,[-54,-338,108.28,346.21],[727,20,884,522]],"bien":[4,[-122,-282,242.5,290.0],[1283,20,1671,484]],"xm":[4,[-76.0,-172.0,177.22,186.11],[924,545,1243,880]],"mh":[4,[-40,-8,560.0,198.46],[1014,1025,1742,1283]],"mc":[4,[378,166,844.0,108.0],[20,2037,1286,2199]],"cx":[4,[-14,240,92.31,722.31],[20,20,140,959]],"li":[4,[-8,342,74.48,536.55],[579,20,687,798]],"bx":[4,[608,256,384.21,84.21],[20,2239,750,2399]],"cl":[4,[552,322,256.43,628.57],[180,20,539,900]],"da":[4,[-40,858,400.0,92.31],[1348,2637,1868,2757]],"b0":[1,[-76.1,-21.31,158.24,35.88],[913,2847,1182,2908]],"b1":[1,[-79.0,-53.0,76.47,55.29],[383,2847,513,2941]],"b2":[1,[-36.0,-77.0,40.0,79.41],[275,2847,343,2982]],"n1":[1,[-40,440,1780.65,261.29],[368,2645,1472,2807]],"n2":[1,[-40,540,1780.0,240.0],[20,2161,1711,2389]],"n3":[1,[-40,660,1780.0,200.0],[20,1881,2156,2121]],"n4":[1,[-40,748,1780.0,342.5],[20,989,2156,1400]],"re":[1,[762,934,206.67,146.67],[368,2429,616,2605]],"hut":[1,[-1.5,655.5,143.33,90.67],[20,2686,235,2822]],"tre":[1,[-68.31,-282.65,144.8,292.8],[469,1440,650,1806]],"than":[1,[790,470,140.0,366.45],[742,20,959,588]],"canh":[1,[486,384,196.32,116.32],[1751,2161,2124,2382]],"c0":[1,[650,96,480.28,474.65],[20,20,702,694]],"c1":[1,[592,292,288.03,282.39],[20,1440,429,1841]],"c2":[1,[862,298,316.2,310.56],[1511,20,1960,461]],"c3":[1,[648,84,316.2,310.56],[1511,501,1960,942]],"c4":[1,[794,86,332.39,326.06],[999,20,1471,483]],"c5":[1,[664,250,224.65,218.31],[690,1440,1009,1750]],"c6":[1,[802,58,216.2,210.56],[1049,1440,1356,1739]],"k1":[1,[486,422,162.11,114.21],[1751,2422,2059,2639]],"k2":[1,[486,422,162.11,114.21],[20,2429,328,2646]],"f4":[1,[208.64,738.76,37.78,85.0],[1905,2679,1973,2832]],"f5":[1,[234.44,738.76,37.78,85.0],[2013,2679,2081,2832]],"f1":[1,[183.56,527.06,105.0,236.67],[999,523,1188,949]],"f2":[1,[162,424,148.0,132.0],[1725,1440,2021,1704]],"f3":[1,[228,540,152.11,140.0],[1396,1440,1685,1706]],"r1":[1,[676,742,188.24,44.12],[553,2847,873,2922]],"r2":[1,[672,752,196.11,86.11],[1512,2679,1865,2834]],"mn7":[7,[594,258,402.5,88.12],[20,822,664,963]],"kc7":[7,[640,322,312.0,508.0],[20,20,488,782]],"cd7":[7,[-31.5,-7.5,63.33,319.33],[1426,20,1521,499]],"ph7":[7,[735,176,120.0,120.0],[1561,492,1777,708]],"cq7":[7,[52,718,144.44,108.33],[528,573,788,768]],"tq7":[7,[8,470,236.25,270.0],[1561,20,1939,452]],"nm7":[7,[-186,-60,686.4,410.4],[528,20,1386,533]],"be7":[7,[-316,-52,632.0,126.0],[828,748,1776,937]],"bc7":[7,[-41.2,-70.0,82.78,86.11],[1817,492,1966,647]],"hs7":[7,[-22,-58,48.0,74.0],[1817,687,1913,835]],"dt":[0,[-45.3,-59.0,80.38,64.23],[1174,1652,1383,1819]],"dd":[0,[6.0,-79.04,49.62,58.08],[1174,1859,1303,2010]],"q":[0,[-66,-72,132.0,138.0],[1689,888,2019,1233]],"qx":[0,[-66,-72,132.0,138.0],[303,1631,501,1838]],"q1":[0,[-30,-32,60.0,62.0],[541,1867,661,1991]],"q2":[0,[-30,-32,60.0,62.0],[1899,1869,2019,1993]],"q3":[0,[-30,-32,60.0,62.0],[496,2031,616,2155]],"l1":[0,[-6,-34,118.0,68.0],[1623,1869,1859,2005]],"l2":[0,[-6,-34,118.0,68.0],[220,1878,456,2014]],"l3":[0,[-6,-34,118.0,68.0],[1343,2044,1579,2180]],"the":[0,[-125.0,-270.5,74.0,115.5],[1763,1598,1911,1829]],"sun":[0,[-96,-96,192.0,192.0],[20,932,404,1316]],"m1":[0,[-42,-42,84.21,84.21],[1520,1644,1680,1804]],"m2":[0,[-42,-42,84.21,84.21],[1423,1844,1583,2004]],"m3":[0,[-42,-42,84.21,84.21],[20,1849,180,2009]],"mn":[0,[-16,-20,32.0,40.0],[1904,2033,1968,2113]],"mp":[0,[-15,-13,30.0,26.25],[132,2054,204,2117]],"nh":[0,[184,-52,208.24,236.47],[1653,20,2007,422]],"ma":[0,[-20.0,-118.0,279.26,126.67],[757,1652,1134,1823]],"mb":[0,[-28.0,-98.0,192.59,106.67],[757,1863,1017,2007]],"dl":[0,[-51.0,-6.5,102.5,241.25],[1689,462,1853,848]],"mu1":[0,[-56,-56,112.17,112.17],[444,1333,702,1591]],"mu2":[0,[-56,-56,112.17,112.17],[742,1333,1000,1591]],"hop":[0,[-134,-188,296.0,196.0],[1054,932,1572,1275]],"gb":[0,[-156,-212,312.35,52.35],[656,2050,1187,2139]],"gt":[0,[-150,-176,300.0,190.0],[444,932,1014,1293]],"gv":[0,[-158,-198,316.32,40.0],[656,2179,1257,2255]],"gd":[0,[-54,-203,108.0,217.0],[1397,20,1613,454]],"gq":[0,[-112,-322,224.21,156.32],[1054,1315,1480,1612]],"gc":[0,[-128,-314,58.42,174.21],[1612,1273,1723,1604]],"gn":[0,[62,-290,70.0,150.0],[1763,1273,1896,1558]],"nc":[0,[-36,-86,76.11,94.44],[20,1639,157,1809]],"na":[0,[-68,-342,136.11,296.11],[20,20,265,553]],"nd":[0,[-48,-416,88.0,98.0],[541,1631,717,1827]],"ta":[0,[-18,-22,136.11,58.33],[1619,2045,1864,2150]],"bt":[0,[-20,-20,40.0,40.0],[20,2049,92,2121]],"xa":[0,[170,470,526.0,220.0],[305,20,1357,460]],"xb":[0,[206,528,672.0,196.0],[305,500,1649,892]],"xw":[0,[-55,-55,110.45,110.45],[20,1356,263,1599]]};
const DIM={"0":[2048,2276],"1":[2176,3004],"2":[2048,992],"3":[2048,1496],"4":[2048,3004],"5":[2048,1056],"6":[2048,1432],"7":[2048,984]};
const VER={"bongla-l":".6ea4c94b","bongla-s":".384852fe","c0-l":".6488cddb","c0-s":".aecb1002","c1-l":".6238a472","c1-s":".831bfcb6","c2-l":".3f5fe84d","c2-s":".3bf8e2fb","c3-l":".1929ddd7","c3-s":".90616822","c4-l":".f97a0ca5","c4-s":".74db51b5","c5-l":".f35cf85b","c5-s":".223997dc","c6-l":".a2cb439a","c6-s":".7d56ff0d","c7-l":".f5c526c2","c7-s":".4e95c1f5","gach-l":".f9672d8a","gach-s":".bc3f50e3","gachbong-l":".ef3aa0da","gachbong-s":".422f20dc","go6-l":".f22e53e4","go6-s":".cff6d2ae","gt-l":".ff23f89d","gt-s":".5267645c","hoado-l":".9f58971b","hoado-s":".90c2ef3f","hoathi-l":".6e73a3bb","hoathi-s":".2fef9fa2","luoi-l":".e2632777","luoi-s":".a97a486b","nan-l":".2d90fd7b","nan-s":".462dc730","trong-s":".2641e297","van-l":".1057963f","van-s":".4b766763"};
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
const LIGHT=`uniform vec3 uAmb,uKey,uFog,uRim;uniform vec2 uKd,uRd;uniform vec4 uPl[4];uniform vec3 uPc[4];uniform int uNp;uniform vec4 uClip;uniform float uExp;uniform vec2 uGr;
vec3 lit(vec2 w,vec2 n,float d){vec3 L=uAmb+uKey*max(0.,1.-dot(n,uKd)*1.25);
 for(int i=0;i<uNp;i++){vec3 v=vec3(uPl[i].xy-w,uPl[i].z);float q=dot(v,v),r=uPl[i].w*uPl[i].w;float a=r/(r+q);v*=inversesqrt(q);L+=uPc[i]*a*a*max(0.,v.z*.7+.3+dot(n,v.xy)*1.1);}return L;}
// pha màu của cảnh. uGr.x: đậm lại vùng màu trung gian (trắng giữ nguyên, vùng tối dừng ở mức êm mắt), uGr.y: độ tươi
vec3 tone(vec3 c){c*=uExp;const vec3 LM=vec3(.2126,.7152,.0722);c*=pow(clamp(mix(dot(c,LM),max(c.r,max(c.g,c.b)),.6),.13,1.),uGr.x);c=max(mix(vec3(dot(c,LM)),c,uGr.y),0.);return mix(c,.80+.20*(1.-exp(-(c-.80)/.20)),step(.80,c));}
float dth(){return (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;} // rung nửa nấc màu cho vùng chuyển sắc rộng khỏi hiện vệt
float clipA(){if(uClip.z==0.)return 1.;float d=distance(gl_FragCoord.xy,uClip.xy);return uClip.z>0.?clamp(uClip.z-d+.5,0.,1.):clamp(d+uClip.z+.5,0.,1.);}
`;
const FS_S=HEAD+LIGHT+`uniform sampler2D uA,uB,uD;uniform float uDs;
in vec2 vUv;in vec2 vP;in vec2 vW;flat in vec4 vR;flat in vec4 vPa;flat in vec4 vCo;flat in vec4 vMi;flat in vec4 vEx;flat in vec2 vTx;in vec2 vQ;out vec4 o;
vec4 S(vec2 uv,float l){uv=clamp(uv,vR.xy,vR.zw);return vEx.x<.5?textureLod(uA,uv,l):textureLod(uB,uv,l);}
const vec2 V[7]=vec2[7](vec2(.0,.52),vec2(.45,.25),vec2(.45,-.27),vec2(0.,-.95),vec2(-.82,-.42),vec2(-.80,.48),vec2(.88,.05));
vec4 blurS(vec2 uv,float r,float al){float px=r*abs(vTx.x)*vEx.z;if(px<.75)return S(uv,al);float l=max(al,log2(max(1.,px*.62)));vec4 c=S(uv,l);for(int i=0;i<7;i++)c+=S(uv+V[i]*r*vTx,l);return c*.125;}
void main(){float cl=clipA();if(cl<=0.)discard;float k=vPa.z;
 if(k>1.5){ // chấm sáng, hạt bụi, ngôi sao: không cần ảnh
  float r=length(vQ);float f;if(k<2.5)f=exp(-r*r*4.2)-.015;else if(k<3.5){vec2 a=abs(vQ);f=clamp(1.-pow(pow(a.x,.55)+pow(a.y,.55),1.8),0.,1.);f=pow(f,.8)*1.4;}else if(k<4.5)f=smoothstep(1.,.12,r)*.72;else f=smoothstep(1.,.55,abs(vQ.y));
  f=clamp(f,0.,1.)*vPa.w*cl;o=vec4(vCo.rgb*f,f*(1.-vMi.w));return;}
 vec2 ts=vEx.zw;vec2 dx=dFdx(vUv)*ts,dy=dFdy(vUv)*ts;float al=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))+.10);
 vec4 c=blurS(vUv,vPa.y,al);
 if(k>.5){float a=c.a*vPa.w*cl;o=vec4(vCo.rgb*a,a);return;}
 if(c.a<.004)discard;
 vec3 alb=c.rgb/c.a;alb*=alb;
 float det=vMi.y/(1.+vPa.y*.7);vec4 t=texture(uD,(vP+vEx.y*37.)*uDs);vec2 n=(t.rg-.5)*.7*det;
 vec3 L=lit(vW,n,vPa.x);alb*=1.+(t.b-.5)*.11*det;float e=vCo.a;
 vec3 col=alb*vCo.rgb*mix(L,vec3(1.),e);
 if(vMi.x>0.){vec2 r=uRd*vTx;float q=S(vUv+r*3.2,max(al,1.)).a*.6+S(vUv+r*8.,max(al,2.)).a*.4;col+=uRim*vMi.x*.34*max(0.,c.a-q)*(.12+alb*1.5);}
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
 vec2 d=vW-uP[3].xy;float r=length(d);c+=uP[4].rgb*exp(-r/uP[3].z)+uP[5].rgb*exp(-r/uP[3].w);float n=N(vW*.00042+uT*.0012).r-.5;c*=1.+n*uP[2].a;vec4 t=texture(uD,vW*uDs*.8);c*=1.+(t.b-.5)*.016;o=vec4(sqrt(max(tone(c),0.))+dth()*1.4,1.)*uA0*clipA();}`,
// tia nắng toả từ mặt trời, có hơi nước trôi qua
rays:`void main(){vec2 d=vW-uP[0].xy;float r=length(d),a=atan(d.y,d.x);float k1=floor(uP[0].z+.5)/6.28318,k2=floor(uP[0].z*2.+.5)/6.28318;float n=textureLod(uN,vec2(a*k1,uT*.004),3.4).g*.62+textureLod(uN,vec2(a*k2+.3,-uT*.006),3.).b*.38;n=smoothstep(uP[1].x,uP[1].y,n);
 float f=smoothstep(0.,uP[0].w*.42,r)*exp(-r/uP[0].w*1.35);float dust=.88+.24*textureLod(uN,vW*.0006+vec2(-uT*.004,uT*.003),2.).r;f*=mix(uP[1].z,1.,n)*dust*uP[2].a*uA0;f*=smoothstep(uP[3].x,uP[3].y,dot(normalize(d),uP[3].zw));o=vec4(uP[2].rgb*f+dth()*step(.002,f),0.)*clipA();}`,
// sương mỏng nằm ngang giữa hai lớp giấy
haze:`void main(){float n=N(vW*vec2(.0007,.0021)+vec2(uT*.0045,0.)).r*.6+N(vW*vec2(.0016,.0042)+vec2(-uT*.007,uT*.001)).g*.4;float y=smoothstep(0.,uP[1].x,v.y)*smoothstep(1.,uP[1].y,v.y);float a=y*mix(1.,smoothstep(.22,.72,n)*1.5,uP[1].z)*uP[0].a*uA0*clipA();a=clamp(a,0.,1.);o=vec4(uP[0].rgb*a,a*uP[1].w);}`,
// luồng sáng từ cửa sổ, chụp đèn: hình thang mềm mép, bụi bay bên trong
beam:`void main(){float t=v.y;float w=mix(uP[0].x,uP[0].y,t),c=mix(uP[0].z,uP[0].w,t);float x=(v.x-c)/max(w,1e-3);float e=mix(uP[1].x,uP[1].y,t);float f=exp(-x*x*(2.6-e))*smoothstep(1.35,.55,abs(x));f*=mix(1.,exp(-t*uP[1].z),.9)*smoothstep(0.,.10,t)*smoothstep(1.,.50,t);
 float n=N(vW*.0013+vec2(uT*.008,-uT*.005)).r*.65+N(vW*.0034+vec2(-uT*.012,uT*.004)).g*.5;f*=.78+n*.42;if(uP[1].w>0.){float b=abs(fract(x*uP[1].w*.5+.5)-.5)*2.;f*=.72+.28*smoothstep(.0,.9,b);}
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
 float e=fwidth(f0)*1.2+.075;float a0=smoothstep(-e,e,f0),a1=smoothstep(-e,e,f1),a2=smoothstep(-e,e,f2);
 vec3 c=uP[1].rgb;c=mix(c,uP[2].rgb,a1);c=mix(c,uP[3].rgb,a2);c*=1.+.10*smoothstep(-.1,.4,f1);
 float a=a0*smoothstep(0.,.05,h)*uA0*clipA();o=vec4(c*a,a*.92);}`,
// mặt mứt sánh trong nồi: gợn, ánh lửa, bọt
jam:`float H(vec2 s){return N(s*.42+vec2(uT*.011,uT*.007)).r*.62+N(s*.95-vec2(uT*.017,-uT*.012)).g*.38;}
void main(){vec2 p=v*2.-1.;float r=dot(p,p);if(r>1.)discard;vec2 s=vec2(p.x*1.05,p.y*.30);float t=uT;float h=H(s);const float e=.035;vec2 g=vec2(H(s+vec2(e,0.))-H(s-vec2(e,0.)),H(s+vec2(0.,e))-H(s-vec2(0.,e)))*uP[3].x;
 vec3 c=mix(uP[0].rgb,uP[1].rgb,smoothstep(.25,.78,h+g.y*.10));c*=mix(1.08,.80,pow(r,1.7));c+=uP[1].rgb*.35*exp(-dot(p-vec2(.05,.5),p-vec2(.05,.5))*3.);
 for(int i=0;i<9;i++){float fi=float(i),q0=t*(.20+.035*fi)+fi*.37,ph=fract(q0),id=floor(q0);vec2 bp=vec2(sin(fi*2.4+id*1.9)*.66,cos(fi*1.7+id*2.3)*.56);vec2 q=(p-bp)*vec2(1.,.62);float R=(.026+.030*fract(fi*.618))*(.5+.6*ph);float d=length(q)/R;float on=smoothstep(0.,.12,ph)*smoothstep(1.,.90,ph);float dome=smoothstep(1.,.75,d),ring=smoothstep(1.06,.9,d)*smoothstep(.62,.9,d);c=mix(c,uP[1].rgb*1.25,dome*.40*on);c+=uP[2].rgb*ring*.22*on;c+=uP[2].rgb*smoothstep(.5,.0,length(q/R-vec2(-.30,-.34)))*.42*on;}
 float sp=smoothstep(.74,1.22,.5+g.x*1.7-g.y*3.0);c+=uP[2].rgb*sp*sp*.26;float fr=pow(max(0.,-p.y*.9+.1),2.);c+=uP[2].rgb*fr*.30*(.6+h);
 float rp=uP[3].y;if(rp>0.){float d=length(p*vec2(1.,.92)-vec2(0.,.12));for(int k=0;k<3;k++){float q=d-rp*(1.-.24*float(k));c+=uP[2].rgb*exp(-q*q*900.)*(1.-rp)*(.8-.22*float(k));c-=uP[0].rgb*exp(-(q-.05)*(q-.05)*700.)*(1.-rp)*.8;}}
 c=max(c,0.)*uP[3].z;float ed=smoothstep(1.,.965,r);o=vec4(sqrt(max(tone(c),0.)),1.)*ed*uA0*clipA();}`,
// bóng lá, bóng cửa chớp lay trên tường
gobo:`void main(){vec2 p=vW*uP[0].x+uP[0].yz;p+=vec2(sin(uT*.7+p.y*4.),cos(uT*.53+p.x*4.))*.010;float lf=textureLod(uTx,p,4.2).r*.5+textureLod(uTx,p,5.2).r*.5;lf=smoothstep(.30,1.,lf);
 vec2 q=(vW-uP[2].xy);q.x-=q.y*uP[3].x;vec2 e=abs(q)/uP[2].zw;float win=smoothstep(1.,1.-uP[3].z,e.x)*smoothstep(1.,1.-uP[3].z,e.y);float bar=1.;if(uP[3].y>0.){float b=abs(fract(q.x/uP[2].z*.5*uP[3].y+.5)-.5)*2.;bar=smoothstep(.05,.05+uP[3].z*.8,b);float h=abs(q.y/uP[2].w);bar*=smoothstep(.03,.03+uP[3].z*.5,h);}
 float s=mix(1.,lf,uP[1].a)*mix(1.-uP[3].w,1.,win*mix(1.,bar,.85));s=mix(1.,s,uA0);float a=(1.-s)*clipA();o=vec4(uP[1].rgb*a,a);}`,
// bàn sơn mài: mặt bóng soi tường vàng, vệt cửa sổ, chỉ vàng
lacquer:`void main(){float y=uR.y+v.y*uR.w;float t=clamp((y-uP[0].x)/(uP[0].y-uP[0].x),0.,1.);float n=textureLod(uN,vec2(vW.x*.0009,y*.003),2.).r-.5;vec3 c=uP[1].rgb*lit(vec2(vW.x,y),vec2(0.),1.);
 if(y<uP[0].y){float fr=pow(1.-t,2.);c=mix(c,uP[2].rgb*.86,fr*uP[2].a);float x=(vW.x-uP[0].z)/(420.*(1.+t));c+=vec3(1.,.80,.58)*exp(-x*x)*(.10-.06*t)*(1.+n*.5);
  float ln=smoothstep(2.6,.4,abs(y-(uP[0].y-13.)))*.8+.5*smoothstep(1.8,.2,abs(y-(uP[0].y-21.)));c=mix(c,uP[3].rgb,clamp(ln,0.,1.)*.75);}
 else{float k=(y-uP[0].y);c*=.90;c+=vec3(1.,.80,.62)*exp(-k/12.)*.10;float g=smoothstep(2.8,.6,abs(k-34.))+smoothstep(1.8,.3,abs(k-43.))*.7;c=mix(c,uP[3].rgb*.95,clamp(g,0.,1.)*.6);}
 o=vec4(sqrt(max(tone(c),0.)),1.)*clipA();}`,
// mặt phẳng nằm (sàn, bàn) theo phối cảnh, vân lặp
floor:`void main(){float yy=uR.y+v.y*uR.w;float z=uP[0].y/max(1.,(yy-uP[0].x));vec2 uv=vec2((vW.x-uP[0].z)*z,uP[0].w*z)*uP[1].xy;vec2 ds=vec2(textureSize(uTx,0));vec2 dx=dFdx(uv)*ds,dy=dFdy(uv)*ds;float l=max(0.,.5*log2(max(dot(dx,dx)*.6+dot(dy,dy)*.4,1.))-.3);vec3 a=textureLod(uTx,uv,l).rgb;a*=a;if(uP[4].a>0.)a*=uP[4].rgb;vec4 t=texture(uD,vec2(vW.x*z,yy*1.4)*uDs);
 vec2 n=(t.rg-.5)*uP[1].z*.4;vec3 c=a*lit(vec2(vW.x,yy),n,1.)*(1.+(t.b-.5)*.08);
 vec2 h=vec2(vW.x-uP[2].x,yy-uP[2].y);float g=exp(-h.x*h.x/(uP[2].z*uP[2].z))*exp(-max(0.,h.y)/uP[2].w)*step(0.,h.y);c+=uP[3].rgb*g*(.35+a)*(.9+N(vec2(vW.x*.002,yy*.0006)).r*.2);
 c*=mix(1.,smoothstep(0.,1.,v.y*uP[1].w+.25),.12);o=vec4(sqrt(max(tone(c),0.)),1.)*uA0*clipA();}`,
// tường, vải, giấy dán: vân lặp phẳng, có đèn
wall:`void main(){vec2 uv=(vW-uP[0].xy)/uP[0].zw;vec4 tx=texture(uTx,uv);vec3 a=tx.rgb*tx.rgb;if(uP[2].a>0.)a*=uP[2].rgb;float big=N(vW*.00055).r*.6+N(vW*.0017+.3).g*.4;a*=1.+(big-.5)*uP[1].x;vec4 t=texture(uD,vW*uDs);vec2 n=(t.rg-.5)*.7*uP[1].y;vec3 c=a*lit(vW,n,.4)*(1.+(t.b-.5)*.10*uP[1].y);c=mix(c,uFog,uP[1].z);o=vec4(sqrt(max(tone(c),0.)),1.)*uA0*clipA();}`,
// mặt trống đồng Ngọc Lũ in phẳng bằng nhũ vàng dịu: không nổi khối, không bóng đổ, nhạt dần về phía chữ
trong:`void main(){vec2 p=v*2.-1.;float r=length(p);float S=float(textureSize(uTx,0).x);vec2 dx=dFdx(v)*S,dy=dFdy(v)*S;float m=textureLod(uTx,v,max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))+uP[1].w)).r;
 float g=textureLod(uN,vW*uP[0].w+vec2(uT*.006,-uT*.004),3.).r;vec3 c=mix(uP[2].rgb,uP[3].rgb,smoothstep(.25,.8,g));float d=length((vW-uP[0].xy)/uP[0].z);float a=m*mix(uP[1].x,uP[1].y,smoothstep(uP[1].z*.35,uP[1].z,d))*uA0*clipA();o=vec4(sqrt(c)*a,a);}`,
// vòng ngắm mảnh trên tường
vong:`float ln(float d,float w){return smoothstep(w+1.1,w-.3,abs(d));}
void main(){vec2 p=vW-uP[0].xy;float r=length(p),a=atan(p.y,p.x);float m=ln(r-uP[0].w,1.2)*.75;float ds=smoothstep(.28,.36,abs(fract(a/6.28318*uP[2].y*8.+uT*.02)-.5));m=max(m,ln(r-uP[0].z,1.3)*ds);vec2 q=abs(p);m=max(m,ln(min(q.x,q.y),1.1)*step(288.,max(q.x,q.y))*step(max(q.x,q.y),378.));float al=m*uP[1].a*uA0*clipA();o=vec4(uP[1].rgb*al,al);o.rgb=sqrt(max(uP[1].rgb,0.))*al;}`,
// viền sáng của vòng son loang
vien:`void main(){vec2 p=(v*2.-1.)*uR.z*.5;float d=length(p)-uP[0].x;float g=exp(-d*d/90.)*.95+exp(-abs(d)/22.)*.35;float s=smoothstep(60.,0.,d)*step(0.,d)*.35;o=vec4(uP[1].rgb*g*clipA(),s*(1.-min(1.,g)));}`,
// quầng sáng mềm
glow:`void main(){vec2 p=(v*2.-1.);float r=length(p);float f=pow(max(0.,1.-r),uP[0].x)*uA0*clipA();o=vec4(uP[1].rgb*f+dth()*1.4*step(.002,f),f*uP[1].a);}`,
// tấm che đen/đỏ chuyển cảnh
flat:`void main(){float a=uP[0].a*uA0*clipA();o=vec4(uP[0].rgb*a,a);}`,
// dải nền màu trơn có thớ giấy
paper:`void main(){vec4 t=texture(uD,vW*uDs);vec3 c=mix(uP[0].rgb,uP[1].rgb,smoothstep(0.,1.,v.y));float big=N(vW*.0009).r-.5;vec2 n=(t.rg-.5)*.7*uP[2].x;c*=lit(vW,n,1.)*(1.+(t.b-.5)*.11*uP[2].x+big*uP[2].y);c=mix(c,uFog,uP[2].z);o=vec4(sqrt(max(tone(c),0.))+dth()*1.4,1.)*uA0*clipA();}`
};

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

/* ================= Các cảnh ================= */
let A=null;                 // liên kết với kịch bản cuộn (window.__lanh)
const Sc=[],NEED=[];        // cảnh và ảnh cần cho từng cảnh
const HOP={},HOV={};        // dê nhảy, vật đang được chỉ vào
const hits=[];              // vùng chạm của khung hình hiện tại
const hit=(id,kind,x,y,w,h,d=1)=>{hits.push([id,kind,x,y,w,h,d])};
const W_=.16;
// độ đậm màu từng cảnh, đo cho khớp bản 2D đang chạy: [đậm vùng trung gian, độ tươi]
const GR=[[.25,1.06],[.50,1.12],[.35,1.12],[.30,1.10],[.50,1.14],[.55,1.12],[.35,1.10],[.30,1.08],[.25,1.06]];
// vật đang được chỉ vào (hoặc đang mở thẻ) nhấc lên nhẹ, 0 đến 1. Không có dấu + trên hình, đúng như bản 2D đã chốt
const LF={};const nang=id=>{const e=hitEls[id],t=HOV['h'+id]||e&&e.on&&e.el.classList.contains('on')?1:0;let v=LF[id]||0;v+=(t-v)*(1-Math.exp(-(st.dt||16)/95));return LF[id]=abs(t-v)<.004?t:v};
const gust=(p=0)=>.62+.38*sin(st.T*.31+p)+.22*sin(st.T*.83+p*2);           // gió lúc mạnh lúc nhẹ
// ốp một dải lặp theo chiều ngang cho kín khung
function tileX(nm,PW,d,y=0,o={}){const v=vis(d,30),a=Math.floor(v[0]/PW),f=F[nm];if(!f)return;if(o.g)for(let k=a;k*PW<v[2];k++){const M=X(k*PW,y-o.g*.9);put(M,f[1],f[2],f[0]===0?0:1,d,(o.b||0)+max(1.4,o.g*.42),1,o.sa===undefined?st.sa:o.sa,st.sc,0,0,0,0,0,0,0,0,0)}for(let k=a;k*PW<v[2];k++)spr(nm,X(k*PW,y),{...o,d,g:0,r:0})}
const shade=(x,y,rx,ry,a,d=1,c=st.sc)=>put([1,0,0,ry/rx*1.15,x,y],[-rx*1.4,-rx*1.4,rx*2.8,rx*2.8],UR0,0,d,0,2,a*.58,c,0,0,0,0,0,0,0,0,0); // bóng tiếp đất mềm

function goat(id,x,y,s=1,o={}){const T=st.T,h=HOP[id]===undefined?-9:HOP[id],k=T-h,j=k<.8?abs(sin(k/.8*TAU))*26*(1-k/.8):0,hv=HOV['g'+id]?5:0,br=1+.012*sin(T*2.1+id),d=o.d||1;
  const B=mm(X(x,y-(j+hv)*s),X(0,0,(k<.8?-6*sin(k/.8*TAU):0)+(hv?-3:0),s,s));const nod=(o.graze?26+8*sin(T*2.2):4*sin(T*.9+id*2)+3*sin(T*.37+id)),tw=k<.8?10*sin(k*30):0;
  shade(x,y+1,40*s,6*s,.30*(1-j/60),d);
  const w=o.w||0;spr('dt',mm(B,X(0,0,0,1,br)),{d,g:4,r:.9,...o.k,w:w?[w,id,0]:undefined});spr('dd',mm(B,X(0,(1-br)*30,nod+tw,1,1,22,-37)),{d,g:3,r:.9,...o.k});
  hit('g'+id,'goat',x-46*s,y-84*s,96*s,88*s,d)}

/* ---------- 0: mở màn. Mặt trống Ngọc Lũ in nhũ phẳng trên giấy đỏ, nắng dịu ở giữa ---------- */
NEED[0]=['c0','trong'];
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
function nhanhMai(M,d,o,list=BR0,no=null){const T=st.T,g=gust(1)*1.6;const N=mm(M,X(0,0,g*sin(T*.7),1,1,300,-60));spr('nh',N,{d,g:14,...o});BU0.forEach((b,i)=>spr('mn',mm(N,X(b[0],b[1],-30+i*30,.9)),{d,g:4,...o}));list.forEach((b,i)=>{const n=no?no(i):1;if(n>.02)spr(b[3],mm(N,X(b[0],b[1],3*sin(T*1.1+i)+i*20-50*(1-n),b[2]*n)),{d,g:9,r:.8,...o})});}
// vị trí chữ Lành ở màn mở đầu, để hạ nhẹ độ chói của kim nhũ phía sau chữ
let chuL=null,chuW=0;const chuLanh=()=>{if(chuW!==st.W){const e=document.querySelector('.ch-0 .lock__lanh'),s=document.querySelector('.stage');if(e&&s){const p=e.closest('.lock'),t=p.style.transform;const r=e.getBoundingClientRect(),q=s.getBoundingClientRect();if(r.width>20){chuL=[r.left-q.left+r.width/2,st.H/2+(r.top+r.height/2-(p.getBoundingClientRect().top+p.getBoundingClientRect().height/2)),r.width*.78];chuW=st.W}}}return chuL};
Sc[0]=c=>{
  const {P,ia}=c,e=vao(),vN=ss(seg(e,0,.6)),G=A.G,T=st.T,mob=st.mob,W=st.W,H=st.H,al=1-seg(P,.48,.66),mn=min(W,H);
  // đơn vị điểm ảnh: trống nằm giữa màn hình, quay ngược chiều kim đồng hồ theo đúng hướng bay của đàn chim Lạc
  const m=eio(seg(P,.26,.6)),z=K(P,[.24,1],[.6,G.zEnd,eio]),cx=G.C.x+(G.S0.x-G.C.x)*m,cy=G.C.y+(G.S0.y-G.C.y)*m,R=G.dz/2*z,a0=eo(clamp(ia*1.15)),mo=eo(seg(P,.26,.42));
  const dA=K(P,[.0,1],[.40,1],[.62,0]);nenTrong(cx,cy,R,-P*38-T*.35,{p:al,d:dA*al*vN,a0:lerp(.10,.64,mo),a1:lerp(.46,.52,mo),f:lerp(min(mn*.52,R*.93),R*.2,mo),s:vN,v:vN});
  // vệt sáng rất nhẹ trôi chậm qua nền giấy
  dot(W*(.5+.34*sin(T*.16-1.2)*(1-m)+.06*A.m[0]),H*(.40-.14*cos(T*.21)*(1-m)+.06*A.m[1]),mn*.78,hex('#FF9A62',.5),.10*vN*al);
  // bóng đổ mềm, nhạt của chữ MÙI
  const ex=ei(seg(P,.24,.44)),lo=1-eo(seg(P,.26,.42));if(lo>0){const s=min(H*.34,W*.25)*(1+ex*.3);put([1,0,0,.62,W*.5+s*.04,H*.46+s*.08-ex*70],[-s*1.4,-s*1.4,s*2.8,s*2.8],UR0,0,1,0,2,.20*lo*min(a0,vN),[.42,.05,.03],0,0,0,0,0,0,0,0,0)}
  // lớp mây và cành mai, máy quay lao qua
  const u0=mn/1000,ox0=(W-1000*u0)/2,oy0=H-1000*u0;const zc=lerp(1,2.4,ei(seg(P,.24,.62))),o1=1-seg(P,.42,.62);
  if(o1>0){const drf=(clamp(P,0,1)-.5)*(mob?28:38);set({gr:GR[0],ox:ox0,oy:oy0,u:u0,ctr:[(G.C.x-ox0)/u0,(G.C.y-oy0)/u0],cam:[0,0,1-1/zc],par:[A.m[0]*-22,A.m[1]*-14-drf,0],amb:[.86,.82,.79],key:[.20,.18,.15],kd:[.4,.9],rim:hex('#FFF3DC',.8),sc:[.40,.05,.03],sa:.34});
    // lần lên hình đầu tiên: mây trôi vào từ hai bên, cành mai đưa vào từ góc rồi lần lượt nở bông, cánh hoa bay sau cùng
    let nF=0;const F=(x,y,s,k,d,b)=>{const i=nF++,q=1-eo(seg(e,.03+.045*i,.74+.035*i)),a=ss(seg(e,.03+.045*i,.36+.045*i));spr(k,X(x+10*sin(T*.12+x)+(d<1?(x<500?-330:330)*q:0),y+5*sin(T*.21+x)+(d<1?0:210*q),0,s),{d,b,a:o1*a,g:22*(d<1?1:1.4),r:.5,t:.4,c:d<1?[1,.985,.96]:W3})};
    const vC=1-eo(seg(e,.08,.78)),aC=ss(seg(e,.08,.36)),no=i=>back(seg(e,.40+.07*i,.68+.07*i));
    F(-300,330,1.05,'ma',.55,.5);F(1060,170,.95,'mb',.55,.5);F(860,800,1.2,'ma',.55,.5);F(-160,880,.85,'mb',.55,.5);F(120,90,.6,'mb',.55,.5);
    nhanhMai(X(-250-120*vC,-40-90*vC,-9*vC),1,{a:o1*aC,t:.4},BR0,no);if(!mob)nhanhMai(X(1290+120*vC,1050+90*vC,180-9*vC),1,{a:o1*aC,t:.4},BR0.slice(0,4).filter((_,i)=>i!==2),no);
    motes(st.low?16:34,[-700,-60,2400,1120],hex('#FFE2A6'),.38*o1*seg(e,.5,.95),{r:3.4,d:1.1});
    petals(st.low?9:18,o1*seg(e,.55,1),{blur:.7});
    F(1240,1150,1.5,'mb',1.5,6);F(-560,1160,1.3,'ma',1.5,6)}
  // ngôi sao giữa trống thành mặt trời
  const cs=72*G.dz/1000*z/64,co=seg(P,.40,.54)*(1-seg(P,.70,.72));if(co>0){set({gr:[0,1],ox:0,oy:0,u:1,cam:[0,0,0],par:[0,0,0],ctr:[0,0],pl:[],amb:[1,1,1],key:[0,0,0]});dot(cx,cy,cs*330,hex('#FFC468'),.34*co);spr('sun',X(cx,cy,-(T*.35+P*38),cs),{a:co,t:0,b:0,r:0,e:1,c:[1.5,1.04,.96]});dot(cx,cy,cs*150,hex('#FFE0A0'),.22*co)}
};

/* ---------- 1: vườn quất. Nắng sớm ngược sáng, sương, gió ---------- */
NEED[1]=['c0','c1'];
const CAN=[[0,890,330,1.0,.5],[2,1020,450,1.03,1.3],[1,736,430,1.05,2.1],[4,960,246,1.04,.9],[3,806,236,1.07,1.7],[5,776,356,1.10,2.9],[6,910,160,1.09,3.6]];
function sang1(k=1){set({amb:[.80,.81,.79],key:[.26,.24,.18],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFF4D0',1.1),fog:hex('#F6E8B6'),sc:[.27,.30,.14],sa:.30,sp:null,pl:[],exp:1.0})}
Sc[1]=c=>{
  const {P,u,tau}=c,T=st.T,G=A.G,m=c.introM===undefined?1:c.introM,w=eo(seg(u,.04,.4)),walk=seg(u,.04,.4),low=st.low;
  st.focus=d=>{const f=lerp(.98,1.0,seg(u,.45,.6));return max(0,abs(d-f)*(d>1?15:5.2)-.35)};
  sang1();let v=vis(.2,60);
  const sx=150+G.sunOx*(1-m),sy_=240+G.sunOy*(1-m),ss_=lerp(2.6,1,m),kp=(1-.2);
  const SX=sx,SY=sy_;
  fx('sky',[v[0],v[1],v[2]-v[0],v[3]-v[1]],[[...hex('#F7DA9C'),.44],[...hex('#F8DFA4'),.92],[...hex('#FBEBC2'),.08],[SX,SY,230*ss_,700],hex('#FFD9A0',.04).concat(0),hex('#FFCB90',.04).concat(0)],{d:.2});
  // mặt trời: quầng sáng nhiều lớp tan dần, không viền, không tia gắt
  fx('glow',[SX-620*ss_,SY-620*ss_,1240*ss_,1240*ss_],[[2.2,0,0,0],[1,.88,.58,1]],{d:.2,a:lerp(.30,.50,m)});
  fx('rays',[SX-1500,SY-1500,3000,3000],[[SX,SY,3,900],[.30,.72,.35,0],[1,.90,.62,.10*m],[-1,-.4,.6,.8]],{d:.2});
  fx('glow',[SX-260*ss_,SY-260*ss_,520*ss_,520*ss_],[[1.7,0,0,0],[1,.94,.72,.98]],{d:.2,a:lerp(.46,.64,m)});
  spr('sun',X(SX,SY,-(T*.35+P*38),ss_),{d:.2,b:.5,e:1,c:[1.5,1.04,.96],t:0});
  dot(SX,SY,54*ss_,hex('#FFF4C8'),.42,{d:.2,add:.6});
  const cl=(x,y,s,k,sp,d=.22)=>spr(k,X(((x+T*sp+900)%2900)-900,y,0,s),{d,b:.6,e:.4,r:.4,g:12,sa:.14,t:.3,c:[1.03,1.02,.99]});
  cl(300,170,.7,'ma',3.2);cl(-300,200,.9,'mb',2.2);cl(560,70,.55,'mb',4);cl(1180,140,.8,'ma',2.6);
  // đàn cò vỗ cánh
  const bx=lerp(-180,620,u)+T*0,by=sin(u*9)*14;[[360,300,.7,0],[250,350,.52,1.4],[-60,280,.6,2.6]].forEach(([x,y,s,p])=>{const f=sin(T*4.2+p),gl=f*.5+.5,M=X(x+bx+6*sin(T*.5+p),y+by+5*sin(T*4.2+p-1.2),-3,s),o={d:.4,b:.4,r:.4,g:12,sa:.12,t:.3};
    spr('b1',mm(M,X(0,0,-10+26*f,1,.55+.45*gl,-12,-3)),o);spr('b0',M,o);spr('b2',mm(M,X(0,0,12-30*f,1,.5+.5*gl,-8,-4)),o)});
  // khi máy quay còn đang hạ xuống, các lớp đồi tách nhau: nối dài chân đồi cho kín
  const chan=(d,y,col,f)=>{if(m<.995){const q=vis(d,60);if(q[3]>y)fx('paper',[q[0],y,q[2]-q[0],q[3]-y],[[...hex(col),0],[...hex(col),0],[.8,.25,f,0]],{d})}};
  chan(.28,694,'#D2DCA6',.36);tileX('n1',1700,.28,0,{f:.34,b:1.6,t:.2,g:0});
  v=vis(.34);fx('haze',[v[0],470,v[2]-v[0],230],[hex('#F9ECC0').map(Math.sqrt).concat(.54),[.45,.62,.35,1]],{d:.34});
  chan(.42,774,'#98C46C',.17);tileX('n2',1700,.42,0,{f:.17,b:.9,g:9,sa:.12,r:.2,t:.3});
  v=vis(.5);fx('haze',[v[0],560,v[2]-v[0],200],[hex('#F6EBBC').map(Math.sqrt).concat(.38),[.5,.7,.5,1]],{d:.5});
  chan(.62,854,'#96C468',.06);tileX('n3',1700,.62,0,{f:.06,g:12,sa:.18,r:.2,t:.4});
  shade(82,742,66,9,.34,.62);spr('hut',M1,{d:.62,r:.4,g:7,sa:.22,t:.4});
  const tr=(x,y,s,p)=>{shade(x,y,46*s,7*s,.3,.62);spr('tre',X(x,y,0,s),{d:.62,r:.4,g:8,sa:.20,t:.4,w:[5*gust(p),p,0,.5]})};tr(-60,738,.55,1);tr(560,720,.45,2);tr(-420,742,.62,3.2);tr(1190,738,.6,4);tr(-860,744,.6,5);
  // làn khói bếp trên chòi
  fx('steam',[30,440,150,230],[[1,1,.98,.30],[.55,.05,.16,.40],[1,.98,.93,1]],{d:.62});
  // nền cỏ
  tileX('n4',1700,1,0,{g:18,sa:.22,r:.2,t:.4});v=vis(1,60);if(v[3]>1080)fx('paper',[v[0],1080,v[2]-v[0],max(10,v[3]-1080)],[[...hex('#A97C50'),0],[...hex('#9C7048'),0],[.5,.10,0,0]]);
  spr('re',M1,{});
  // vệt nắng nằm trên cỏ, bóng cây đổ dài
  [[0,890,330],[1,736,430],[2,1020,450]].forEach(([i],k)=>spr('c'+i,mm([1,0,-.42,-.16,.42*812,812*(1+.16)],X(0,0)),{d:1,a:.0001}));
  const gs=(nm,M,k=.20,s=-.55,a=.30)=>spr(nm,mm([1,0,-s,-k,s*812,812*(1+k)],M),{d:1,a:0});
  shade(868,822,160,17,.5);shade(760,838,340,32,.26);
  // thân, tán bảy cụm lay theo gió
  const g=gust();spr('than',M1,{g:12,r:.4,t:.5,w:[1.6*g,.4,832]});
  const shk=.6*sin(P*8)*(1-seg(u,.5,.62)),cut=seg(u,.79,.80)*(1-seg(u,.80,.97));
  CAN.forEach(([i,x,y,d,p],k)=>{const a=(1.05*sin(T*.9+p)+.5*sin(T*2.3+p*2))*g*.8+shk+cut*sin(T*26)*.5;spr('c'+i,X(0,0,a,1,1,864,560),{d,g:k?15:20,sa:.26,r:.5,t:.4,w:[0,p,y,.55*g]})});
  // rổ dưới gốc và mấy trái rơi vào
  shade(770,827,108,14,.5);spr('r1',M1,{});[['q1',738,756,.98],['q2',806,754,.93]].forEach(([k,x,y,s])=>spr(k,X(x,y,0,s),{g:4,r:.6}));
  [[.3,-14,278,760,474,'q1',1.02],[.38,-22,238,826,512,'q2',.98],[.46,62,226,704,520,'q3',.98]].forEach(([s,dx,dy,x,y,k,z],i)=>{const f=seg(u,s,s+.14);spr(k,X(x+dx*f,y+dy*(f<.8?ei(f/.8):1-.05*sin((f-.8)/.2*PI)),f*150+(f?0:3*sin(T*1.6+i)),z),{g:f&&f<1?20:5,sa:f&&f<1?.18:.30,r:.4,t:.3})});
  spr('r2',M1,{g:6,r:.7});
  goat(1,420,818,.95);
  // người trồng quất: bước đi có nhịp, đứng thở nhẹ
  {const st0=walk>0&&walk<1,sw=st0?sin(w*30):0,x=lerp(-210,0,w),bob=st0?-abs(cos(w*30))*4.5:0,br=sin(T*1.5)*.9,lean=st0?1.6:.5*sin(T*.7),B=X(x,bob-6*nang('nong'));
   shade(242+x,820,74,10,.48);spr('f4',mm(B,X(0,0,sw*17,1,1,224,744)),{g:3,r:.6});spr('f5',mm(B,X(0,0,-sw*17,1,1,248,744)),{g:3,r:.6});
   const Q=mm(B,X(0,0,lean,1,1,236,750));spr('f1',mm(Q,X(0,0,0,1,1+br*.0025,236,752)),{g:12,r:1.1});const lk=K(u,[.42,0],[.56,-7,eio],[.8,-7],[.9,5,eio]);spr('f2',mm(Q,X(0,-br*.8,lk*.6+1.2*sin(T*.8),1,1,236,548)),{g:8,r:1.2});
   spr('f3',mm(Q,X(0,-br*.6,(st0?sw*2.2:1.1*sin(T*1.1)),1,1,258,560)),{g:9,r:1.0});hit('nong','hot',164+x,424,220,400)}
  // cành mang trái chính, đung đưa rồi được cắt
  const sway=4.5*sin(P*8)*(1-seg(u,.5,.62))+1.5*sin(T*1.25)*(1-seg(u,.55,.66)),SW=X(0,0,sway,1,1,500,470),lf=seg(u,.79,1);
  spr('canh',X(0,0,.5*sin(T*.9),1,1,672,398),{g:16,r:1});[[604,436,-118,.9,'l3'],[558,454,64,.8,'l1'],[640,416,-60,.74,'l2'],[584,446,122,.62,'l2']].forEach(([x,y,r,s,k],i)=>spr(k,X(x,y,r+4*sin(T*1.4+i*1.3)*g,s*.92),{g:9,r:1}));
  star_(c,true);if(P<A.QA){const un=1-seg(P,1.02,1.34);const FM=mm(SW,X(500,556,0,1.3));spr('q',FM,{g:20,sa:.24,r:.3,t:.3});if(un>0)spr('qx',FM,{a:un,r:.3,t:.3})}
  {const e=ei(lf);spr('l1',mm(X(-70*lf,260*e+30*lf,-120*lf,1,1,500,474),mm(lf?M1:SW,X(500,474,-158,.62))),{a:1-seg(lf,.6,1),g:7,r:1});spr('l2',mm(X(80*lf,240*e+40*lf,140*lf,1,1,500,474),mm(lf?M1:SW,X(500,474,-24,.56))),{a:1-seg(lf,.6,1),g:7,r:1})}
  // kéo cắt cành
  const so=K(u,[.6,0],[.66,1],[.84,1],[.9,0]);if(so>0){const ox=K(u,[.6,70],[.69,0,eo],[.84,0],[.9,50,ei]),a=K(u,[.67,17],[.79,0,ei],[.84,13,eo]);spr('k2',mm(X(ox,0),X(0,0,-a,1,1,566,478)),{a:so,g:14,r:.8});spr('k1',mm(X(ox,0),X(0,0,a,1,1,566,478)),{a:so,g:14,r:.8})}
  if(cut>0)dot(500,480,70,hex('#FFF1B8'),cut*.4);
  star_(c,false);
  // nắng xiên phủ lên mọi thứ, phấn hoa bay
  fx('rays',[SX-1700,SY-1700,3400,3400],[[SX,SY,2,1200],[.30,.75,.30,0],[1,.96,.80,.085*m],[-1,-.4,.6,.8]],{d:.5,phu:1});
  motes(low?12:26,[-620,150,1700,720],hex('#FFF6D2'),.34*m,{r:3.2,d:1.12});
  petals(low?4:9,m*.9,{k:'l2',s:.24,blur:.5,v:.7});
  st.focus=null;
};

/* lớp nối cảnh: một trái quất duy nhất rơi từ vườn xuống nồi mứt */
Sc.fx=P=>{if(P>=A.QA&&P<A.QB){atB=TX.c1;set({gr:GR[1],amb:[.82,.80,.77],key:[.24,.22,.17],kd:[.62,.78],rd:[-.62,-.7],rim:hex('#FFF0CC',1),pl:[],exp:1,sc:[.34,.18,.10],sa:.28});const k=seg(P,A.QA,A.QB);spr('q',X(500,556+A.qy(P),A.QR*k+(1-k)*0,1.3),{g:20,r:.3,t:.3})}};

/* lớp "diễn viên chính": đứng yên trên màn hình khi máy quay lia sang cảnh kế (giống data-k="s" của bản gốc) */
const star_=(c,on)=>{flush();st.cam=on&&!c.all?[0,0,c.cam[2]||0]:c.cam;touch()};
// cắt trong một ô (toạ độ cảnh ở độ sâu d), giữ nguyên khung cắt chuyển cảnh
let WN=[0,0,0,0];const win0=win;
function inBox(x0,y0,x1,y1,d,fn){const a=scr(x0,y0,d),b=scr(x1,y1,d),k=WN;win0(max(k[0],a[0]),max(k[1],a[1]),min(k[2],b[0]),min(k[3],b[1]));fn();flush();win0(k[0],k[1],k[2],k[3])}
const flick=(s=0)=>.95+.04*n1(st.T*4.5,s)+.02*n1(st.T*9,s+1);
const twinkle=(L,u,a,step)=>L.forEach(([x,y,s],k)=>{const p=seg(u,a+step*k,a+.1+step*k);if(p>0)star(x,y,24*s*back(p)*(1-.25*seg(p,.7,1))*(1+.10*sin(st.T*2.4+k*2)),120*p+st.T*8,hex('#FFF6DA'),.85)});
const COOK=[[448,566,-12],[552,566,14],[500,490,4]];
// ba lát mứt treo lơ lửng, dùng chung cho cảnh bếp và cảnh đóng hộp
function latmut(k,x,y,r,s,a,o={}){spr(k%2?'mu2':'mu1',X(x,y,r,s*1.25),{a,g:o.g===undefined?20:o.g,sa:.26,r:.4,t:.1,...o})}

/* ---------- 2: bếp mứt buổi sáng. Tường gạch ấm, nắng dịu qua song cửa, lửa liu riu ---------- */
NEED[2]=['c0','c2','gach','gt'];
Sc[2]=c=>{
  const {P,u,tau}=c,T=st.T,low=st.low,f=flick(),D=.42;
  const cook=seg(u,.14,.32);
  set({amb:[.80,.765,.745],key:[.18,.155,.13],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFEBCB',.9),fog:hex('#A8563A'),sc:[.30,.09,.05],sa:.34,exp:1,
    pl:[[500,770,260,460,.30*f,.17*f,.07*f],[214,320,300,480,.24,.20,.13]]});
  let v=vis(.4,60);const v4=v;
  fx('wall',[v[0],v[1],v[2]-v[0],max(808,min(v[3],1180))-v[1]],[[0,0,368,184],[.16,.6,0,0],[1.05,.50,.44,1]],{d:.4,tx:TX.gach});   // vách kéo dài xuống sau sàn, khi máy quay còn đang hạ không hở nền
  // ô cửa sổ: nắng ngoài trời, lá lay
  fx('sky',[100,184,232,290],[[...hex('#FFFCF0'),.5],[...hex('#FFF1CE'),1],[...hex('#FFE2AC'),0],[300,240,90,260],hex('#FFF6DE',.20).concat(0),hex('#FFE6B4',.12).concat(0)],{d:.4});
  inBox(104,190,328,470,.4,()=>{[[330,210,150,1.5],[318,300,196,1.3],[100,260,20,1.2],[336,400,170,1.4],[96,430,-30,1.1],[250,186,110,1.0]].forEach(([x,y,r,s],i)=>spr('l'+(i%3+1),X(x,y,r+5*sin(T*1.1+i*1.7),s),{d:.4,b:5.5,c:[1.25,1.18,.92],e:.5,t:0,r:0,a:.72}))});
  spr('cs',M1,{d:.4,g:10,r:.3,t:.4});dot(214,328,380,hex('#FFE6B8'),.16,{d:.4});
  // kệ, hũ mứt, tỏi ớt đung đưa
  spr('to',X(700,356,3.2*sin(T*.9),1,1),{d:D,g:10});spr('ot',X(744,356,-4*sin(T*1.1+1),1,1),{d:D,g:10});spr('mo',X(0,0,2.6*sin(T*.8+2),1,1,820,358),{d:D,g:10});spr('to',X(900,356,3*sin(T*.85+4),1,1),{d:D,g:10});spr('ot',X(944,356,4*sin(T*1.05+3),1,1),{d:D,g:10});
  spr('ke',M1,{d:D,g:16,r:.7});const hv=-6*nang('hu');['h1','h2','h3'].forEach((k,i)=>spr(k,X(0,hv*(1+.3*i)),{d:D,g:12,r:.4,t:.15}));hit('hu','hot',673,220,248,126,D);
  // luồng nắng xiên, bụi bay
  fx('beam',[-60,170,1040,690],[[.17,.40,.265,.60],[.2,.6,.35,0],[1,.93,.76,.20]],{d:.5});
  motes(low?12:26,[120,200,640,560],hex('#FFF2D2'),.34,{r:2.8,d:.7,up:.4});
  // sàn gạch tàu theo phối cảnh, hắt ánh lửa
  v=vis(1,60);fx('floor',[v[0],804,v[2]-v[0],max(10,v[3]-804)],[[640,166,500,900],[1/240,1/240,.8,3.2],[500,800,380,220],hex('#FFB078',.19*f),[.80,.42,.34,1]],{tx:TX.gt});
  fx('haze',[v[0],700,v[2]-v[0],210],[[.84,.50,.36,.15],[.4,.6,.4,1]]);
  // hũ đường, nia quất
  shade(98,810,74,9,.75);spr('dg',M1,{g:16,r:.9});
  shade(858,826,140,13,.75);spr('ni',M1,{g:10,r:.7});[['q1',800,776,.97],['q2',904,778,.92],['q3',852,770,1.06],['q2',830,744,.92],['q1',878,742,.88]].forEach(([k,x,y,s])=>spr(k,X(x,y,x*.3,s),{g:5,sa:.34,r:.3,t:.2}));
  goat(2,232,812,1);
  // củi, lửa giấy, kiềng
  shade(502,822,170,16,.85);dot(500,796,300,hex('#FFC08A'),.20*f);
  fx('flame',[340,672,320,154],[[.86,0,0,0],[.98,.55,.24,0],[1.0,.74,.34,0],[1.0,.92,.66,0]],{a:.92});
  spr('cu',M1,{g:6,e:.18,t:.4});spr('kg',M1,{g:5,r:.3,c:[1.7,1.5,1.4],t:.3});
  // chảo đồng, mứt sánh
  dot(500,706,330,hex('#FFD09A'),(.10*(.5+.5*cook)+.12*nang('noi'))*f);spr('nb',M1,{g:14,r:.4,t:.3});
  const spl=seg(u,.065,.24),JM=[[...hex('#E8861E'),0],[...hex('#F9B448'),0],[...hex('#FFE6AE',.9),0],[3.4,spl>0&&spl<1?eo(spl):0,lerp(.92,1.03,cook),0]],JR=[298,677,404,55];fx('jam',JR,JM);
  star_(c,true);
  // trái quất từ vườn rơi xuống
  if(P>=A.QB&&u<.141){const y=K(u,[0,60],[.07,146,ei],[.14,280]),r=K(u,[0,A.QR],[.14,A.QR+22]),s=K(u,[0,1],[.14,.92]);inBox(300,-900,700,748,1,()=>spr('q',X(500,556+4+y,r,s*1.3),{g:0,r:.4,t:.3,a:1-seg(u,.125,.14)}))}   // chìm vào mứt: phần dưới miệng chảo được cắt đi
  const sp_=seg(u,.2,.3)*(1-seg(u,.9,.98));if(sp_>0)spr('th',X(sin(u*34)*44+6*sin(T*1.4),lerp(-70,0,eo(seg(u,.2,.3))),sin(u*34+.9)*5+1.2*sin(T*1.4+.6),1,1,560,700),{a:sp_,g:18,r:.4,t:.4});
  // hơi nước sau lát mứt
  const sa_=seg(u,.10,.32);if(sa_>0)fx('steam',[330,170,340,540],[[1,.98,.93,.46],[.5,.10,.32,.34],[1.0,.90,.76,.8]],{a:sa_*(1-.5*(c.outT||0))});
  const M=COOK.map((q,k)=>{const s=.42+.1*k,p=eo(seg(u,s,s+.2)),fl=(p>=1?1:0)*seg(u,s+.2,s+.3)*(1-seg(u,.9,1));return [u>s?1:0,lerp(500+(k-1)*70,q[0],p),K(u,[s,770],[s+.15,q[1]-22,eo],[s+.21,q[1],eio])+5*sin(T*1.5+k*2)*fl,lerp(-50,q[2],p)+4*sin(T*1.1+k)*fl,lerp(.55,1,p),p]});
  M.forEach((q,k)=>{if(q[0])latmut(k,q[1],q[2],q[3],q[4],1,{g:24,sa:.22})});
  // mặt mứt phía trước che phần chìm
  star_(c,false);const wl=scr(0,704)[1],k0=WN;win0(k0[0],max(k0[1],wl),k0[2],k0[3]);fx('jam',JR,JM);flush();win0(k0[0],k0[1],k0[2],k0[3]);star_(c,true);
  // tia bắn khi trái chạm mặt mứt
  if(spl>0&&spl<1)for(let i=0;i<16;i++){const a=(rnd(i+40)-.5)*2,h=70+rnd(i+60)*130,t=clamp(spl*(1.05+rnd(i+80)*.5)),x=500+a*150*t,y=694-sin(t*PI)*h;if(t<1)spr('q1',X(x,y,0,.10+.13*rnd(i+90)),{t:0,r:.3})}
  M.forEach((q,k)=>{if(q[0]&&q[5]<1&&q[5]>.1)for(let i=0;i<4;i++){const t=seg(q[5],.1+.1*i,.7+.1*i);spr('q1',X(q[1]+(i-1.5)*13,q[2]+52+t*t*150,0,.09),{a:1-t,t:0})}});
  star_(c,false);
  spr('nt',M1,{g:18,r:.5,t:.3});
  dot(500,790,190,hex('#FFC48A'),.16*f,{ry:.5});fx('flame',[438,752,124,72],[[.78,0,0,0],[.98,.55,.24,0],[1.0,.74,.34,0],[1.0,.92,.66,0]],{a:.86});
  hit('noi','hot',230,676,540,104);
  star_(c,true);if(sa_>0)fx('steam',[380,250,250,430],[[1,.99,.95,.28],[.7,.08,.26,.38],[1.,.92,.80,.6]],{a:sa_*(1-(c.outT||0))});
  // tàn lửa
  star_(c,false);for(let i=0;i<(low?8:16);i++){const s=rnd(i+200),t=(T*(.13+.12*s)+s*7)%1,x=500+(rnd(i+230)-.5)*300+sin(T*1.6+i)*16+(t*t)*60*(rnd(i+260)-.4),y=800-t*(330+260*s);dot(x,y,(2.8+2.2*rnd(i+280))*(1-t*.6),hex('#FFD29A',1.3),(1-t)*(.42+.18*sin(T*4+i*3)),{d:1+.25*s})}
  star_(c,true);twinkle([[410,470,1],[600,500,.8],[540,410,1.2],[396,590,.7]],u,.8,.03);star_(c,false);
  // tiền cảnh: hơi ấm nhoè, góc dầm tối
  if(c.edge!==null)daiMai(c.edge);
};
// dải mái ngói: mép trên của gian bếp, trượt lên khi máy quay hạ xuống
function daiMai(y){const a=st.cam;set({cam:[0,0,0],pl:[],amb:[.82,.79,.76],key:[.20,.18,.15]});const v=vis(1,60);for(let k=Math.floor(v[0]/480);k*480<v[2];k++){const f=F.mg;put(X(k*480,y+12),f[1],f[2],1,1,14,1,.20,st.sc,0,0,0,0,0,0,0,0,0)}tileX('mg',480,1,y);set({cam:a})}

/* xe tải Lành: dùng ở cảnh đóng hộp, đường làng và cổng xưởng. mid: vẽ hộp quà nằm giữa hai thành xe */
function xeTai(dx,bob,rot,mid,o={}){const B=mm(X(dx,bob),X(0,0,0,1.2,1.2,535,800)),B0=mm(X(dx,0),X(0,0,0,1.2,1.2,535,800)),k=o.k||{};
  shade(535+dx,808,430,13,o.sd||.62);spr('xa',B,{g:12,r:.4,t:.3,...k,w:[1.2*(o.wind||1),.6,690]});if(mid)mid();spr('xb',B,{g:14,r:.5,t:.2,...k});
  for(const x of [320,770])spr('xw',mm(B0,X(x,750+bob*.15,rot)),{g:5,r:.3,t:.3,...k})}
// khói, bụi sau xe
function khoi(dx,run,c,big_=1){if(run<=.01)return;const T=st.T;for(let i=0;i<(st.low?9:16);i++){const s=rnd(i+400),t=(T*(.55+.3*s)+s*9)%1,x=118+dx-t*(190+120*s)*big_,y=792-t*(26+70*rnd(i+430))+8*sin(T*2+i);dot(x,y,(16+t*54)*big_*(.7+.5*s),c,(1-t)*(1-t)*.42*run*min(1,t*6),{add:.12})}}
const soi=(M,y0,k=.62)=>mm([1,0,0,-k,0,y0*(1+k)],M);   // ảnh soi xuống mặt sơn mài

/* ---------- 3: bàn đóng hộp. Nắng qua cửa sổ in bóng lá tre lên tường giấy hoa thị ---------- */
NEED[3]=['c0','c3','hoathi','bongla'];
Sc[3]=c=>{
  const {P,u}=c,T=st.T,q=clamp(u/.8),low=st.low,sun=.94+.06*n1(T*.5,9);
  set({amb:[.80,.785,.75],key:[.21*sun,.19*sun,.15*sun],kd:[.62,.78],rd:[-.62,-.70],rim:hex('#FFF6DC',.9),fog:hex('#F8E2B0'),sc:[.50,.27,.07],sa:.34,exp:1,pl:[[330,250,340,560,.10,.09,.06]]});
  let v=vis(.4,60);fx('wall',[v[0],v[1],v[2]-v[0],760-v[1]],[[0,0,140,140],[.10,.6,0,0]],{d:.4,tx:TX.hoathi});
  // dây treo, ba thẻ, đèn lồng, dây pháo
  const D=.44,ry=x=>{const t=(x+600)/2200;return (1-t)*(1-t)*150+2*t*(1-t)*250+t*t*150};
  for(let x=Math.floor((v[0]-100)/110)*110;x<v[2]+110;x+=110)if(x>-1600&&x<2600){const a=Math.atan2(ry(x+110)-ry(x),110)*180/PI;spr('dy',X(x,ry(x),a),{d:D,g:16})}
  [['te1',250,198],['te2',500,202],['te3',750,198]].forEach(([k,x,y],i)=>{const a=sin(P*11+i*1.7)*3.5+1.7*sin(T*1.15+i*1.3)+3*nang('the3')*sin(T*5+i);spr(k,X(0,-6*nang('the3'),a,1,1,x,y),{d:D,g:24,r:.4,t:.3})});hit('the3','hot',166,206,686,126,D);
  const la=2.2*sin(T*.9);dayTreo(960,-40,.5,[.62,.36,.07],2.7);spr('dl',mm(X(960,-40,la),X(0,0,0,.9)),{d:.5,g:26,e:.22,r:.4,t:.3});dot(960+la*-1.6,58,150,hex('#FFD9A0'),.18,{d:.5});
  spr('ph',mm(X(48,160,-1.8*sin(T*1.1+1)),X(0,0,0,.9)),{d:.5,g:20,r:.4,t:.3});
  // nắng cửa sổ và bóng lá tre lay trên tường
  fx('gobo',[v[0],v[1],v[2]-v[0],740-v[1]],[[1/980,.012*sin(T*.4),.010*cos(T*.33),0],[.80,.57,.20,.34],[430,330,620,380],[-.42,0,.55,.16]],{d:.4,tx:TX.bongla});
  fx('beam',[-260,-160,1500,980],[[.16,.34,.13,.47],[.2,.6,.35,0],[1,.97,.86,.12]],{d:.7});
  // bàn sơn mài đỏ, soi bóng
  v=vis(1,60);fx('lacquer',[v[0],712,v[2]-v[0],max(10,v[3]-712)],[[712,900,360,.55],[...hex('#C43525'),0],[...hex('#F3C868'),.30],[...hex('#EDC06C'),0]]);
  shade(500,716,1500,10,.22);
  const stack=(f,o)=>{spr('hop',f(X(170,730,0,.62)),o);spr('hop',f(X(180,620,-3,.6)),o)};
  const rf={a:.20,b:4,t:0,g:0,c:[1,.74,.66]};stack(M=>soi(M,730),rf);spr('rb',soi(M1,743),rf);spr('cd',soi(M1,731),rf);
  shade(176,734,104,8,.7);stack(M=>M,{g:14,r:.5,t:.4});goat(3,176,513,.8);
  shade(324,732,40,6,.7);spr('cd',M1,{g:12,r:.4,t:.4});shade(828,744,62,8,.7);spr('ry',X(0,0,.3*sin(T*.9),1,1,786,736),{g:4,r:.3,t:.2});spr('rb',M1,{g:12,r:.4,t:.2});
  spr('gl',M1,{g:3,t:.4});
  const closed=q>=.8,lift=K(q,[.84,0],[1,-110,eio]),tilt=sin(seg(q,.84,1)*PI)*-4;
  const BM=X(500,730+lift,tilt);
  if(lift>-60)spr('hop',soi(X(500,730-lift*.4),731),{...rf,a:closed?.20*(1+lift/110):.0001});
  if(!closed)spr('hb',soi(M1,731),{...rf,a:.20});
  {const nh=nang('hop');if(nh>0)dot(500,640,250,hex('#FFF4D8'),.16*nh)}shade(504,733,150*(1+lift/420),9,.72*(1+lift/170));
  if(!closed)spr('ha',M1,{g:8,r:.7});
  // ba lát mứt rơi vào hộp
  star_(c,true);const B=[[444,640,-20],[556,640,24],[500,630,0]];
  if(!closed)COOK.forEach((a,k)=>{const s=.05+.085*k,p=seg(q,s,s+.15),b=B[k],idle=1-seg(q,s-.05,s);latmut(k,lerp(a[0],b[0],eio(p)),lerp(a[1],b[1],p<.85?ei(p/.85):1)-(p>=.85?sin((p-.85)/.15*PI)*7:0)+5*sin(T*1.5+k*2)*idle,lerp(a[2],b[2],p)+4*sin(T*1.1+k)*idle,lerp(1,.86,p),1,{g:p>0&&p<1?28:18,sa:.24})});
  star_(c,false);
  if(!closed){spr('hb',M1,{g:14,r:.5,t:.4});
    const la_=seg(q,.36,.4);if(la_>0)spr('hc',X(lerp(190,0,eo(seg(q,.36,.56))),K(q,[.36,-270],[.5,-40,eo],[.56,0,ei]),K(q,[.36,18],[.5,4,eo],[.56,0]),1,1,500,590),{a:la_,g:q<.55?28:7,r:.5,t:.4});
    if(q>.58){const s=eo(seg(q,.58,.68));spr('hd',X(0,0,0,1,s,500,552),{g:4,r:.6,t:.3})}
    const sp_=seg(q,.68,.78);if(sp_>0)spr('he',X(0,0,lerp(-30,0,eo(sp_)),back(sp_),undefined,500,668),{g:sp_<1?14:5,r:.8,t:.4})}
  // xe tải giấy lùi vào nhận hộp
  const tx=K(u,[.8,900],[.97,0,eo]),dv=A.drive(P),run=seg(u,.8,.84)*(1-seg(u,.92,.97)),mv=max(run,dv>0&&dv<A.G.Wd?1:0);
  const box=()=>{if(closed)spr('hop',BM,{g:lift<-4?20:12,r:.5,t:.4})};
  star_(c,true);
  if(u>.8){xeTai(tx,sin(T*17)*1.1*mv,(tx+dv)/60*57.2958,box,{sd:.7});khoi(tx,mv*.8,hex('#FFF1D6'))}else box();
  twinkle([[360,560,1],[680,590,.8],[620,500,1.1]],q,.72,.03);star_(c,false);
  if(!closed||u<.8)hit('hop','hot',374,540,284,196);
  motes(low?10:22,[-620,60,1700,700],hex('#FFF8E0'),.34*sun,{r:3,d:1.05,up:.5});
  if(c.edge!==null){star_(c,true);cotMep('co3',c.edge,28)}
};
// cột mép cảnh: nối dài lên trên cho màn hình dọc
function cotMep(k,x,g){const v=vis(1,0);for(let y=0;y>v[1]-1120;y-=1120){const f=F[k];put(X(x+12,y),f[1],f[2],1,1,18,1,.20,st.sc,0,0,0,0,0,0,0,0,0);spr(k,X(x,y),{r:.4,g:g*0,t:.4})}}

/* ---------- 4: đường làng lúc nắng xế. Nắng ngược từ phải, bóng cây đổ dài xuống mặt đường ---------- */
NEED[4]=['c0','c4','hoathi'];
const nang4=(o={})=>set({gr:GR[4],amb:[.81,.77,.735],key:[.23,.19,.14],kd:[-.58,.81],rd:[.66,-.62],rim:hex('#FFF0D2',1.1),fog:hex('#F6D2A8'),sc:[.44,.27,.20],sa:.30,sp:null,pl:[],exp:1,...o});
// bóng dài ngả sang trái, xuống mặt đường
const dai=(nm,M,y0,o={})=>{const f=F[nm];if(!f)return;const s=o.s===undefined?1.0:o.s,k=o.k||.30;put(mm([1,0,s,-k,-s*y0,y0*(1+k)],M),f[1],f[2],f[0]===0?0:1,1,(o.b||4.5)*2.2,1,(o.a||.30)*.46,[.46,.33,.29],0,0,0,0,0,o.w?o.w[0]:0,o.w?o.w[1]:0,o.w?o.w[2]:0,0)};
const VEN=[['tr1',-120,794,.95],['bu1',150,797,1],['cot4',420,794,1],['cau',700,794,1],['bu2',960,797,1],['cot4',1160,794,1],['tr1',1190,794,1],['cl0',1600,794,.95],['bu1',1860,797,1],['cot4',1990,794,1],['tr2',2200,794,1],['cau',2420,794,1],['bien',2440,794,1],['bu2',2650,797,1],['cot4',2840,794,1],['tr1',3080,794,1],['bu1',3260,797,1],['tr2',3760,794,1],['bu2',3980,797,1],['cot4',4140,794,1],['cau',4420,794,1],['bu1',-460,797,1],['cot4',-320,794,1],['cau',-640,794,.95]];
const COT=[-1060,-320,420,1160,1990,2840,3600,4140,4900];
const CO4=[.72,.98,.80],LA4=[.80,1.0,.84];   // cỏ và lá ven đường xanh tươi như bản 2D
function veCay(k,x,y,s,i,vx){ // một cây ven đường ở toạ độ đã trừ quãng xe chạy
  const T=st.T,g=gust(x*.01),X0=x+vx;if(X0<-1500||X0>2500)return;const o={g:11,r:.5,sa:.22,t:.4};
  if(k==='cau'){const a=1.2*g*sin(T*.8+i),M=X(X0,y,a*.4,s);spr('ca1',M,o);spr('ca2',mm(M,X(0,-272,a*2.2+1.4*sin(T*1.7+i))),{...o,g:10,w:[0,i,0,1.6*g]})}
  else if(k==='tr1'||k==='tr2')spr(k,X(X0,y,0,s),{...o,c:LA4,w:[9*g,i*1.3,0,.9*g]});
  else if(k==='bu1'||k==='bu2')spr(k,X(X0,y,0,s),{...o,g:7,c:LA4,w:[1.6*g,i,0,.7*g]});
  else spr(k,X(X0,y,0,s),{...o,g:8,t:.4})}
function veDuong(vx,al=1){ // mặt đường, bóng cây, vệ cỏ
  const v=vis(1,40);tileX('du',1040,1,0,{t:.3});}
function duongXa(vx,P){ // dùng chung cho cảnh 4 và cổng xưởng
  const v=vis(1,60),a=Math.floor((v[0]-vx)/1040);for(let k=a;k*1040+vx<v[2];k++)spr('du',X(k*1040+vx,0),{t:.3,r:0});
  VEN.forEach(([k,x,y,s],i)=>{const X0=x+vx;if(X0<-900||X0>2100)return;if(k==='cau'){dai('ca1',X(X0,y,0,s),y);dai('ca2',X(X0,y-272*s,0,s),y,{b:6})}else dai(k,X(X0,y,0,s),y,{a:k[0]==='b'?.26:.30})});
}
function coGan(vx){const v=vis(1,60),a=Math.floor((v[0]-vx)/1100);for(let k=a;k*1100+vx<v[2];k++)spr('cg',X(k*1100+vx,0),{r:.2,t:.4,c:CO4,w:[2.2*gust(k),k,1060]});if(v[3]>1050)fx('paper',[v[0],1050,v[2]-v[0],v[3]-1050],[[...hex('#8CAA54'),0],[...hex('#82A04C'),0],[.4,.08,0,0]])}
Sc[4]=c=>{
  const {P,u}=c,T=st.T,G=A.G,low=st.low,[xt,xc]=A.cam4(P),run=A.run4(P),dv=A.drive(P),dx=xt-xc,gt=A.gateOn(P),mv=max(run,dv>0&&dv<G.Wd?1:0),bob=(sin(P*117)*2.0+sin(T*19)*.9)*run+sin(T*13)*.5;
  nang4();let v=vis(.2,60);const sx=-xc*.04,SX=800+sx,SY=262;
  fx('sky',[v[0],v[1],v[2]-v[0],v[3]-v[1]],[[...hex('#F5BD90'),.42],[...hex('#F7C89C'),.80],[...hex('#FADDB6'),.08],[SX,SY,260,820],hex('#FFCF96',.04).concat(0),hex('#FFBE88',.04).concat(0)],{d:.2});
  fx('glow',[SX-560,SY-560,1120,1120],[[2.2,0,0,0],[1,.85,.60,.98]],{d:.2,a:.52});fx('rays',[SX-1700,SY-1700,3400,3400],[[SX,SY,3,1000],[.30,.72,.35,0],[1,.86,.62,.10],[-1,-.5,-.5,.86]],{d:.2});
  fx('glow',[SX-210,SY-210,420,420],[[1.7,0,0,0],[1,.93,.74,.97]],{d:.2,a:.66});spr('sun',X(SX,SY,-T*.35,.78),{d:.2,b:.5,e:1,c:[1.5,1.0,.90],t:0});dot(SX,SY,42,hex('#FFF2C6'),.42,{d:.2,add:.6});
  [[120,200,.65,'ma'],[520,120,.6,'mb'],[1120,230,.8,'ma'],[-300,150,.75,'mb'],[1700,130,.7,'ma'],[-760,240,.6,'ma']].forEach(([x,y,s,k],i)=>spr(k,X(x+sx+(T*(2+i*.4))%60,y,0,s),{d:.22,b:.6,c:[1.03,.98,.93],r:.4,e:.4,t:.2,g:12,sa:.14}));
  // đàn én về chiều: bay ở khoảng trời giữa phần chữ và mặt trời, hiện dần rồi tan dần
  for(let i=0;i<5;i++){const f=sin(T*4.6+i*1.3),q=(T*.011+.30+i*.052)%1,x=lerp(-150,640,q),y=272-34*q+(i%2?26:0)+i*7+6*sin(T*.7+i),a=min(1,q*7,(1-q)*7)*.62,z=.62+.1*(i%3);for(const s of [-1,1])spr('mp',X(x+s*9*z,y,s*(-27+17*f),z*.66,.19*z),{d:.3,a,c:[.52,.36,.31],t:0,r:0})}
  const til=(nm,W,d,k,o)=>{const q=vis(d,60),off=-xc*k,a=Math.floor((q[0]-off)/W);for(let i=a;i*W+off<q[2];i++)spr(nm,X(i*W+off,0),{d,...o})};
  til('u1',1900,.3,.10,{b:1.6,f:.34,t:.2});v=vis(.35);fx('haze',[v[0],500,v[2]-v[0],220],[hex('#F9DDB4').map(Math.sqrt).concat(.48),[.5,.6,.35,1]],{d:.35});
  til('u2',1900,.5,.22,{b:.9,f:.18,t:.3});v=vis(.5);fx('haze',[v[0],590,v[2]-v[0],170],[hex('#F8DCB0').map(Math.sqrt).concat(.34),[.5,.65,.5,1]],{d:.5});
  // ruộng lúa, xóm làng
  const m=-xc*.4,o7={d:.7,g:7,sa:.20,r:.4,t:.3,b:.3};til('u3',1500,.7,.4,{t:.3});
  [['nh1',300,1],['nh1',1180,.9],['nh1',2040,1],['nh1',-420,1],['di',1440,.95],['ro',600,1],['ro',660,.8],['ro',1700,1],['ro',-106,1]].forEach(([k,x,s])=>{const q=x+m;if(q>-1300&&q<1700){shade(q-10,714,(k==='di'?150:k==='ro'?34:88)*s,6,.30,.7);spr(k,X(q,713,0,s),o7)}});
  [[120,.5],[860,.55],[1860,.5],[2300,.55],[-700,.6]].forEach(([x,s],i)=>{const q=x+m;if(q>-1300&&q<1700)spr('tr2',X(q,714,0,s),{...o7,w:[7*gust(i),i*2,0,.6]})});
  // khói bếp chiều
  fx('steam',[230+m,430,140,190],[[1,.98,.95,.30],[.5,.06,.18,.42],[1,.95,.90,1]],{d:.7});
  v=vis(.8);fx('haze',[v[0],640,v[2]-v[0],160],[hex('#F8DCAE').map(Math.sqrt).concat(.24),[.6,.8,.5,1]],{d:.8});
  // dây điện võng giữa các cột
  for(let i=0;i<COT.length-1;i++){const a=COT[i]-xc,b=COT[i+1]-xc;if(b<-1100||a>1500)continue;for(const [o1,y0] of [[-40,-321],[40,-321]]){const N_=14;for(let j=0;j<N_;j++){const t0=j/N_,t1=(j+1)/N_,sg=t=>794+y0+4*46*t*(1-t)+1.5*sin(T*1.2+i+t*3),x0=lerp(a,b,t0)+o1,x1=lerp(a,b,t1)+o1,y1=sg(t0),y2=sg(t1),L=Math.hypot(x1-x0,y2-y1);const wd=max(2.4,1.9/st.u);put(X(x0,y1,Math.atan2(y2-y1,x1-x0)*180/PI),[-.3,-wd/2,L+.6,wd],[0,.5,1,.5],0,1,0,5,.46*min(1,2.4/wd)*(st.mob?1:lerp(.10,1,seg(x0,-90,60))),[.56,.44,.38],0,0,0,0,0,0,0,0,0)}}}
  VEN.forEach(([k,x,y,s],i)=>veCay(k,x,y,s,i,-xc));
  goat(4,880-xc,798,.9,{graze:!(HOP[4]&&T-HOP[4]<1.4)});
  duongXa(-xc,P);
  if(!gt){xeLang(P,xc,dx,xt,dv,run,mv,bob,true)}
  coGan(-xc);
  if(!gt){moto(xc,u);nangXe(SX,SY,low)}
  if(c.edge!==null){star_(c,true);tru4(c.edge)}
};
function xeLang(P,xc,dx,xt,dv,run,mv,bob,hot){const T=st.T,rot=(xt+dv)/60*57.2958;star_({cam:[0,0,0]},true);
  if(hot)bob-=6*nang('xe');const Q=X(dx,0,0,1.2,1.2,535,800);dai('xb',Q,802,{s:.9,k:.22,a:.34,b:5});dai('hop',X(500+dx,620),802,{s:.9,k:.22,a:.30,b:6});
  xeTai(dx,bob,rot,()=>spr('hop',X(500+dx,620+bob,.35*sin(T*11)*mv),{g:12,r:.5,t:.4}),{sd:.55,wind:1+mv*2.4});
  if(mv>.01)for(let i=0;i<(st.low?10:20);i++){const s=rnd(i+500),t=(T*(.32+.25*s)+s*9)%1,x=250+dx-t*(520+260*s),y=806-t*(60+90*rnd(i+530))+6*sin(T*2+i);dot(x,y,(22+t*92)*(.7+.5*s),hex('#FFF0DC'),(1-t)*(1-t)*.30*mv*min(1,t*5),{add:.12})}
  khoi(dx,mv,hex('#FFF0DC'),.9);dot(908+dx,652+bob,80,hex('#FFF3CC'),.34);dot(908+dx,652+bob,20,hex('#FFFBE8'),.6);
  if(hot)hit('xe','hot',160+dx,560,760,240)}
function moto(xc,u){const x=2500-xc*1.45;if(x<-1300||x>1700)return;const T=st.T,b=sin(T*21)*.9+sin(u*90)*2;dai('xm',X(x,902+b*.3,0,.8),904,{k:.2,s:.8,a:.32});shade(x+8,904,60,7,.5);spr('xm',X(x,902+b,sin(T*3)*.6,.8),{g:10,r:.5,t:.3});for(let i=0;i<8;i++){const t=(T*1.1+i/8)%1;dot(x+62+t*120,890-t*22,8+t*26,hex('#FFE6C4'),(1-t)*.28,{add:.3})}}
function nangXe(SX,SY,low){fx('rays',[SX-1900,SY-1900,3800,3800],[[SX,SY,2,1300],[.30,.75,.30,0],[1,.93,.78,.08],[-1,-.5,-.5,.86]],{d:.5,phu:1});motes(low?12:26,[-620,360,1700,560],hex('#FFF2D4'),.36,{r:3.2,d:1.1})}
// trụ tường vàng: mép cảnh đường làng
function tru4(x){const v=vis(1,60);fx('paper',[x,v[1],76,700-v[1]],[[...hex('#F4CF86'),0],[...hex('#EDC270'),0],[.5,.10,0,0]]);const f=F.cx;put([1,0,0,1,x+70,0],[0,v[1],26,v[3]-v[1]],[0,.5,1,.5],0,1,0,4,0,[0,0,0],0,0,0,0,0,0,0,0,0);
  fx('flat',[x,v[1],9,700-v[1]],[[.86,.68,.38,.45]]);fx('flat',[x+66,v[1],10,700-v[1]],[[1,.95,.80,.4]]);
  cat('da',X(x-4,700-868),0,858,84,950,{t:1});spr('dl',mm(X(x+38,150,2.4*sin(st.T*.9)),X(0,0,0,.72)),{g:16,e:.2,r:.4,t:.3});fx('paper',[x-4,778,84,max(4,v[3]-778)],[[...hex('#C0B29A'),0],[...hex('#B2A48C'),0],[.5,.12,0,0]])}

/* ---------- cổng xưởng Lành (nối chặng 4 sang chặng 5): cửa mở, đèn trong xưởng tràn ra ---------- */
function canhCua(M,mir,ang,al,o){ // cánh cửa xoay vào trong: chia lát dọc để có phối cảnh thật
  const f=F.cl,N_=10,th=ang*PI/180,W=240,x0=560,rc=f[1],ur=f[2],D=1500;const ux=x=>ur[0]+(x-rc[0])/rc[2]*(ur[2]-ur[0]);
  for(let i=0;i<N_;i++){const a=i/N_*W,b=(i+1)/N_*W,p=q=>{const z=q*sin(th),k=D/(D+z);return [800+(x0+q*cos(th)-800)*k,k]},[xa,ka]=p(a),[xb,kb]=p(b),k=(ka+kb)/2,cy=636;
    const S=[(xb-xa)/(b-a),0,0,k,xa-(x0+a)*(xb-xa)/(b-a),cy*(1-k)],Q=mm(M,mir?mm([-1,0,0,1,1600,0],S):S),sh_=lerp(1,.82,sin(th))*(1+.02*i/N_);
    put(Q,[x0+a-(i?.8:0),rc[1],b-a+.8,rc[3]],[ux(x0+a-(i?.8:0)),ur[1],ux(x0+b),ur[3]],1,1,0,0,al,[sh_,sh_*.97,sh_*.92],0,.3,.8,0,0,0,0,0,0)}}
function congXuong(P){
  const G=A.G,T=st.T,[xt,xc]=A.cam4(P),run=A.run4(P),dv=A.drive(P),tg=seg(P,5-W_,5+W_),o=eio(seg(tg,.52,.86)),f=ei(seg(tg,.6,.98)),z=1+f*2.7,al=1-seg(tg,.88,1),bob=(sin(P*117)*2.0+sin(T*19)*.9)*run+sin(T*13)*.5;
  const gx=G.Xg-xc,M=X(gx-720,790-938*.9,0,.9),w=(x,y)=>[gx+(x-800)*.9,790+(y-938)*.9];atB=TX.c4;
  nang4({cam:[0,0,1-1/z],ctr:[gx,518],par:[0,0,0]});const v=vis(1,80),L=max(v[0],w(-640,0)[0]);
  const wall=(x0,y0,x1,y1)=>{if(x1>x0&&y1>y0)fx('wall',[x0,y0,x1-x0,y1-y0],[[gx,0,126,126],[.10,.6,0,0]],{tx:TX.hoathi,a:al})};
  const [dl,dt]=w(560,330),[dr,db]=w(1040,942);if(al<1)gl.blendColor(0,0,0,al);
  if(al>=1){if(L>v[0]+30){vach(L-4,v[1],L-4,db,54,[.60,.36,.20],.20);fx('paper',[L-13,v[1],14,db-v[1]],[[...hex('#E0B25E'),0],[...hex('#D6A650'),0],[.5,.1,0,0]])}wall(L,v[1],dl,db);wall(dr,v[1],v[2],db);wall(dl,v[1],dr,dt)}
  // ánh đèn trong xưởng hắt ra khi cửa hé
  if(o>0){dot(gx,560,460,hex('#FFEBBE'),.34*o*al);fx('beam',[gx-480,430,960,560],[[.12+.16*o,.34+.16*o,.5,.5],[.2,.6,.4,0],[1,.95,.80,.22*o*al]])}
  canhCua(M,false,o*88,al*(1-seg(o,.94,1)));canhCua(M,true,o*88,al*(1-seg(o,.94,1)));
  if(o<.05)shade(gx,db+4,250,10,.5*al);
  const k={a:al,t:.4};
  for(let q=Math.floor((L-gx)/288);q*288+gx<v[2];q++){const x=q*288+gx,D_=X(x,790-938*.9,0,.9),r1=(dl-8-x)/.9,l2=(dr+8-x)/.9;if(r1>0)cat('da',D_,max(0,(L-x)/.9),858,min(320,r1),950,k);if(l2<320)cat('da',D_,max(0,l2),858,320,950,k)}
  // mái, cột, liễn, bảng hiệu, đèn lồng
  const g=(nm,m,o2={})=>spr(nm,mm(M,m||M1),{...k,g:14,r:.4,...o2});
  g('li',X(396,0),{g:9});g('li',X(1146,0),{g:9});
  g('cx',X(500,0),{g:22,d:1.03});g('cx',X(1036,0),{g:22,d:1.03});g('mc',M1,{g:30,d:1.04});g('bx',M1,{g:14,d:1.05,r:.6});
  [[532,250],[1068,250]].forEach(([x,y],i)=>{const a=2.6*sin(T*.9+i*2);g('dl',mm(X(x,y+20,a),X(0,0,0,.78)),{g:22,d:1.09,e:.3,r:.4});const q=w(x,y+110);dot(q[0],q[1],130,hex('#FFCB94'),.16*al,{d:1.09})});
  if(al>.5)st.roof=scr(L-46,0,1.05)[0];
  {const xs=[],fm=F.mh,y0=790-938*.9-4;for(let q=Math.floor((L-gx)/432)-1;q*432+gx<v[2];q++)if(q*432+gx+432>L-60)xs.push(q*432+gx);const l0=x=>(L-46-x)/.9;xs.forEach(x=>{const c=cutF(fm,l0(x),-99,999,999);if(c)put(X(x-14,y0+30,0,.9),c[1],c[2],1,1.05,18,1,.22*al,st.sc,0,0,0,0,0,0,0,0,0)});let y=0;while(y0-126*(y+1)+150>v[1]-140)y++;for(;y>=0;y--)xs.forEach(x=>cat('mh',X(x,y0-126*y,0,.9),l0(x),-99,999,999,{...k,d:1.05}));if(L>v[0]+30){vach(L-46,v[1],L-46,y0+154,12,[.70,.42,.30],al,1.05);vach(L-41,v[1],L-41,y0+150,3,[.90,.60,.44],al*.7,1.05)}}
  g('dl',mm(X(-180,200,2*sin(T*.8)),X(0,0,0,.78)),{g:26,d:1.09,e:.3});
  // đường, xe đậu bên tường
  if(al>=1){st.fd=1;}
  const ra=al;if(ra>.02){const v2=vis(1,60),a=Math.floor((v2[0]+xc)/1040);for(let q=a;q*1040-xc<v2[2];q++)spr('du',X(q*1040-xc,0),{t:.3,a:ra});dai('xb',X(xt-xc,0,0,1.2,1.2,535,800),802,{s:.9,k:.22,a:.34*ra,b:5});
    if(o>0)fx('beam',[gx-560,792,1120,210],[[.24,.50,.5,.5],[.2,.6,.5,0],[1,.93,.76,.24*o*al]]);
    if(f<.98){const ca=st.cam;xeTai(xt-xc,bob,(xt+G.Wd)/60*57.2958,()=>spr('hop',X(500+xt-xc,620+bob),{g:12,r:.5,t:.4,a:ra}),{sd:.55*ra,k:{a:ra}});khoi(xt-xc,run*ra,hex('#FFF0DC'),.9)}
    if(al>=1){coGan(-xc);moto(xc,seg(P-4,W_,1-W_))}else{const v3=vis(1,60),b=Math.floor((v3[0]+xc)/1100);for(let q=b;q*1100-xc<v3[2];q++)spr('cg',X(q*1100-xc,0),{t:.4,c:CO4,a:ra})}}
  if(P>5-W_)nangXe(800-xc*.04,262,true);
}
{const f0=Sc.fx;Sc.fx=P=>{f0(P);if(A.gateOn(P)&&P<5+W_&&okScene(4))congXuong(P)}}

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

/* ================= Đạo diễn: nối kịch bản cuộn với sân khấu ================= */
const TT=[null,'intro','down','pan','pan','gate','pan','seal','end'];
const PH={on:false,phase:0,ready:false};let stage=null,fading=0,want=null,loadedN={},qual=1,slow=0,fast=0,hitBox=null,hitEls={};
const suf=()=>big?'-l':'-s';
const nmOf=k=>k+suf()+(VER[k+suf()]||'')+'.webp';
function tex(k){if(!TX[k]){if(k==='trong'){TX.trong={ok:false};napTrong(TX.trong,'trong-s'+(VER['trong-s']||'')+'.webp')}else TX[k]=need(nmOf(k),REP.has(k))}return TX[k]}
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
    tops.push([i,cl,clip]);win(cl[0],cl[1],cl[2],cl[3]);WN=cl;set({ox:G.ox,oy:G.oy,u:G.u,cam,par:px,ctr:[500,560],clip,sp:null,focus:null,pl:[],exp:1,sa:.30,gr:GR[i]});
    st.scene=i;st.ga=1;atA=TX.c0;atB=TX['c'+(i===0?1:i===8?7:i)]||null;
    Sc[i](c);flush();st.focus=null;st.clip=[0,0,0];
  }
  gl.disable(gl.SCISSOR_TEST);win(0,0,W,bot);set({ox:G.ox,oy:G.oy,u:G.u,cam:[0,0,0],par:[0,0,0],ctr:[500,560],clip:[0,0,0],sp:null,pl:[]});atB=TX.c1;if(Sc.fx)Sc.fx(P);flush();
  gl.disable(gl.SCISSOR_TEST)}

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
// Mở màn liền một hình: trong lúc phim nạp, trang chỉ hiện nền đỏ và chữ (lớp phim-cho). Khung phim đầu tiên đúng bằng nền đỏ đó, rồi mây, mai, trống mới vào.
// Mạng quá chậm thì bản 2D hiện ra (lớp phim-tre) và đứng yên suốt màn mở đầu, không đổi hình giữa chừng.
const goc=document.documentElement;let vaoT=-1,vaoM;const vao=()=>vaoM!==undefined?vaoM:manual||vaoT<0?1:clamp((st.T-vaoT)/2.2);
const tre=()=>{if(window.__tre)window.__tre()},dangVao=()=>!manual&&vaoT>=0&&vaoM===undefined&&vao()<.98&&A.P<.10;
PH.take=P=>{ // kịch bản cuộn hỏi: khung này phim giấy lo hết được chưa?
  if(!PH.ready||dead)return false;let ok=actives(P).every(okScene);if(!ok&&treo.length){while(treo.length)treo.shift()();ok=actives(P).every(okScene)}want=ok;
  if(!ok&&PH.phase){PH.phase=0;cv.style.transition='none';cv.style.opacity='0';off()}
  return PH.phase===2&&ok};
function off(){goc.classList.remove('phim-on');PH.on=false;if(hitBox)hitBox.hidden=true}
// thước đo nhịp hình trên máy thật: thêm ?do=1 vào địa chỉ, bình thường không hiện gì
const thuoc=/[?&]do=1/.test(location.search);let dm=null,df=[],dt_=0;
function doNhip(t){if(!dm){dm=document.createElement('div');dm.setAttribute('aria-hidden','true');dm.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;padding:6px 9px;border-radius:8px;background:rgba(0,0,0,.74);color:#fff;font:600 12px/1.4 monospace;pointer-events:none;white-space:pre';document.body.appendChild(dm)}
  if(df.length&&t-df[df.length-1]>400)df=[];df.push(t);if(df.length>90)df.shift();if(t-dt_>500&&df.length>10){dt_=t;const n=df.length-1;let mx=0;for(let i=1;i<=n;i++)mx=max(mx,df[i]-df[i-1]);dm.textContent=(1000*n/(df[n]-df[0])).toFixed(0)+' hình/giây, khung chậm nhất '+mx.toFixed(0)+' ms\n'+(dead?'đã về bản 2D':'độ nét '+(qual*100).toFixed(0)+'%, '+cv.width+'x'+cv.height)}}
PH.frame=(P,t,dt,inJ)=>{if(thuoc&&inJ)doNhip(t);if(!PH.ready||dead)return;if(!inJ){PH.live=false;if(CT&&CT.vis)ctaBat();return}PH.live=true;if(CT&&CT.on)ctaTat();if(treo.length&&!dangVao())treo.shift()();
  if(!manual)st.T+=min(dt,50)/1000;st.dt=dt;preload(P);const mo=PH.phase===0&&actives(P).includes(0);if(mo&&!manual&&goc.classList.contains('phim-tre'))return;
  if(!want&&!actives(P).every(okScene))return;want=true;if(PH.phase===0&&!(xong(PS)&&xong(PF.paper)&&xong(PF.glow)&&xong(PF.trong)))return;
  if(vaoT===-1)vaoT=mo&&P<.40&&goc.classList.contains('phim-cho')?st.T:-2;
  try{size();draw(P)}catch(e){if(++err>2||!gl||gl.isContextLost()){dead=true;off();tre();cv.style.opacity='0';return}console.warn(e);return}
  if(mo){PH.phase=2;PH.on=true;cv.style.transition='none';cv.style.opacity='1';goc.classList.add('phim-on');goc.classList.remove('phim-cho');hitBox.hidden=false}
  if(PH.phase===0){PH.phase=1;fadeT=performance.now();cv.style.transition='opacity .7s ease-out';void cv.offsetWidth;cv.style.opacity='1';if(manual){fadeT-=9e3;cv.style.transition='none'}}
  if(PH.phase===1&&performance.now()-fadeT>720&&(manual||+getComputedStyle(cv).opacity>.97)){PH.phase=2;PH.on=true;goc.classList.add('phim-on');goc.classList.remove('phim-cho');hitBox.hidden=false}
  if(PH.phase===2){layHits(P);const rl=P>.8&&P<1.98||P>=3.98&&P<4.98||P>=5.98&&P<7.84?'dark':'light';if(stage.dataset.rail!==rl)stage.dataset.rail=rl;const sr=st.artB?(P>4.70&&P<5.12&&A.gateOn(P)?'gate':'1'):'0';if(stage.dataset.sheet!==sr)stage.dataset.sheet=sr;inkTop(P)}
  // dựng sẵn các hiệu ứng của những cảnh sau, mỗi khung hình một cái, để lúc chuyển cảnh không khựng
  if(PH.phase===2&&warmQ.length&&dt<40)warm([warmQ.shift()]);
  // máy yếu: hạ độ nét trước, vẫn chậm thì trả về bản 2D nhẹ
  if(!manual&&PH.phase===2&&!document.hidden)pace(dt)};
const warmQ=['sky','rays','haze','steam','wall','beam','floor','flame','jam','gobo','lacquer','vong','vien','flat'];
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
PH.debug={vao:v=>{vaoM=v},st,set:(T)=>{manual=true;st.T=T},all:()=>{for(let i=0;i<9;i++)(NEED[i]||[]).forEach(tex)},okAll:()=>[...Array(9).keys()].map(okScene),nd:()=>nDraw,F:()=>F,big:v=>{big=v},hits:()=>hits.map(h=>h[0]),qual:()=>[qual,st.dpr],TX};
function start(){
  A=window.__lanh;stage=document.querySelector('.stage');if(!A||!A.G||!A.hitGoat||!stage){tre();return}
  const c=document.createElement('canvas');c.className='phim';c.setAttribute('aria-hidden','true');c.style.opacity='0';stage.insertBefore(c,stage.querySelector('.sheet')||null);
  big=!(A.mobile||(screen.width<=820)||(navigator.deviceMemory&&navigator.deviceMemory<4));
  try{if(!initGL(c)){c.remove();tre();return}}catch(e){c.remove();tre();return}
  F={};for(const k in FR){const f=FR[k],D_=DIM[f[0]];F[k]=[f[0],f[1],[f[2][0]/D_[0],f[2][1]/D_[1],f[2][2]/D_[0],f[2][3]/D_[1]]]}
  hitBox=document.createElement('div');hitBox.className='ph-hits';hitBox.hidden=true;stage.insertBefore(hitBox,c.nextSibling);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;off();tre();PH.phase=0;c.style.opacity='0';A.kick&&A.kick()});
  PH.ready=true;window.__phim=PH;datQua();A.kick()}

DIR=(document.currentScript&&document.currentScript.src||location.origin+'/phim/x').replace(/[^/]*$/,'');start();
})();
