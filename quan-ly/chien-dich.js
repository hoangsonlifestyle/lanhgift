/* Lành Quản lý · tab Chiến dịch (07/12/2026, bản vẽ Sơn duyệt): Theo dõi, Kế hoạch, Giá cost, Hàng và kho, Lịch việc.
   Sơn chỉ ghi đơn, ghi chi, nhận hàng; mọi số ở đây tự tính. Repo công khai: không ghi giá vốn hay kế hoạch thật vào mã nguồn. */
window.LanhCD=K=>{'use strict';
const {esc,vnd,tr,pct,sum,P,I,fd,today,dayKey,mfmt,money,toast,save,busy,openSheet,closeSheet,seg,segVal,bindSeg,bindMoney,moneyIn,fieldErr,errText,itemsOf,capLeft,linked,render,S,dcls}=K;
const D=()=>K.data();
const SUBS=[['theo-doi','Theo dõi'],['ke-hoach','Kế hoạch'],['gia-cost','Giá cost'],['kho','Hàng và kho'],['viec','Lịch việc'],['cai-dat','Vốn, cài đặt']];
const CHOT=['da-xac-nhan','dang-giao','da-giao','da-nhan-tien'];
const KIND=[['mut','Hũ mứt'],['hang','Hàng khác'],['baobi','Bao bì']],KN=Object.fromEntries(KIND);
const KC={mut:'var(--do)',hang:'var(--kim)',baobi:'var(--la)',ban:'#7A6656'};
const AREAS=['Hàng','Facebook','Email','TikTok','Trực tiếp','Nội dung','Web','Kế hoạch'];
const AC={'Hàng':'var(--kim)','Facebook':'var(--xanh)','Email':'var(--la)','TikTok':'var(--muc)','Trực tiếp':'var(--do)','Nội dung':'#8C5A9C','Web':'#2F8F8B','Kế hoạch':'#A8937A'};
const IC={clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',lines:'<path d="M5 7h14M5 12h14M5 17h9"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',flag:'<path d="M5.5 21V4M5.5 4.5h11.5l-2.2 3.7 2.2 3.8H5.5"/>'};
const dn=s=>Math.round(Date.parse(s+'T00:00:00+07:00')/864e5),dm=s=>s?s.slice(8,10)+'/'+s.slice(5,7):'';
const days=(a,b)=>dn(b)-dn(a),k1=n=>Math.round(n/1000)+'k',r1000=n=>Math.round(n/100)*100;
const name=(c,code)=>((c.sets||[]).find(s=>s.code===code)||{}).name||code,listPrice=(c,code)=>((c.sets||[]).find(s=>s.code===code)||{}).price||0;
const short=n=>n.replace(/^Set /,'');

/* ---------------- dữ liệu và công thức ---------------- */
const planRow=c=>D().plans.find(p=>p.campaign_id===c.id&&p.status==='official')||null;
const plan=c=>{const r=planRow(c);return r?r.data:null};
const mats=c=>D().materials.filter(m=>m.campaign_id===c.id&&m.active!==false).sort((a,b)=>a.sort-b.sort||a.id-b.id);
// Hàng có sẵn (20/12/2026): hàng còn từ trước mùa, đã trả tiền. Bớt số phải mua, tính giá 0.
const opn=m=>Math.max(0,+m.opening||0);
// Máy chủ chưa có cột opening thì ẩn phần nhập hàng có sẵn, các phần khác chạy như cũ
const coOn=()=>{const L=D().materials;return !L.length||L.some(m=>'opening' in m)};
const basePrice=(m,hu)=>m.kind==='mut'&&hu!=null?hu:m.price;
// Số cần cả mùa theo phương án: số gói (bán + biếu) × định mức
const needOf=(m,p)=>p?sum(p.sets,s=>((s.target||0)+(s.gift||0))*(+(m.bom||{})[s.code]||0)):0;
// Số tính tiền cả mùa, khớp calc: hũ mứt theo số gói, giỏ và bao bì theo số mua một lần ở đợt 1
const qtyOf=(m,p)=>p?sum(p.sets,s=>{const mk=(s.target||0)+(s.gift||0);return (m.kind==='mut'?mk:Math.max(mk,s.base||0))*(+(m.bom||{})[s.code]||0)}):0;
// Đơn giá bình quân sau khi trừ hàng có sẵn: (số phải mua × giá mua) chia đều cho cả mùa
function effPrice(m,p,hu){const b=basePrice(m,hu),co=opn(m),q=co?qtyOf(m,p):0;return q?Math.round(b*Math.max(0,q-co)/q):b}
// Giá vốn hàng của một phần quà = cộng (định mức × đơn giá) từng món. p: phương án để tính hàng có sẵn, mặc định kế hoạch chính thức
function unit(c,code,hu,p){
  if(p===undefined)p=plan(c);
  const L=mats(c).filter(m=>+(m.bom||{})[code]>0).map(m=>{const base=basePrice(m,hu),price=effPrice(m,p,hu);return {m,q:+m.bom[code],base,price,a:price*m.bom[code]}});
  const by=k=>sum(L.filter(x=>x.m.kind===k),x=>x.a);
  return {L,total:sum(L,x=>x.a),mut:by('mut'),hang:by('hang'),baobi:by('baobi'),tam:L.filter(x=>x.m.price_state!=='chot').length};
}
// Lời lỗ của một phương án. base = số set đã mua đủ giỏ và bao bì ở đợt 1 (mua một lần).
function calc(c,p,hu){
  const R={sold:0,made:0,rev:0,goods:0,baobi:0,units:0,jar:0};
  p.sets.forEach(s=>{const u=unit(c,s.code,hu,p),mk=(s.target||0)+(s.gift||0),bs=Math.max(mk,s.base||0);
    R.sold+=s.target||0;R.made+=mk;R.rev+=(s.target||0)*(s.avg||0);R.jar+=mk*u.mut;R.goods+=mk*u.mut+bs*(u.hang+u.baobi);R.baobi+=bs*u.baobi;R.units+=(s.target||0)*u.total});
  // Tiền không phải bỏ ra nhờ hàng có sẵn
  R.saved=sum(mats(c),m=>Math.min(opn(m),qtyOf(m,p))*basePrice(m,hu));
  R.ads=p.ads||0;R.oth=(p.ship||0)+(p.content||0);R.tot=R.goods+R.ads+R.oth;R.profit=R.rev-R.tot;R.left=(p.cap||0)-R.tot;
  const per=R.sold?R.rev/R.sold:0;R.be=per?Math.ceil(R.tot/per):0;R.becap=per?Math.ceil((p.cap||0)/per):0;R.per=per;
  // Chi phí bán chia đều cho mỗi set bán ra
  R.oAds=R.sold?R.ads/R.sold:0;R.oOth=R.sold?R.oth/R.sold:0;R.oGift=R.sold?Math.max(0,R.goods-R.units)/R.sold:0;R.over=R.oAds+R.oOth+R.oGift;
  return R;
}
// Giá cost đầy đủ của một phần quà
function cost(c,code){const p=plan(c),u=unit(c,code),R=p?calc(c,p):null;return {u,R,over:R?R.over:0,full:u.total+(R?R.over:0)}}
const chot=c=>D().orders.filter(o=>o.campaign_id===c.id&&CHOT.includes(o.status));
function stats(c){
  const L=chot(c),set={},ch={};let units=0,rev=0;
  L.forEach(o=>{units+=o.qty;rev+=o.total;const k=o.channel||'?';const x=ch[k]||(ch[k]={n:0,u:0,rev:0});x.n++;x.u+=o.qty;x.rev+=o.total;
    itemsOf(o).forEach(i=>{const y=set[i.code]||(set[i.code]={u:0,rev:0});y.u+=i.qty;y.rev+=i.qty*i.price})});
  return {L,units,rev,set,ch,n:L.length};
}
function pace(p,d){const A=p.pace||[];if(!A.length||d<A[0][0])return 0;for(let i=1;i<A.length;i++)if(d<=A[i][0]){const a=A[i-1],b=A[i];return a[1]+(b[1]-a[1])*days(a[0],d)/Math.max(1,days(a[0],b[0]))}return A[A.length-1][1]}
function spent(c){const L=D().expenses.filter(e=>e.campaign_id===c.id),by=k=>sum(L.filter(e=>e.cat===k),e=>e.amount);
  return {all:sum(L,e=>e.amount),goods:by('nhap')+by('baobi'),ads:by('quangcao'),oth:by('vanchuyen')+by('khac'),adCh:k=>sum(L.filter(e=>e.cat==='quangcao'&&e.ad_channel===k),e=>e.amount)}}
function track(c){
  const p=plan(c);if(!p)return null;
  const st=stats(c),R=calc(c,p),sp=spent(c),t=today(),pc=pace(p,t),T=R.sold,left=Math.max(0,T-pc);
  const started=t>=p.start,ended=t>p.end;
  const fc=ended?st.units:started&&pc>=5?Math.round(st.units+left*(st.units/pc)):T;
  const more=Math.max(0,fc-st.units),frev=st.rev+more*R.per;
  const restCost=Math.max(0,R.goods-sp.goods)+(ended?0:Math.max(0,R.ads-sp.ads)+Math.max(0,R.oth-sp.oth));
  return {p,st,R,sp,t,pc:Math.round(pc),T,started,ended,fc,frev,fprofit:frev-sp.all-restCost,restCost,diff:st.units-Math.round(pc),cap:capLeft(c)};
}
/* Kho: đơn từ Đã xác nhận trở đi giữ hàng; Huỷ, Hoàn hàng thì hàng về lại kho */
function stock(c){
  const p=plan(c),st=stats(c),mv=D().stock_moves.filter(m=>m.campaign_id===c.id);
  // co: có sẵn từ trước; buy: cần mua cả mùa; lack: còn phải mua sau khi đã nhận hàng
  const rows=mats(c).filter(m=>m.track).map(m=>{const q=k=>sum(mv.filter(x=>x.material_id===m.id&&x.kind===k),x=>x.qty);
    const used=sum(Object.keys(m.bom||{}),k=>(st.set[k]?st.set[k].u:0)*m.bom[k])+q('bieu'),inn=q('nhap'),hao=q('hao'),co=opn(m);
    const need=needOf(m,p);
    return {m,co,inn,hao,used,left:co+inn-hao-used,need,buy:Math.max(0,need-co),lack:Math.max(0,need-co-inn+hao)}});
  const codes=(p?p.sets.map(s=>s.code):(c.sets||[]).map(s=>s.code)),max={};
  codes.forEach(k=>{const A=rows.filter(r=>+(r.m.bom||{})[k]>0).map(r=>Math.floor(Math.max(0,r.left)/r.m.bom[k]));max[k]=A.length?Math.min(...A):0});
  const common=rows.filter(r=>codes.every(k=>+(r.m.bom||{})[k]>0)).sort((a,b)=>a.left-b.left);
  return {rows,max,can:common.length?Math.max(0,common[0].left):Math.max(0,...Object.values(max),0),stuck:common[0]?common[0].m.name:'',any:rows.some(r=>r.inn>0||r.co>0),saved:sum(rows,r=>Math.min(r.co,r.need)*r.m.price),other:mats(c).filter(m=>!m.track),value:sum(rows,r=>Math.max(0,r.left)*r.m.price),
    wait:D().orders.filter(o=>o.campaign_id===c.id&&o.status==='da-xac-nhan'&&!o.packed_at).sort((a,b)=>a.created_at.localeCompare(b.created_at))};
}
function waveState(c,w,units){const t=today();if(w.need&&units<w.need)return t>w.by?'lo':'khoa';return t>w.at?'qua':'mo'}
// Bậc giá gợi ý cho đơn: khách thân, đặt sớm hoặc mua nhiều thì Ưu đãi
function tier(c,n,channel,date){const p=plan(c);if(!p||!p.sets.some(s=>s.tiers))return null;const e=p.early||[];
  return (date>=e[0]&&date<=e[1])||n>=(p.bulk||5)||(p.loyal||[]).includes(channel)?1:0}
const tierPrice=(c,code,i)=>{const p=plan(c),s=p&&p.sets.find(x=>x.code===code);return s&&s.tiers&&s.tiers[i]?s.tiers[i][1]:null};
const floor=(c,code)=>{const p=plan(c),s=p&&p.sets.find(x=>x.code===code);return s&&s.floor||null};

/* ---------------- mảnh giao diện ---------------- */
const tbar=(w,color,tick)=>`<span class="bar bar--t"><i style="width:${Math.max(0,Math.min(100,w))}%;background:${color}"></i>${tick==null?'':`<u style="left:${Math.min(100,tick)}%"></u>`}</span>`;
const al=a=>`<div class="al al--${a.k}">${P(a.i,20)}<div class="grow"><b>${a.t}</b><span>${a.s}</span></div>${a.go?`<button type="button" class="b b--o b--sm" ${a.go[1]}>${a.go[0]}</button>`:''}</div>`;
const tag=(t,k)=>`<span class="tg ${k?'tg--'+k:''}">${t}</span>`;
const card=(h,x,b,k)=>`<section class="cd${k?' '+k:''}"><div class="hd"><h3>${h}</h3>${x?`<span class="xs">${x}</span>`:''}</div>${b}</section>`;
const tile=(cap,val,sub,k,ex)=>`<div class="tl${k?' tl--'+k:''}"><span class="cap">${cap}</span><b>${val}</b>${ex||''}<span class="xs">${sub}</span></div>`;
const of=t=>`<small class="of">/ ${t}</small>`;
const cd=(a,id)=>`data-cd="${a}"${id!=null?` data-id="${id}"`:''}`;
const subNav=()=>`<nav class="sub" aria-label="Mục trong chiến dịch">${SUBS.map(([k,t])=>`<button type="button" data-cd="sub" data-id="${k}"${S.sub===k?' aria-current="page"':''}>${t}</button>`).join('')}</nav>`;

/* ---------------- Theo dõi ---------------- */
function alerts(c,x){
  const A=[],p=x.p,lim=p.lim||{},sk=stock(c),tam=mats(c).filter(m=>m.price_state!=='chot'),mut=tam.filter(m=>m.kind==='mut');
  const late=D().tasks.filter(t=>t.campaign_id===c.id&&!t.done_at&&t.due&&t.due<x.t);
  if(late.length)A.push({k:'do',i:I.alert,t:`${late.length} việc quá hạn`,s:esc(late[0].name)+(late.length>1?' và việc khác':''),go:['Xem việc',cd('sub','viec')]});
  if(x.started&&!x.ended&&x.diff<-(lim.behind||10))A.push({k:'do',i:I.alert,t:`Chậm ${-x.diff} set so với nhịp`,s:`Phải có ${x.pc} set hôm nay, đang có ${x.st.units}.`});
  if(x.cap!=null&&x.sp.all>0&&x.cap<(lim.reserve||2e6))A.push({k:'do',i:I.alert,t:`Vốn chỉ còn ${tr(x.cap)}`,s:`Nên giữ tối thiểu ${tr(lim.reserve||2e6)} dự phòng.`,go:['Xin vốn','data-act="capreq"']});
  if(sk.any){const bad=sk.rows.filter(r=>r.left<0);if(bad.length)A.push({k:'do',i:I.alert,t:`Thiếu ${esc(bad[0].m.name.toLowerCase())}`,s:`Đơn đã chốt cần thêm ${-bad[0].left} so với kho.`,go:['Mở kho',cd('sub','kho')]});
    else if(!x.ended&&sk.can<25)A.push({k:'kim',i:I.alert,t:`Kho chỉ còn đủ gói ${sk.can} set`,s:`Kẹt ở ${esc(sk.stuck.toLowerCase())}.`,go:['Mở kho',cd('sub','kho')]})}
  if(mut.length)A.push({k:'kim',i:I.info,t:'Giá hũ mứt còn tạm tính',s:`Đang tính ${vnd(mut[0].price)} mỗi hũ. Có báo giá thì cập nhật để giá cost đúng.`,go:['Cập nhật',cd('jar')]});
  const fb=x.st.ch.facebook,ad=x.sp.adCh('facebook');
  if(fb&&fb.n>=3&&ad){const per=ad/fb.n,L=lim.ad||180000;if(per>L)A.push({k:'do',i:I.alert,t:`Facebook ${vnd(r1000(per))} mỗi đơn`,s:`Vượt ngưỡng ${vnd(L)}, nên giảm chi.`});else if(per>L*.85)A.push({k:'kim',i:I.alert,t:`Facebook ${vnd(r1000(per))} mỗi đơn`,s:`Ngưỡng là ${vnd(L)}.`})}
  (p.sets||[]).forEach(s=>{const y=x.st.set[s.code];if(y&&y.u>=5&&s.floor){const av=y.rev/y.u;if(av<s.floor)A.push({k:'kim',i:I.alert,t:`${esc(short(name(c,s.code)))} đang thu ${vnd(r1000(av))} mỗi set`,s:`Thấp hơn giá sàn ${vnd(s.floor)}.`})}});
  const w=(p.waves||[]).find(y=>y.need&&days(x.t,y.by)>=-2);
  if(w){const q=waveState(c,w,x.st.units);if(q==='mo')A.push({k:'la',i:I.check,t:`Đủ điều kiện mua đợt ${w.n}`,s:`Đã chốt ${x.st.units} set, cần ${w.need}. Hạn chốt ${dm(w.by)}.`,go:['Mở kho',cd('sub','kho')]});
    else if(days(x.t,w.by)<=14)A.push({k:'be',i:IC.lock,t:`Đợt ${w.n} chưa đủ điều kiện`,s:`Cần chốt ${w.need} set trước ${dm(w.by)}, đang có ${x.st.units}.`})}
  if(!A.length)A.push({k:'la',i:I.check,t:'Không có gì phải xử lý',s:'Dashboard sẽ nhắc khi có chỉ số vượt ngưỡng.'});
  return A.slice(0,6);
}
function chart(c,x){
  const p=x.p,m=window.innerWidth<700,W=m?340:680,x0=m?30:40,x1=m?332:660,yb=258,yt=34,n=Math.max(1,days(p.start,p.end)),M=Math.max(x.T,x.st.units,x.fc,10)*1.07;
  const X=d=>+(x0+Math.max(0,Math.min(n,days(p.start,d)))/n*(x1-x0)).toFixed(1),Y=v=>+(yb-v/M*(yb-yt)).toFixed(1);
  const step=M>240?100:M>120?50:M>50?25:10,G=[];for(let v=0;v<=M;v+=step)G.push(v);
  const halo='stroke="#FFFDF8" stroke-width="5" paint-order="stroke"';
  const pl=(p.pace||[]).map(a=>X(a[0])+','+Y(a[1])).join(' ');
  let act='';if(x.started){const by={};x.st.L.forEach(o=>{const k=dayKey(o.created_at);const q=k<p.start?p.start:k;by[q]=(by[q]||0)+o.qty});let t=0;const pts=[];
    for(let d=dn(p.start),e=dn(x.t<p.end?x.t:p.end);d<=e;d++){const s=new Date(d*864e5+432e5).toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});t+=by[s]||0;pts.push(X(s)+','+Y(t))}act=pts.join(' ')}
  const tx=X(x.t),live=x.started&&!x.ended;
  const ticks=(p.pace||[]).filter((a,i,A)=>i===0||i===A.length-1||X(a[0])-X(A[0][0])>44&&X(A[A.length-1][0])-X(a[0])>46&&(i%2===0||!m));
  return `<svg class="ch" viewBox="0 0 ${W} 290" role="img" aria-label="Nhịp bán: kế hoạch ${x.T} set${x.started?`, đã chốt ${x.st.units}, dự kiến ${x.fc}`:''}">
    ${G.map(v=>`<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="#E6DAC5"/><text x="${x0-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('')}
    ${ticks.map((a,i)=>`<text x="${X(a[0])}" y="280" text-anchor="${i===0?'start':i===ticks.length-1?'end':'middle'}">${dm(a[0])}</text>`).join('')}
    ${live?`<line x1="${tx}" x2="${tx}" y1="26" y2="${yb}" stroke="#2B1A12" stroke-dasharray="2 4"/><text x="${tx}" y="18" text-anchor="middle" style="font-weight:700;fill:#2B1A12">Hôm nay</text>`:''}
    <polyline points="${pl}" fill="none" stroke="#A8937A" stroke-width="2.5"/>
    ${live?`<line x1="${tx}" y1="${Y(x.st.units)}" x2="${x1}" y2="${Y(x.fc)}" stroke="#B5281C" stroke-width="2" stroke-dasharray="5 5"/>`:''}
    ${act?`<polyline points="${act}" fill="none" stroke="#B5281C" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${live?tx:x1}" cy="${Y(x.st.units)}" r="5.5" fill="#B5281C" stroke="#FFFDF8" stroke-width="2"/>`:''}
    ${(p.waves||[]).filter(w=>w.need).map(w=>{const a=X(w.by),b=Y(w.need),ok=x.st.units>=w.need,lft=a>W*.48;return `<path d="M${a} ${b-7}L${a+7} ${b}L${a} ${b+7}L${a-7} ${b}Z" fill="${ok?'#1F5A40':'#FFFDF8'}" stroke="${ok?'#1F5A40':'#7A5410'}" stroke-width="2"/><text x="${lft?a-12:a+12}" y="${lft?b-6:b+20}" text-anchor="${lft?'end':'start'}" ${halo} style="font-weight:600;fill:${ok?'#1F5A40':'#7A5410'}">${m?`Đợt ${w.n}: ${w.need}`:`${dm(w.by)} mua đợt ${w.n}: cần ${w.need}${ok?', đã đạt':''}`}</text>`}).join('')}
    ${live?`<text x="${Math.max(x0+46,tx-10)}" y="${Y(x.st.units)-14}" text-anchor="end" ${halo} style="font-weight:800;font-size:13px;fill:#8E1B12">${x.st.units} set</text><text x="${x1}" y="${Math.min(yb-6,Y(x.fc)+(x.fc>x.T?-12:46))}" text-anchor="end" ${halo} style="font-weight:700;fill:#8E1B12">Dự kiến ${x.fc}</text>`:''}
    <text x="${x1}" y="${Y(x.T)+(live&&x.fc>x.T?34:-10)}" text-anchor="end" ${halo} style="font-weight:700;fill:#6B5846">Kế hoạch ${x.T}</text></svg>
  <div class="leg"><span><i style="background:#A8937A"></i>Nhịp kế hoạch</span>${x.started?'<span><i style="background:var(--do)"></i>Đã chốt, nét đứt là dự kiến</span>':''}</div>`;
}
const needPlan=c=>`<section class="cd"><h3>Chưa có kế hoạch chính thức</h3><p class="s">Chốt kế hoạch để dashboard tự theo dõi nhịp bán, giá cost và kho cho ${esc(c.name)}.</p><div class="acts"><button type="button" class="b b--do" ${cd('sub','ke-hoach')}>Mở Kế hoạch</button></div></section>`;
function rTrack(c){
  const x=track(c);if(!x)return needPlan(c);
  const {p,st,R,sp}=x,tasks=D().tasks.filter(t=>t.campaign_id===c.id),dt=tasks.filter(t=>t.done_at).length;
  const head=!x.started?`Còn ${days(x.t,p.start)} ngày tới ngày mở bán`:x.ended?`Hết mùa bán: ${st.units} trên ${x.T} set`
    :(x.diff>0?`Nhanh hơn nhịp ${x.diff} set.`:x.diff<0?`Chậm ${-x.diff} set so với nhịp.`:'Đúng nhịp.')+(x.pc>=5?` Giữ đà này, cuối mùa bán khoảng ${x.fc} set.`:'');
  const sub=!x.started?`Mở bán ${fd(p.start)} · ${dt}/${tasks.length} việc đã xong`:x.ended?`Bán từ ${dm(p.start)} đến ${dm(p.end)}`
    :`Bán từ ${dm(p.start)} đến ${dm(p.end)} · còn ${days(x.t,p.end)} ngày bán${p.provCut&&x.t<=p.provCut?` · còn ${days(x.t,p.provCut)} ngày nhận đơn đi tỉnh`:''}`;
  const tk=x.T?x.pc/x.T*100:0,live=c.status!=='settled';
  const pr=(l,a,b,f)=>`<div><span>${l}</span><span>${tr(a)}</span><span>${tr(b)}</span><span>${tr(f)}</span></div>`;
  const fAds=Math.max(sp.ads,x.ended?0:R.ads),fOth=Math.max(sp.oth,x.ended?0:R.oth),fG=Math.max(sp.goods,R.goods);
  const chan=(p.channels||[]).map(([n,t,src])=>{const u=sum(src,k=>st.ch[k]?st.ch[k].u:0),rv=sum(src,k=>st.ch[k]?st.ch[k].rev:0),od=sum(src,k=>st.ch[k]?st.ch[k].n:0),g=Math.round(t*(x.T?x.pc/x.T:0)),d=u-g;
    return {n,t,u,rv,od,d,src}});
  const known=new Set((p.channels||[]).flatMap(a=>a[2])),oth=Object.keys(st.ch).filter(k=>!known.has(k)),ou=sum(oth,k=>st.ch[k].u);
  return `<section class="cd hero"><span class="hero__ic">${P(IC.flag,28)}</span><div class="hero__t"><h2 style="font-size:22px">${head}</h2><p class="s">${sub}</p></div>
    <div class="hero__b">${live?`<button type="button" class="b b--do" data-act="new-order">${P(I.plus,16)}Ghi đơn</button><button type="button" class="b b--o" data-act="new-exp">Ghi chi</button>`:''}</div></section>
  <div class="k4">${tile('Set đã chốt',st.units+of(x.T),x.started?`nhịp hôm nay ${x.pc}`:'chưa mở bán',x.started&&x.diff<0?'kim':'',tbar(x.T?st.units/x.T*100:0,x.diff<0?'var(--kim)':'var(--do)',tk))}
    ${tile('Doanh thu',tr(st.rev)+of(tr(R.rev)),st.n?`${st.n} đơn · ${(st.units/st.n).toFixed(1).replace('.',',')} set mỗi đơn`:'đơn từ Đã xác nhận trở đi','',tbar(R.rev?st.rev/R.rev*100:0,'var(--do)'))}
    ${x.cap!=null?tile('Vốn còn',tr(x.cap)+of(tr(c.sn_capital||p.cap)),`còn phải chi ${tr(x.restCost)}`,x.sp.all>0&&x.cap<((p.lim||{}).reserve||2e6)?'kim':'',tbar((c.sn_capital||p.cap)?x.cap/(c.sn_capital||p.cap)*100:0,'var(--la)')):tile('Đã chi',tr(sp.all)+of(tr(R.tot)),'theo sổ chi','',tbar(R.tot?sp.all/R.tot*100:0,'var(--la)'))}
    ${tile(x.ended?'Lãi':'Lãi dự kiến cuối mùa',tr(x.fprofit)+of(tr(R.profit)),Math.abs(x.fprofit-R.profit)<50000?'đúng kế hoạch':x.fprofit<R.profit?'thấp hơn kế hoạch '+tr(R.profit-x.fprofit):'cao hơn kế hoạch '+tr(x.fprofit-R.profit),'la',tbar(R.profit?x.fprofit/R.profit*100:0,'var(--la)'))}</div>
  <div class="g2 g2--t"><div class="col">
    ${card('Nhịp bán','set đã chốt, cộng dồn',chart(c,x))}
    ${card('Lời lỗ chiến dịch','',`<div class="pt"><div class="pt__h"><span>Khoản</span><span>Kế hoạch</span><span>Đến nay</span><span>Dự kiến</span></div>${pr('Doanh thu',R.rev,st.rev,x.frev)}${pr('Hàng và bao bì',R.goods,sp.goods,fG)}${pr('Quảng cáo',R.ads,sp.ads,fAds)}${pr('Vận chuyển, khác',R.oth,sp.oth,fOth)}<div class="tot"><span>Lãi</span><span>${tr(R.profit)}</span><span>${tr(st.rev-sp.all)}</span><span class="${dcls(x.fprofit)}">${tr(x.fprofit)}</span></div></div><p class="xs">Hàng mua trước nên lãi đến nay âm lúc đầu mùa. Bán ${R.be} set là bù đủ chi phí kế hoạch. Chưa trừ thuế.</p>`)}
    ${costMini(c)}
  </div><div class="col">
    ${card('Dashboard nhắc','tự tạo khi vượt ngưỡng',`<div class="lst">${alerts(c,x).map(al).join('')}</div>`,'nhac')}
    ${card('Kênh bán',x.started?'vạch đen là nhịp phải đạt hôm nay':'mục tiêu cả mùa',chan.map(a=>`<div class="kn"><div class="row"><b>${esc(a.n)}</b><span class="num"><b>${a.u}</b> / ${a.t} set${a.rv?' · '+tr(a.rv):''}</span></div>${tbar(a.t?a.u/a.t*100:0,a.d<-2?'var(--kim)':'var(--do)',x.started?tk:null)}<span class="xs">${a.od?a.od+' đơn'+(a.src.includes('facebook')&&sp.adCh('facebook')?', quảng cáo '+vnd(r1000(sp.adCh('facebook')/a.od))+' mỗi đơn':''):'chưa có đơn'}${x.started&&a.d<0?`, thiếu ${-a.d} set so với nhịp`:''}</span></div>`).join('')+(ou?`<div class="kn"><div class="row"><b>Nguồn khác</b><span class="num"><b>${ou}</b> set</span></div></div>`:'')+'<p class="xs">TikTok không giao chỉ tiêu đơn. Khi ghi đơn vẫn chọn đúng nguồn khách biết đến Lành.</p>')}
  </div></div>`;
}

/* ---------------- Giá cost ---------------- */
// Thẻ gọn cho Tổng quan và Theo dõi
function costMini(c){
  const codes=(c.sets||[]).map(s=>s.code).filter(k=>unit(c,k).total>0);if(!codes.length)return '';
  const tam=mats(c).some(m=>m.price_state!=='chot');
  return card('Giá cost mỗi phần',tam?'có món còn tạm tính':'đã chốt giá',`<div class="cm">${codes.map(k=>{const x=cost(c,k),pr=listPrice(c,k);return `<div class="setr"><div class="row"><b>${esc(name(c,k))}</b><b class="num" style="font-size:18px;color:var(--do-d)">${vnd(r1000(x.full))}</b></div><span class="xs">hàng ${vnd(x.u.total)}${x.over?' + chi phí bán '+vnd(r1000(x.over)):''}</span><div class="row" style="font-size:13.5px"><span>Bán ${vnd(pr)}</span><span class="pos"><b>lãi ${vnd(r1000(pr-x.full))}</b> · ${pct(pr?(pr-x.full)/pr:0)}</span></div></div>`}).join('')}</div><button type="button" class="b b--g" style="align-self:flex-start" ${cd('sub','gia-cost')}>Xem từng món</button>`);
}
function rCost(c){
  const M=mats(c),codes=(c.sets||[]).map(s=>s.code),p=plan(c),R=p?calc(c,p):null,st=stats(c),sp=spent(c),mut=M.filter(m=>m.kind==='mut'),tam=M.filter(m=>m.price_state!=='chot'),live=c.status!=='settled';
  if(!M.length)return `<section class="cd"><h3>Chưa có món nào</h3><p class="s">Thêm từng món trong phần quà (hũ mứt, giỏ, tem…), dashboard tự cộng ra giá cost mỗi phần.</p><div class="acts"><button type="button" class="b b--do" ${cd('mat')}>${P(I.plus,16)}Thêm món</button></div></section>`;
  const act=sp.all>0&&st.units?(sp.ads+sp.oth)/st.units:null;
  const one=k=>{const u=unit(c,k),x=cost(c,k),pr=listPrice(c,k),ps=p&&p.sets.find(s=>s.code===k),parts=[['mut','Hũ mứt',u.mut],['hang','Giỏ, trà, lì xì',u.hang],['baobi','Bao bì',u.baobi],['ban','Chi phí bán',x.over]].filter(a=>a[2]>0);
    if(!u.L.length)return card(esc(name(c,k)),'','<p class="xs">Set này chưa có định mức. Thêm món và đặt số lượng cho set.</p>');
    const prices=ps&&ps.tiers?ps.tiers.map(t=>[t[0],t[1]]):[['Giá bán',pr]];if(ps&&ps.avg)prices.push(['Thu bình quân dự kiến',ps.avg]);
    return `<section class="cd"><div class="hd"><h3>${esc(name(c,k))}</h3><span class="xs">${u.tam?u.tam+' món tạm tính':'đã chốt giá'}</span></div>
      <div class="sum"><span><span class="cap" style="color:var(--do-d)">Giá cost mỗi phần</span><span class="xs" style="display:block">hàng ${vnd(u.total)}${x.over?' + chi phí bán '+vnd(r1000(x.over)):''}</span></span><b>${vnd(r1000(x.full))}</b></div>
      <span class="bar bar--l" aria-hidden="true">${parts.map(a=>`<i style="width:${a[2]/x.full*100}%;background:${KC[a[0]]}"></i>`).join('')}</span>
      <div class="leg">${parts.map(a=>`<span><i style="background:${KC[a[0]]}"></i>${a[1]} ${pct(a[2]/x.full)}</span>`).join('')}</div>
      <div class="scroll"><table class="tb tb--c"><thead><tr><th>Món</th><th>SL</th><th>Đơn giá</th><th>Thành tiền</th></tr></thead><tbody>
      ${u.L.map(l=>`<tr><td>${live?`<button type="button" class="lk" ${cd('mat',l.m.id)}>${esc(l.m.name)}</button>`:esc(l.m.name)}${l.m.price_state!=='chot'?' '+tag('tạm tính','warn'):''}${l.price!==l.base?`<small>có sẵn ${opn(l.m)}, giá mua ${vnd(l.base)}</small>`:''}</td><td>${l.q}</td><td>${vnd(l.price)}</td><td>${vnd(l.a)}</td></tr>`).join('')}
      <tr class="tot"><td>Giá vốn hàng</td><td></td><td></td><td>${vnd(u.total)}</td></tr>
      ${R?`<tr><td>Quảng cáo chia đều</td><td></td><td></td><td>${vnd(r1000(R.oAds))}</td></tr><tr><td>Vận chuyển, nội dung</td><td></td><td></td><td>${vnd(r1000(R.oOth))}</td></tr>${R.oGift>=50?`<tr><td>Set biếu và hàng dư</td><td></td><td></td><td>${vnd(r1000(R.oGift))}</td></tr>`:''}<tr class="tot"><td>Giá cost mỗi phần</td><td></td><td></td><td>${vnd(r1000(x.full))}</td></tr>`:''}</tbody></table></div>
      <div class="lst">${prices.map(([t,v])=>`<div class="lr" style="min-height:48px"><span class="grow"><b style="font-size:14px">${t}</b> <span class="xs">${vnd(v)}</span></span><b class="num pos">lãi ${vnd(r1000(v-x.full))} · ${pct(v?(v-x.full)/v:0)}</b></div>`).join('')}</div></section>`};
  return `${tam.length?al({k:'kim',i:I.info,t:mut.some(m=>m.price_state!=='chot')?'Giá hũ mứt chưa chốt, đang tạm tính '+vnd(mut[0].price)+' mỗi hũ':tam.length+' món còn giá tạm tính',s:'Cập nhật giá thật thì giá cost, lãi và kế hoạch đều tính lại.',go:live&&mut.length?['Cập nhật giá hũ mứt',cd('jar')]:null}):''}
  <div class="gc">${codes.map(one).join('')}</div>
  <section class="cd"><div class="hd"><h3>Cách tính</h3>${live?`<div class="acts">${mut.length?`<button type="button" class="b b--o b--sm" ${cd('jar')}>Giá hũ mứt</button>`:''}<button type="button" class="b b--o b--sm" ${cd('mat')}>${P(I.plus,16)}Thêm món</button></div>`:''}</div>
    <p class="xs">Giá vốn hàng = số lượng × đơn giá của từng món trong phần quà.${M.some(m=>opn(m))?' Món có hàng có sẵn tính đơn giá bình quân: hàng có sẵn giá 0, phần phải mua giá mua.':''} ${R?`Chi phí bán = quảng cáo ${tr(R.ads)}, vận chuyển và nội dung ${tr(R.oth)}, cùng set biếu và hàng dư, chia đều cho ${R.sold} set theo kế hoạch.`:'Chốt kế hoạch thì dashboard cộng thêm chi phí bán.'} Bấm tên món để sửa giá.</p>
    ${act!=null?`<p class="xs">Đến nay đã chi quảng cáo, vận chuyển và khoản khác ${tr(sp.ads+sp.oth)} cho ${st.units} set, tức ${vnd(r1000(act))} mỗi set bán ra.</p>`:''}</section>`;
}

/* ---------------- Kế hoạch ---------------- */
// Phương án đang thử, giữ trong máy cho tới khi bấm Chốt
function draft(c){
  if(S.pl&&S.pl.cid===c.id)return S.pl;
  const p=plan(c)||{cap:c.sn_capital||0,sets:(c.sets||[]).map(s=>({code:s.code,target:s.qty||0,gift:0,avg:s.price})),ads:(c.budget||{}).quangcao||0,ship:(c.budget||{}).vanchuyen||0,content:0,start:c.start_date,end:c.end_date};
  const m=mats(c).filter(x=>x.kind==='mut');
  return S.pl={cid:c.id,p:JSON.parse(JSON.stringify(p)),hu:m.length?m[0].price:null,hu0:m.length?m[0].price:null,key:null,ask:false};
}
const rg=(id,l,v,lo,hi,st,hint)=>`<div class="rg"><div><label for="r-${id}">${l}</label><output id="o-${id}" for="r-${id}">${outv(id,v)}</output></div><input type="range" id="r-${id}" data-rg="${id}" min="${lo}" max="${hi}" step="${st}" value="${v}">${hint?`<span class="xs">${hint}</span>`:''}</div>`;
function outv(id,v){return /^t:|^g:/.test(id)?v+' set':/^a:/.test(id)?k1(v):id==='hu'?vnd(v):tr(v)}
function planRes(c){
  const d=draft(c),p=d.p,R=calc(c,p,d.hu),base=Math.max(p.cap||0,R.tot,1),w=n=>(n/base*100).toFixed(1)+'%',lim=p.lim||{},res=lim.reserve||2e6;
  const under=p.sets.find(s=>s.floor&&s.avg<s.floor);
  const m=R.left<0?['do','Thiếu '+tr(-R.left)+' so với vốn. Phải xin thêm vốn bên Sơn Nga Family.']:under?['kim',`Giá thu ${short(name(c,under.code))} thấp hơn giá sàn ${vnd(under.floor)}.`]:R.left<res?['kim','Dự phòng còn '+tr(R.left)+', dưới mức '+tr(res)+' nên giữ.']:['la','Vốn đủ, còn '+tr(R.left)+' dự phòng.'];
  const pk=R.goods-R.jar,jar=R.jar,sg=[['var(--do)','Hũ mứt',jar],['var(--kim)','Giỏ, hàng khác, bao bì',pk],['var(--la)','Quảng cáo',R.ads],['#7A6656','Vận chuyển, nội dung',R.oth]];
  const cr=s=>{const u=unit(c,s.code,d.hu,p);return `<tr><td>${esc(name(c,s.code))}</td><td>${vnd(u.total)}</td><td>${vnd(r1000(u.total+R.over))}</td><td class="pos">${vnd(r1000((s.avg||0)-u.total-R.over))}</td></tr>`};
  return `<div class="k2">${tile('Lãi trước thuế',tr(R.profit),R.sold?vnd(r1000(R.profit/R.sold))+' mỗi set':'','la')}${tile('Doanh thu',tr(R.rev),R.sold+' set bán')}${tile('Tổng chi',tr(R.tot),'gói '+R.made+' set'+(R.saved?', đã trừ hàng có sẵn '+tr(R.saved):''))}${tile('Vốn còn',R.left<0?'thiếu '+tr(-R.left):tr(R.left),'trên '+tr(p.cap||0),R.left<0?'do':R.left<res?'kim':'')}</div>
  ${al({k:m[0],i:m[0]==='la'?I.check:I.alert,t:m[1],s:`Bán ${R.be} set là bù đủ chi, ${R.becap} set là thu lại cả vốn.`})}
  <div class="fl"><span>Tiền đi đâu</span><span class="bar bar--l">${sg.map(a=>`<i style="width:${w(a[2])};background:${a[0]}"></i>`).join('')}</span><div class="leg leg--2">${sg.map(a=>`<span><i style="background:${a[0]}"></i>${a[1]} <b class="num">${tr(a[2])}</b></span>`).join('')}</div></div>
  <div class="scroll"><table class="tb"><thead><tr><th>Mỗi phần quà</th><th>Giá vốn hàng</th><th>Giá cost</th><th>Lãi</th></tr></thead><tbody>${p.sets.map(cr).join('')}</tbody></table></div>`;
}
// Điện thoại: dải tóm tắt bám đầu màn hình khi kéo thanh
function planBar(c){const d=draft(c),R=calc(c,d.p,d.hu);return `<span>${R.sold} set · lãi <b>${tr(R.profit)}</b></span><span>${R.left<0?'thiếu vốn':'vốn còn'} <b>${tr(Math.abs(R.left))}</b></span>`}
function planHead(c){
  const d=draft(c),row=planRow(c),R=calc(c,d.p,d.hu),same=row&&!dirty(c);
  return `<div class="hero__t" style="flex:1 1 380px"><div class="r1"><h2 style="font-size:22px">Kế hoạch ${esc(c.name)}</h2>${tag(same?'Chính thức, bản '+row.version:row?'Đang thử, chưa chốt':'Bản nháp',same?'pos':'warn')}</div><p class="s">${R.sold} set · doanh thu ${tr(R.rev)} · lãi ${tr(R.profit)}${row?` · chốt ${fd(dayKey(row.created_at))}`:''}</p></div>
  ${c.status==='settled'?'':same?'':`<div class="hero__b"><button type="button" class="b b--do" ${cd('ask')}>${row?'Chốt bản mới':'Chốt làm kế hoạch chính thức'}</button>${row?`<button type="button" class="b b--o" ${cd('undo')}>Bỏ thử</button>`:''}</div>`}
  ${d.ask?`<div class="box box--do" style="flex:1 1 100%"><p style="font-size:14px"><b>Chốt ${R.sold} set, doanh thu ${tr(R.rev)}, lãi ${tr(R.profit)}?</b> Các màn hình khác sẽ so theo số này. Mục tiêu, ngân sách và số set của chiến dịch đổi theo. Bản cũ vẫn được lưu.</p><div class="acts"><button type="button" class="b b--la" ${cd('ok')}>Chốt</button><button type="button" class="b b--o" ${cd('no')}>Xem lại</button></div></div>`:''}`;
}
function dirty(c){const d=S.pl,p=plan(c);if(!d||d.cid!==c.id)return false;if(!p)return true;return d.hu!==d.hu0||['ads','ship','content'].some(k=>(d.p[k]||0)!==(p[k]||0))||d.p.sets.some((s,i)=>['target','gift','avg'].some(k=>(s[k]||0)!==((p.sets[i]||{})[k]||0)))}
function rPlan(c){
  const d=draft(c),p=d.p,sc=p.scen||[],off=plan(c);
  const g=(t,h)=>`<div class="grp"><span class="cap">${t}</span>${h}</div>`;
  return `<section class="cd hero" id="pl-head">${planHead(c)}</section>
  <div class="g2 g2--e"><div class="col"><section class="cd"><div class="hd"><h3>Thử phương án</h3><span class="xs">kéo thanh, số tự tính lại</span></div>
    ${sc.length?`<div class="seg" id="pl-scen" role="group" aria-label="Phương án mẫu" style="grid-template-columns:repeat(${sc.length},minmax(0,1fr))">${sc.map((x,i)=>`<button type="button" ${cd('scen',i)} aria-pressed="${d.key===i}">${esc(x.k)}<span class="xs" style="display:block">${sum(Object.values(x.t),y=>y)} set</span></button>`).join('')}</div>`:''}
    <div class="pl-st" id="pl-st">${planBar(c)}</div>
    ${g('Số set',p.sets.map((s,i)=>rg('t:'+i,esc(name(c,s.code))+' bán',s.target||0,0,Math.max(150,(s.target||0)*2),1)+rg('g:'+i,short(esc(name(c,s.code)))+' biếu, quay chụp',s.gift||0,0,30,1)).join(''))}
    ${g('Giá thu bình quân',p.sets.map((s,i)=>{const hi=Math.max(listPrice(c,s.code),s.avg||0);return rg('a:'+i,esc(name(c,s.code)),s.avg||0,Math.round(hi*.75/1000)*1000,hi,1000,`Niêm yết ${k1(listPrice(c,s.code))}${s.floor?', giá sàn '+k1(s.floor):''}`)}).join(''))}
    ${g('Chi phí',(d.hu!=null?rg('hu','Giá mua một hũ mứt',d.hu,10000,60000,1000,'Thử ở đây không đổi giá thật. Giá thật sửa ở mục Giá cost.'):'')+rg('ads','Quảng cáo',p.ads||0,0,15e6,5e5)+rg('ship','Vận chuyển',p.ship||0,0,5e6,1e5)+rg('content','Nội dung, chụp ảnh',p.content||0,0,5e6,1e5))}
  </section></div><div class="col"><section class="cd"><div class="hd"><h3>Kết quả</h3><span class="xs">tự tính</span></div><div id="pl-res" class="col">${planRes(c)}</div></section>
  ${off?card('Bậc giá','form Ghi đơn tự gợi ý',`<div class="scroll"><table class="tb"><thead><tr><th>Bậc</th>${off.sets.map(s=>`<th>${esc(short(name(c,s.code)))}</th>`).join('')}</tr></thead><tbody>${(off.sets[0].tiers||[]).map((t,i)=>`<tr><td><b>${esc(t[0])}</b><small>${i===0?'Khách mới sau '+dm((off.early||[])[1]):`Khách cũ, email, đơn ${dm((off.early||[])[0])} đến ${dm((off.early||[])[1])}, hoặc từ ${off.bulk||5} set`}</small></td>${off.sets.map(s=>`<td>${vnd((s.tiers[i]||[])[1])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
   +card('Mục tiêu theo kênh','set',`<div class="scroll"><table class="tb"><tbody>${(off.channels||[]).map(a=>`<tr><td>${esc(a[0])}</td><td><b>${a[1]}</b></td></tr>`).join('')}</tbody></table></div>`):''}</div></div>`;
}
function planInput(c,el){
  const d=draft(c),id=el.dataset.rg,v=+el.value,o=document.getElementById('o-'+id);
  if(/^t:/.test(id))d.p.sets[+id.slice(2)].target=v;else if(/^g:/.test(id))d.p.sets[+id.slice(2)].gift=v;else if(/^a:/.test(id))d.p.sets[+id.slice(2)].avg=v;else if(id==='hu')d.hu=v;else d.p[id]=v;
  d.key=null;d.ask=false;if(o)o.textContent=outv(id,v);
  document.getElementById('pl-res').innerHTML=planRes(c);document.getElementById('pl-head').innerHTML=planHead(c);document.getElementById('pl-st').innerHTML=planBar(c);
  document.querySelectorAll('#pl-scen button').forEach(b=>b.setAttribute('aria-pressed','false'));
}
async function planSave(c,btn){
  const d=draft(c),p=d.p,R=calc(c,p),by={nhap:R.goods-R.baobi,baobi:R.baobi,quangcao:p.ads||0,vanchuyen:p.ship||0,khac:(p.content||0)+Math.max(0,R.left)};
  Object.keys(by).forEach(k=>by[k]=Math.round(by[k]));
  // Đổi tổng số set thì nhịp bán và chỉ tiêu kênh co giãn theo, cộng lại vẫn đúng tổng
  const A=p.pace||[],t0=A.length?A[A.length-1][1]:0;if(t0&&t0!==R.sold)p.pace=A.map(a=>[a[0],Math.round(a[1]*R.sold/t0)]);
  const C=p.channels||[],c0=sum(C,a=>a[1]);if(c0&&c0!==R.sold){p.channels=C.map(a=>[a[0],Math.round(a[1]*R.sold/c0),a[2]]);p.channels[0][1]+=R.sold-sum(p.channels,a=>a[1])}
  const camp={target_revenue:Math.round(R.rev/1e5)*1e5,budget:by,sets:(c.sets||[]).map(s=>{const x=p.sets.find(y=>y.code===s.code);return {code:s.code,name:s.name,price:s.price,qty:x?x.target:s.qty}})};
  if(p.start)camp.start_date=p.start;if(p.end)camp.end_date=p.end;
  await busy(btn,async()=>{try{await save('plan',null,{campaign_id:c.id,plan:p,campaign:camp});S.pl=null;toast('Đã chốt kế hoạch chính thức');render()}catch(e){toast(errText(e))}});
}

/* ---------------- Hàng và kho ---------------- */
function rStock(c){
  const M=mats(c),live=c.status!=='settled';
  if(!M.some(m=>m.track))return `<section class="cd"><h3>Chưa theo dõi kho</h3><p class="s">Mở từng món và bật Theo dõi tồn kho, hoặc thêm món mới.</p>${live?`<div class="acts"><button type="button" class="b b--do" ${cd('mat')}>${P(I.plus,16)}Thêm món</button></div>`:''}</section>${otherCard(c,M,live)}`;
  const x=stock(c),p=plan(c),st=stats(c),wu=sum(x.wait,o=>o.qty),mut=M.filter(m=>m.kind==='mut'),hu=mut.length?sum(mut,m=>m.price)/mut.length:0;
  const only=p?p.sets.map(s=>[short(name(c,s.code)),x.max[s.code]]).filter(a=>a[1]<x.can):[];
  const buy=sum(x.rows,r=>r.lack*r.m.price);
  // Hũ mứt có sẵn trừ dần vào số hũ của các đợt, từ đợt đầu
  let jarCo=p?sum(mut,m=>Math.min(opn(m),qtyOf(m,p))):0;
  const jarsOf=(p&&p.waves||[]).map(w=>{const t=Math.min(w.jars||0,jarCo);jarCo-=t;return (w.jars||0)-t});
  const wv=(w,i)=>{const q=waveState(c,w,st.units),amt=(w.n===1&&p?sum(p.sets,s=>{const u=unit(c,s.code);return Math.max((s.target||0)+(s.gift||0),s.base||0)*(u.hang+u.baobi)}):0)+jarsOf[i]*hu;
    return `<div class="lr" style="flex-wrap:wrap"><span class="dt"><b>${w.n}</b></span><span class="grow" style="flex:1 1 170px"><b style="display:block;font-size:14px">Chốt ${dm(w.by)}, về ${dm(w.at)}</b><span class="xs">${esc(w.label||'')}</span></span><span style="text-align:right">${amt?`<b class="num" style="display:block">${tr(amt)}</b>`:''}${q==='khoa'?tag(`cần ${w.need} set, có ${st.units}`,'warn'):q==='lo'?tag('không đủ điều kiện','neg'):q==='qua'?tag('đã qua hạn'):tag('được mua','pos')}</span></div>`};
  const nm=m=>live?`<button type="button" class="lk" ${cd('mat',m.id)} aria-label="Sửa ${esc(m.name)}">${esc(m.name)}</button>`:`<b>${esc(m.name)}</b>`;
  const row=r=>`<tr><td>${nm(r.m)}<small>${r.left<0?'<b class="neg">thiếu '+(-r.left)+'</b>':r.lack?'còn phải mua '+r.lack:'đủ cả mùa'}</small></td><td>${r.need}</td><td>${r.co||''}</td><td><b>${r.buy}</b></td><td>${r.inn||''}</td><td>${r.used||''}</td><td>${r.hao||''}</td><td><b class="${r.left<0?'neg':''}">${r.left}</b></td></tr>`;
  return `${live?`<div class="acts"><button type="button" class="b b--do" ${cd('recv')}>${P(I.plus,16)}Nhận hàng</button>${coOn()?`<button type="button" class="b b--o" ${cd('co')}>Hàng có sẵn</button>`:''}<button type="button" class="b b--o" ${cd('loss')}>Ghi hao hụt, set biếu</button></div>`:''}
  <div class="k4">${tile('Gói thêm được ngay',x.can+' set',x.any?(x.stuck?'kẹt ở '+esc(x.stuck.toLowerCase()):'')+(only.length?', riêng '+only.map(a=>a[0]+' tối đa '+a[1]).join(', '):''):'chưa có hàng trong kho',x.any&&x.can<25?'kim':'')}${tile('Còn phải mua',tr(buy),p?'để đủ '+sum(p.sets,s=>(s.target||0)+(s.gift||0))+' set'+(x.saved?', hàng có sẵn bớt '+tr(x.saved):''):'chưa có kế hoạch')}${tile('Chờ gói',wu+' set',x.wait.length?x.wait.length+' đơn đã xác nhận':'không có đơn chờ')}${tile('Hàng còn trong kho',tr(x.value),'tính theo đơn giá mua')}</div>
  <div class="g2"><div class="col"><section class="cd"><div class="hd"><h3>Tồn kho</h3>${live?`<button type="button" class="b b--o b--sm" ${cd('mat')}>${P(I.plus,16)}Thêm món</button>`:'<span class="xs">tự trừ theo đơn</span>'}</div>
    <div class="scroll"><table class="tb tb--k"><thead><tr><th>Món</th><th>Cần cả mùa</th><th>Có sẵn</th><th>Cần mua</th><th>Đã về</th><th>Đã dùng, giữ</th><th>Hao hụt</th><th>Còn lại</th></tr></thead><tbody>${x.rows.map(row).join('')}</tbody></table></div>
    <p class="xs">Cần mua = cần cả mùa trừ hàng có sẵn. Còn lại = có sẵn cộng đã về, trừ hàng đơn đã giữ và hao hụt. Đơn từ Đã xác nhận trở đi thì giữ hàng; đơn Huỷ hoặc Hoàn hàng thì hàng về lại kho.${live?' Bấm tên món để sửa hoặc xoá.':''}</p></section>
    ${otherCard(c,x.other,live)}${hist(c)}</div>
  <div class="col">${card('Đơn chờ gói',x.wait.length?`${wu} set · ${x.wait.length} đơn`:'',x.wait.length?`<div class="lst">${x.wait.slice(0,20).map(o=>`<div class="lr"><button type="button" class="grow lk lk--b" data-open="${o.id}"><b style="display:block;font-size:14px" class="ell">${esc(o.name)}</b><span class="xs">${esc(itemsOf(o).map(i=>short(i.name)+' × '+i.qty).join(', '))}</span></button>${live?`<button type="button" class="b b--o b--sm" ${cd('pack',o.id)}>Đã gói</button>`:''}</div>`).join('')}</div>`:'<p class="xs">Đơn chuyển sang Đã xác nhận sẽ hiện ở đây để gói.</p>')}
    ${p&&(p.waves||[]).length?card('Đợt mua',x.saved||jarsOf.some((j,i)=>j!==(p.waves[i].jars||0))?'đã trừ hàng có sẵn':'mở khi đủ điều kiện',`<div class="lst">${p.waves.map(wv).join('')}</div>`):''}</div></div>`;
}
// Món không theo dõi kho: vẫn tính vào giá cost, sửa ở đây
function otherCard(c,L,live){
  if(!L.length)return '';const p=plan(c);
  return card('Món không theo dõi kho',L.length+' món',`<div class="lst">${L.map(m=>{const use=(c.sets||[]).filter(s=>+(m.bom||{})[s.code]>0).map(s=>short(s.name)+' '+m.bom[s.code]);
    return `<div class="lr" style="min-height:48px"><span class="grow">${live?`<button type="button" class="lk" ${cd('mat',m.id)} aria-label="Sửa ${esc(m.name)}">${esc(m.name)}</button>`:`<b>${esc(m.name)}</b>`}<span class="xs" style="display:block">${use.length?esc(use.join(', '))+' mỗi phần · cần '+needOf(m,p):'chưa gắn vào phần quà nào'}${opn(m)?' · có sẵn '+opn(m):''}</span></span><b class="num">${vnd(m.price)}</b></div>`}).join('')}</div><p class="xs">Các món này vẫn tính vào giá cost nhưng không trừ kho theo đơn. Muốn đưa vào bảng tồn kho thì mở món và bật Theo dõi tồn kho.</p>`);
}
function hist(c){
  const L=D().stock_moves.filter(m=>m.campaign_id===c.id).slice(0,12);if(!L.length)return '';
  const mn=id=>{const m=D().materials.find(x=>x.id===id);return m?m.name:'Món đã bỏ'},KT={nhap:['Nhận','pos'],hao:['Hao hụt','neg'],bieu:['Set biếu','warn']};
  return card('Nhật ký kho','mới nhất trước',`<div class="lst">${L.map(m=>`<div class="lr" style="min-height:48px"><span class="grow"><b style="font-size:14px">${esc(mn(m.material_id))} × ${m.qty}</b> <span class="xs">${dm(m.on_date)}${m.note?' · '+esc(m.note):''}</span></span>${tag(KT[m.kind][0],KT[m.kind][1])}${c.status!=='settled'?`<button type="button" class="b b--g b--sm" ${cd('mvdel',m.id)} aria-label="Xoá dòng ${esc(mn(m.material_id))}">Xoá</button>`:''}</div>`).join('')}</div>`);
}

/* ---------------- Lịch việc: bảng cột kéo thả ---------------- */
const COLS=[['todo','Cần làm'],['doing','Đang làm'],['done','Đã xong']];
const stOf=t=>t.status||(t.done_at?'done':'todo');
// Chưa kéo tay thì xếp theo hạn; đã kéo thì giữ chỗ Sơn đặt
const posOf=t=>t.pos!=null?t.pos:(t.due?dn(t.due):99999)*1000+t.id%1000;
const inCol=(L,k)=>L.filter(t=>stOf(t)===k).sort((a,b)=>k==='done'?(b.done_at||'').localeCompare(a.done_at||''):posOf(a)-posOf(b));
function taskCard(x,t){
  const st=stOf(x),late=st!=='done'&&x.due&&x.due<t,soon=st!=='done'&&x.due&&!late&&days(t,x.due)<=2;
  return `<article class="bv__c${st==='done'?' is-done':''}" data-card="${x.id}"><i class="bv__l" style="background:${AC[x.area]||'#A8937A'}" aria-hidden="true"></i>
    <div class="bv__r"><label class="bv__k"><input type="checkbox" ${cd('tick',x.id)}${st==='done'?' checked':''} aria-label="Xong: ${esc(x.name)}"></label><button type="button" class="bv__n" ${cd('task',x.id)}>${esc(x.name)}</button></div>
    <div class="bv__m">${x.due?`<span class="bv__d${late?' is-late':soon?' is-soon':''}">${P(IC.clock,14)}${dm(x.due)}${late?' · quá hạn':''}</span>`:''}${x.note?`<span title="Có ghi chú">${P(IC.lines,14)}</span>`:''}<span class="bv__a">${esc(x.area||'')}</span></div></article>`;
}
function rTasks(c){
  const A=D().tasks.filter(t=>t.campaign_id===c.id),t=today(),done=A.filter(x=>stOf(x)==='done'),open=A.filter(x=>stOf(x)!=='done'),p=plan(c),ars=AREAS.filter(a=>A.some(x=>x.area===a));
  if(S.tf&&!ars.includes(S.tf))S.tf='';
  const L=S.tf?A.filter(x=>x.area===S.tf):A,late=open.filter(x=>x.due&&x.due<t).length,nx=open.filter(x=>x.due&&x.due>=t).sort((a,b)=>a.due.localeCompare(b.due))[0];
  const keys=p?[[p.start,'mở bán'],...(p.waves||[]).map(w=>[w.by,'chốt đợt '+w.n]),[p.provCut,'hạn đi tỉnh'],[p.cityCut||p.end,'hạn nội thành']].filter(a=>a[0]).sort((a,b)=>a[0].localeCompare(b[0])):[];
  const col=([k,n])=>{const X=inCol(L,k);return `<section class="bv__col" data-col="${k}" aria-label="${n}"><div class="bv__h"><h3>${n}</h3><span class="bv__q">${X.length}</span></div>
    <div class="bv__list">${X.map(x=>taskCard(x,t)).join('')}${X.length?'':`<p class="bv__e">${k==='todo'?'Chưa có việc':'Kéo thẻ vào đây'}</p>`}</div>
    ${S.add===k?`<form class="bv__f" data-addform="${k}"><textarea class="in" rows="2" maxlength="120" placeholder="Nhập tên việc" aria-label="Tên việc mới"></textarea><div class="acts"><button type="submit" class="b b--do b--sm">Thêm thẻ</button><button type="button" class="b b--g b--sm" ${cd('addx')}>Đóng</button></div></form>`:`<button type="button" class="bv__add" ${cd('add',k)}>${P(I.plus,16)}Thêm thẻ</button>`}</section>`};
  return `<section class="cd"><div class="hd"><div><h3>${A.length?`${done.length} trên ${A.length} việc đã xong`:'Chưa có việc'}</h3>${late||nx?`<p class="s">${late?`<b class="neg">${late} việc quá hạn.</b> `:''}${nx?`Sắp tới: ${esc(nx.name)}, hạn ${dm(nx.due)}`:''}</p>`:''}</div><button type="button" class="b b--do b--sm" ${cd('task')}>${P(I.plus,16)}Thêm việc</button></div>${A.length?tbar(done.length/A.length*100,'var(--la)'):''}${keys.length?`<div class="leg" style="gap:6px 20px">${keys.map(a=>`<span><b class="num">${dm(a[0])}</b> ${a[1]}</span>`).join('')}</div>`:''}</section>
  ${ars.length>1?`<div class="chips bv__chips" role="group" aria-label="Lọc theo mảng"><button type="button" class="chip" ${cd('tf','')} aria-pressed="${!S.tf}">Tất cả</button>${ars.map(a=>`<button type="button" class="chip" ${cd('tf',a)} aria-pressed="${S.tf===a}"><span class="bv__dot" style="background:${AC[a]}"></span>${a}</button>`).join('')}</div>`:''}
  <div class="bv" id="bv">${COLS.map(col).join('')}</div>`;
}
async function taskPut(id,data){
  const t=D().tasks.find(x=>x.id===id);if(!t)return;const old={...t};
  Object.assign(t,data);if(data.status)t.done_at=data.status==='done'?t.done_at||new Date().toISOString():null;
  render();try{await save('task',id,data)}catch(e){Object.assign(t,old);render();toast(errText(e))}
}
/* Kéo thả bằng chuột, hoặc nhấn giữ thẻ trên điện thoại */
let dg=null,noClick=0;
const lists=()=>[...document.querySelectorAll('#bv .bv__list')];
function dgStart(){
  const r=dg.card.getBoundingClientRect();dg.on=true;dg.dx=dg.x-r.left;dg.dy=dg.y-r.top;
  dg.ghost=dg.card.cloneNode(true);Object.assign(dg.ghost.style,{width:r.width+'px',left:'0',top:'0'});dg.ghost.classList.add('bv__ghost');document.body.appendChild(dg.ghost);
  dg.hole=document.createElement('div');dg.hole.className='bv__hole';dg.hole.style.height=r.height+'px';dg.card.after(dg.hole);dg.card.style.display='none';
  document.body.classList.add('is-drag');if(dg.touch&&navigator.vibrate)navigator.vibrate(12);dgMove();dg.raf=requestAnimationFrame(dgLoop);
}
function dgMove(){
  dg.ghost.style.transform=`translate(${dg.x-dg.dx}px,${dg.y-dg.dy}px) rotate(2deg)`;
  const cols=[...document.querySelectorAll('#bv .bv__col')],near=cols.map(e=>{const r=e.getBoundingClientRect();return [e,dg.x<r.left?r.left-dg.x:dg.x>r.right?dg.x-r.right:0]}).sort((a,b)=>a[1]-b[1])[0];
  if(!near)return;const list=near[0].querySelector('.bv__list'),cs=[...list.querySelectorAll('.bv__c')].filter(e=>e!==dg.card),mid=dg.y-dg.dy+dg.ghost.offsetHeight/2;
  const nx=cs.find(e=>{const r=e.getBoundingClientRect();return mid<r.top+r.height/2});
  if(nx){if(dg.hole.nextElementSibling!==nx)list.insertBefore(dg.hole,nx)}else if(dg.hole.parentNode!==list||dg.hole.nextElementSibling)list.appendChild(dg.hole);
  cols.forEach(e=>e.classList.toggle('is-over',e===near[0]));
}
// Kéo sát mép thì bảng, cột hoặc trang tự cuộn
function dgLoop(){
  if(!dg||!dg.on)return;const kb=document.getElementById('bv'),b=kb.getBoundingClientRect(),list=dg.hole.parentNode,r=list.getBoundingClientRect();let m=false;
  if(dg.x<b.left+44&&kb.scrollLeft>0){kb.scrollLeft-=6;m=true}else if(dg.x>Math.min(b.right,innerWidth)-44&&kb.scrollLeft<kb.scrollWidth-kb.clientWidth-1){kb.scrollLeft+=6;m=true}
  if(list.scrollHeight>list.clientHeight+2){if(dg.y<r.top+40){list.scrollTop-=8;m=true}else if(dg.y>r.bottom-40){list.scrollTop+=8;m=true}}
  if(dg.y<70){scrollBy(0,-9);m=true}else if(dg.y>innerHeight-90){scrollBy(0,9);m=true}
  if(m)dgMove();dg.raf=requestAnimationFrame(dgLoop);
}
function dgEnd(drop){
  if(!dg)return;const g=dg;dg=null;clearTimeout(g.t);if(!g.on)return;
  cancelAnimationFrame(g.raf);noClick=Date.now();document.body.classList.remove('is-drag');g.ghost.remove();
  const col=g.hole.closest('.bv__col'),id=+g.card.dataset.card,sib=(e,k)=>{do{e=e[k]}while(e&&(e===g.card||!e.dataset||!e.dataset.card));return e?D().tasks.find(x=>x.id===+e.dataset.card):null};
  const a=sib(g.hole,'previousElementSibling'),b=sib(g.hole,'nextElementSibling'),st=col&&col.dataset.col,t=D().tasks.find(x=>x.id===id);
  g.hole.remove();g.card.style.display='';document.querySelectorAll('.bv__col.is-over').forEach(e=>e.classList.remove('is-over'));
  if(!drop||!t||!st)return render();
  const same=stOf(t)===st,L=inCol(D().tasks.filter(x=>x.campaign_id===t.campaign_id&&(!S.tf||x.area===S.tf)),st),i=L.indexOf(t);
  if(same&&(L[i-1]||null)===a&&(L[i+1]||null)===b)return render();
  // Cột Đã xong mặc định xếp việc mới xong lên đầu, nên chỉ ghi lại vị trí ở hai cột còn lại
  const data={};if(!same)data.status=st;
  if(st==='done')data.pos=null;else data.pos=a&&b?(posOf(a)+posOf(b))/2:a?posOf(a)+500:b?posOf(b)-500:null;
  taskPut(id,data);
}
document.addEventListener('pointerdown',e=>{
  const card=e.target.closest&&e.target.closest('#bv .bv__c');if(!card||e.button||e.target.closest('.bv__k')||dg)return;
  dg={card,id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,touch:e.pointerType!=='mouse',on:false};
  if(dg.touch)dg.t=setTimeout(()=>{if(dg&&!dg.on)dgStart()},280);
});
document.addEventListener('pointermove',e=>{
  if(!dg||e.pointerId!==dg.id)return;dg.x=e.clientX;dg.y=e.clientY;if(dg.on)return dgMove();
  if(Math.hypot(dg.x-dg.x0,dg.y-dg.y0)>(dg.touch?9:5)){if(dg.touch)dgEnd();else dgStart()}
});
document.addEventListener('pointerup',e=>{if(dg&&e.pointerId===dg.id)dgEnd(true)});
document.addEventListener('pointercancel',e=>{if(dg&&e.pointerId===dg.id)dgEnd(false)});
document.addEventListener('touchmove',e=>{if(dg&&dg.on&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(dg&&dg.touch)e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('#bv'))e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dg&&dg.on){dgEnd(false);return}
  const f=e.target.closest&&e.target.closest('[data-addform]');if(!f)return;if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();addCard(f)}else if(e.key==='Escape'){S.add=null;f.querySelector('textarea').value='';render()}});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-addform]');if(f){e.preventDefault();addCard(f)}});
// Vừa kéo xong thì bỏ cú bấm kèm theo, khỏi mở nhầm hộp Sửa việc
document.addEventListener('click',e=>{if(noClick&&Date.now()-noClick<350&&e.target.closest&&e.target.closest('#bv')){e.preventDefault();e.stopPropagation()}noClick=0},true);
function addFocus(){const x=document.querySelector('[data-addform] textarea');if(x){x.focus({preventScroll:true});x.scrollIntoView({block:'nearest',inline:'nearest'})}}
async function addCard(f){
  const c=K.camp(),x=f.querySelector('textarea'),nm=x.value.trim().replace(/\s+/g,' '),k=f.dataset.addform;if(!c)return;if(nm.length<2)return x.focus();
  x.value='';x.disabled=true;
  try{await save('task',null,{campaign_id:c.id,name:nm,status:k,area:S.tf||''});addFocus()}catch(e){x.disabled=false;x.value=nm;toast(errText(e))}
}

/* ---------------- hộp nhập ---------------- */
function matSheet(c,id,tpl){
  // tpl: món mẫu khi bấm Thêm món cùng định mức (tách một món gộp thành hai)
  const m=id?D().materials.find(x=>x.id===id):tpl?{name:'',kind:tpl.kind,price:null,price_state:'tam',bom:Object.assign({},tpl.bom),track:!!tpl.track,opening:0}:{name:'',kind:'hang',price:null,price_state:'tam',bom:{},track:false,opening:0};if(!m)return;
  const moves=id?D().stock_moves.filter(x=>x.material_id===id).length:0;
  openSheet({key:'mat-'+(id||'new'),title:id?'Sửa món':'Thêm món',sub:tpl?'Cùng định mức với '+esc(tpl.name)+'. Đặt tên và đơn giá riêng.':esc(c.name),
    body:`<label class="fl"><span>Tên món</span><input class="in" name="name" value="${esc(m.name)}" placeholder="VD Giỏ tre" autocomplete="off" maxlength="60" data-autofocus></label>
      <div class="two"><label class="fl"><span>Đơn giá</span>${moneyIn('price',m.price,'VD 25k')}</label><div class="fl"><span>Giá này</span>${seg('st',m.price_state,[['tam','Tạm tính'],['chot','Đã chốt']])}</div></div>
      <div class="fl"><span>Loại</span>${seg('kind',m.kind,KIND)}</div>
      <div class="fl"><span>Số lượng trong một phần quà</span><div class="two">${(c.sets||[]).map(s=>`<label class="fl"><span>${esc(s.name)}</span><input class="in" name="q_${esc(s.code)}" inputmode="numeric" value="${(m.bom||{})[s.code]||''}" placeholder="0"></label>`).join('')}</div></div>
      ${coOn()?`<label class="fl"><span>Hàng có sẵn <small>còn từ trước, không phải mua, tính giá 0</small></span><input class="in" name="opening" inputmode="numeric" value="${opn(m)||''}" placeholder="0"></label>`:''}
      <label class="ck"><input type="checkbox" name="track"${m.track?' checked':''}>Theo dõi tồn kho món này</label>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu món</button>${id?'<button type="button" class="b b--o b--w" data-dup>Thêm món cùng định mức</button><button type="button" class="b b--g b--w" data-del>Xoá món</button>':''}`,
    bind(el){bindMoney(el);bindSeg(el);el.addEventListener('click',async ev=>{const s=ev.target.closest('[data-save]'),x=ev.target.closest('[data-del]');
      if(ev.target.closest('[data-dup]'))return matSheet(c,null,m);
      if(!s&&!x)return;
      const nm=el.querySelector('[name=name]').value.trim(),pr=money(el.querySelector('[name=price]').value),oi=el.querySelector('[name=opening]'),ov=oi?oi.value.replace(/\D/g,''):'',co=ov?parseInt(ov,10):0;
      if(x){if(!window.confirm('Xoá "'+m.name+'"? Món này sẽ không còn trong kế hoạch, giá cost và kho.'+(moves?' '+moves+' dòng nhận hàng, hao hụt của món này cũng không còn được tính.':'')))return;return busy(x,async()=>{try{await save('material',id,{active:false});S.pl=null;toast('Đã xoá món');closeSheet()}catch(e){fieldErr(el,errText(e))}})}
      if(nm.length<2)return fieldErr(el,'Nhập tên món.');if(pr==null||isNaN(pr))return fieldErr(el,'Nhập đơn giá.');if(co>100000)return fieldErr(el,'Hàng có sẵn tối đa 100.000.');
      const bom={};(c.sets||[]).forEach(q=>{const n=parseInt(el.querySelector(`[name="q_${q.code}"]`).value.replace(/\D/g,'')||'0',10);if(n)bom[q.code]=n});
      fieldErr(el,'');await busy(s,async()=>{try{await save('material',id||null,{...(id?{}:{campaign_id:c.id}),name:nm,price:pr,price_state:segVal(el,'st'),kind:segVal(el,'kind'),bom,track:el.querySelector('[name=track]').checked,...(oi?{opening:co}:{})});S.pl=null;toast('Đã lưu món');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}
// Hàng có sẵn: đếm hàng còn trong kho trước khi mua, ghi nhiều món một lần
function coSheet(c){
  const M=mats(c),p=plan(c);if(!M.length)return matSheet(c,null);
  openSheet({key:'co',title:'Hàng có sẵn',sub:'Hàng còn từ trước, đã trả tiền. Số này trừ vào số cần mua, giá cost tính lại ngay',
    body:`<div class="fl"><span>Món <small>số có sẵn</small></span><div class="lst">${M.map(m=>`<div class="csr" style="grid-template-columns:minmax(0,1fr) 112px"><span style="font-size:14px"><b style="display:block">${esc(m.name)}</b><span class="xs">cần cả mùa ${needOf(m,p)}${m.track?'':' · không theo dõi kho'}</span></span><input class="in" data-co="${m.id}" inputmode="numeric" placeholder="0" value="${opn(m)||''}" aria-label="Có sẵn ${esc(m.name)}"></div>`).join('')}</div></div>
      <p class="xs">Hàng mua trong mùa này ghi ở Nhận hàng, không ghi ở đây.</p>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu hàng có sẵn</button>`,
    bind(el){el.querySelector('[data-save]').addEventListener('click',async ev=>{const list=[];let bad=false;
      el.querySelectorAll('[data-co]').forEach(i=>{const v=i.value.replace(/\D/g,''),q=v?parseInt(v,10):0,m=M.find(y=>y.id===+i.dataset.co);if(q>100000)bad=true;if(m&&q!==opn(m))list.push({id:m.id,opening:q})});
      if(bad)return fieldErr(el,'Hàng có sẵn tối đa 100.000.');if(!list.length)return closeSheet();fieldErr(el,'');
      await busy(ev.target,async()=>{try{await save('opening',null,{list});S.pl=null;toast('Đã lưu hàng có sẵn');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}
function jarSheet(c){
  const L=mats(c).filter(m=>m.kind==='mut');if(!L.length)return matSheet(c,null);
  const same=L.every(m=>m.price===L[0].price),cb=(hu)=>(c.sets||[]).filter(s=>unit(c,s.code).total).map(s=>{const p=plan(c),R=p?calc(c,p,hu):null,u=unit(c,s.code,hu);return short(s.name)+' '+vnd(r1000(u.total+(R?R.over:0)))}).join(' · ');
  openSheet({key:'jar',title:'Giá hũ mứt',sub:'Đổi giá thì giá cost, lãi và kế hoạch tính lại ngay',
    body:`<label class="fl"><span>Một giá cho mọi loại <small>để trống nếu giá khác nhau</small></span>${moneyIn('all',same?L[0].price:null,'VD 25k',' data-autofocus')}</label>
      <div class="fl"><span>Từng loại</span><div class="lst">${L.map(m=>`<div class="srcr" style="grid-template-columns:minmax(0,1fr) 140px"><span style="font-size:14px">${esc(m.name)}</span><input class="in" data-money data-mid="${m.id}" inputmode="numeric" aria-label="Giá ${esc(m.name)}" value="${mfmt(m.price)}"></div>`).join('')}</div></div>
      <div class="fl"><span>Giá này</span>${seg('st',L.every(m=>m.price_state==='chot')?'chot':'tam',[['tam','Tạm tính'],['chot','Đã chốt']])}</div>
      <div class="sum"><span><span class="cap" style="color:var(--do-d)">Giá cost mỗi phần</span><span class="xs" data-pv style="display:block"></span></span></div>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu giá</button>`,
    bind(el){bindMoney(el);bindSeg(el);const all=el.querySelector('[name=all]'),pv=()=>{const A=[...el.querySelectorAll('[data-mid]')].map(i=>money(i.value)).filter(v=>v!=null&&!isNaN(v));const one=A.every(v=>v===A[0]);el.querySelector('[data-pv]').textContent=one&&A.length?cb(A[0]):'Giá từng loại khác nhau, lưu để xem giá cost'};
      all.addEventListener('input',()=>{const v=money(all.value);if(v!=null&&!isNaN(v))el.querySelectorAll('[data-mid]').forEach(i=>i.value=mfmt(v));pv()});el.addEventListener('input',e=>{if(e.target.dataset.mid)pv()});pv();
      el.querySelector('[data-save]').addEventListener('click',async ev=>{const st=segVal(el,'st'),list=[...el.querySelectorAll('[data-mid]')].map(i=>({id:+i.dataset.mid,price:money(i.value),price_state:st}));
        if(list.some(x=>x.price==null||isNaN(x.price)))return fieldErr(el,'Giá chưa đúng.');fieldErr(el,'');
        await busy(ev.target,async()=>{try{await save('material-prices',null,{list});S.pl=null;toast('Đã cập nhật giá hũ mứt');closeSheet();render()}catch(e){fieldErr(el,errText(e))}})})}});
}
function recvSheet(c){
  const x=stock(c);
  openSheet({key:'recv',title:'Nhận hàng',sub:'Ghi số về kho. Nhập đơn giá thì giá cost lấy theo giá này',
    body:`<label class="fl"><span>Ngày nhận</span><input class="in" type="date" name="d" value="${today()}" max="${today()}"></label>
      <div class="fl"><span>Món <small>số về · đơn giá</small></span><div class="lst">${x.rows.map(r=>`<div class="csr" style="grid-template-columns:minmax(0,1fr) 92px 120px"><span style="font-size:14px"><b style="display:block">${esc(r.m.name)}</b><span class="xs">${r.lack?'còn thiếu '+r.lack:'đã đủ'}</span></span><input class="in" data-q="${r.m.id}" inputmode="numeric" placeholder="0" aria-label="Số về ${esc(r.m.name)}"><input class="in" data-money data-p="${r.m.id}" inputmode="numeric" placeholder="${mfmt(r.m.price)}" aria-label="Đơn giá ${esc(r.m.name)}"></div>`).join('')}</div></div>
      <label class="fl"><span>Ghi chú</span><input class="in" name="note" placeholder="VD đợt 1" autocomplete="off"></label><p class="xs">Ô này chỉ ghi số hàng. Tiền hàng vẫn ghi ở Ghi chi.</p>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu hàng về</button>`,
    bind(el){bindMoney(el);el.querySelector('[data-save]').addEventListener('click',async ev=>{const list=[];let bad=false;
      el.querySelectorAll('[data-q]').forEach(i=>{const q=parseInt(i.value.replace(/\D/g,'')||'0',10);if(!q)return;const o={material_id:+i.dataset.q,kind:'nhap',qty:q},pr=money(el.querySelector(`[data-p="${i.dataset.q}"]`).value);if(pr!=null){if(isNaN(pr))bad=true;o.price=pr}list.push(o)});
      if(!list.length)return fieldErr(el,'Nhập số lượng ít nhất một món.');if(bad)return fieldErr(el,'Đơn giá chưa đúng.');fieldErr(el,'');
      await busy(ev.target,async()=>{try{await save('stock',null,{campaign_id:c.id,on_date:el.querySelector('[name=d]').value,note:el.querySelector('[name=note]').value,list});S.pl=null;toast('Đã ghi hàng về');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}
function lossSheet(c){
  const M=mats(c).filter(m=>m.track);
  openSheet({key:'loss',title:'Ghi hao hụt, set biếu',sub:'Trừ khỏi kho, không tính là bán',
    body:`<div class="fl"><span>Loại</span>${seg('k','hao',[['hao','Hao hụt'],['bieu','Set biếu, quay chụp']])}</div>
      <label class="fl" data-hao><span>Món hỏng, thiếu</span><select class="in" name="m">${M.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></label>
      <label class="fl" data-bieu hidden><span>Set</span><select class="in" name="s">${(c.sets||[]).map(s=>`<option value="${esc(s.code)}">${esc(s.name)}</option>`).join('')}</select></label>
      <div class="two"><label class="fl"><span>Số lượng</span><input class="in" name="q" inputmode="numeric" value="1"></label><label class="fl"><span>Ngày</span><input class="in" type="date" name="d" value="${today()}" max="${today()}"></label></div>
      <label class="fl"><span>Ghi chú</span><input class="in" name="note" autocomplete="off"></label>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu</button>`,
    bind(el){bindSeg(el,(n,v)=>{el.querySelector('[data-hao]').hidden=v!=='hao';el.querySelector('[data-bieu]').hidden=v!=='bieu'});
      el.querySelector('[data-save]').addEventListener('click',async ev=>{const k=segVal(el,'k'),q=parseInt(el.querySelector('[name=q]').value.replace(/\D/g,'')||'0',10);if(!q)return fieldErr(el,'Nhập số lượng.');
        const s=el.querySelector('[name=s]').value,list=k==='hao'?[{material_id:+el.querySelector('[name=m]').value,kind:'hao',qty:q}]:M.filter(m=>+(m.bom||{})[s]>0).map(m=>({material_id:m.id,kind:'bieu',qty:q*m.bom[s]}));
        if(!list.length)return fieldErr(el,'Set này chưa có món nào theo dõi kho.');
        fieldErr(el,'');await busy(ev.target,async()=>{try{await save('stock',null,{campaign_id:c.id,on_date:el.querySelector('[name=d]').value,note:el.querySelector('[name=note]').value||(k==='bieu'?name(c,s)+' × '+q:''),list});toast('Đã ghi');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}
function taskSheet(c,id){
  const t=id?D().tasks.find(x=>x.id===id):{name:'',due:today(),area:S.tf||'Hàng',status:'todo'};if(!t)return;
  openSheet({key:'task-'+(id||'new'),title:id?'Sửa việc':'Thêm việc',sub:esc(c.name),
    body:`<label class="fl"><span>Việc</span><input class="in" name="name" value="${esc(t.name)}" autocomplete="off" data-autofocus></label>
      <div class="fl"><span>Cột</span>${seg('tst',stOf(t),COLS)}</div>
      <label class="fl"><span>Hạn</span><input class="in" type="date" name="due" value="${esc(t.due||'')}"></label>
      <div class="fl"><span>Mảng</span><div class="chips" data-chips>${AREAS.map(a=>`<button type="button" class="chip" data-v="${a}" aria-pressed="${t.area===a}"><span class="bv__dot" style="background:${AC[a]}"></span>${a}</button>`).join('')}</div></div>
      <label class="fl"><span>Ghi chú</span><textarea class="in" name="note" rows="3" maxlength="1000">${esc(t.note||'')}</textarea></label>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu việc</button>${id?'<button type="button" class="b b--o b--w" data-del>Xoá việc</button>':''}`,
    bind(el){bindSeg(el);el.addEventListener('click',async ev=>{const ch=ev.target.closest('.chip');if(ch){el.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(b===ch)));return}
      const s=ev.target.closest('[data-save]'),x=ev.target.closest('[data-del]');
      if(x){if(!window.confirm('Xoá việc "'+t.name+'"?'))return;return busy(x,async()=>{try{await save('task-delete',id,{});toast('Đã xoá việc');closeSheet()}catch(e){fieldErr(el,errText(e))}})}
      if(!s)return;const nm=el.querySelector('[name=name]').value.trim();if(nm.length<2)return fieldErr(el,'Nhập tên việc.');
      const a=el.querySelector('.chip[aria-pressed="true"]');fieldErr(el,'');
      await busy(s,async()=>{try{await save('task',id||null,{...(id?{}:{campaign_id:c.id}),name:nm,due:el.querySelector('[name=due]').value,area:a?a.dataset.v:'',note:el.querySelector('[name=note]').value,status:segVal(el,'tst')});toast('Đã lưu việc');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}

/* ---------------- sự kiện ---------------- */
let mv=true;
function goSub(k){S.sub=k;mv=true;if(S.tab!=='chien-dich')K.setTab('chien-dich');else{K.hash();render();window.scrollTo({top:0})}}
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-cd]');if(!t)return;const a=t.dataset.cd,id=t.dataset.id!=null?+t.dataset.id:null,c=K.camp();
  if(a==='sub')return goSub(t.dataset.id);
  if(a==='tf'){S.tf=t.dataset.id;return render()}
  if(a==='add'){S.add=t.dataset.id;render();return addFocus()}
  if(a==='addx'){S.add=null;return render()}
  if(!c)return;
  if(a==='mat')matSheet(c,id);else if(a==='co')coSheet(c);else if(a==='jar')jarSheet(c);else if(a==='recv')recvSheet(c);else if(a==='loss')lossSheet(c);else if(a==='task')taskSheet(c,id);
  else if(a==='scen'){const d=draft(c),s=d.p.scen[id];d.p.sets.forEach(x=>{if(s.t[x.code]!=null)x.target=s.t[x.code]});['ads','ship','content'].forEach(k=>{if(s[k]!=null)d.p[k]=s[k]});d.hu=d.hu0;d.key=id;d.ask=false;render()}
  else if(a==='ask'){draft(c).ask=true;render()}else if(a==='no'){draft(c).ask=false;render()}else if(a==='undo'){S.pl=null;render()}
  else if(a==='ok')planSave(c,t);
  else if(a==='pack')busy(t,async()=>{try{await save('pack',id,{on:true});toast('Đã đánh dấu gói xong')}catch(err){toast(errText(err))}});
  else if(a==='mvdel'){if(window.confirm('Xoá dòng kho này?'))busy(t,async()=>{try{await save('stock-delete',id,{});toast('Đã xoá')}catch(err){toast(errText(err))}})}
});
document.addEventListener('change',async e=>{const t=e.target.closest('[data-cd="tick"]');if(!t)return;taskPut(+t.dataset.id,{status:t.checked?'done':'todo',pos:null})});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.rg){const c=K.camp();if(c)planInput(c,e.target)}});

return {SUBS,subNav,costMini,tier,tierPrice,floor,plan,
  view(c){return ({'theo-doi':rTrack,'ke-hoach':rPlan,'gia-cost':rCost,kho:rStock,viec:rTasks}[S.sub]||rTrack)(c)},
  moved(){const x=mv;mv=false;return x},
  // Đang kéo thanh ở Kế hoạch thì lượt tự cập nhật 20 giây không vẽ lại màn hình
  // Đang kéo thẻ hoặc đang gõ thẻ mới ở Lịch việc cũng vậy
  busy(){const a=document.activeElement;if(dg&&dg.on)return true;if(S.tab!=='chien-dich'||!a)return false;return S.sub==='ke-hoach'&&a.dataset&&!!a.dataset.rg||S.sub==='viec'&&!!(a.closest&&a.closest('[data-addform]')&&a.value)},
  // Hộp Ghi đơn: gợi ý giá theo bậc; hỏi lại khi bán dưới giá sàn
  underFloor(c,items){return items.map(i=>({i,f:floor(c,i.code)})).filter(x=>x.f&&x.i.price<x.f)},
  merge(j){const d=D(),up=(L,r)=>{const i=L.findIndex(x=>x.id===r.id);if(i>=0)L[i]=r;else L.push(r)};
    if(j.plan){d.plans.forEach(p=>{if(p.campaign_id===j.plan.campaign_id)p.status='old'});d.plans.unshift(j.plan)}
    if(j.campaign)up(d.campaigns,j.campaign);
    (j.materials||[]).forEach(m=>{if(m.active===false)d.materials=d.materials.filter(x=>x.id!==m.id);else up(d.materials,m)});
    if(j.stock)d.stock_moves=[...j.stock,...d.stock_moves];if(j.stock_deleted)d.stock_moves=d.stock_moves.filter(x=>x.id!==j.stock_deleted);
    if(j.task)up(d.tasks,j.task);if(j.task_deleted)d.tasks=d.tasks.filter(x=>x.id!==j.task_deleted);
    if(j.order)up(d.orders,j.order);if(j.expense)up(d.expenses,j.expense)}};
};
