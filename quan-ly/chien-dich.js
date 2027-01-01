/* Lành Quản lý · tab Chiến dịch (07/12/2026, bản vẽ Sơn duyệt): Theo dõi, Kế hoạch, Giá cost, Hàng và kho, Lịch việc.
   Sơn chỉ ghi đơn, ghi chi, nhận hàng; mọi số ở đây tự tính. Repo công khai: không ghi giá vốn hay kế hoạch thật vào mã nguồn. */
window.LanhCD=K=>{'use strict';
const {esc,vnd,tr,pct,sum,P,I,fd,today,dayKey,mfmt,money,toast,save,busy,openSheet,closeSheet,seg,segVal,bindSeg,bindMoney,moneyIn,fieldErr,errText,itemsOf,capLeft,linked,shipKD,bankLech,render,S,dcls,ft,DEMO}=K;
const D=()=>K.data(),ERR={money:'Số tiền chưa đúng, VD 200000 hoặc 200k.'};
// 30/12/2026: Content (câu trả lời khách, bài đăng) nằm ở content.js; file đó không tải được thì ẩn mục này, các mục khác chạy như cũ
const SUBS=[['theo-doi','Theo dõi'],['ke-hoach','Kế hoạch'],['ngan-sach','Ngân sách'],['gia-cost','Giá cost'],['kho','Hàng và kho'],['viec','Lịch việc'],['lich','Calendar'],...(window.LanhCT?[['content','Content']]:[]),['cai-dat','Vốn, cài đặt']];
const CHOT=['da-xac-nhan','dang-giao','da-giao','da-nhan-tien'];
const KIND=[['mut','Hũ mứt'],['hang','Hàng khác'],['baobi','Bao bì']],KN=Object.fromEntries(KIND);
const KC={mut:'var(--do)',hang:'var(--kim)',baobi:'var(--la)',ban:'#7A6656'};
const AREAS=['Hàng','Facebook','Email','TikTok','Trực tiếp','Nội dung','Web','Kế hoạch'];
const AC={'Hàng':'var(--kim)','Facebook':'var(--xanh)','Email':'var(--la)','TikTok':'var(--muc)','Trực tiếp':'var(--do)','Nội dung':'#8C5A9C','Web':'#2F8F8B','Kế hoạch':'#A8937A'};
const IC={clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',lines:'<path d="M5 7h14M5 12h14M5 17h9"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',flag:'<path d="M5.5 21V4M5.5 4.5h11.5l-2.2 3.7 2.2 3.8H5.5"/>',user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-3.6 3.4-5.6 7-5.6s6.3 2 7 5.6"/>',find:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',moon:'<path d="M19.5 14.6A7.6 7.6 0 0 1 9.4 4.5a7.6 7.6 0 1 0 10.1 10.1z"/>',chl:'<path d="M14.5 6l-6 6 6 6"/>',chr:'<path d="M9.5 6l6 6-6 6"/>',
  gcal:'<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9.2 15.2l2 2 3.8-4"/>',cho:'<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/>',out:'<path d="M14 5h5v5M19 5l-8.5 8.5M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9a1.5 1.5 0 0 1 1.5-1.5h4"/>'};
const dn=s=>Math.round(Date.parse(s+'T00:00:00+07:00')/864e5),dm=s=>s?s.slice(8,10)+'/'+s.slice(5,7):'';
const days=(a,b)=>dn(b)-dn(a),k1=n=>Math.round(n/1000)+'k',r1000=n=>Math.round(n/100)*100;
const name=(c,code)=>((c.sets||[]).find(s=>s.code===code)||{}).name||code,listPrice=(c,code)=>((c.sets||[]).find(s=>s.code===code)||{}).price||0;
const short=n=>n.replace(/^Set /,'');

/* ---------------- dữ liệu và công thức ---------------- */
const planRow=c=>D().plans.find(p=>p.campaign_id===c.id&&p.status==='official')||null;
const plan=c=>{const r=planRow(c);return r?r.data:null};
// Một loại set đã chốt đơn nhiều hơn số kế hoạch thì số hàng cần mua, giá cost tính theo số đã bán (01/01/2027)
function theoBan(c,p){if(!p)return p;const u=stats(c).set,hon=s=>!!u[s.code]&&u[s.code].u>(s.target||0);return p.sets.some(hon)?{...p,sets:p.sets.map(s=>hon(s)?{...s,target:u[s.code].u}:s)}:p}
const planMua=c=>theoBan(c,plan(c));
const mats=c=>D().materials.filter(m=>m.campaign_id===c.id&&m.active!==false).sort((a,b)=>a.sort-b.sort||a.id-b.id);
// Hàng có sẵn (20/12/2026): hàng còn từ trước mùa, đã trả tiền. Bớt số phải mua, tính giá 0.
const opn=m=>Math.max(0,+m.opening||0);
// Máy chủ chưa có cột opening thì ẩn phần nhập hàng có sẵn, các phần khác chạy như cũ
const coOn=()=>{const L=D().materials;return !L.length||L.some(m=>'opening' in m)};
// Nhóm hàng, đơn vị (20/12/2026). Máy chủ chưa có cột unit thì ẩn phần nhóm, đơn vị, mua hàng có tiền
const kvOn=()=>{const L=D().materials;return Array.isArray(D().groups)&&(!L.length||L.some(m=>'unit' in m))};
const groups=c=>(D().groups||[]).filter(g=>g.campaign_id===c.id).sort((a,b)=>a.sort-b.sort||a.id-b.id);
const UNITS=['cái','hũ','hộp','túi','tờ','cuộn','mét','kg','gói','bộ'],MEAS=['kg','g','gam','lạng','mét','m','cm','lít','l','ml'];
const unitOf=m=>m.unit||'cái';
// kg, mét… mua lẻ tới 0,1; cái, hũ, cuộn… làm tròn lên số nguyên
const stepOf=m=>MEAS.includes(unitOf(m).toLowerCase())?0.1:1;
const up=(x,st)=>x<=1e-6?0:Math.round(Math.ceil(x/st-1e-6)*st*100)/100;
const fq=n=>(Math.round((+n||0)*100)/100).toLocaleString('vi-VN',{maximumFractionDigits:2});
// Đọc số lượng: "2,5" hoặc "2.5" là hai rưỡi, "1.000" là một nghìn
const pq=v=>{let t=String(v==null?'':v).trim().replace(/\s/g,'');if(!t)return null;
  if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');
  const n=Number(t);return isFinite(n)&&n>=0?n:NaN};
// Định mức: 'qty' = số đơn vị mỗi phần quà; 'cover' = 1 đơn vị gói được N phần, tính chung mọi set dùng món (mỗi set lưu 1/N)
const nN=n=>Math.abs(n-Math.round(n))<Math.max(1e-3,n*1e-5)?Math.round(n):n;
const slTxt=(m,code)=>{const q=+(m.bom||{})[code]||0;return !q?'':(m.bom_mode==='cover'?'1/'+fq(nN(1/q)):fq(q))+' '+esc(unitOf(m))};
const perTxt=(m,code)=>{const q=+(m.bom||{})[code]||0;return !q?'':m.bom_mode==='cover'?fq(nN(1/q))+' phần':fq(q)+' '+unitOf(m)};
const bomTxt=(c,m)=>{const A=c.sets||[],L=A.filter(s=>+(m.bom||{})[s.code]>0);if(!L.length)return 'chưa gắn vào phần quà nào';
  const same=L.every(s=>+m.bom[s.code]===+m.bom[L[0].code]);
  if(m.bom_mode==='cover')return '1 '+unitOf(m)+' gói '+(same?perTxt(m,L[0].code)+(L.length<A.length?' · '+L.map(s=>short(s.name)).join(', '):''):L.map(s=>short(s.name)+' '+perTxt(m,s.code)).join(', '));
  return same?perTxt(m,L[0].code)+' mỗi phần':L.map(s=>short(s.name)+' '+perTxt(m,s.code)).join(' · ')};
// Giá (21/12/2026, bản vẽ Sơn duyệt): m.price là giá dự kiến, chỉ dùng khi chưa mua. Đã mua thì lấy giá lần mua gần nhất.
const lastPrice=m=>{const b=mvStat(m).lb;return b?Math.round(+b.amount/+b.qty):null};
const curPrice=m=>{const b=lastPrice(m);return b!=null?b:(+m.price||0)};
// Tạm tính: chưa mua lần nào và chưa chốt giá (giá hũ mứt chốt với nơi bán ở Kế hoạch)
const tamOf=m=>!mvStat(m).lb&&m.price_state!=='chot';
const basePrice=(m,hu)=>m.kind==='mut'&&hu!=null?hu:curPrice(m);
// Số cần cả mùa theo phương án: số gói (bán + biếu) × định mức
const needOf=(m,p)=>p?sum(p.sets,s=>((s.target||0)+(s.gift||0))*(+(m.bom||{})[s.code]||0)):0;
// Số tính tiền cả mùa, khớp calc: hũ mứt theo số gói, giỏ và bao bì theo số mua một lần ở đợt 1
const qtyOf=(m,p)=>p?sum(p.sets,s=>{const mk=(s.target||0)+(s.gift||0);return (m.kind==='mut'?mk:Math.max(mk,s.base||0))*(+(m.bom||{})[s.code]||0)}):0;
// Các lần mua, hao hụt, set biếu của từng món (tính một lần mỗi khi danh sách kho đổi)
let MC=null;
const MV0={nhap:0,hao:0,bieu:0,amt:0,noamt:0,noexp:0,buys:[],lb:null,dat:0,datv:0,datno:0,dep:0,ords:[]};
function mvStat(m){const A=D().stock_moves;
  if(!MC||MC.a!==A||MC.n!==A.length){MC={a:A,n:A.length,m:new Map()};
    A.forEach(x=>{let s=MC.m.get(x.material_id);if(!s)MC.m.set(x.material_id,s={nhap:0,hao:0,bieu:0,amt:0,noamt:0,noexp:0,buys:[],lb:null,dat:0,datv:0,datno:0,dep:0,ords:[]});
      const dep=+(x.deposit||0);
      if(x.kind==='nhap'&&x.status==='dat'){s.dat+=+x.qty;s.ords.push(x);if(x.amount!=null)s.datv+=+x.amount;else s.datno+=+x.qty;s.dep+=dep;if(dep>0&&!x.deposit_expense_id)s.noexp++}
      else{s[x.kind]=(s[x.kind]||0)+(+x.qty);
        if(x.kind==='nhap'){s.buys.push(x);s.amt+=+(x.extra||0);if(x.amount!=null)s.amt+=+x.amount;else s.noamt+=+x.qty;
          if(!x.expense_id&&(x.amount==null||+x.amount-dep+(+(x.extra||0))>0))s.noexp++;if(dep>0&&!x.deposit_expense_id)s.noexp++}}
      if(x.kind==='nhap'&&+x.amount>0&&+x.qty>0&&(!s.lb||x.on_date>s.lb.on_date||x.on_date===s.lb.on_date&&x.id>s.lb.id))s.lb=x})}
  return MC.m.get(m.id)||MV0}
// Tiền hàng cả mùa của một món = tiền các lần đã mua + phần còn thiếu theo định mức × đơn giá. Hàng có sẵn giá 0.
// Phần còn thiếu không làm tròn: làm tròn chỉ để biết mua mấy đơn vị (cột Còn mua), không đẩy giá cost lên.
// Mua nhiều hơn định mức thì số phần giữ nguyên, tiền thật chia đều nên giá cost tăng theo.
function goodsOf(m,p,hu){const s=mvStat(m),cp=curPrice(m),rest=Math.max(0,qtyOf(m,p)-opn(m)-s.nhap-s.dat+s.hao);return s.amt+s.noamt*cp+s.datv+s.datno*cp+rest*basePrice(m,hu)}
// Đơn giá bình quân dùng cho giá cost: tiền hàng cả mùa chia đều cho số dùng cả mùa
function effPrice(m,p,hu){const q=qtyOf(m,p);return q>0?goodsOf(m,p,hu)/q:basePrice(m,hu)}
// Tiền hàng cả mùa của một món theo phương án p, tách ba phần: đã chi, còn phải trả cho hàng đã đặt, còn phải mua (mua theo đơn vị tròn).
// Hàng và kho, Kế hoạch, Ngân sách cùng dùng phép tính này nên tiền hàng ở các màn luôn bằng nhau (01/01/2027)
function tienMon(m,p,hu){const s=mvStat(m),cp=curPrice(m),ex=Math.max(0,needOf(m,p)-opn(m)-s.nhap-s.dat+s.hao),lack=up(ex,stepOf(m));
  const t={ex,lack,paid:s.amt+s.noamt*cp+s.dep,due:Math.max(0,s.datv+s.datno*cp-s.dep),buy:lack*basePrice(m,hu)};t.fc=t.paid+t.due+t.buy;return t}
// Tiền hàng cả mùa của món đổi bao nhiêu nếu thêm (hoặc bớt) phần x, chưa lưu. Dùng cho hộp Sau khi lưu
function monDoi(m,p,x){const s=mvStat(m),n=k=>s[k]+(x[k]||0),cp=x.cp!=null?x.cp:curPrice(m),ex=Math.max(0,needOf(m,p)-opn(m)-n('nhap')-n('dat')+s.hao);
  return n('amt')+n('noamt')*cp+n('dep')+Math.max(0,n('datv')+n('datno')*cp-n('dep'))+up(ex,stepOf(m))*cp-tienMon(m,p).fc}
// Chi Nhập hàng, Bao bì ghi thẳng ở Chi phí mà chưa gắn món nào: vẫn là tiền hàng thật, cộng riêng
function chiLe(c){const A=new Set(mats(c).map(m=>m.id)),ids=new Set();
  D().stock_moves.forEach(m=>{if(m.campaign_id===c.id&&m.kind==='nhap'&&A.has(m.material_id)){if(m.expense_id)ids.add(m.expense_id);if(m.deposit_expense_id)ids.add(m.deposit_expense_id)}});
  return D().expenses.filter(e=>e.campaign_id===c.id&&(e.cat==='nhap'||e.cat==='baobi')&&!ids.has(e.id))}
// Giá vốn hàng của một phần quà = cộng (định mức × đơn giá) từng món. p: phương án để tính, mặc định kế hoạch chính thức
function unit(c,code,hu,p){
  if(p===undefined)p=planMua(c);
  const L=mats(c).filter(m=>+(m.bom||{})[code]>0).map(m=>{const base=basePrice(m,hu),price=effPrice(m,p,hu);return {m,q:+m.bom[code],base,price,a:price*m.bom[code]}});
  const by=k=>sum(L.filter(x=>x.m.kind===k),x=>x.a);
  return {L,total:sum(L,x=>x.a),mut:by('mut'),hang:by('hang'),baobi:by('baobi'),tam:L.filter(x=>tamOf(x.m)).length};
}
// Lời lỗ của một phương án. base = số set đã mua đủ giỏ và bao bì ở đợt 1 (mua một lần).
function calc(c,p,hu){
  p=theoBan(c,p);
  const R={sold:0,made:0,rev:0,goods:0,units:0};
  p.sets.forEach(s=>{const u=unit(c,s.code,hu,p),mk=(s.target||0)+(s.gift||0),bs=Math.max(mk,s.base||0);
    R.sold+=s.target||0;R.made+=mk;R.rev+=(s.target||0)*(s.avg||0);R.goods+=mk*u.mut+bs*(u.hang+u.baobi);R.units+=(s.target||0)*u.total});
  // Tiền không phải bỏ ra nhờ hàng có sẵn
  R.saved=sum(mats(c),m=>Math.min(opn(m),qtyOf(m,p))*basePrice(m,hu));
  // Tổng chi lấy tiền hàng như Hàng và kho: gồm cả món chưa gắn phần quà và khoản chi nhập hàng chưa gắn món
  const le=sum(chiLe(c),e=>e.amount),M=mats(c).map(m=>({m,t:tienMon(m,p,hu)}));
  R.hang=sum(M,x=>x.t.fc)+le;R.le=le+sum(M,x=>qtyOf(x.m,p)>0?0:x.t.fc);
  // Quảng cáo, vận chuyển, khoản khác: không tính thấp hơn số đã chi thật. Phí ship đơn trả từ tài khoản chỉ dùng vốn, khách đã trả lại nên không vào lãi
  const sp=spent(c);R.ads=Math.max(p.ads||0,sp.ads);R.ship=Math.max(p.ship||0,sp.ship);R.nd=Math.max(p.content||0,sp.khac);R.shipV=Math.max(R.ship,sp.ship+shipKD(c));
  R.oth=R.ship+R.nd;R.tot=R.hang+R.ads+R.oth;R.profit=R.rev-R.tot;R.left=(p.cap||0)-R.tot-(R.shipV-R.ship);
  const per=R.sold?R.rev/R.sold:0;R.be=per?Math.ceil(R.tot/per):0;R.becap=per?Math.ceil((p.cap||0)/per):0;R.per=per;
  // Chi phí bán chia đều cho mỗi set bán ra
  R.oAds=R.sold?R.ads/R.sold:0;R.oOth=R.sold?R.oth/R.sold:0;R.oGift=R.sold?Math.max(0,R.goods+R.le-R.units)/R.sold:0;R.over=R.oAds+R.oOth+R.oGift;
  return R;
}
// Giá cost đầy đủ của một phần quà. Chi phí bán (quảng cáo, vận chuyển, set biếu và hàng dư) lấy theo Ngân sách, chia đều cho số set bán cả mùa
function cost(c,code,N){const u=unit(c,code);N=N||ngan(c);if(!N||!N.sold)return {u,R:null,over:0,full:u.total};
  const n=N.sold,oth=N.ship+N.o.fc-N.lech,R={sold:n,ads:N.q.can,oth,oAds:N.q.can/n,oOth:oth/n,oGift:(N.g.fc-sum(N.S,x=>(x.u+x.rem)*unit(c,x.code).total))/n};R.over=R.oAds+R.oOth+R.oGift;
  return {u,R,over:R.over,full:u.total+R.over}}
const chot=c=>D().orders.filter(o=>o.campaign_id===c.id&&CHOT.includes(o.status));
function stats(c){
  const L=chot(c),set={},ch={};let units=0,rev=0;
  L.forEach(o=>{units+=o.qty;rev+=o.total;const k=o.channel||'?';const x=ch[k]||(ch[k]={n:0,u:0,rev:0});x.n++;x.u+=o.qty;x.rev+=o.total;
    itemsOf(o).forEach(i=>{const y=set[i.code]||(set[i.code]={u:0,rev:0});y.u+=i.qty;y.rev+=i.qty*i.price})});
  return {L,units,rev,set,ch,n:L.length};
}
function pace(p,d){const A=p.pace||[];if(!A.length||d<A[0][0])return 0;for(let i=1;i<A.length;i++)if(d<=A[i][0]){const a=A[i-1],b=A[i];return a[1]+(b[1]-a[1])*days(a[0],d)/Math.max(1,days(a[0],b[0]))}return A[A.length-1][1]}
function spent(c){const L=D().expenses.filter(e=>e.campaign_id===c.id),by=k=>sum(L.filter(e=>e.cat===k),e=>e.amount);
  return {all:sum(L,e=>e.amount),goods:by('nhap')+by('baobi'),ads:by('quangcao'),ship:by('vanchuyen'),khac:by('khac'),oth:by('vanchuyen')+by('khac'),adCh:k=>sum(L.filter(e=>e.cat==='quangcao'&&e.ad_channel===k),e=>e.amount)}}
/* Ngân sách (01/01/2027): nối Kế hoạch với chi thật, một phép tính cho mọi màn.
   Hạn mức = số đã chốt ở Kế hoạch (campaigns.budget), đứng yên tới khi chốt bản mới. Tiền hàng cả mùa = đã chi + còn phải trả + còn phải mua.
   Hàng vượt hạn mức thì lấn Dự phòng trước, hết Dự phòng thì lấn Quảng cáo (Sơn chốt 01/01/2027), hết cả hai mới là thiếu vốn.
   Vận chuyển và khoản khác là tiền phải trả nên giữ đủ. Lãi tính khi bán đủ số set kế hoạch: set đã bán lấy giá thật, set còn lại lấy giá thu bình quân.
   a: thử thêm tiền trước khi lưu. g tiền hàng cả mùa; q, v, k khoản đã chi cho quảng cáo, vận chuyển, khác */
function ngan(c,a){
  const p=plan(c);if(!p)return null;a=a||{};
  // Kế hoạch có mà ngân sách trống (bị xoá tay) thì lấy tạm số đang có làm hạn mức
  const B=sum(Object.values(c.budget||{}),x=>x)?c.budget:(R=>({nhap:R.hang,quangcao:p.ads||0,vanchuyen:p.ship||0,khac:(p.content||0)+Math.max(0,R.left)}))(calc(c,p));
  const b=k=>+B[k]||0,st=stats(c),sp=spent(c),ended=today()>p.end||c.status==='settled',bs=sum(Object.values(B),x=>x),cap=linked(c)&&c.sn_capital!=null?+c.sn_capital:bs||+p.cap||0;
  const z=v=>Math.abs(v)<2?0:Math.round(v),p1=theoBan(c,p),items=mats(c).map(m=>({m,...tienMon(m,p1)})),le=chiLe(c);
  const g={lim:b('nhap')+b('baobi'),paid:sum(items,x=>x.paid)+sum(le,e=>e.amount),rest:sum(items,x=>x.due+x.buy),items,le};
  g.fc=g.paid+g.rest+(a.g||0);g.over=z(g.fc-g.lim);if(!g.over)g.fc=g.lim;
  // Phí ship đơn trả từ TK KINH DOANH LÀNH cũng dùng vốn này; khách đã trả lại trong tiền đơn nên không tính vào chi phí khi tính lãi
  const s={lim:b('vanchuyen'),cp:sp.ship+(a.v||0),don:shipKD(c)};s.paid=s.cp+s.don;s.fc=ended?s.paid:Math.max(s.lim,s.paid);s.over=z(s.fc-s.lim);
  const o={lim:+p.content||0,paid:sp.khac+(a.k||0)};o.fc=ended?o.paid:Math.max(o.lim,o.paid);o.over=z(o.fc-o.lim);
  const q={lim:b('quangcao'),paid:sp.ads+(a.q||0)};q.want=ended?q.paid:Math.max(q.lim,q.paid);q.over=Math.max(0,z(q.paid-q.lim));
  const room=cap-g.fc-s.fc-o.fc;q.can=Math.max(q.paid,Math.min(q.want,room));q.cut=z(q.want-q.can);q.left=Math.max(0,q.can-q.paid);
  const r={lim:Math.max(0,cap-g.lim-s.lim-o.lim-q.lim),left:Math.max(0,z(room-q.can))},short=Math.max(0,z(q.can-room));
  const S=p.sets.map(x=>{const y=st.set[x.code]||{u:0,rev:0},tg=x.target||0;return {code:x.code,tg,avg:x.avg||0,u:y.u,rev:y.rev,rem:ended?0:Math.max(0,tg-y.u)}});
  const rem=sum(S,x=>x.rem),sold=st.units+rem,rev=st.rev+sum(S,x=>x.rem*x.avg),ship=ended?s.cp:Math.max(s.lim,s.cp);
  // Đơn đã đối soát: tiền thật nhận về chênh với tiền quà (ship, khách bớt tiền, hoàn hàng)
  const lech=sum(D().orders.filter(x=>x.campaign_id===c.id),x=>x.status==='da-nhan-tien'?(x.got_amount||0)-(x.ship_cost||0)-x.total:x.status==='hoan-hang'?(x.got_amount||0)-(x.ship_cost||0):0);
  const tot=g.fc+q.can+ship+o.fc,rev0=sum(S,x=>x.tg*x.avg),tot0=g.lim+q.lim+s.lim+o.lim;
  return {p,p1,hon:sum(S,x=>Math.max(0,x.u-x.tg)),st,sp,ended,cap,bs,g,s,o,q,r,short,S,rem,sold,rev,ship,lech,tot,profit:rev-tot+lech,be:sold&&rev>0?Math.ceil((tot-lech)/(rev/sold)):0,base:{sold:sum(S,x=>x.tg),rev:rev0,tot:tot0,profit:rev0-tot0,dp:Math.max(0,bs-tot0)}};
}
function track(c){
  const p=plan(c);if(!p)return null;
  const N=ngan(c),st=N.st,sp=N.sp,t=today(),pc=pace(p,t),T=N.base.sold,left=Math.max(0,T-pc),cap=capLeft(c);
  const started=t>=p.start,ended=N.ended;
  const fc=ended?st.units:started&&pc>=5?Math.round(st.units+left*(st.units/pc)):T;
  // Bán chậm hơn nhịp thì bớt doanh thu của set chưa bán. Bán nhanh hơn không cộng thêm, vì hàng chỉ mua đủ số set kế hoạch
  const k=N.rem?Math.min(1,Math.max(0,fc-st.units)/N.rem):0,frev=st.rev+(N.rev-st.rev)*k;
  const fall=N.g.fc+N.q.can+N.s.fc+N.o.fc,restCost=cap!=null?Math.max(0,cap-N.r.left+N.short):Math.max(0,fall-N.g.paid-N.q.paid-N.s.paid-N.o.paid);
  return {p,N,st,sp,t,pc:Math.round(pc),T,started,ended,fc,cham:k<1&&N.rem>0,frev,fprofit:frev-N.tot+N.lech,restCost,diff:st.units-Math.round(pc),cap};
}
/* Kho: đơn từ Đã xác nhận trở đi giữ hàng; Huỷ, Hoàn hàng thì hàng về lại kho.
   Mỗi món: co có sẵn từ trước; inn đã mua về; buy cần mua cả mùa; lack còn phải mua; spent tiền đã mua; rest tiền còn phải chi */
function stock(c){
  const p=planMua(c),st=stats(c);
  const rows=mats(c).map(m=>{const s=mvStat(m),co=opn(m),need=needOf(m,p),sp=stepOf(m),cp=curPrice(m);
    const used=m.track?sum(Object.keys(m.bom||{}),k=>(st.set[k]?st.set[k].u:0)*m.bom[k])+s.bieu:0;
    // Đơn đặt cọc: cọc là tiền đã chi; phần còn lại (tổng tiền hàng − cọc) là tiền còn phải trả khi nhận
    const {ex,lack,paid,due,buy:buyv}=tienMon(m,p);
    const pt=p?sum(p.sets.filter(x=>+(m.bom||{})[x.code]>0),x=>(x.target||0)+(x.gift||0)):0;
    return {m,co,ex,pt,cp,inn:s.nhap,hao:s.hao,used,left:co+s.nhap-s.hao-used,need,buy:up(Math.max(0,need-co),sp),lack,spent:paid,rv:s.amt+s.noamt*cp,due,buyv,rest:buyv+due,noexp:s.noexp,dat:s.dat}});
  const T=rows.filter(r=>r.m.track),codes=(p?p.sets.map(s=>s.code):(c.sets||[]).map(s=>s.code)),max={};
  codes.forEach(k=>{const A=T.filter(r=>+(r.m.bom||{})[k]>0).map(r=>Math.floor(Math.max(0,r.left)/r.m.bom[k]+1e-6));max[k]=A.length?Math.min(...A):0});
  const common=T.filter(r=>codes.every(k=>+(r.m.bom||{})[k]>0)).map(r=>({r,n:Math.min(...codes.map(k=>Math.floor(Math.max(0,r.left)/r.m.bom[k]+1e-6)))})).sort((a,b)=>a.n-b.n);
  return {rows,T,max,can:common.length?common[0].n:Math.max(0,...Object.values(max),0),stuck:common[0]?common[0].r.m.name:'',any:T.some(r=>r.inn>0||r.co>0),
    saved:sum(rows,r=>Math.min(r.co,r.need)*r.cp),value:sum(T,r=>Math.max(0,r.left)*r.cp),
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
  const A=[],p=x.p,lim=p.lim||{},sk=stock(c),tam=mats(c).filter(tamOf),mut=tam.filter(m=>m.kind==='mut');
  const nl=nsLoi(x.N);if(nl[0]==='do'||nl[0]==='kim'&&duoiDp(x.N))A.push({k:nl[0],i:I.alert,t:nl[1].replace(/\.$/,''),s:nl[2],go:['Xem ngân sách',cd('sub','ngan-sach')]});
  const late=D().tasks.filter(t=>t.campaign_id===c.id&&!t.done_at&&t.due&&t.due<x.t);
  if(late.length)A.push({k:'do',i:I.alert,t:`${late.length} việc quá hạn`,s:esc(late[0].name)+(late.length>1?' và việc khác':''),go:['Xem việc',cd('sub','viec')]});
  if(x.started&&!x.ended&&x.diff<-(lim.behind||10))A.push({k:'do',i:I.alert,t:`Chậm ${-x.diff} set so với nhịp`,s:`Phải có ${x.pc} set hôm nay, đang có ${x.st.units}.`});
  if(x.cap!=null&&x.sp.all>0&&x.cap<(lim.reserve||2e6))A.push({k:'do',i:I.alert,t:`Vốn chỉ còn ${tr(x.cap)}`,s:`Nên giữ tối thiểu ${tr(lim.reserve||2e6)} dự phòng.`,go:['Xin vốn','data-act="capreq"']});
  if(sk.any){const bad=sk.T.filter(r=>r.left<-1e-6);if(bad.length)A.push({k:'do',i:I.alert,t:`Thiếu ${esc(bad[0].m.name.toLowerCase())}`,s:`Đơn đã chốt cần thêm ${fq(-bad[0].left)} ${esc(unitOf(bad[0].m))} so với kho.`,go:['Mở kho',cd('sub','kho')]});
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
  const {p,N,st,sp}=x,b=N.base,tasks=D().tasks.filter(t=>t.campaign_id===c.id),dt=tasks.filter(t=>t.done_at).length;
  const head=!x.started?`Còn ${days(x.t,p.start)} ngày tới ngày mở bán`:x.ended?`Hết mùa bán: ${st.units} trên ${x.T} set`
    :(x.diff>0?`Nhanh hơn nhịp ${x.diff} set.`:x.diff<0?`Chậm ${-x.diff} set so với nhịp.`:'Đúng nhịp.')+(x.pc>=5?` Giữ đà này, cuối mùa bán khoảng ${x.fc} set.`:'');
  const sub=!x.started?`Mở bán ${fd(p.start)} · ${dt}/${tasks.length} việc đã xong`:x.ended?`Bán từ ${dm(p.start)} đến ${dm(p.end)}`
    :`Bán từ ${dm(p.start)} đến ${dm(p.end)} · còn ${days(x.t,p.end)} ngày bán${p.provCut&&x.t<=p.provCut?` · còn ${days(x.t,p.provCut)} ngày nhận đơn đi tỉnh`:''}`;
  const tk=x.T?x.pc/x.T*100:0,live=c.status!=='settled';
  const pr=(l,a,b,f)=>`<div><span>${l}</span><span>${tr(a)}</span><span>${tr(b)}</span><span>${tr(f)}</span></div>`;
  const oth=N.s.cp+N.o.paid-N.lech;
  const chan=(p.channels||[]).map(([n,t,src])=>{const u=sum(src,k=>st.ch[k]?st.ch[k].u:0),rv=sum(src,k=>st.ch[k]?st.ch[k].rev:0),od=sum(src,k=>st.ch[k]?st.ch[k].n:0),g=Math.round(t*(x.T?x.pc/x.T:0)),d=u-g;
    return {n,t,u,rv,od,d,src}});
  const known=new Set((p.channels||[]).flatMap(a=>a[2])),ou=sum(Object.keys(st.ch).filter(k=>!known.has(k)),k=>st.ch[k].u);
  return `<section class="cd hero"><span class="hero__ic">${P(IC.flag,28)}</span><div class="hero__t"><h2 style="font-size:22px">${head}</h2><p class="s">${sub}</p></div>
    <div class="hero__b">${live?`<button type="button" class="b b--do" data-act="new-order">${P(I.plus,16)}Ghi đơn</button><button type="button" class="b b--o" data-act="new-exp">Ghi chi</button>`:''}</div></section>
  <div class="k4">${tile('Set đã chốt',st.units+of(x.T),x.started?`nhịp hôm nay ${x.pc}`:'chưa mở bán',x.started&&x.diff<0?'kim':'',tbar(x.T?st.units/x.T*100:0,x.diff<0?'var(--kim)':'var(--do)',tk))}
    ${tile('Doanh thu',tr(st.rev)+of(tr(b.rev)),st.n?`${st.n} đơn · ${(st.units/st.n).toFixed(1).replace('.',',')} set mỗi đơn`:'đơn từ Đã xác nhận trở đi','',tbar(b.rev?st.rev/b.rev*100:0,'var(--do)'))}
    ${x.cap!=null?tile('Vốn còn',tr(x.cap)+of(tr(c.sn_capital||p.cap)),`còn phải chi ${tr(x.restCost)}, ${N.short?'thiếu '+tr(N.short):'dư '+tr(N.r.left)}`,x.sp.all>0&&x.cap<((p.lim||{}).reserve||2e6)?'kim':'',tbar((c.sn_capital||p.cap)?x.cap/(c.sn_capital||p.cap)*100:0,'var(--la)')):tile('Đã chi',tr(sp.all)+of(tr(b.tot)),'theo sổ chi','',tbar(b.tot?sp.all/b.tot*100:0,'var(--la)'))}
    ${tile(x.ended?'Lãi':'Lãi dự kiến cuối mùa',tr(x.fprofit)+of(tr(b.profit)),nsLech(N,x.fprofit),x.fprofit-b.profit<-1000?'kim':'la',tbar(b.profit?x.fprofit/b.profit*100:0,'var(--la)'))}</div>
  <div class="g2 g2--t"><div class="col">
    ${card('Nhịp bán','set đã chốt, cộng dồn',chart(c,x))}
    ${card('Lời lỗ chiến dịch','',`<div class="pt"><div class="pt__h"><span>Khoản</span><span>Kế hoạch</span><span>Đến nay</span><span>Dự kiến</span></div>${pr('Doanh thu',b.rev,st.rev,x.frev)}${pr('Hàng và bao bì',N.g.lim,N.g.paid,N.g.fc)}${pr('Quảng cáo',N.q.lim,N.q.paid,N.q.can)}${pr('Vận chuyển, khác',N.s.lim+N.o.lim,oth,N.ship+N.o.fc-N.lech)}<div class="tot"><span>Lãi</span><span>${tr(b.profit)}</span><span>${tr(st.rev-N.g.paid-N.q.paid-oth)}</span><span class="${dcls(x.fprofit)}">${tr(x.fprofit)}</span></div></div><p class="xs">Hàng mua trước nên lãi đến nay âm lúc đầu mùa. Bán ${N.be} set là bù đủ chi. Chưa trừ thuế.</p><button type="button" class="b b--g" style="align-self:flex-start" ${cd('sub','ngan-sach')}>Xem ngân sách từng hạng mục</button>`)}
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
  const tam=mats(c).some(tamOf);
  return card('Giá cost mỗi phần',tam?(kvOn()?'có món theo giá dự kiến':'có món còn tạm tính'):kvOn()?'theo giá mua thật':'đã chốt giá',`<div class="cm">${codes.map(k=>{const x=cost(c,k),pr=listPrice(c,k);return `<div class="setr"><div class="row"><b>${esc(name(c,k))}</b><b class="num" style="font-size:18px;color:var(--do-d)">${vnd(r1000(x.full))}</b></div><span class="xs">hàng ${vnd(x.u.total)}${x.over?' + chi phí bán '+vnd(r1000(x.over)):''}</span><div class="row" style="font-size:13.5px"><span>Bán ${vnd(pr)}</span><span class="pos"><b>lãi ${vnd(r1000(pr-x.full))}</b> · ${pct(pr?(pr-x.full)/pr:0)}</span></div></div>`}).join('')}</div><button type="button" class="b b--g" style="align-self:flex-start" ${cd('sub','gia-cost')}>Xem từng món</button>`);
}
// Dòng giải thích dưới tên món ở Giá cost. Món "1 đơn vị gói được N phần": tiền hàng cả mùa chia đều cho số phần dùng món.
function costNote(l,p){
  const u=esc(unitOf(l.m)),co=opn(l.m),dev=Math.round(l.price)!==Math.round(l.base);
  if(l.m.bom_mode==='cover'){
    if(!dev||!p)return `<small>${vnd(l.base)} ÷ ${fq(nN(1/l.q))} phần</small>`;
    return `<small>tiền cả mùa ${vnd(goodsOf(l.m,p))} ÷ ${fq(qtyOf(l.m,p)/l.q)} phần${co?', có sẵn '+fq(co)+' '+u+' tính giá 0':''}</small>`}
  return dev?`<small>giá mua ${vnd(l.base)}/${u}${co?', có sẵn '+fq(co):''}, tính bình quân</small>`:''}
function rCost(c){
  const M=mats(c),codes=(c.sets||[]).map(s=>s.code),p=planMua(c),N=ngan(c),R=N&&codes.length?cost(c,codes[0],N).R:null,st=stats(c),sp=spent(c),mut=M.filter(m=>m.kind==='mut'),tam=M.filter(tamOf),live=c.status!=='settled';
  if(!M.length)return `<section class="cd"><h3>Chưa có món nào</h3><p class="s">Thêm từng món trong phần quà (hũ mứt, giỏ, tem…), dashboard tự cộng ra giá cost mỗi phần.</p><div class="acts"><button type="button" class="b b--do" ${cd('mat')}>${P(I.plus,16)}Thêm món</button></div></section>`;
  const act=sp.all>0&&st.units?(sp.ads+sp.oth)/st.units:null;
  const one=k=>{const x=cost(c,k,N),u=x.u,pr=listPrice(c,k),ps=p&&p.sets.find(s=>s.code===k),parts=[['mut','Hũ mứt',u.mut],['hang','Giỏ, trà, lì xì',u.hang],['baobi','Bao bì',u.baobi],['ban','Chi phí bán',x.over]].filter(a=>a[2]>0);
    if(!u.L.length)return card(esc(name(c,k)),'','<p class="xs">Set này chưa có định mức. Thêm món và đặt số lượng cho set.</p>');
    const prices=ps&&ps.tiers?ps.tiers.map(t=>[t[0],t[1]]):[['Giá bán',pr]];if(ps&&ps.avg)prices.push(['Thu bình quân dự kiến',ps.avg]);
    return `<section class="cd"><div class="hd"><h3>${esc(name(c,k))}</h3><span class="xs">${u.tam?u.tam+(kvOn()?' món theo giá dự kiến':' món tạm tính'):kvOn()?'theo giá mua thật':'đã chốt giá'}</span></div>
      <div class="sum"><span><span class="cap" style="color:var(--do-d)">Giá cost mỗi phần</span><span class="xs" style="display:block">hàng ${vnd(u.total)}${x.over?' + chi phí bán '+vnd(r1000(x.over)):''}</span></span><b>${vnd(r1000(x.full))}</b></div>
      <span class="bar bar--l" aria-hidden="true">${parts.map(a=>`<i style="width:${a[2]/x.full*100}%;background:${KC[a[0]]}"></i>`).join('')}</span>
      <div class="leg">${parts.map(a=>`<span><i style="background:${KC[a[0]]}"></i>${a[1]} ${pct(a[2]/x.full)}</span>`).join('')}</div>
      <div class="scroll"><table class="tb tb--c"><thead><tr><th>Món</th><th>SL</th><th>Đơn giá</th><th>Thành tiền</th></tr></thead><tbody>
      ${u.L.map(l=>`<tr><td>${live?`<button type="button" class="lk" ${cd(kvOn()?'item':'mat',l.m.id)}>${esc(l.m.name)}</button>`:esc(l.m.name)}${tamOf(l.m)?' '+tag(kvOn()?'giá dự kiến':'tạm tính','warn'):''}${costNote(l,p)}</td><td>${slTxt(l.m,k)}</td><td>${vnd(l.m.bom_mode==='cover'?l.base:l.price)}</td><td>${vnd(l.a)}</td></tr>`).join('')}
      <tr class="tot"><td>Giá vốn hàng</td><td></td><td></td><td>${vnd(u.total)}</td></tr>
      ${R?`<tr><td>Quảng cáo chia đều</td><td></td><td></td><td>${vnd(r1000(R.oAds))}</td></tr><tr><td>Vận chuyển, nội dung</td><td></td><td></td><td>${vnd(r1000(R.oOth))}</td></tr>${R.oGift>=50?`<tr><td>Set biếu và hàng dư</td><td></td><td></td><td>${vnd(r1000(R.oGift))}</td></tr>`:''}<tr class="tot"><td>Giá cost mỗi phần</td><td></td><td></td><td>${vnd(r1000(x.full))}</td></tr>`:''}</tbody></table></div>
      <div class="lst">${prices.map(([t,v])=>`<div class="lr" style="min-height:48px"><span class="grow"><b style="font-size:14px">${t}</b> <span class="xs">${vnd(v)}</span></span><b class="num pos">lãi ${vnd(r1000(v-x.full))} · ${pct(v?(v-x.full)/v:0)}</b></div>`).join('')}</div></section>`};
  return `${tam.length?al({k:'kim',i:I.info,t:mut.some(tamOf)?'Giá hũ mứt chưa chốt, đang tạm tính '+vnd(mut[0].price)+' mỗi hũ':kvOn()?tam.length+' món chưa mua, đang tính theo giá dự kiến':tam.length+' món còn giá tạm tính',s:kvOn()&&!mut.some(tamOf)?'Ghi lần mua ở Hàng và kho thì giá cost, lãi và kế hoạch tính lại theo tiền thật.':'Cập nhật giá thật thì giá cost, lãi và kế hoạch đều tính lại.',go:live&&mut.length?['Cập nhật giá hũ mứt',cd('jar')]:null}):''}
  <div class="gc">${codes.map(one).join('')}</div>
  <section class="cd"><div class="hd"><h3>Cách tính</h3>${live?`<div class="acts">${mut.length?`<button type="button" class="b b--o b--sm" ${cd('jar')}>Giá hũ mứt</button>`:''}<button type="button" class="b b--o b--sm" ${cd('mat')}>${P(I.plus,16)}Thêm món</button></div>`:''}</div>
    <p class="xs">Giá vốn hàng = định mức × đơn giá của từng món trong phần quà. Món mua theo cuộn, kg, gói mà 1 đơn vị gói được N phần (tính chung các set) thì mỗi phần tốn tiền hàng cả mùa chia cho số phần, VD 200.000đ ÷ 100 phần = 2.000đ. Tiền hàng cả mùa = tiền đã mua thật cộng phần còn thiếu theo định mức × đơn giá, không làm tròn; hàng có sẵn giá 0. Mua thêm thì số phần giữ nguyên, giá cost tăng theo tiền thật. ${R?`Chi phí bán = quảng cáo ${tr(R.ads)}, vận chuyển và nội dung ${tr(R.oth)}, cùng set biếu và hàng dư, chia đều cho ${R.sold} set theo kế hoạch.`:'Chốt kế hoạch thì dashboard cộng thêm chi phí bán.'} Bấm tên món để sửa giá.</p>
    ${act!=null?`<p class="xs">Đến nay đã chi quảng cáo, vận chuyển và khoản khác ${tr(sp.ads+sp.oth)} cho ${st.units} set, tức ${vnd(r1000(act))} mỗi set bán ra.</p>`:''}</section>`;
}

/* ---------------- Kế hoạch ---------------- */
// Phương án đang thử, giữ trong máy cho tới khi bấm Chốt
function draft(c){
  if(S.pl&&S.pl.cid===c.id)return S.pl;
  const p=plan(c)||{cap:c.sn_capital||0,sets:(c.sets||[]).map(s=>({code:s.code,target:s.qty||0,gift:0,avg:s.price})),ads:(c.budget||{}).quangcao||0,ship:(c.budget||{}).vanchuyen||0,content:0,start:c.start_date,end:c.end_date};
  const m=mats(c).filter(x=>x.kind==='mut'),q=JSON.parse(JSON.stringify(p));if(linked(c)&&c.sn_capital!=null)q.cap=+c.sn_capital;
  return S.pl={cid:c.id,p:q,hu:m.length?m[0].price:null,hu0:m.length?m[0].price:null,key:null,ask:false};
}
const rg=(id,l,v,lo,hi,st,hint)=>`<div class="rg"><div><label for="r-${id}">${l}</label><output id="o-${id}" for="r-${id}">${outv(id,v)}</output></div><input type="range" id="r-${id}" data-rg="${id}" min="${lo}" max="${hi}" step="${st}" value="${v}">${hint?`<span class="xs">${hint}</span>`:''}</div>`;
function outv(id,v){return /^t:|^g:/.test(id)?v+' set':/^a:/.test(id)?k1(v):id==='hu'?vnd(v):tr(v)}
function planRes(c){
  const d=draft(c),p=d.p,R=calc(c,p,d.hu),lim=p.lim||{},res=lim.reserve||2e6,N=ngan(c),kh=(v,w)=>N&&Math.abs(v-w)>=5e4?' · bản đã chốt '+tr(w):'';
  const under=p.sets.find(s=>s.floor&&s.avg<s.floor);
  const m=R.left<0?['do',R.ads>-R.left?`Thiếu ${tr(-R.left)} so với vốn: bớt quảng cáo còn ${tr(R.ads+R.left)}, hoặc xin thêm vốn.`:`Thiếu ${tr(-R.left)} so với vốn. Phải xin thêm vốn bên Sơn Nga Family.`]:under?['kim',`Giá thu ${short(name(c,under.code))} thấp hơn giá sàn ${vnd(under.floor)}.`]:R.left<res?['kim','Dự phòng còn '+tr(R.left)+', dưới mức '+tr(res)+' nên giữ.']:['la','Vốn đủ, còn '+tr(R.left)+' dự phòng.'];
  const vk=R.nd?'Vận chuyển, nội dung, khác':'Vận chuyển',le=sum(chiLe(c),e=>e.amount),p1=theoBan(c,p),G=nhom(c).map(g=>[g.name,sum(g.M,x=>tienMon(x,p1,d.hu).fc)]).concat(le>=1?[['Chi nhập hàng chưa gắn món',le]]:[]);
  const ln=(k,t,v)=>`<div class="kvr kvr--m"><span>${nsDot(k)}${t}</span><b>${tr(v)}</b></div>`;
  const cr=s=>{const u=unit(c,s.code,d.hu,p);return `<tr><td>${esc(name(c,s.code))}</td><td>${vnd(u.total)}</td><td>${vnd(r1000(u.total+R.over))}</td><td class="pos">${vnd(r1000((s.avg||0)-u.total-R.over))}</td></tr>`};
  return `<div class="k2">${tile('Lãi trước thuế',tr(R.profit),(R.sold?vnd(r1000(R.profit/R.sold))+' mỗi set':'')+(N?kh(R.profit,N.base.profit):''),'la')}${tile('Doanh thu',tr(R.rev),R.sold+' set bán'+(N?kh(R.rev,N.base.rev):''))}${tile('Tổng chi',tr(R.tot),'gói '+R.made+' set'+(R.saved?', đã trừ hàng có sẵn '+tr(R.saved):'')+(N?kh(R.tot,N.base.tot):''))}${tile('Dự phòng',R.left<0?'thiếu '+tr(-R.left):tr(R.left),'trên vốn '+tr(p.cap||0),R.left<0?'do':R.left<res?'kim':'')}</div>
  ${al({k:m[0],i:m[0]==='la'?I.check:I.alert,t:m[1],s:`Bán ${R.be} set là bù đủ chi, ${R.becap} set là thu lại cả vốn.`})}
  <div class="fl"><span>Tiền đi đâu <small>tiền hàng theo giá mua thật ở Hàng và kho</small></span>${nsBar(nsPart(R.hang,Math.max(0,R.left),R.ads,R.shipV+R.nd,vk),'Phương án này',1)}
    <div class="nsl">${ln('hang','Tiền hàng',R.hang)}${G.map(g=>`<div class="kvr kvr--c"><span>${esc(g[0])}</span><b>${tr(g[1])}</b></div>`).join('')}${ln('dp','Dự phòng',Math.max(0,R.left))}${ln('qc','Quảng cáo',R.ads)}${ln('vc',vk,R.shipV+R.nd)}</div>
    <button type="button" class="b b--g" style="align-self:flex-start" ${cd('sub','ngan-sach')}>Xem từng món ở Ngân sách</button></div>
  <div class="scroll"><table class="tb"><thead><tr><th>Mỗi phần quà</th><th>Giá vốn hàng</th><th>Giá cost</th><th>Lãi</th></tr></thead><tbody>${p.sets.map(cr).join('')}</tbody></table></div>`;
}
// Điện thoại: dải tóm tắt bám đầu màn hình khi kéo thanh
function planBar(c){const d=draft(c),R=calc(c,d.p,d.hu);return `<span>${R.sold} set · lãi <b>${tr(R.profit)}</b></span><span>${R.left<0?'thiếu vốn':'dự phòng'} <b>${tr(Math.abs(R.left))}</b></span>`}
function planHead(c){
  // Bản chính thức hiện đúng số lúc chốt, không trôi theo giá hàng; lệch bao nhiêu xem ở dòng Ngân sách ngay dưới
  const d=draft(c),row=planRow(c),R=calc(c,d.p,d.hu),same=row&&!dirty(c),b=same?ngan(c).base:null;
  return `<div class="hero__t" style="flex:1 1 380px"><div class="r1"><h2 style="font-size:22px">Kế hoạch ${esc(c.name)}</h2>${tag(same?'Chính thức, bản '+row.version:row?'Đang thử, chưa chốt':'Bản nháp',same?'pos':'warn')}</div><p class="s">${b?`${b.sold} set · doanh thu ${tr(b.rev)} · lãi kế hoạch ${tr(b.profit)}`:`${R.sold} set · doanh thu ${tr(R.rev)} · lãi ${tr(R.profit)}`}${row?` · chốt ${fd(dayKey(row.created_at))}`:''}</p></div>
  ${c.status==='settled'?'':same?'':`<div class="hero__b"><button type="button" class="b b--do" ${cd('ask')}>${row?'Chốt bản mới':'Chốt làm kế hoạch chính thức'}</button>${row?`<button type="button" class="b b--o" ${cd('undo')}>Bỏ thử</button>`:''}</div>`}
  ${d.ask?`<div class="box box--do" style="flex:1 1 100%"><p style="font-size:14px"><b>Chốt ${R.sold} set, doanh thu ${tr(R.rev)}, lãi ${tr(R.profit)}?</b> Hạn mức ngân sách đặt lại: tiền hàng ${tr(R.hang)}, quảng cáo ${tr(R.ads)}, ${R.nd?'vận chuyển, nội dung và khoản khác':'vận chuyển'} ${tr(R.shipV+R.nd)}, ${R.left<0?`<b class="neg">thiếu ${tr(-R.left)} vốn</b>`:'dự phòng '+tr(R.left)}. Các màn hình khác so theo số này, mục tiêu và số set của chiến dịch đổi theo. Bản cũ vẫn được lưu.</p><div class="acts"><button type="button" class="b b--la" ${cd('ok')}>Chốt</button><button type="button" class="b b--o" ${cd('no')}>Xem lại</button></div></div>`:''}`;
}
function dirty(c){const d=S.pl,p=plan(c);if(!d||d.cid!==c.id)return false;if(!p)return true;return d.hu!==d.hu0||['ads','ship','content'].some(k=>(d.p[k]||0)!==(p[k]||0))||d.p.sets.some((s,i)=>['target','gift','avg'].some(k=>(s[k]||0)!==((p.sets[i]||{})[k]||0)))}
function rPlan(c){
  const d=draft(c),p=d.p,sc=p.scen||[],off=plan(c);
  const g=(t,h)=>`<div class="grp"><span class="cap">${t}</span>${h}</div>`;
  const sp=spent(c),ban=stats(c).set,da=v=>v>0?`Đã chi ${tr(v)}, kết quả không tính thấp hơn số này.`:'',N=off?ngan(c):null,L=N?nsLoi(N):null,huDu=mats(c).filter(m=>m.kind==='mut').every(m=>!tienMon(m,off||p).lack);
  return `<section class="cd hero" id="pl-head">${planHead(c)}</section>
  ${N?al({k:L[0],i:L[0]==='la'?I.check:I.alert,t:'Thực tế: '+L[1].charAt(0).toLowerCase()+L[1].slice(1),s:`${L[2]} ${laiCap(N)}: ${tr(N.profit)}, ${nsLech(N)}.`,go:['Mở Ngân sách',cd('sub','ngan-sach')]}):''}
  <div class="g2 g2--e"><div class="col"><section class="cd"><div class="hd"><h3>Thử phương án</h3><span class="xs">kéo thanh, số tự tính lại</span></div>
    ${sc.length?`<div class="seg" id="pl-scen" role="group" aria-label="Phương án mẫu" style="grid-template-columns:repeat(${sc.length},minmax(0,1fr))">${sc.map((x,i)=>`<button type="button" ${cd('scen',i)} aria-pressed="${d.key===i}">${esc(x.k)}<span class="xs" style="display:block">${sum(Object.values(x.t),y=>y)} set</span></button>`).join('')}</div>`:''}
    <div class="pl-st" id="pl-st">${planBar(c)}</div>
    ${g('Số set',p.sets.map((s,i)=>rg('t:'+i,esc(name(c,s.code))+' bán',s.target||0,0,Math.max(150,(s.target||0)*2),1,(u=>u?`Đã chốt ${u} set, kết quả không tính thấp hơn số này.`:'')((ban[s.code]||{}).u))+rg('g:'+i,short(esc(name(c,s.code)))+' biếu, quay chụp',s.gift||0,0,30,1)).join(''))}
    ${g('Giá thu bình quân',p.sets.map((s,i)=>{const hi=Math.max(listPrice(c,s.code),s.avg||0);return rg('a:'+i,esc(name(c,s.code)),s.avg||0,Math.round(hi*.75/1000)*1000,hi,1000,`Niêm yết ${k1(listPrice(c,s.code))}${s.floor?', giá sàn '+k1(s.floor):''}`)}).join(''))}
    ${g('Chi phí',(d.hu!=null?rg('hu',huDu?'Giá một hũ mứt mua thêm':'Giá mua một hũ mứt',d.hu,10000,60000,1000,huDu?'Hũ trong kế hoạch đã đặt đủ, tính theo giá thật. Giá này chỉ dùng cho hũ mua thêm khi tăng số set.':'Thử ở đây không đổi giá thật. Giá thật sửa ở mục Giá cost.'):'')+rg('ads','Quảng cáo',p.ads||0,0,15e6,5e5,da(sp.ads))+rg('ship','Vận chuyển',p.ship||0,0,5e6,1e5,da(sp.ship+shipKD(c)))+rg('content',sp.khac?'Nội dung, chụp ảnh, khoản khác':'Nội dung, chụp ảnh',p.content||0,0,5e6,1e5,da(sp.khac)))}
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
// Mốc lúc chốt, lưu cùng bản kế hoạch: tiền hàng cả mùa từng món, chi nhập hàng chưa gắn món, giá cost mỗi set
function mocOf(c,p,R){R=R||calc(c,p);return {hang:Object.fromEntries(mats(c).map(m=>[m.id,Math.round(tienMon(m,p).fc)])),le:Math.round(sum(chiLe(c),e=>e.amount)),cost:Object.fromEntries(p.sets.map(x=>[x.code,Math.round(unit(c,x.code,null,p).total+R.over)]))}}
async function planSave(c,btn){
  const d=draft(c),p=d.p;p.sets=theoBan(c,p).sets;const R=calc(c,p),bb=sum(mats(c).filter(m=>m.kind==='baobi'),m=>tienMon(m,p).fc)+sum(chiLe(c).filter(e=>e.cat==='baobi'),e=>e.amount),by={nhap:R.hang-bb,baobi:bb,quangcao:R.ads,vanchuyen:R.shipV,khac:R.nd+Math.max(0,R.left)};
  p.ads=R.ads;p.ship=R.shipV;p.content=R.nd;p.moc=mocOf(c,p,R);
  Object.keys(by).forEach(k=>by[k]=Math.round(by[k]));
  // Đổi tổng số set thì nhịp bán và chỉ tiêu kênh co giãn theo, cộng lại vẫn đúng tổng
  const A=p.pace||[],t0=A.length?A[A.length-1][1]:0;if(t0&&t0!==R.sold)p.pace=A.map(a=>[a[0],Math.round(a[1]*R.sold/t0)]);
  const C=p.channels||[],c0=sum(C,a=>a[1]);if(c0&&c0!==R.sold){p.channels=C.map(a=>[a[0],Math.round(a[1]*R.sold/c0),a[2]]);p.channels[0][1]+=R.sold-sum(p.channels,a=>a[1])}
  const camp={target_revenue:Math.round(R.rev/1e5)*1e5,budget:by,sets:(c.sets||[]).map(s=>{const x=p.sets.find(y=>y.code===s.code);return {code:s.code,name:s.name,price:s.price,qty:x?x.target:s.qty}})};
  if(p.start)camp.start_date=p.start;if(p.end)camp.end_date=p.end;
  await busy(btn,async()=>{try{await save('plan',null,{campaign_id:c.id,plan:p,campaign:camp});S.pl=null;toast('Đã chốt kế hoạch chính thức');render()}catch(e){toast(errText(e))}});
}

/* ---------------- Ngân sách: nối Kế hoạch với Hàng và kho, Chi phí (01/01/2027) ---------------- */
const NSC={hang:'var(--do)',dp:'var(--kim)',qc:'#2F6DA8',vc:'#A8937A'};
const p1=v=>(Math.round(v*1000)/10).toLocaleString('vi-VN',{maximumFractionDigits:1})+'%';
const resOf=N=>(N.p.lim||{}).reserve||2e6,vcOf=N=>N.o.lim||N.o.paid?'Vận chuyển, khác':'Vận chuyển';
// Thanh chia vốn, xếp đúng thứ tự lấn: tiền hàng dài ra thì ăn vào dự phòng trước, rồi mới tới quảng cáo
const nsPart=(h,dp,qc,vc,t)=>[['hang','Tiền hàng',h],['dp','Dự phòng',dp],['qc','Quảng cáo',qc],['vc',t,vc]];
const nsNow=N=>nsPart(N.g.fc,N.r.left,N.q.can,N.s.fc+N.o.fc,vcOf(N)),nsKe=N=>nsPart(N.g.lim,N.base.dp,N.q.lim,N.s.lim+N.o.lim,vcOf(N));
function nsBar(A,nm,hep){const L=A.filter(a=>a[2]>=1),tot=sum(L,a=>a[2])||1;
  return `<div class="nsb" role="img" aria-label="${nm}: ${L.map(a=>a[1]+' '+tr(a[2])+', '+p1(a[2]/tot)).join('; ')}">${L.map(a=>{const w=a[2]/tot;return `<i class="nsb__${a[0]}" style="flex:${Math.max(1,Math.round(w*1e4))} 1 0" title="${a[1]} ${vnd(a[2])}, ${p1(w)}">${w>=.07?`<span>${w>=(hep?.4:.17)?`<b${w<.4?' class="pc"':''}>${a[1]}</b> `:''}${pct(w)}</span>`:''}</i>`}).join('')}</div>`}
const nsDot=k=>`<i class="nsd" style="background:${NSC[k]}"></i>`;
// Hai đoạn: đã chi (đậm), còn phải chi hoặc còn chi được (nhạt)
const bar2=(a,b,tot,col)=>{const w=v=>(Math.max(0,Math.min(1,tot>0?v/tot:0))*100).toFixed(1);return `<span class="bar"><i style="width:${w(a)}%;background:${col}"></i><i style="width:${w(b)}%;background:${col};opacity:.38"></i></span>`};
const nsLech=(N,v)=>{const d=(v==null?N.profit:v)-N.base.profit;return Math.abs(d)<1000?'đúng kế hoạch':(d<0?'thấp hơn kế hoạch ':'cao hơn kế hoạch ')+tr(Math.abs(d))};
// Dưới mức nên giữ, chỉ tính khi hai số hiện ra khác nhau (1,97 và 2 tr đều hiện 2 tr)
const duoiDp=N=>N.r.left<resOf(N)&&tr(N.r.left)!==tr(resOf(N));
// Câu kết luận dùng chung cho mọi màn: [mức, tiêu đề, câu phụ]
function nsLoi(N){
  const {g,q,r,s,o}=N,vi=[['Tiền hàng',g.over,N.hon&&g.over>0?` vì bán hơn kế hoạch ${N.hon} set`:''],['Vận chuyển',s.over],['Khoản khác',o.over],['Quảng cáo',q.over]].filter(a=>a[1]>0).map((a,i)=>(i?a[0].toLowerCase():a[0])+' vượt '+tr(a[1])+(a[2]||'')).join(', ')||`Vốn đã cấp ${tr(N.cap)}, kế hoạch tính ${tr(N.bs)}`;
  const qc=q.want>=1,qd=t=>qc?t+tr(q.want):'';
  if(N.ended)return [N.short?'do':'la',`Hết mùa bán, đã chi ${tr(g.paid+q.paid+s.paid+o.paid)} trên vốn ${tr(N.cap)}.`,`Tiền hàng ${tr(g.fc)} trên hạn mức ${tr(g.lim)}${g.rest>=1?`, còn phải chi ${tr(g.rest)}`:''}. Quảng cáo ${tr(q.paid)} trên ${tr(q.lim)}.`];
  if(N.short)return ['do',`Thiếu ${tr(N.short)} vốn.`,`${vi}: đã hết dự phòng${qc?' và cả phần quảng cáo chưa chi':''}.`];
  if(q.cut)return ['do',`Quảng cáo chỉ còn ${tr(q.can)}, không đủ ${tr(q.want)} như kế hoạch.`,`${vi}: ${r.lim>=1?`lấy hết ${tr(r.lim)} dự phòng, rồi `:''}lấn ${tr(q.cut)} sang quảng cáo.`];
  if(r.left<r.lim)return ['kim',`${vi}, đang lấy từ dự phòng.`,`Dự phòng còn ${tr(r.left)}${duoiDp(N)?`, dưới mức ${tr(resOf(N))} nên giữ`:''}.${qd(' Quảng cáo vẫn đủ ')}${qc?'.':''}`];
  if(duoiDp(N))return ['kim',`Dự phòng chỉ có ${tr(r.left)}, nên giữ từ ${tr(resOf(N))}.`,`Tiền hàng ${g.over<0?'thấp hơn hạn mức '+tr(-g.over):'đúng hạn mức'}${qd(', quảng cáo đủ ')}. Hàng đội giá thêm là sớm ${qc?'lấn sang quảng cáo':'thiếu vốn'}.`];
  return ['la',`Tiền hàng ${g.over<0?'thấp hơn hạn mức '+tr(-g.over):'đúng hạn mức'}${qd(', quảng cáo đủ ')}.`,r.left>N.base.dp?`Dự phòng ${tr(r.left)}, nhiều hơn kế hoạch ${tr(r.left-N.base.dp)}.`:`Dự phòng ${tr(r.left)} chưa dùng tới.`];
}
const laiCap=N=>N.ended?'Lãi cả mùa':`Lãi khi bán đủ ${N.sold} set`;
const nhom=c=>{const M=mats(c),G=kvOn()?groups(c):[];return [...G.map(g=>({id:g.id,name:g.name,M:M.filter(m=>m.group_id===g.id)})),{id:0,name:G.length?'Chưa xếp nhóm':'Hàng trong phần quà',M:M.filter(m=>!G.some(g=>g.id===m.group_id))}].filter(o=>o.M.length)};
function nsTiles(N){const {g,q,r}=N,res=resOf(N),d=N.profit-N.base.profit;
  return `<div class="k4">${tile('Tiền hàng cả mùa',tr(g.fc)+of(tr(g.lim)),`đã chi ${tr(g.paid)} · còn phải chi ${tr(g.rest)}`,g.over>0?(q.cut||N.short?'do':'kim'):'',bar2(g.paid,g.rest,Math.max(g.fc,g.lim),NSC.hang))}
    ${tile('Dự phòng',tr(r.left)+of(tr(r.lim)),r.left<r.lim?(r.left?`đã lấy ${tr(r.lim-r.left)}, nên giữ từ ${tr(res)}`:'đã dùng hết'):duoiDp(N)?`chưa dùng, nên giữ từ ${tr(res)}`:'chưa dùng tới',!r.left?'do':r.left<r.lim||duoiDp(N)?'kim':'',bar2(r.left,0,Math.max(r.lim,r.left,1),NSC.dp))}
    ${tile('Quảng cáo',tr(q.can)+of(tr(q.lim)),q.cut?`mất ${tr(q.cut)} · còn chi được ${tr(q.left)}`:(q.paid?'đã chi '+tr(q.paid):'chưa chi')+' · còn chi được '+tr(q.left),q.cut?'do':'',bar2(q.paid,q.left,Math.max(q.want,1),NSC.qc))}
    ${tile(laiCap(N),tr(N.profit)+of(tr(N.base.profit)),nsLech(N),d<-1000?'kim':'la',bar2(Math.max(0,N.profit),0,Math.max(N.base.profit,N.profit,1),'var(--la)'))}</div>`}
// Bảng ngân sách: mỗi hạng mục, tiền hàng mở tới từng nhóm và từng món
function nsBang(c,N){
  const {g,q,s,o,r}=N,H=(N.p.moc||{}).hang||null,S0=S.nsg||{},live=c.status!=='settled',T0=N.bs||1,T1=N.cap||1;
  const so=(d,t)=>d==null?'':!d?`<span class="mu">${t||'đúng'}</span>`:d>0?`<b class="neg">vượt ${tr(d)}</b>`:`<b class="pos">bớt ${tr(-d)}</b>`,z=v=>Math.abs(v)<2?0:Math.round(v);
  const row=(k,t,sub,a,b,d)=>`<div class="nst__m"><span>${nsDot(k)}<b>${t}</b><small>${sub}</small></span><span>${tr(a)}<small>${p1(a/T0)}</small></span><span>${tr(b)}<small>${p1(b/T1)}</small></span><span>${d}</span></div>`;
  const by=new Map(g.items.map(x=>[x.m.id,x])),lim=m=>H?+H[m.id]||0:null;
  const mon=m=>{const x=by.get(m.id),k=kcost(c,{m,cp:curPrice(m),ex:x.ex,co:opn(m)},N.p1),L=lim(m),cs=!k?'':k.same?vnd(Math.round(k.v))+' mỗi phần':k.per.map(a=>ABBR(name(c,a[0]))+' '+vnd(Math.round(a[1]))).join(', ')+' mỗi phần';
    return `<div class="nst__i"><span>${live?`<button type="button" class="lk" ${cd(kvOn()?'item':'mat',m.id)}>${esc(m.name)}</button>`:esc(m.name)}<small>${[cs,x.paid?'đã chi '+tr(x.paid):'',x.due+x.buy>=1?'còn phải chi '+tr(x.due+x.buy):''].filter(Boolean).join(' · ')||'chưa có giá'}</small></span><span>${L==null?'':tr(L)}</span><span>${tr(x.fc)}</span><span>${L==null?'':H[m.id]==null?'<b class="neg">món mới</b>':so(z(x.fc-L))}</span></div>`};
  const gr=G=>{const X=G.M.map(m=>by.get(m.id)),fc=sum(X,x=>x.fc),pd=sum(X,x=>x.paid),L=H?sum(G.M,lim):null,on=!!S0[G.id];
    return `<div class="nst__g"><span><button type="button" class="nst__b" ${cd('nsg',G.id)} aria-expanded="${on}">${P(IC.chr,15)}${esc(G.name)}</button><small>${G.M.length} món · đã chi ${tr(pd)}${fc-pd>=1?' · còn phải chi '+tr(fc-pd):''}</small></span><span>${L==null?'':tr(L)}</span><span>${tr(fc)}</span><span>${L==null?'':so(z(fc-L))}</span></div>${on?G.M.map(mon).join(''):''}`};
  const leV=sum(g.le,e=>e.amount),le0=(N.p.moc||{}).le||0,bo=H?sum(Object.keys(H).filter(k=>!by.has(+k)),k=>H[k]):0;
  const them=(leV>=1||le0>=1?`<div class="nst__g"><span><b class="nst__t">Chi nhập hàng chưa gắn món</b><small>${g.le.length?`${g.le.length} khoản ở Chi phí${live?`, <button type="button" class="lk" ${cd('sub','kho')}>gắn món</button> để khỏi tính hai lần`:''}`:'đã gắn món hết'}</small></span><span>${H?tr(le0):''}</span><span>${tr(leV)}</span><span>${H?so(z(leV-le0)):''}</span></div>`:'')+(bo>=1?`<div class="nst__g"><span><b class="nst__t">Món đã bỏ sau khi chốt</b></span><span>${tr(bo)}</span><span>${tr(0)}</span><span>${so(-z(bo))}</span></div>`:'');
  const left=capLeft(c);
  return `<section class="cd"><div class="hd"><h3>Vốn ${tr(N.cap)} chia thế nào</h3><span class="xs">hạn mức chốt ${fd(dayKey(planRow(c).created_at))}${N.cap!==N.bs?`, lúc đó vốn ${tr(N.bs)}`:''}</span></div>
    <div class="nsb2"><span>Kế hoạch</span>${nsBar(nsKe(N),'Kế hoạch')}<span>Hiện tại</span>${nsBar(nsNow(N),'Hiện tại')}</div>
    <div class="pt nst"><div class="pt__h"><span>Hạng mục</span><span>Kế hoạch</span><span>Hiện tại</span><span>So kế hoạch</span></div>
      ${row('hang','Tiền hàng',`đã chi ${tr(g.paid)} · còn phải chi ${tr(g.rest)}`,g.lim,g.fc,so(g.over))}
      ${nhom(c).map(gr).join('')}${them}
      ${row('dp','Dự phòng',`nên giữ từ ${tr(resOf(N))}`,N.base.dp,r.left,z(r.left-N.base.dp)===0?'<span class="mu">còn nguyên</span>':r.left>N.base.dp?`<b class="pos">thêm ${tr(r.left-N.base.dp)}</b>`:r.left?`<b class="warn">đã lấy ${tr(N.base.dp-r.left)}</b>`:'<b class="neg">đã hết</b>')}
      ${row('qc','Quảng cáo',`đã chi ${tr(q.paid)} · còn chi được ${tr(q.left)}`,q.lim,q.can,q.cut?`<b class="neg">mất ${tr(q.cut)}</b>`:so(q.over,'đủ'))}
      ${row('vc',vcOf(N),`đã chi ${tr(s.paid+o.paid)}${s.don?`, có ${tr(s.don)} phí ship đơn trả từ tài khoản`:''}`,s.lim+o.lim,s.fc+o.fc,so(s.over+o.over,'đủ'))}
      ${N.short?`<div class="tot"><span>Cần có</span><span>${tr(N.bs)}</span><span>${tr(N.cap+N.short)}</span><span class="neg">thiếu ${tr(N.short)}</span></div>`:`<div class="tot"><span>Vốn</span><span>${tr(N.bs)}</span><span>${tr(N.cap)}</span><span class="${q.cut?'warn">đã chia hết':'pos">đủ'}</span></div>`}</div>
    ${left!=null&&live?`<p class="xs">Sổ tài khoản còn <b>${vnd(left)}</b>, ${nsCho(c,N)}.</p>`:''}</section>`;
}
// Tiền còn trong tài khoản đang để dành cho việc gì. Chỉ trừ phần đã trả thật nên cộng lại đúng bằng sổ
function nsCho(c,N){N=N||ngan(c);if(!N||capLeft(c)==null)return '';
  const E=D().expenses.filter(e=>e.campaign_id===c.id&&e.paid),tra=(...k)=>sum(E.filter(e=>k.includes(e.cat)),e=>e.amount),L=[[N.g.fc-tra('nhap','baobi'),'tiền hàng còn phải chi'],[N.q.can-tra('quangcao'),'quảng cáo'],[N.s.fc+N.o.fc-tra('vanchuyen','khac')-N.s.don,vcOf(N).toLowerCase()]].filter(a=>a[0]>=1);
  return (L.length?'đã có chỗ cho '+L.map(a=>tr(a[0])+' '+a[1]).join(', ')+', ':'')+(N.short?`<b class="neg">thiếu ${vnd(N.short)}</b>`:`dư thật sự <b>${vnd(N.r.left)}</b>`)}
// Doanh thu trừ dần từng khoản ra lãi. Khoản nào lệch kế hoạch mới ghi số kế hoạch bên cạnh
function nsLai(N,x){
  const b=N.base,vc=N.ship+N.o.fc-N.lech,lo=Math.min(0,N.profit),hi=Math.max(N.rev,1),X=v=>((v-lo)/(hi-lo)*100).toFixed(2);let cur=N.rev;
  const R=[['Doanh thu',N.rev,b.rev,0,N.rev,'#CDB99A','']];
  [['Tiền hàng',N.g.fc,N.g.lim,NSC.hang],['Quảng cáo',N.q.can,N.q.lim,NSC.qc],[N.lech?'Vận chuyển, khác, đối soát đơn':vcOf(N),vc,N.s.lim+N.o.lim,NSC.vc]].forEach(([t,v,k,col])=>{R.push([t,v,k,Math.min(cur-v,cur),Math.max(cur-v,cur),col,'−']);cur-=v});
  R.push(['Lãi',N.profit,b.profit,Math.min(0,N.profit),Math.max(0,N.profit),'var(--la)','']);
  const dau=(v,g)=>g&&Math.abs(v)>=1?(v<0?'+':'−')+tr(Math.abs(v)):tr(v),u=N.st.units,z=v=>Math.abs(v)<1000;
  // Vì sao lãi đổi: cộng các dòng lại đúng bằng phần chênh
  const gia=sum(N.S,y=>y.rev-y.u*y.avg),so=N.rev-b.rev-gia,W=[['Tiền hàng '+(N.g.over>0?'tăng':'giảm'),-(N.g.fc-N.g.lim)],[N.q.cut?'Quảng cáo bớt vì hết vốn':'Quảng cáo vượt kế hoạch',-(N.q.can-N.q.lim)],['Vận chuyển, khoản khác',-(N.ship+N.o.fc-N.s.lim-N.o.lim)],['Giá bán thật so giá kế hoạch',gia],['Số set bán',so],['Ship, hoàn hàng khi đối soát đơn',N.lech]].filter(a=>!z(a[1])),d=N.profit-b.profit;
  return `<section class="cd"><div class="hd"><h3>${N.ended?'Lời lỗ cả mùa':`Lời lỗ khi bán đủ ${N.sold} set`}</h3><span class="xs">${N.ended?u+' set':u?`${u} set giá thật, ${N.rem} set giá kế hoạch`:'theo giá thu kế hoạch'}</span></div>
    <div class="nsw">${R.map(([t,v,k,a,e,col,g])=>`<div><div class="row"><span>${t==='Lãi'||t==='Doanh thu'?`<b>${t}</b>`:t}${dau(v,g)===dau(k,g)?'':`<small>kế hoạch ${dau(k,g)}</small>`}</span><b class="num${t==='Lãi'?(v<0?' neg':' pos'):''}">${dau(v,g)}</b></div><span class="nsw__b"><i style="left:${X(a)}%;width:${Math.max(.6,X(e)-X(a)).toFixed(2)}%;background:${col}"></i></span></div>`).join('')}</div>
    ${W.length?`<div class="box box--ns"><span class="cap">Vì sao lãi ${d<0?'giảm':'tăng'} ${tr(Math.abs(d))}</span>${W.map(a=>`<div class="kvr"><span>${a[0]}</span><b class="${a[1]<0?'neg':'pos'}">${a[1]>0?'+':'−'}${tr(Math.abs(a[1]))}</b></div>`).join('')}${N.q.cut?`<span class="xs">Quảng cáo ít hơn kế hoạch nên số này chỉ đúng khi vẫn bán đủ ${N.sold} set.</span>`:''}</div>`:''}
    ${x&&x.cham&&!N.ended?`<p class="s">Theo nhịp bán hiện tại, cuối mùa khoảng ${x.fc} set thì ${x.fprofit<0?'lỗ':'lãi'} <b>${tr(Math.abs(x.fprofit))}</b>.</p>`:''}
    <p class="xs">Bán ${N.be} set là bù đủ chi, từ set sau đó là lời. Chưa trừ thuế.</p></section>`;
}
// Lời từng set theo giá bán và giá cost hiện tại. Chi phí bán chia đều cho số set bán cả mùa
function nsSets(c,N){
  const C0=(N.p.moc||{}).cost||{};
  return card('Lời mỗi set',N.st.units?'set đã bán lấy giá thật':'theo giá thu kế hoạch',`<div class="cm">${N.S.map(x=>{const gc=cost(c,x.code,N),hg=gc.u.total,over=gc.over,gb=x.u?x.rev/x.u:x.avg,l=gb-gc.full,l0=C0[x.code]!=null?x.avg-C0[x.code]:null,A=[['hang',hg],['vc',over]],w=v=>Math.max(0,gb?v/gb*100:0).toFixed(1);
    return `<div class="setr"><div class="row"><b>${esc(name(c,x.code))}</b><b class="num ${l<0?'neg':'pos'}" style="font-size:18px">${l<0?'lỗ':'lời'} ${vnd(r1000(Math.abs(l)))}</b></div>
      <span class="bar bar--l" aria-hidden="true">${A.map(a=>`<i style="width:${w(a[1])}%;background:${NSC[a[0]]}"></i>`).join('')}<i style="width:${w(l)}%;background:var(--la)"></i></span>
      <div class="kvr"><span>Giá bán${x.u?` thật, bình quân ${x.u} set`:' bình quân kế hoạch'}</span><b>${vnd(r1000(gb))}</b></div><div class="kvr"><span>${nsDot('hang')}Tiền hàng</span><b>−${vnd(Math.round(hg))}</b></div><div class="kvr"><span>${nsDot('vc')}Quảng cáo, vận chuyển, set biếu</span><b>−${vnd(r1000(over))}</b></div>
      ${l0!=null?`<span class="xs">${Math.abs(l-l0)<500?'Đúng như lúc chốt kế hoạch.':`Lúc chốt kế hoạch là ${vnd(r1000(l0))}, ${l<l0?'giảm':'tăng'} ${vnd(r1000(Math.abs(l-l0)))}.`}</span>`:''}</div>`}).join('')}</div>`);
}
// Thử trước khi tiền hàng tăng: chỉ tính trong thẻ này, không đổi số thật
const nstMax=N=>Math.ceil((N.r.left+N.q.left+2e6)/5e5)*5e5;
function nsThu(c,N){
  const v=Math.min(S.nst||0,nstMax(N)),M=ngan(c,{g:v}),ln=(t,a,b,bad)=>`<div class="kvr"><span>${t}</span><b>${tr(a)}${Math.abs(a-b)>=1?` → <span class="${bad?'neg':''}">${tr(b)}</span>`:''}</b></div>`;
  if(!v)return `<div class="nsb2">${'<span>Hiện tại</span>'+nsBar(nsNow(N),'Hiện tại',1)}</div><p class="s">${N.short?'Vốn đang thiếu, tiền hàng tăng bao nhiêu là thiếu thêm bấy nhiêu.':N.q.cut?`Tiền hàng đang lấn sang quảng cáo. Tăng thêm <b>${tr(N.q.left)}</b> nữa là hết cả quảng cáo.`:`Tiền hàng tăng tới <b>${tr(N.r.left)}</b> vẫn còn dự phòng đỡ. Quá mức đó thì lấn sang quảng cáo, tăng hơn <b>${tr(N.r.left+N.q.left)}</b> là thiếu vốn.`}</p>`;
  const du=M.profit-M.q.cut,gap=N.base.profit-du,mg=sum(N.S,x=>x.tg*(x.avg-unit(c,x.code).total))/Math.max(1,N.base.sold),up1=N.rem?Math.ceil(gap/N.rem/1000)*1000:0,tran=sum(N.S,x=>x.rem*Math.max(0,listPrice(c,x.code)-x.avg));
  return `<div class="nsb2"><span>Hiện tại</span>${nsBar(nsNow(N),'Hiện tại',1)}<span>Nếu tăng</span>${nsBar(nsNow(M),'Nếu tiền hàng tăng '+tr(v),1)}</div>
    <div class="box box--ns">${ln('Dự phòng',N.r.left,M.r.left,!M.r.left)}${ln('Quảng cáo được chi',N.q.can,M.q.can,1)}${M.short?`<div class="kvr"><span>Thiếu vốn</span><b class="neg">${tr(M.short)}</b></div>`:''}${ln(laiCap(N),N.profit,M.profit,1)}</div>
    <div class="nsc">${M.q.cut||M.short?`<p>${P(I.info,16)}<span>Muốn giữ đủ ${tr(M.q.want)} quảng cáo: xin thêm <b>${tr(M.q.cut+M.short)}</b> vốn, lãi còn <b>${tr(du)}</b>.</span></p>`:''}${gap>=1000&&up1?`<p>${P(I.info,16)}<span>Muốn giữ lãi ${tr(N.base.profit)}${M.q.cut?' mà vẫn đủ quảng cáo':''}: mỗi set thu thêm <b>${vnd(up1)}</b>${gap>tran?', cao hơn cả giá niêm yết':''}${mg>0?`, hoặc bán thêm <b>${Math.ceil(gap/mg)} set</b>`:''}.</span></p>`:''}</div>`;
}
const nsThuCard=(c,N)=>{const mx=nstMax(N),v=Math.min(S.nst||0,mx);return `<section class="cd"><div class="hd"><h3>Nếu tiền hàng tăng thì sao</h3><span class="xs">thử ở đây không đổi số thật</span></div>
  <div class="rg"><div><label for="nst">Tiền hàng tăng thêm</label><output id="nst-o" for="nst">${v?tr(v):'0đ'}</output></div><input type="range" id="nst" data-nst min="0" max="${mx}" step="100000" value="${v}"></div>
  <div id="nst-r" class="col" style="gap:12px">${nsThu(c,N)}</div>
  <button type="button" class="b b--g" style="align-self:flex-start" ${cd('sub','ke-hoach')}>Đổi số set, giá bán ở Kế hoạch</button></section>`};
// Ngân hàng ít hơn sổ là có khoản đã trả mà chưa ghi: nhắc ngay ở đây, vì dự phòng đang tính theo sổ
function nsBank(c){const d=bankLech(c),cg=sum(chuaGhi(c),o=>o.v);if(!(d<=-1000))return '';
  return al({k:'kim',i:I.alert,t:`Ngân hàng đang ít hơn sổ ${vnd(-d)}`,s:`Có khoản đã trả từ tài khoản mà chưa ghi${cg>=1?`, trong đó ${vnd(cg)} đã nhập ở Hàng và kho`:''}. Nếu là tiền trả cho hàng đã đặt thì ngân sách giữ nguyên, nếu là khoản mới thì dự phòng giảm đúng bằng số đó.`,go:['Mở Tiền còn lại','data-tab="chi"']})}
function rNgan(c){
  const N=ngan(c);if(!N)return needPlan(c);
  const live=c.status!=='settled',[k,t,sub]=nsLoi(N);
  return `<section class="cd hero"><span class="hero__ic" style="background:${k==='la'?'var(--la)':k==='kim'?'var(--kim-d)':'var(--do)'}">${P(k==='la'?I.check:I.alert,28)}</span><div class="hero__t"><h2 style="font-size:22px">${t}</h2><p class="s">${sub} ${laiCap(N)}: ${tr(N.profit)}, ${nsLech(N)}.</p></div>
    ${live?`<div class="hero__b">${N.short||N.q.cut?`<button type="button" class="b b--do" ${cd('xinvon')}>Xin thêm vốn</button>`:''}<button type="button" class="b b--o" ${cd('sub','ke-hoach')}>Điều chỉnh kế hoạch</button></div>`:''}</section>
  ${nsTiles(N)}${live?nsBank(c):''}
  <div class="g2"><div class="col">${nsBang(c,N)}</div><div class="col">${nsLai(N,track(c))}${live&&!N.ended?nsThuCard(c,N):''}${nsSets(c,N)}</div></div>`;
}
// Bốn ô ở tab Chi phí: đã chi bao nhiêu trên hạn mức, còn chi được bao nhiêu
function nsChi(c){const N=ngan(c);if(!N)return '';const {g,q,s,o,r}=N,E=D().expenses.filter(e=>e.campaign_id===c.id),by=k=>sum(E.filter(e=>e.cat===k),e=>e.amount),vp=s.paid+o.paid,vl=s.lim+o.lim,vo=s.over+o.over;
  return `<div class="k4">${tile('Tiền hàng',tr(g.paid)+of(tr(g.lim)),`nhập hàng ${tr(by('nhap'))}, bao bì ${tr(by('baobi'))} · còn phải chi ${tr(g.rest)}${g.over>0?`, <span class="neg" style="font-weight:700">cả mùa vượt ${tr(g.over)}</span>`:''}`,g.over>0?(q.cut||N.short?'do':'kim'):'',bar2(g.paid,g.rest,Math.max(g.fc,g.lim),NSC.hang))}
    ${tile('Quảng cáo',tr(q.paid)+of(tr(q.lim)),q.cut?`chỉ còn chi được ${tr(q.left)}, mất ${tr(q.cut)} cho tiền hàng`:`còn chi được ${tr(q.left)}`,q.cut?'do':'',bar2(q.paid,q.left,Math.max(q.want,1),NSC.qc))}
    ${tile(o.paid?'Vận chuyển, khác':vcOf(N),tr(vp)+of(tr(vl)),vo>0?`vượt ${tr(vo)}, lấy từ dự phòng`:`còn ${tr(Math.max(0,s.fc+o.fc-vp))}`,vo>0?'kim':'',bar2(vp,Math.max(0,s.fc+o.fc-vp),Math.max(s.fc+o.fc,vl,1),NSC.vc))}
    ${tile('Dự phòng còn',tr(r.left)+of(tr(r.lim)),N.short?`thiếu ${tr(N.short)} vốn`:r.left<r.lim||duoiDp(N)?'nên giữ từ '+tr(resOf(N)):'chưa dùng tới',N.short||!r.left?'do':r.left<r.lim||duoiDp(N)?'kim':'',bar2(r.left,0,Math.max(r.lim,r.left,1),NSC.dp))}</div>`}
// Dải gọn cho Hàng và kho, Tổng quan: cùng câu kết luận, cùng số với mục Ngân sách
function nsDai(c,ex,hep){
  const N=ngan(c);if(!N)return '';const [k,t,sub]=nsLoi(N),{g,q,r,s,o}=N,it=(a,n,v,l)=>`<span>${nsDot(a)}${n} <b class="num">${tr(v)}</b> / ${tr(l)}</span>`,tt=`<h3 class="${k==='do'?'neg':k==='kim'?'warn':''}">${t}</h3><p class="s">${sub}</p>`;
  const lai=`<div class="nsp"><span class="xs">${laiCap(N)}</span><b class="num ${N.profit<0?'neg':'pos'}">${tr(N.profit)}</b><span class="xs">${nsLech(N)}</span></div>`,mo=k=>`<button type="button" class="b ${k}" ${cd('sub','ngan-sach')}>Mở Ngân sách</button>`;
  return `<section class="cd${hep?'':' nsx'}"${ex||''}>${hep?`<div>${tt}</div>`:`<div class="nsx__h"><div class="grow">${tt}</div>${lai}${mo('b--o b--sm')}</div>`}
    ${nsBar(nsNow(N),'Vốn đang chia',hep)}
    <div class="leg leg--2">${it('hang','Tiền hàng',g.fc,g.lim)}${it('dp','Dự phòng còn',r.left,N.base.dp)}${it('qc','Quảng cáo',q.can,q.lim)}${it('vc',vcOf(N),s.fc+o.fc,s.lim+o.lim)}</div>
    ${hep?`<div class="sum sum--la"><span>${laiCap(N)}<span class="xs" style="display:block">${nsLech(N)}</span></span><b>${tr(N.profit)}</b></div>${mo('b--g').replace('class="b','style="align-self:flex-start" class="b')}`:''}</section>`;
}
// Câu cho hộp Sau khi lưu: khoản này làm ngân sách và lãi đổi ra sao. a như ngan()
function nsSau(c,a){
  const A=ngan(c),M=A&&ngan(c,a);if(!M)return '';
  const dl=M.profit-A.profit,z=v=>Math.abs(v)<1,L=[],vu=(n,x)=>x>0?`${n} vượt hạn mức ${tr(x)}`:`${n} vẫn trong hạn mức`;
  if(a.g&&!z(a.g))L.push(`tiền hàng cả mùa ${a.g>0?'tăng':'giảm'} ${vnd(Math.abs(a.g))}, `+vu('',M.g.over).trim());
  if(a.q&&!z(a.q))L.push(`quảng cáo đã chi ${tr(M.q.paid)}, `+(M.q.over?`vượt kế hoạch ${tr(M.q.over)}`:`còn chi được ${tr(M.q.left)}`));
  if(a.v&&!z(a.v))L.push(`vận chuyển đã chi ${tr(M.s.paid)} trên ${tr(M.s.lim)}`);
  if(a.k&&!z(a.k))L.push(M.o.lim?`nội dung, khoản khác đã chi ${tr(M.o.paid)} trên ${tr(M.o.lim)}`:'khoản khác không có trong kế hoạch nên lấy từ dự phòng');
  const dp=!M.r.left?'Dự phòng đã hết':`Dự phòng ${z(M.r.left-A.r.left)?'vẫn':'còn'} ${tr(M.r.left)}`,qc=M.short?`<b class="neg">thiếu ${tr(M.short)} vốn</b>`:M.q.cut?`<b class="neg">quảng cáo chỉ còn ${tr(M.q.can)} trên ${tr(M.q.want)}</b>`:a.q?'':'quảng cáo vẫn đủ '+tr(M.q.want);
  if(!L.length)return `<b>Ngân sách:</b> không đổi, khoản này đã nằm trong tiền hàng cả mùa. ${[dp,qc].filter(Boolean).join(', ')}, lãi ${tr(M.profit)}.`;
  return `<b>Ngân sách:</b> ${L.join('; ')}. ${[dp,qc].filter(Boolean).join(', ')}. ${laiCap(M)} ${z(dl)?`không đổi, ${tr(M.profit)}`:`${dl<0?'giảm':'tăng'} ${vnd(Math.abs(dl))}, còn ${tr(M.profit)}`}.`;
}
// Đang giữ tay trên thanh thử thì lượt tự cập nhật 20 giây chờ thả tay mới vẽ lại
let nstOn=false;
['pointerdown','pointerup','pointercancel'].forEach(k=>document.addEventListener(k,e=>{if(k!=='pointerdown')nstOn=false;else if(e.target&&e.target.id==='nst')nstOn=true},true));
function nstInput(c,el){S.nst=+el.value;const N=ngan(c),o=document.getElementById('nst-o'),r=document.getElementById('nst-r');if(o)o.textContent=S.nst?tr(S.nst):'0đ';if(r)r.innerHTML=nsThu(c,N)}

/* ---------------- Hàng và kho ---------------- */
// Trạng thái một món ở Hàng và kho
const ABBR=n=>short(n).split(/\s+/).map(w=>w[0]).join('').toUpperCase();
// Tìm món: bỏ dấu, không phân biệt hoa thường
const KQ=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase().replace(/\s+/g,' ').trim();
const kqHit=(q,txt)=>!q||KQ(q).split(' ').every(w=>txt.includes(w));
// Tiền đã chi của một lần mua: đơn đặt là tiền cọc; đã nhận là tiền hàng + phát sinh. Phần ghi ở khoản chi lúc nhận = tiền hàng − cọc + phát sinh
const mvPaid=(m,pr)=>m.status==='dat'?+(m.deposit||0):(m.amount!=null?+m.amount:+m.qty*(pr||0))+(+(m.extra||0));
const mvRest=m=>m.amount==null?null:+m.amount-(+(m.deposit||0))+(+(m.extra||0));
// Tiền đã nhập ở Hàng và kho mà chưa có khoản chi (29/12/2026: sổ Tiền còn lại chỉ trừ khoản chi, nên phần này làm hai màn hình lệch nhau).
// Đơn đặt: tiền cọc. Đã nhận: tiền trả lúc nhận, cộng tiền cọc nếu cọc cũng chưa ghi
const mvChua=m=>{const dep=+(m.deposit||0),d=dep>0&&!m.deposit_expense_id?dep:0;return m.status==='dat'?d:d+(m.expense_id?0:Math.max(0,mvRest(m)||0))};
const chuaGhi=c=>{const A=new Set(D().materials.map(y=>y.id));return kvOn()?D().stock_moves.filter(m=>m.campaign_id===c.id&&m.kind==='nhap'&&A.has(m.material_id)).map(m=>({m,v:mvChua(m)})).filter(o=>o.v>=1).sort((a,b)=>a.m.on_date.localeCompare(b.m.on_date)||a.m.id-b.m.id):[]};
// Ghi phần đó thành khoản chi. Đơn đặt: "Cọc mua …". Đã nhận mà cọc chưa ghi thì gộp cọc vào khoản "Mua …".
// Máy chủ lấy ngày đặt làm ngày chi; cọc trả hôm khác (ngay) thì sửa ngày khoản chi cho khớp sao kê ngân hàng
async function ghiChi(id,{ngay,...o}){const g=()=>D().stock_moves.find(y=>y.id===id);let m=g(),j=null;if(!m||!mvChua(m))return [];
  if(m.status==='dat'){j=await save('buy-link',id,{deposit:+m.deposit,expense:'new',...o});const E=(j&&j.r&&j.r.expenses)||[];
    if(ngay&&ngay!==m.on_date&&E[0])await datNgay(E[0].id,ngay);return E}
  if(+(m.deposit||0)>0&&!m.deposit_expense_id){j=await save('buy-edit',id,{deposit:null});m=g()}
  if(!m.expense_id)j=await save('buy-link',id,{amount:+m.amount,expense:'new',...o});
  return (j&&j.r&&j.r.expenses)||[]}
async function datNgay(eid,ngay){try{await save('expense',eid,{spent_on:ngay})}catch(e){throw new Error('ngay')}}
// Sửa lần mua, đơn đặt: chỉ gửi ô có đổi. Máy chủ đặt ngày khoản chi cọc theo ngày đặt, nên cọc đã trả vào ngày khác thì giữ lại ngày trả đó
async function suaMua(id,data){const m=D().stock_moves.find(y=>y.id===id),n=v=>v==null||v===''?null:v,ch={};
  Object.keys(data).forEach(k=>{const a=n(data[k]),b=n(m[k]);if(k==='on_date'||k==='note'?a!==b:(a==null?null:+a)!==(b==null?null:+b))ch[k]=data[k]});
  const de=m.status==='dat'&&m.deposit_expense_id?D().expenses.find(y=>y.id===m.deposit_expense_id):null,giu=de&&de.spent_on!==m.on_date?de.spent_on:null;
  if(!Object.keys(ch).length)return;await save('buy-edit',id,ch);if(giu)await datNgay(de.id,giu)}
const capErr=e=>e&&e.message==='ngay'?'Đã ghi chi nhưng chưa lưu được ngày trả. Mở khoản chi ở Chi phí để sửa ngày.':e&&e.message==='no_capital'&&e.data&&e.data.left!=null?'TK KINH DOANH LÀNH còn '+tr(e.data.left)+', chưa đủ. Chọn Chưa trả rồi xin thêm vốn.':errText(e);
// Tài khoản không đủ cho khoản t: khoá nút Đã trả, báo thiếu bao nhiêu
function capGate(el,c,t){const w=el.querySelector('[data-capwarn]'),pb=el.querySelector('[data-seg="paid"] [data-v="1"]'),ub=el.querySelector('[data-seg="paid"] [data-v="0"]');if(!w||!pb)return;
  const left=t>0&&linked(c)&&c.sn_capital!=null?capLeft(c):null,need=left!=null&&t>left+1000?t-Math.max(0,left):0;pb.disabled=!!need;
  if(need&&pb.getAttribute('aria-pressed')==='true'){pb.setAttribute('aria-pressed','false');ub.setAttribute('aria-pressed','true')}
  w.innerHTML=need?`<div class="note note--do"><span>${P(I.alert,18)}</span><span>TK KINH DOANH LÀNH còn <b>${tr(Math.max(0,left))}</b>, khoản này <b>${tr(t)}</b>, thiếu <b>${tr(need)}</b>. Lưu là Chưa trả.</span></div>`:''}
// Câu cho hộp Sau khi lưu: sổ Tiền còn lại đổi từ bao nhiêu xuống bao nhiêu
const soSau=(c,t,pd)=>{const left=linked(c)&&c.sn_capital!=null?capLeft(c):null;return left==null?'':pd?` Sổ Tiền còn lại từ ${vnd(left)} xuống <b>${vnd(left-t)}</b>.`:` Chưa trả nên sổ Tiền còn lại vẫn ${vnd(left)}.`};
// [nhãn, màu nhãn, nhóm lọc]. Nhóm lọc dùng cho hàng chip ở Hàng và kho (22/12/2026), mỗi món đúng một nhóm;
// món đang có đơn đặt chưa về (đặt đủ hoặc đặt một phần) vào Chờ hàng về, khớp thẻ Hàng đặt, chờ về
function kst(r){const s=mvStat(r.m);if(!r.need)return ['Chưa gắn phần quà','','gan'];
  if(s.dat>0)return r.ex<=1e-6?['Đã đặt, chờ hàng về','warn','cho']:['Đặt một phần','xanh','cho'];
  if(r.ex<=1e-6)return s.nhap>0?['Đủ','pos','du']:r.co>0?['Đủ từ hàng có sẵn','pos','du']:['Đủ','pos','du'];
  return s.nhap>0?['Mua một phần','xanh','mot']:r.cp>0?['Chưa mua','','chua']:['Chưa có giá','warn','chua']}
const KSF=[['chua','Chưa mua','var(--nhat)'],['mot','Mua một phần','var(--xanh)'],['cho','Chờ hàng về','var(--kim)'],['du','Đã đủ','var(--la)'],['gan','Chưa gắn phần quà','var(--nhat)']];
// Cost mỗi phần của một món: {v: số chính, sub: dòng phụ, per: [[mã set, số]]}
function kcost(c,r,p){const m=r.m,s=mvStat(m),codes=(c.sets||[]).map(x=>x.code).filter(k=>+(m.bom||{})[k]>0);
  if(!p||!codes.length)return null;if(!r.cp&&!s.nhap&&!s.dat&&r.ex>1e-6)return null;
  const eff=effPrice(m,p),per=codes.map(k=>[k,+m.bom[k]*eff]),same=per.every(a=>Math.abs(a[1]-per[0][1])<1),q=+m.bom[codes[0]];
  let sub='';if(m.bom_mode==='cover'&&same)sub=vnd(Math.round(goodsOf(m,p)))+' ÷ '+fq(qtyOf(m,p)/q);
  else if(r.co>0&&Math.round(eff)!==Math.round(r.cp))sub='có sẵn tính 0đ';else if(same&&Math.abs(q-1)>1e-9)sub=fq(q)+' × '+vnd(Math.round(eff));
  return {same,per,v:per[0][1],sub,eff}}
function rStock(c){
  const M=mats(c),live=c.status!=='settled',kv=kvOn();
  const adds=live?`<button type="button" class="b b--do" ${cd('mat')}>${P(I.plus,16)}Thêm món</button>${kv?`<button type="button" class="b b--o" ${cd('grp')}>${P(I.plus,16)}Thêm nhóm</button>`:''}`:'';
  if(!M.length)return `<section class="cd"><h3>Chưa có món nào</h3><p class="s">Thêm từng món trong phần quà, chia theo nhóm như mứt, giỏ và hộp, giấy gói, dây và tem.</p>${live?`<div class="acts">${adds}</div>`:''}</section>`;
  const x=stock(c),p=planMua(c),G=kv?groups(c):[],view=S.kv==='kho'?'kho':'mua',wu=sum(x.wait,o=>o.qty),mut=M.filter(m=>m.kind==='mut'),hu=mut.length?sum(mut,m=>m.price)/mut.length:0;
  const only=p?p.sets.map(s=>[short(name(c,s.code)),x.max[s.code]]).filter(a=>a[1]<x.can):[];
  const rest=sum(x.rows,r=>r.rest),spent=sum(x.rows,r=>r.spent),leV=sum(chiLe(c),e=>e.amount),noexp=sum(x.rows,r=>r.noexp),chua=sum(chuaGhi(c),o=>o.v),nbuy=sum(x.rows,r=>mvStat(r.m).buys.length),due=sum(x.rows,r=>r.due),nord=sum(x.rows,r=>mvStat(r.m).ords.length),ndep=sum(x.rows,r=>mvStat(r.m).ords.filter(o=>+(o.deposit||0)>0).length),dep=sum(x.rows,r=>mvStat(r.m).dep),P0=p?sum(p.sets,s=>(s.target||0)+(s.gift||0)):0;
  const miss=r=>r.ex>1e-6&&!r.cp&&!mvStat(r.m).nhap,nmiss=x.rows.filter(miss).length,nlack=x.rows.filter(r=>r.lack>0).length;
  // Hũ mứt có sẵn trừ dần vào số hũ của các đợt, từ đợt đầu
  let jarCo=p?sum(mut,m=>Math.min(opn(m),qtyOf(m,p))):0;
  const jarsOf=(p&&p.waves||[]).map(w=>{const t=Math.min(w.jars||0,jarCo);jarCo-=t;return (w.jars||0)-t});
  const st0=stats(c);
  const wv=(w,i)=>{const q=waveState(c,w,st0.units),amt=(w.n===1&&p?sum(p.sets,s=>{const u=unit(c,s.code);return Math.max((s.target||0)+(s.gift||0),s.base||0)*(u.hang+u.baobi)}):0)+jarsOf[i]*hu;
    return `<div class="lr" style="flex-wrap:wrap"><span class="dt"><b>${w.n}</b></span><span class="grow" style="flex:1 1 170px"><b style="display:block;font-size:14px">Chốt ${dm(w.by)}, về ${dm(w.at)}</b><span class="xs">${esc(w.label||'')}</span></span><span style="text-align:right">${amt?`<b class="num" style="display:block">${tr(amt)}</b>`:''}${q==='khoa'?tag(`cần ${w.need} set, có ${st0.units}`,'warn'):q==='lo'?tag('không đủ điều kiện','neg'):q==='qua'?tag('đã qua hạn'):tag('được mua','pos')}</span></div>`};
  // Bấm tên món: mở hồ sơ món (đã mua mấy lần, bao nhiêu tiền, cost tính ra sao)
  const nm=m=>live?`<button type="button" class="lk" ${cd(kv?'item':'mat',m.id)} aria-label="${kv?'Mở hồ sơ':'Sửa'} ${esc(m.name)}">${esc(m.name)}</button>`:`<b>${esc(m.name)}</b>`;
  const plus=m=>live&&kv?`<button type="button" class="b b--o b--sm pl" ${cd('buy',m.id)} aria-label="Ghi lần mua ${esc(m.name)}">${P(I.plus,16)}</button>`:'';
  const U=m=>`<span class="u"> ${esc(unitOf(m))}</span>`,V=n=>`<span class="vf">${vnd(n)}</span><span class="vs">${tr(n)}</span>`,MU='<span class="mu">—</span>';
  const blocks=[...G.map(g=>({g,L:x.rows.filter(r=>r.m.group_id===g.id)})),{g:null,L:x.rows.filter(r=>!G.some(g=>g.id===r.m.group_id))}].filter(o=>o.g||o.L.length);
  const gname=o=>o.g?esc(o.g.name):'Chưa xếp nhóm',gbtn=o=>o.g&&live?`<button type="button" class="lk" ${cd('grp',o.g.id)} aria-label="Sửa nhóm ${gname(o)}"><b>${gname(o)}</b></button>`:`<b>${gname(o)}</b>`;
  const madd=o=>live?`<button type="button" class="b b--o b--sm" ${cd('matg',o.g?o.g.id:0)} aria-label="Thêm món vào ${gname(o)}">${P(I.plus,16)}Món vào nhóm</button>`:'';
  // Bảng Mua hàng (bản vẽ 21/12/2026): đã mua là tiền thật từ các lần mua, còn thiếu là dự kiến
  const cell=r=>{const m=r.m,s=mvStat(m),u=esc(unitOf(m)),lp=lastPrice(m),k=kcost(c,r,p),st=kst(r);
    const costV=!k?MU:k.same?`<b>${vnd(Math.round(k.v))}</b>${k.sub?`<small>${k.sub}</small>`:''}`:`<b>${ABBR(name(c,k.per[0][0]))} ${vnd(Math.round(k.per[0][1]))}</b>${k.per.slice(1).map(a=>`<small>${ABBR(name(c,a[0]))} ${vnd(Math.round(a[1]))}</small>`).join('')}`;
    return {s,u,lp,k,st,costV,
      need:`${fq(r.need)} ${u}${m.bom_mode==='cover'&&r.pt?`<small>cho ${r.pt} phần</small>`:''}`,
      co:r.co?fq(r.co):MU,
      bought:(s.nhap||s.dat?`${s.nhap?`<b>${fq(s.nhap)} ${u}</b><small>${V(r.rv)} · ${s.buys.length} lần</small>`:''}${s.dat?`${s.nhap?'<small class="kd">+ ':'<b class="kd">'}đặt ${fq(s.dat)} ${u}${s.nhap?'</small>':'</b>'}<small>cọc ${V(s.dep)}${r.due>=1?' · còn trả '+V(r.due):''}</small>`:''}${r.noexp?`<small class="neg">${r.noexp} lần chưa ghi chi</small>`:''}`:MU),
      lack:`<b>${r.lack?fq(r.lack)+' '+u:'0'}</b><small>${!r.lack?(s.dat?'đã đặt đủ':'đủ'):r.cp?'dự kiến '+V(r.buyv):'chưa tính tiền'}</small>${r.lack-r.ex>1e-6?`<small class="rn">làm tròn từ ${fq(r.ex)}</small>`:''}`,
      price:lp!=null?`${vnd(lp)}<small>mua gần nhất</small>`:+m.price?`${vnd(+m.price)}<small>dự kiến</small>`:tag('chưa có giá','warn')}};
  const kq=S.kq||'',kf=view==='mua'&&KSF.some(f=>f[0]===S.kf)?S.kf:'',act=!!(kq.trim()||kf);
  const hitR=r=>kqHit(kq,KQ(r.m.name))&&(!kf||kst(r)[2]===kf),dq=r=>` data-kq="${esc(KQ(r.m.name))}"${view==='mua'?` data-ks="${kst(r)[2]}"`:''}${hitR(r)?'':' hidden'}`;
  const rowM=(r,o)=>{const e=cell(r);return `<tr${dq(r,o)}><td>${nm(r.m)}<small>${esc(bomTxt(c,r.m))}</small>${tag(e.st[0],e.st[1])}</td><td>${e.need}</td><td>${e.co}</td><td>${e.bought}</td><td>${e.lack}</td><td>${e.price}</td><td>${e.costV}</td><td>${plus(r.m)}</td></tr>`};
  const cardM=(r,o)=>{const e=cell(r),u=e.u;
    const a=r.co?['Cần · có sẵn',`${fq(r.need)} · ${fq(r.co)}`]:['Cần',`${fq(r.need)} ${u}`];
    const b=e.s.nhap?['Đã mua',`${fq(e.s.nhap)} · ${tr(r.rv)}${e.s.dat?' · đặt '+fq(e.s.dat):''}`]:e.s.dat?['Đã đặt',`${fq(e.s.dat)} · cọc ${tr(e.s.dep)}`]:['Còn thiếu',r.lack?`${fq(r.lack)} ${u}`:'0'];
    const d=e.s.nhap||e.s.dat||r.ex<=1e-6?['Cost/phần',e.k?(e.k.same?vnd(Math.round(e.k.v)):e.k.per.map(x=>ABBR(name(c,x[0]))+' '+tr(Math.round(x[1]))).join(' · ')):'—']:['Dự kiến',r.cp?tr(r.rest):'chưa có giá'];
    return `<div class="kc"${dq(r,o)}><div class="kc__h"><div class="grow">${nm(r.m)}<small>${esc(bomTxt(c,r.m))}</small></div>${tag(e.st[0],e.st[1])}</div>
      <div class="kc__g">${[a,b,d].map(([l,v])=>`<span>${l}<b>${v}</b></span>`).join('')}</div>${live&&kv?`<button type="button" class="b b--o b--sm b--w" ${cd('buy',r.m.id)}>Ghi lần mua</button>`:''}</div>`};
  const HM=['Món','Cần cả mùa','Có sẵn','Đã mua','Còn thiếu','Giá','Cost mỗi phần',''];
  const grpM=o=>{const ms=sum(o.L,r=>r.spent),mr=sum(o.L,r=>r.rest),mi=o.L.filter(miss).length,vis=!act||o.L.some(r=>hitR(r,o));
    const sub=`${o.L.length} món · đã chi ${vnd(ms)}${mr?' · dự kiến còn '+vnd(mr):''}${mi?' · '+mi+' món chưa có giá':''}`;
    return `<section class="cd" data-kg${vis?'':' hidden'}><div class="hd hd--g"><h3>${gbtn(o)}</h3><span class="xs">${sub}</span>${madd(o)}</div>
      <div class="scroll kgt"><table class="tb tb--m"><thead><tr>${HM.map((h,i)=>`<th${i===HM.length-1?' aria-label="Ghi lần mua"':''}>${h}</th>`).join('')}</tr></thead><tbody>${o.L.map(r=>rowM(r,o)).join('')}</tbody>
        <tfoot><tr class="tot"><td>Cộng nhóm · ${o.L.length} món</td><td></td><td></td><td>${vnd(ms)}</td><td>${mr?vnd(mr):mi?'chưa có giá':'đủ'}</td><td></td><td></td><td></td></tr></tfoot></table></div>
      <div class="kcards">${o.L.map(r=>cardM(r,o)).join('')}</div></section>`};
  // Bảng Tồn kho: một bảng, dòng nhóm
  const rowK=(r,o)=>r.m.track?`<tr${dq(r,o)}><td>${nm(r.m)}<small>${r.left<-1e-6?'<b class="neg">thiếu '+fq(-r.left)+' '+esc(unitOf(r.m))+'</b>':r.lack?'còn phải mua '+fq(r.lack)+' '+esc(unitOf(r.m)):'đủ cả mùa'}${r.dat?' · đặt '+fq(r.dat)+' '+esc(unitOf(r.m))+', chờ về':''}</small></td><td>${esc(unitOf(r.m))}</td><td>${r.co?fq(r.co):''}</td><td>${r.inn?fq(r.inn):''}</td><td>${r.used?fq(r.used):''}</td><td>${r.hao?fq(r.hao):''}</td><td><b class="${r.left<-1e-6?'neg':''}">${fq(r.left)}</b>${U(r.m)}</td><td>${plus(r.m)}</td></tr>`
    :`<tr class="off"${dq(r,o)}><td>${nm(r.m)}<small>không theo dõi kho</small></td><td>${esc(unitOf(r.m))}</td><td>${r.co?fq(r.co):''}</td><td>${r.inn?fq(r.inn):''}</td><td></td><td></td><td></td><td>${plus(r.m)}</td></tr>`;
  const ghK=o=>`<tr class="gh" data-kgh${!act||o.L.some(r=>hitR(r,o))?'':' hidden'}><td colspan="8"><div class="gh__r"><span class="grow">${gbtn(o)} <span class="xs">${o.L.length} món</span></span></div></td></tr>`;
  const HK=['Món','Đơn vị','Có sẵn','Đã về','Đã dùng, giữ','Hao hụt','Còn lại',''];
  const khoT=`<section class="cd"><div class="hd"><h3>Tồn kho</h3><span class="xs">tự trừ theo đơn từ Đã xác nhận trở đi</span></div>
    <div class="scroll"><table class="tb tb--k tb--kho"><thead><tr>${HK.map((h,i)=>`<th${i===HK.length-1?' aria-label="Ghi lần mua"':''}>${h}</th>`).join('')}</tr></thead><tbody>${(G.length?blocks:[{g:null,L:x.rows,flat:true}]).map(o=>(o.flat?'':ghK(o))+o.L.map(r=>rowK(r,o)).join('')).join('')}</tbody></table></div>
    <p class="xs">Có sẵn: hàng còn từ trước. Đã về: cộng từ các lần mua. Đã dùng, giữ: tự tính, đơn từ Đã xác nhận trở đi × định mức, cộng set biếu. Hao hụt: ghi tay khi hỏng, mất. Còn lại = có sẵn + đã về − đã dùng − hao hụt.</p></section>`;
  const nhit=x.rows.filter(r=>hitR(r)).length;
  // Lọc theo trạng thái mua: một chip, bấm lại để bỏ; đếm theo cả chiến dịch
  const ksfRow=()=>{const n=k=>x.rows.filter(r=>kst(r)[2]===k).length;
    return `<div class="chips ksf" role="group" aria-label="Lọc theo trạng thái mua"><button type="button" class="chip" ${cd('kf')} data-v="" aria-pressed="${!kf}">Tất cả<i>${x.rows.length}</i></button>${KSF.filter(f=>n(f[0])||f[0]===kf).map(([k,t,col])=>`<button type="button" class="chip" ${cd('kf')} data-v="${k}" aria-pressed="${kf===k}"><span class="bv__dot" style="background:${col}"></span>${t}<i>${n(k)}</i></button>`).join('')}</div>`};
  const srch=`<div class="ksr" role="search"><label class="ksr__f">${P(IC.find,18)}<input class="in" type="search" data-ksearch value="${esc(kq)}" placeholder="Tìm món, VD giỏ tre" aria-label="Tìm món trong Hàng và kho" autocomplete="off" enterkeyhint="search"></label><span class="xs" data-kcount aria-live="polite">${act?nhit+' / '+x.rows.length+' món':''}</span></div>${view==='mua'?ksfRow():''}`;
  const segV=`<div class="seg seg--kv" role="group" aria-label="Cách xem" style="margin-left:auto">${[['mua','Mua hàng'],['kho','Tồn kho']].map(([k,t])=>`<button type="button" ${cd('kv')} data-v="${k}" aria-pressed="${view===k}">${t}</button>`).join('')}</div>`;
  const acts=live?`<div class="acts acts--kho"><button type="button" class="b b--do" ${cd('mat')}>${P(I.plus,16)}Thêm món</button>${kv?`<button type="button" class="b b--o" ${cd('buy')}>Ghi lần mua</button>`:`<button type="button" class="b b--o" ${cd('recv')}>Nhận hàng</button>`}${coOn()?`<button type="button" class="b b--o" ${cd('co')}>Đếm hàng có sẵn</button>`:''}<button type="button" class="b b--o" ${cd('loss')}>Ghi hao hụt, set biếu</button>${kv?`<button type="button" class="b b--g" ${cd('grp')}>${P(I.plus,16)}Thêm nhóm</button>`:''}${segV}</div>`:`<div class="acts">${segV}</div>`;
  const kx=act?' data-kx hidden':' data-kx';
  const tilesM=`<div class="k4"${kx}>${tile('Tiền hàng cả mùa',vnd(spent+rest+leV),'đã chi '+vnd(spent)+' + dự kiến còn '+vnd(rest)+(leV>=1?' + '+vnd(leV)+' chi chưa gắn món':''))}${tile('Đã chi thật',vnd(spent),(nbuy?nbuy+' lần mua':'chưa ghi lần mua nào')+(nord?dep?' · cọc '+tr(dep)+' cho '+(ndep<nord?ndep+' trên '+nord:nord)+' đơn đặt':' · '+nord+' đơn đặt chưa cọc':'')+(chua?' · <span class="neg" style="font-weight:700">'+vnd(chua)+' chưa ghi vào Chi phí</span>':noexp?' · '+noexp+' lần chưa ghi chi':nbuy||nord?' · đều đã ghi chi':''),noexp?'kim':'')}${tile('Dự kiến còn phải chi',vnd(rest),(due>=1?'còn trả '+tr(due)+' cho hàng đã đặt · ':'')+(p?nlack+' món chưa đủ cho '+P0+' phần'+(x.saved?', hàng có sẵn bớt '+tr(x.saved):''):'chưa có kế hoạch'))}${tile('Chưa có giá',nmiss+' món',nmiss?'cost mỗi phần còn thiếu phần này':'món nào cũng đã có giá',nmiss?'kim':'')}</div>`;
  const tilesK=`<div class="k4"${kx}>${tile('Gói thêm được ngay',x.can+' set',x.any?(x.stuck?'kẹt ở '+esc(x.stuck.toLowerCase()):'')+(only.length?', riêng '+only.map(a=>a[0]+' tối đa '+a[1]).join(', '):''):'chưa có hàng trong kho',x.any&&x.can<25?'kim':'')}${tile('Hàng còn trong kho',tr(x.value),'tính theo giá mua')}${tile('Đơn chờ gói',x.wait.length+' đơn',x.wait.length?wu+' set':'không có đơn chờ')}${tile('Đã mua thật',tr(spent),nbuy?nbuy+' lần mua':'chưa ghi lần mua nào')}</div>`;
  const read=`<div class="box box--be"${kx}><span class="xs"><b>Đọc bảng:</b> Đã mua là tiền thật, chỉ cộng từ các lần mua (nút + ở cuối dòng), gồm cả phát sinh như ship. Hàng đã đặt cọc mà chưa về thì không còn tính vào Còn thiếu, cọc là tiền đã chi. Còn thiếu là phần chưa mua, tính theo giá mua gần nhất, chưa mua thì theo giá dự kiến. Có sẵn là hàng còn từ trước, chỉ bớt số phải mua. ${live?'Bấm tên món để mở hồ sơ món.':''}</span></div>`;
  const none=`<section class="cd" data-knone${act&&!nhit?'':' hidden'}><p class="s" data-knt>${kNone(kq,kf)}</p></section>`;
  const body=(view==='mua'?tilesM+nsDai(c,kx)+read+(G.length?blocks:[{g:null,L:x.rows}]).map(grpM).join(''):tilesK+khoT)+none;
  // Hàng đã đặt cọc, chờ về: nhận hàng thì trả phần còn lại, ghi phát sinh
  const OR=D().stock_moves.filter(y=>y.campaign_id===c.id&&y.kind==='nhap'&&y.status==='dat').sort((a,b)=>a.on_date.localeCompare(b.on_date)||a.id-b.id);
  const ordCard=OR.length?card('Hàng đặt, chờ về',`${OR.length} đơn · cọc ${tr(sum(OR,y=>+(y.deposit||0)))}`,`<div class="lst">${OR.map(y=>{const mm=D().materials.find(z=>z.id===y.material_id),u=mm?esc(unitOf(mm)):'',dueY=y.amount!=null?Math.max(0,+y.amount-(+(y.deposit||0))):null;
      return `<div class="lr" style="flex-wrap:wrap"><button type="button" class="grow lk lk--b" style="flex:1 1 180px" ${cd('mv',y.id)}><b style="display:block;font-size:14px" class="ell">${esc(mm?mm.name:'Món đã xoá')} · ${fq(y.qty)} ${u}</b><span class="xs">đặt ${dm(y.on_date)} · cọc ${vnd(+(y.deposit||0))}${mvChua(y)?' <b class="neg">chưa ghi chi</b>':''}${dueY!=null?' · còn trả '+vnd(dueY):' · chưa chốt tổng tiền'}</span></button>${live?`<button type="button" class="b b--do b--sm" ${cd('recv1',y.id)}>Nhận hàng</button>`:''}</div>`}).join('')}</div>`):'';
  return `${acts}${srch}${body}
  <div class="g2"><div class="col">${recon(c,x)}${hist(c)}</div>
  <div class="col">${ordCard}${card('Đơn chờ gói',x.wait.length?`${wu} set · ${x.wait.length} đơn`:'',x.wait.length?`<div class="lst">${x.wait.slice(0,20).map(o=>`<div class="lr"><button type="button" class="grow lk lk--b" data-open="${o.id}"><b style="display:block;font-size:14px" class="ell">${esc(o.name)}</b><span class="xs">${esc(itemsOf(o).map(i=>short(i.name)+' × '+i.qty).join(', '))}</span></button>${live?`<button type="button" class="b b--o b--sm" ${cd('pack',o.id)}>Đã gói</button>`:''}</div>`).join('')}</div>`:'<p class="xs">Đơn chuyển sang Đã xác nhận sẽ hiện ở đây để gói.</p>')}
    ${p&&(p.waves||[]).length?card('Đợt mua',x.saved||jarsOf.some((j,i)=>j!==(p.waves[i].jars||0))?'đã trừ hàng có sẵn':'mở khi đủ điều kiện',`<div class="lst">${p.waves.map(wv).join('')}</div>`):''}</div></div>`;
}
// Đối soát tiền hàng: lần mua ở kho ↔ khoản chi Nhập hàng, Bao bì ở Chi phí
function recon(c,x){
  if(!kvOn())return '';
  const live=c.status!=='settled',E=D().expenses.filter(e=>e.campaign_id===c.id&&(e.cat==='nhap'||e.cat==='baobi')),AM2=new Set(D().materials.map(y=>y.id)),B=D().stock_moves.filter(m=>m.campaign_id===c.id&&m.kind==='nhap'&&AM2.has(m.material_id));
  const ids=new Set([...B.filter(m=>m.expense_id).map(m=>m.expense_id),...B.filter(m=>m.deposit_expense_id).map(m=>m.deposit_expense_id)]),free=E.filter(e=>!ids.has(e.id));
  // Chưa ghi chi: đã về mà phần trả lúc nhận chưa có khoản chi; đã cọc mà tiền cọc chưa có khoản chi
  const noexp=[...B.filter(m=>m.status!=='dat'&&!m.expense_id&&(m.amount==null||mvRest(m)>0)).map(m=>({m,k:'nhan'})),...B.filter(m=>+(m.deposit||0)>0&&!m.deposit_expense_id).map(m=>({m,k:'coc'}))];
  const off=[...ids].map(id=>{const e=D().expenses.find(y=>y.id===id),t=sum(B.filter(m=>m.expense_id===id),m=>mvRest(m)||0)+sum(B.filter(m=>m.deposit_expense_id===id),m=>+(m.deposit||0));return e&&Math.abs(e.amount-t)>=1?{e,t}:null}).filter(Boolean);
  const mm=id=>D().materials.find(y=>y.id===id),mn=id=>{const m=mm(id);return m?m.name:'Món đã xoá'},un=id=>{const m=mm(id);return m?unitOf(m):''};
  const pr=id=>{const m=mm(id);return m?curPrice(m):0},val=m=>mvPaid(m,pr(m.material_id)),nA=B.filter(m=>m.status!=='dat'&&m.amount==null).length,bought=sum(B,val),viaExp=bought-sum(noexp,o=>o.k==='coc'?+(o.m.deposit||0):o.m.amount!=null?mvRest(o.m):+o.m.qty*pr(o.m.material_id)),all=sum(E,e=>e.amount),freeAmt=sum(free,e=>e.amount),rest=sum(x.rows,r=>r.rest),plan=sum(x.rows,r=>r.spent+r.rest),ok=!noexp.length&&!free.length&&!off.length;
  const cg=chuaGhi(c);
  const line=(t,v,sub)=>`<div class="lr" style="min-height:48px"><span class="grow"><b style="font-size:14px">${t}</b>${sub?`<span class="xs" style="display:block">${sub}</span>`:''}</span><b class="num">${tr(v)}</b></div>`;
  const it=(t,sub,btn)=>`<div class="lr" style="min-height:48px"><span class="grow"><b class="ell" style="display:block;font-size:14px">${t}</b><span class="xs">${sub}</span></span>${btn}</div>`;
  return card('Đối soát tiền hàng',ok?'khớp':'cần xem',`<div class="lst">${line('Tiền hàng cả mùa',plan,'đã mua cộng phần còn phải mua')}${line('Đã chi, ghi ở kho',bought,B.length+' lần mua, đơn đặt'+(nA?', '+nA+' lần chưa nhập tiền (tính theo giá mua gần nhất)':'')+(bought-viaExp>=1?', '+tr(bought-viaExp)+' chưa có khoản chi':''))}${line('Chi Nhập hàng, Bao bì ở Chi phí',all,!E.length?'chưa có khoản nào':free.length?tr(freeAmt)+' chưa gắn với món':'đều đã gắn với món')}${line('Còn phải chi',rest,'còn trả cho hàng đã đặt, cộng phần còn thiếu × giá mua gần nhất (chưa mua thì giá dự kiến)')}</div>
    ${ok?al({k:'la',i:I.check,t:B.length?'Kho và Chi phí khớp nhau':'Chưa có lần mua nào',s:B.length?'Mọi lần mua có khoản chi, mọi khoản chi nhập hàng đã gắn món.':'Mua ở đây và chọn Ghi vào Chi phí thì khoản chi tự tạo, hai bên luôn khớp.'}):''}
    ${noexp.length?`<div class="fl"><span>Chưa ghi chi</span><div class="lst">${noexp.slice(0,8).map(({m,k})=>it(esc(mn(m.material_id))+' · '+fq(m.qty)+' '+esc(un(m.material_id)),(k==='coc'?'tiền cọc '+vnd(+m.deposit)+' · ':'đã về · ')+dm(m.on_date)+(k==='coc'?'':m.amount!=null?' · '+vnd(mvRest(m)):' · chưa nhập tiền'),live?`<button type="button" class="b b--o b--sm" ${cd('mv',m.id)}>Ghi chi</button>`:'')).join('')}</div>${live&&cg.length>1?`<button type="button" class="b b--do" ${cd('ghichi')}>Ghi cả ${cg.length} khoản, ${vnd(sum(cg,o=>o.v))}</button>`:''}</div>`:''}
    ${free.length?`<div class="fl"><span>Khoản chi chưa gắn món</span><div class="lst">${free.slice(0,8).map(e=>it(esc(e.name),dm(e.spent_on)+' · '+vnd(e.amount)+(e.paid?'':' · chưa trả'),live?`<button type="button" class="b b--o b--sm" ${cd('exlink',e.id)}>Gắn món</button>`:'')).join('')}</div></div>`:''}
    ${off.length?`<div class="fl"><span>Số tiền lệch</span><div class="lst">${off.slice(0,8).map(o=>it(esc(o.e.name),'khoản chi '+vnd(o.e.amount)+', kho ghi '+vnd(o.t),`<button type="button" class="b b--o b--sm" data-exp="${o.e.id}">Mở</button>`)).join('')}</div></div>`:''}
    <p class="xs">Chi quảng cáo, vận chuyển và khoản khác vẫn ghi ở Chi phí, không liên quan tới kho.</p>`);
}
function hist(c){
  const L=D().stock_moves.filter(m=>m.campaign_id===c.id).slice(0,15);if(!L.length)return '';
  const live=c.status!=='settled',KT={nhap:['Mua','pos'],hao:['Hao hụt','neg'],bieu:['Set biếu','warn']};
  return card('Nhật ký kho','mới nhất trước',`<div class="lst">${L.map(m=>{const x=D().materials.find(y=>y.id===m.material_id),e=m.expense_id?D().expenses.find(y=>y.id===m.expense_id):null,am=m.amount==null?null:+m.amount;
    const dat=m.kind==='nhap'&&m.status==='dat',dp=+(m.deposit||0),de=m.deposit_expense_id?D().expenses.find(y=>y.id===m.deposit_expense_id):null;
    const ex=m.kind!=='nhap'?'':dat?(dp?' · cọc '+vnd(dp)+(de?', đã ghi chi':', chưa ghi chi'):' · chưa cọc'):e?' · đã ghi chi'+(e.paid?'':', chưa trả'):am===0?' · không mất tiền':mvRest(m)===0?' · đã trả hết qua cọc':' · chưa ghi chi';
    const tg=dat?['Đặt cọc','warn']:KT[m.kind],amt=dat?(am!=null?' · tổng '+vnd(am):''):am!=null?' · '+vnd(am+(+(m.extra||0)))+(+m.extra?' gồm phát sinh':''):'';
    return `<button type="button" class="lr"${live?' '+cd('mv',m.id):' disabled'} style="min-height:52px"><span class="grow"><b class="ell" style="display:block;font-size:14px">${esc(x?x.name:'Món đã xoá')} · ${fq(m.qty)} ${esc(x?unitOf(x):'')}</b><span class="xs">${dat?'đặt ':''}${dm(m.on_date)}${amt}${ex}${m.note?' · '+esc(m.note):''}</span></span>${tag(tg[0],tg[1])}</button>`}).join('')}</div>`);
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
    <div class="bv__m">${x.due?`<span class="bv__d${late?' is-late':soon?' is-soon':''}">${P(IC.clock,14)}${dm(x.due)}${late?' · quá hạn':''}</span>`:''}${x.assignee?`<span class="bv__p" title="Người thực hiện">${P(IC.user,14)}${esc(x.assignee)}</span>`:''}${x.note?`<span title="Có ghi chú">${P(IC.lines,14)}</span>`:''}${gvMark(x)}<span class="bv__a">${esc(x.area||'')}</span></div></article>`;
}
function rTasks(c){
  const A=D().tasks.filter(t=>t.campaign_id===c.id),t=today(),done=A.filter(x=>stOf(x)==='done'),open=A.filter(x=>stOf(x)!=='done'),p=plan(c),ars=AREAS.filter(a=>A.some(x=>x.area===a));
  if(S.tf&&!ars.includes(S.tf))S.tf='';
  const L=S.tf?A.filter(x=>x.area===S.tf):A,late=open.filter(x=>x.due&&x.due<t).length,nx=open.filter(x=>x.due&&x.due>=t).sort((a,b)=>a.due.localeCompare(b.due))[0];
  const keys=p?[[p.start,'mở bán'],...(p.waves||[]).map(w=>[w.by,'chốt đợt '+w.n]),[p.provCut,'hạn đi tỉnh'],[p.cityCut||p.end,'hạn nội thành']].filter(a=>a[0]).sort((a,b)=>a[0].localeCompare(b[0])):[];
  const col=([k,n])=>{const X=inCol(L,k);return `<section class="bv__col" data-col="${k}" aria-label="${n}"><div class="bv__h"><h3>${n}</h3><span class="bv__q">${X.length}</span></div>
    <div class="bv__list">${X.map(x=>taskCard(x,t)).join('')}${X.length?'':`<p class="bv__e">${k==='todo'?'Chưa có việc':'Kéo thẻ vào đây'}</p>`}</div>
    ${S.add===k?`<form class="bv__f" data-addform="${k}"><textarea class="in" rows="2" maxlength="120" placeholder="Nhập tên việc" aria-label="Tên việc mới"></textarea>${k==='done'?'':`<label class="bv__fd"><span>Hạn</span><input class="in" type="date" value="${esc(S.addd==null?t:S.addd)}"></label>`}<div class="acts"><button type="submit" class="b b--do b--sm">Thêm thẻ</button><button type="button" class="b b--g b--sm" ${cd('addx')}>Đóng</button></div></form>`:`<button type="button" class="bv__add" ${cd('add',k)}>${P(I.plus,16)}Thêm thẻ</button>`}</section>`};
  return `<section class="cd"><div class="hd"><div><h3>${A.length?`${done.length} trên ${A.length} việc đã xong`:'Chưa có việc'}</h3>${late||nx?`<p class="s">${late?`<b class="neg">${late} việc quá hạn.</b> `:''}${nx?`Sắp tới: ${esc(nx.name)}, hạn ${dm(nx.due)}`:''}</p>`:''}</div><button type="button" class="b b--do b--sm" ${cd('task')}>${P(I.plus,16)}Thêm việc</button></div>${A.length?tbar(done.length/A.length*100,'var(--la)'):''}${keys.length?`<div class="leg" style="gap:6px 20px">${keys.map(a=>`<span><b class="num">${dm(a[0])}</b> ${a[1]}</span>`).join('')}</div>`:''}${gvBar('viec')}</section>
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
  const c=K.camp(),x=f.querySelector('textarea'),nm=x.value.trim().replace(/\s+/g,' '),k=f.dataset.addform,dd=f.querySelector('input[type=date]');if(!c)return;if(nm.length<2)return x.focus();
  x.value='';x.disabled=true;if(dd)S.addd=dd.value;
  try{await save('task',null,{campaign_id:c.id,name:nm,status:k,area:S.tf||'',due:dd?dd.value:''});addFocus()}catch(e){x.disabled=false;x.value=nm;toast(errText(e))}
}

/* ---------------- hộp nhập ---------------- */
const KIND2=[['mut','Hũ mứt'],['hang','Hàng hoá'],['baobi','Bao bì, thiệp']];
// Cách tính cost mỗi phần của một món, nói ra bằng chữ (hồ sơ món)
function costTxt(c,r,p){const m=r.m,s=mvStat(m),u=esc(unitOf(m)),k=kcost(c,r,p);
  if(!p)return {v:'—',t:'Chưa có kế hoạch nên chưa tính được.'};
  if(!k)return {v:'—',t:'Chưa có giá. Nhập giá dự kiến ở Sửa món, hoặc ghi lần mua để có giá thật.'};
  const g=goodsOf(m,p),qt=qtyOf(m,p),restQ=Math.max(0,qt-r.co-s.nhap-s.dat+s.hao),lp=lastPrice(m),paid=s.amt+s.noamt*r.cp,dv=s.datv+s.datno*r.cp,parts=[];
  if(paid>0)parts.push('đã mua '+vnd(Math.round(paid)));
  if(s.dat>0)parts.push('đã đặt '+fq(s.dat)+' '+u+' '+vnd(Math.round(dv))+(s.datno?' tạm tính':'')+', cọc '+vnd(s.dep));
  if(restQ>1e-6&&r.cp>0)parts.push('còn thiếu '+fq(restQ)+' '+u+' × '+vnd(r.cp)+' '+(lp!=null?'giá mua gần nhất':'giá dự kiến'));
  const coT=r.co>0?' Có sẵn '+fq(Math.min(r.co,qt))+' '+u+' tính 0đ.':'';
  const gT=parts.length===1&&paid>0&&!r.co?'Tiền '+parts[0]:'Tiền hàng cả mùa '+vnd(Math.round(g))+(parts.length>1?' ('+parts.join(' + ')+')':parts.length?' ('+parts[0]+')':'');
  if(m.bom_mode==='cover'&&k.same){const S=qt/+m.bom[k.per[0][0]];
    return {v:vnd(Math.round(k.v)),t:`${gT} ÷ ${fq(S)} phần.${coT}${restQ<=1e-6&&(s.nhap||s.dat)?' Không còn phần thiếu nên không cộng tiền dự kiến.':''}${k.per.length>1?' Các set cùng '+vnd(Math.round(k.v))+'.':''}`}}
  const q0=+m.bom[k.per[0][0]],sameQ=k.per.every(([kk])=>Math.abs(+m.bom[kk]-q0)<1e-9);
  const each=sameQ?`Mỗi phần dùng ${fq(q0)} ${u}${k.per.length>1?', các set như nhau':''}.`:k.per.map(([kk,v])=>`${esc(short(name(c,kk)))}: ${fq(+m.bom[kk])} ${u} × ${vnd(Math.round(k.eff))} = ${vnd(Math.round(v))}`).join('; ')+'.';
  return {v:k.same?vnd(Math.round(k.v)):k.per.map(([kk,v])=>ABBR(name(c,kk))+' '+vnd(Math.round(v))).join(' · '),
    t:`Mỗi ${u} tính ${vnd(Math.round(k.eff))}: ${gT.charAt(0).toLowerCase()+gT.slice(1)} ÷ ${fq(qt)} ${u}.${coT} ${each}`}}
// Hồ sơ món (bản vẽ 21/12/2026): cần, có sẵn, đã mua, còn thiếu, cost tính ra sao, các lần mua, giá
function itemSheet(c,id){
  const m=D().materials.find(x=>x.id===id);if(!m)return;
  const x=stock(c),r=x.rows.find(y=>y.m.id===id);if(!r)return matSheet(c,id);
  const p=planMua(c),s=mvStat(m),u=esc(unitOf(m)),lp=lastPrice(m),g=(D().groups||[]).find(y=>y.id===m.group_id),live=c.status!=='settled',st=kst(r),ct=costTxt(c,r,p);
  const B=[...s.ords,...s.buys].sort((a,b)=>(a.status==='dat')===(b.status==='dat')?b.on_date.localeCompare(a.on_date)||b.id-a.id:a.status==='dat'?-1:1),O=s.ords.slice().sort((a,b)=>a.on_date.localeCompare(b.on_date)||a.id-b.id);
  const k1=(c.sets||[]).find(z=>+(m.bom||{})[z.code]>0),N=m.bom_mode==='cover'&&k1?fq(nN(1/+m.bom[k1.code])):'';
  const stat=(l,v,sub)=>`<div class="ist"><span>${l}</span><b>${v}</b><small>${sub}</small></div>`;
  const exT=e=>{if(e.status==='dat'){const de=e.deposit_expense_id?D().expenses.find(y=>y.id===e.deposit_expense_id):null;return `${tag('chờ hàng về','warn')}${live?`<button type="button" class="b b--do b--sm" ${cd('recv1',e.id)} style="margin-left:6px">Nhận hàng</button>`:''}${+e.deposit?`<small style="display:block"${de?'':' class="neg"'}>cọc ${de?'đã ghi chi':'chưa ghi chi'}</small>`:''}`}
    const xe=e.expense_id?D().expenses.find(y=>y.id===e.expense_id):null;return xe?tag(xe.paid?'đã ghi chi':'ghi chi, chưa trả',xe.paid?'pos':'warn'):e.amount!=null&&+e.amount===0?tag('không mất tiền'):mvRest(e)===0?tag('trả hết qua cọc','pos'):tag('không ghi chi','warn')};
  const amtT=e=>e.status==='dat'?`<b>cọc ${vnd(+(e.deposit||0))}</b><small style="display:block">${e.amount!=null?'tổng '+vnd(+e.amount):'chưa chốt tổng'}</small>`
    :e.amount!=null?`<b>${vnd(+e.amount+(+(e.extra||0)))}</b>${+e.extra||+e.deposit?`<small style="display:block">${[+e.deposit?'gồm cọc '+vnd(+e.deposit):'',+e.extra?'phát sinh '+vnd(+e.extra):''].filter(Boolean).join(', ')}</small>`:''}`:'<b>chưa nhập tiền</b>';
  const buys=B.length?`<div class="scroll"><table class="tb"><thead><tr><th>Ngày</th><th>Số lượng</th><th>Số tiền</th><th>Ghi chi</th></tr></thead><tbody>${B.map(e=>`<tr><td>${live?`<button type="button" class="lk" ${cd('mv',e.id)} aria-label="Sửa ${e.status==='dat'?'đơn đặt':'lần mua'} ngày ${fd(e.on_date)}">${e.status==='dat'?'đặt ':''}${fd(e.on_date)}</button>`:fd(e.on_date)}</td><td>${fq(e.qty)} ${u}</td><td>${amtT(e)}</td><td>${exT(e)}</td></tr>`).join('')}</tbody>
    <tfoot><tr class="tot"><td>Đã chi</td><td>${fq(s.nhap)} ${u}${s.dat?' + đặt '+fq(s.dat):''}</td><td>${vnd(Math.round(r.spent))}</td><td>${r.due>=1?'còn trả '+vnd(Math.round(r.due)):''}</td></tr></tfoot></table></div>`:'<p class="xs">Chưa ghi lần mua nào. Phần còn thiếu đang tính theo giá dự kiến.</p>';
  openSheet({key:'item-'+id,title:esc(m.name),sub:(g?esc(g.name)+' · ':'')+esc(bomTxt(c,m)),
    body:`<div class="acts" style="align-items:center">${tag(st[0],st[1])}<span class="xs">kế hoạch ${r.pt} phần</span></div>
      <div class="ist4">${stat('Cần cả mùa',`${fq(r.need)} ${u}`,N?`${r.pt} ÷ ${N} phần`:`cho ${r.pt} phần`)}${stat('Có sẵn',fq(r.co),'từ trước')}${stat('Đã mua',s.nhap?`${fq(s.nhap)} ${u}`:'0',(s.nhap?vnd(Math.round(r.rv)):s.dat?'chưa về':'chưa mua')+(s.dat?' · đặt '+fq(s.dat)+', cọc '+tr(s.dep):''))}${stat('Còn thiếu',r.lack?`${fq(r.lack)} ${u}`:'0',!r.lack?(s.dat?'đã đặt đủ':'đủ'):r.cp?'dự kiến '+tr(r.buyv):'chưa có giá')}</div>
      <div class="icost"><div class="icost__h"><b>Cost mỗi phần</b><b>${ct.v}</b></div><span style="font-size:13.5px;line-height:1.5;color:var(--muc2)">${ct.t}</span></div>
      <div class="fl"><span>Các lần mua, đơn đặt</span>${buys}${B.length&&live?'<span class="xs">Bấm ngày để sửa hoặc xoá. Đơn đặt cọc thì bấm Nhận hàng khi hàng về.</span>':''}</div>
      <div class="fl"><span>Giá</span><div><div class="ipr"><span>Giá mua gần nhất</span><b>${lp!=null?vnd(lp)+' / '+u:'chưa mua'}</b></div><div class="ipr"><span>Giá dự kiến<small>chỉ dùng cho phần chưa mua</small></span><b>${+m.price?vnd(+m.price)+' / '+u:'chưa có'}</b></div></div></div>
      ${m.track?`<p class="xs">Trong kho còn ${fq(r.left)} ${u} · đã dùng, giữ ${fq(r.used)} · hao hụt ${fq(r.hao)}.</p>`:'<p class="xs">Món này không theo dõi tồn kho.</p>'}`,
    foot:live?`${O.length?`<button type="button" class="b b--do b--w" data-recv="${O[0].id}">Nhận hàng · ${fq(O[0].qty)} ${u} đặt ${dm(O[0].on_date)}</button><button type="button" class="b b--o b--w" data-buy>${P(I.plus,16)}Ghi lần mua, đặt cọc</button>`:`<button type="button" class="b b--do b--w" data-buy>${P(I.plus,16)}Ghi lần mua</button>`}<div class="two two--ft"><button type="button" class="b b--o b--w" data-edit>Sửa món, định mức</button><button type="button" class="b b--o b--w" data-co>Đếm hàng có sẵn</button></div>`:'',
    bind(el){el.addEventListener('click',ev=>{const back=()=>itemSheet(c,id),rv=ev.target.closest('[data-recv]');
      if(rv)return recvOne(c,+rv.dataset.recv,{after:back});
      if(ev.target.closest('[data-buy]'))return buySheet(c,[id],{after:back});
      if(ev.target.closest('[data-edit]'))return matSheet(c,id,null,{after:back});
      if(ev.target.closest('[data-co]'))return coSheet(c,[id],back)})}});
}
// Thêm món (3 bước, hỏi Món này đã mua chưa?) và Sửa món (giá dự kiến, định mức)
function matSheet(c,id,tpl,o){
  o=o||{};
  // tpl có id: Thêm món cùng định mức (tách món gộp); tpl chỉ có group_id: thêm món vào nhóm đó
  const kv=kvOn(),G=kv?groups(c):[],dup=tpl&&tpl.id,nk=!id&&kv;
  const m=id?D().materials.find(x=>x.id===id):dup?{name:'',kind:tpl.kind,price:null,price_state:'tam',bom:Object.assign({},tpl.bom),track:!!tpl.track,opening:0,unit:tpl.unit,bom_mode:tpl.bom_mode,group_id:tpl.group_id}
    :{name:'',kind:'hang',price:null,price_state:'tam',bom:{},track:true,opening:0,unit:'cái',bom_mode:'qty',group_id:tpl&&tpl.group_id||null};
  if(!m)return;
  const moves=id?D().stock_moves.filter(x=>x.material_id===id).length:0,mode=m.bom_mode==='cover'?'cover':'qty',u0=unitOf(m),s0=id?mvStat(m):MV0,lp0=id?lastPrice(m):null;
  // Hiện định mức đủ chữ số để đổi qua lại hai cách nhập không bị lệch (VD 1/160 = 0,00625)
  const f6=n=>(Math.round(nN(n)*1e6)/1e6).toLocaleString('vi-VN',{maximumFractionDigits:6});
  // 1 đơn vị gói được N phần: một số N chung cho các set đã chọn
  const B=m.bom||{},SS=c.sets||[],on0=SS.filter(x=>+B[x.code]>0),qv=code=>{const q=+B[code]||0;return q?f6(q):''};
  const n0=mode==='cover'&&on0.length?f6(1/+B[on0[0].code]):'',mixed=mode==='cover'&&on0.some(x=>Math.abs(+B[x.code]-+B[on0[0].code])>1e-9);
  const lab=u=>esc(u)+' mỗi phần',stp=(n,t)=>nk?`<h3 class="kstp"><i>${n}</i>${t}</h3>`:'';
  const OPT=[['chua','Chưa mua','Nhập giá dự kiến để tính trước'],['da','Đã mua','Nhập số lượng và số tiền thật'],['co','Có sẵn từ trước','Hàng còn lại, đã trả tiền mùa trước']];
  const priceEdit=kv?`<label class="fl"><span>Giá dự kiến <small><span data-un>mỗi ${esc(u0)}</span>, chỉ dùng cho phần chưa mua</small></span>${moneyIn('price',m.price,'VD 25k')}</label>
      ${id?`<div class="box box--be"><span class="xs">${s0.buys.length?`<b>Đã mua ${fq(s0.nhap)} ${esc(u0)} qua ${s0.buys.length} lần, tổng ${vnd(Math.round(s0.amt+s0.noamt*curPrice(m)))}.</b> Phần còn thiếu tính theo giá mua gần nhất ${vnd(lp0)}. Ghi lần mua ở hồ sơ món.`:'<b>Chưa ghi lần mua nào.</b> Phần còn thiếu tính theo giá dự kiến này. Mua rồi thì bấm Ghi lần mua ở hồ sơ món.'}</span></div>`:''}`
    :`<div class="two"><label class="fl"><span>Đơn giá</span>${moneyIn('price',m.price,'VD 25k')}</label><div class="fl"><span>Giá này</span>${seg('st',m.price_state,[['tam','Tạm tính'],['chot','Đã chốt']])}</div></div>`;
  const step3=nk?`${stp(3,'Món này đã mua chưa?')}<div class="opt3" data-opts>${OPT.map(([k,t,d])=>`<button type="button" class="opt" data-st="${k}" aria-pressed="${k==='chua'}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
      <div data-stf="chua"><label class="fl"><span>Giá dự kiến <small><span data-un>mỗi ${esc(u0)}</span>, chỉ để tính trước, chưa phải tiền đã mua</small></span>${moneyIn('price',null,'VD 25k')}</label></div>
      <div data-stf="da" hidden style="display:grid;gap:12px"><div class="two two--st"><label class="fl"><span>Đã mua bao nhiêu <small data-u2>${esc(u0)}</small></span><input class="in" name="bq" inputmode="decimal" placeholder="0" autocomplete="off"></label><label class="fl"><span>Số tiền đã trả</span>${moneyIn('ba',null,'VD 200k')}</label></div>
        <div class="fl"><span>Khoản chi</span>${seg('bx','paid',[['paid','Ghi chi, đã trả'],['unpaid','Ghi chi, chưa trả'],['none','Không ghi chi']])}</div></div>
      <div data-stf="co" hidden><div class="two"><label class="fl"><span>Đang có bao nhiêu <small data-u3>${esc(u0)}</small></span><input class="in" name="opening" inputmode="decimal" placeholder="0" autocomplete="off"></label><label class="fl"><span>Giá dự kiến nếu mua thêm</span>${moneyIn('price2',null,'VD 25k')}</label></div></div>`
    :priceEdit+(!kv&&coOn()?`<label class="fl"><span>Hàng có sẵn <small>còn từ trước, không phải mua, tính giá 0</small></span><input class="in" name="opening" inputmode="decimal" value="${opn(m)?fq(opn(m)):''}" placeholder="0"></label>`:'');
  openSheet({key:'mat-'+(id||'new'),title:id?'Sửa món':'Thêm món',sub:dup?'Cùng định mức với '+esc(tpl.name)+'. Đặt tên và giá riêng.':nk?esc(c.name)+' · 3 bước, lưu một lần':esc(c.name),
    body:`${stp(1,'Món gì')}<label class="fl"><span>Tên món</span><input class="in" name="name" value="${esc(m.name)}" placeholder="VD Dây kraft" autocomplete="off" maxlength="60" data-autofocus></label>
      ${kv?`<label class="fl"><span>Nhóm</span><select class="in" name="g"><option value="">Chưa xếp nhóm</option>${G.map(g=>`<option value="${g.id}"${g.id===m.group_id?' selected':''}>${esc(g.name)}</option>`).join('')}</select></label>
      <div class="fl"><span>Đơn vị <small>đơn vị mua và đếm</small></span><div class="chips" data-units>${UNITS.map(x=>`<button type="button" class="chip" data-u="${x}" aria-pressed="${u0===x}">${x}</button>`).join('')}</div><input class="in" name="unit" value="${esc(u0)}" maxlength="16" placeholder="Hoặc gõ đơn vị khác, VD bó" autocomplete="off" aria-label="Đơn vị"></div>`:''}
      <div class="fl"><span>Loại hàng</span>${seg('kind',m.kind,KIND2)}<span class="xs">Hũ mứt mua theo đợt bán, dùng giá hũ ở Kế hoạch. Khi ghi chi: Hũ mứt và Hàng hoá vào Nhập hàng, Bao bì, thiệp vào Bao bì, thiệp.</span></div>
      ${stp(2,'Mỗi phần dùng bao nhiêu')}
      <div class="fl"><span>Định mức</span>${kv?seg('bm',mode,[['qty','Đếm từng cái mỗi phần'],['cover','1 đơn vị gói nhiều phần']]):''}
        <div class="fl" data-bmq${mode==='cover'?' hidden':''}><div class="two">${SS.map(x=>`<label class="fl"><span>${esc(x.name)} <small data-lab>${kv?lab(u0):'số lượng mỗi phần'}</small></span><input class="in" name="q_${esc(x.code)}" inputmode="decimal" value="${mode==='qty'?qv(x.code):''}" placeholder="0"></label>`).join('')}</div>${kv?'<span class="xs">Món đếm từng cái như hũ, hộp, giỏ, tem: nhập số lượng mỗi phần của từng set. Set không dùng thì để trống.</span>':''}</div>
        ${kv?`<div class="fl" data-bmc${mode==='cover'?'':' hidden'}>
          <label class="fl"><span><span>1 <span data-u1>${esc(u0)}</span> gói được</span> <small>số phần, tính chung các set đã chọn</small></span><input class="in" name="cov" inputmode="decimal" value="${n0}" placeholder="VD 160"></label>
          <div class="fl"><span>Dùng cho</span><div class="chips" data-for>${SS.map(x=>`<button type="button" class="chip" data-s="${esc(x.code)}" aria-pressed="${on0.length&&mode==='cover'?+B[x.code]>0:true}">${esc(x.name)}</button>`).join('')}</div></div>
          ${mixed?'<span class="xs neg">Trước đây mỗi set đặt một số khác nhau. Lưu sẽ dùng chung số này cho các set đã chọn.</span>':''}
          <span class="xs">Món mua theo cuộn, kg, gói. VD 1 cuộn dây gói được 160 phần, dùng chung cho các set, thì mỗi phần dùng 1/160 cuộn. Thiếu thì mua thêm: số phần giữ nguyên, giá cost tính lại theo tiền thật.</span>
        </div>`:''}</div>
      <label class="ck"><input type="checkbox" name="track"${m.track?' checked':''}>Theo dõi tồn kho món này (tự trừ theo đơn)</label>
      ${step3}
      ${kv?'<div class="box box--be"><span class="cap">Sau khi lưu</span><span class="xs" data-pv></span></div>':''}`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu món</button>${id?'<button type="button" class="b b--g b--w" data-del>Xoá món</button>':''}`,
    bind(el){bindMoney(el);
      const ui=el.querySelector('[name=unit]'),uv=()=>ui?(ui.value.trim()||'cái'):u0,md=()=>kv?segVal(el,'bm'):'qty',QS=[...el.querySelectorAll('[name^="q_"]')];
      const ci=el.querySelector('[name=cov]'),fc=el.querySelector('[data-for]'),onS=()=>fc?[...fc.querySelectorAll('[data-s]')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.s):[];
      const op=el.querySelector('[data-opts]'),stv=()=>{const b=op&&op.querySelector('[aria-pressed="true"]');return b?b.dataset.st:'edit'};
      const val=n=>{const i=el.querySelector(`[name="${n}"]`);return i?i.value:''};
      // Định mức mỗi set theo ô đang nhập: số lượng mỗi phần, hoặc 1/N cho các set đã chọn
      const perOf=()=>{const per={};if(md()==='cover'){const n=pq(ci.value);onS().forEach(k=>per[k]=n>0?1/n:0)}else QS.forEach(i=>{const v=pq(i.value);per[i.name.slice(2)]=v>0?v:0});return per};
      const relab=()=>{const u=uv();el.querySelectorAll('[data-lab]').forEach(x=>x.innerHTML=lab(u));el.querySelectorAll('[data-un]').forEach(x=>x.textContent='mỗi '+u);['[data-u1]','[data-u2]','[data-u3]'].forEach(q=>{const t=el.querySelector(q);if(t)t.textContent=u});pv()};
      // Xem trước: cả mùa cần bao nhiêu, còn mua bao nhiêu, mỗi phần tốn bao nhiêu (cùng cách tính với Giá cost)
      const pv=()=>{const box=el.querySelector('[data-pv]');if(!box)return;const p=planMua(c),u=uv(),cov=md()==='cover',per=perOf(),stt=nk?stv():'edit';
        let co=opn(m),nh=s0.nhap,am=s0.amt,noa=s0.noamt,hao=s0.hao,pr=lp0!=null?lp0:(money(val('price'))||0),lead='',tail='';
        if(!kv){co=pq(val('opening'))||0;pr=money(val('price'))||0}
        if(stt==='chua'){co=0;nh=0;am=0;noa=0;hao=0;pr=money(val('price'))||0;lead='Thêm món, chưa có lần mua nào. '}
        else if(stt==='da'){const q=pq(val('bq')),a=money(val('ba')),bx=segVal(el,'bx');co=0;hao=0;noa=0;nh=q>0?q:0;am=a>0?a:0;pr=q>0&&a>0?a/q:0;
          lead=q>0?`Thêm món và 1 lần mua: ${fq(q)} ${u}${a>0?', '+vnd(a):''}. `:'Nhập số lượng và số tiền đã trả. ';
          tail=q>0?(bx==='none'?' Không tạo khoản chi.':a>0?` Chi phí thêm khoản "Mua ${el.querySelector('[name=name]').value.trim()||'món'} · ${fq(q)} ${u}" ${vnd(a)}, ${bx==='paid'?'đã trả':'chưa trả'}.`:''):''}
        else if(stt==='co'){co=pq(val('opening'))||0;nh=0;am=0;noa=0;hao=0;pr=money(val('price2'))||0;lead=co>0?`Thêm món, có sẵn ${fq(co)} ${u}. Không tạo lần mua, không tạo khoản chi. `:'Nhập số đang có. '}
        if(!p){box.textContent=lead+'Chưa có kế hoạch nên chưa tính được số cần mua.'+tail;return}
        const need=sum(p.sets,x=>((x.target||0)+(x.gift||0))*(per[x.code]||0)),st=MEAS.includes(u.toLowerCase())?0.1:1,ex=Math.max(0,need-co-nh+hao),lack=up(ex,st);
        const kd=segVal(el,'kind'),qt=sum(p.sets,x=>{const mk=(x.target||0)+(x.gift||0);return (kd==='mut'?mk:Math.max(mk,x.base||0))*(per[x.code]||0)});
        const gd=am+noa*pr+Math.max(0,qt-co-nh+hao)*pr,ef=qt>0?gd/qt:pr,on=SS.filter(x=>per[x.code]>0),pt=sum(p.sets.filter(x=>per[x.code]>0),x=>(x.target||0)+(x.gift||0));
        let each='';
        if(on.length&&(pr||am)){const q1=per[on[0].code];
          each=cov?` Mỗi phần tốn ${vnd(Math.round(ef*q1))}: ${Math.abs(gd-qt*pr)>=1||am?'tiền cả mùa '+vnd(Math.round(gd))+' ÷ '+fq(qt/q1)+' phần':vnd(Math.round(pr))+' ÷ '+fq(nN(1/q1))+' phần'}${co?', hàng có sẵn tính 0đ':''}.`
            :' Mỗi phần tốn '+on.map(x=>short(x.name)+' '+vnd(Math.round(ef*per[x.code]))).join(', ')+(co?', hàng có sẵn tính 0đ':'')+'.'}
        else if(on.length&&ex>1e-6)each=' Chưa có giá nên chưa tính được cost.';
        const why=cov&&on.length?`Kế hoạch ${pt} phần (gồm set biếu) ÷ ${fq(nN(1/per[on[0].code]))} phần mỗi ${u}: `:'';
        box.textContent=`${lead}${why}${why?'c':'C'}ả mùa cần ${fq(need)} ${u}${co?', có sẵn '+fq(co):''}${nh?', đã mua '+fq(nh):''}${lack?`, còn mua ${fq(lack)} ${u}${lack-ex>1e-6?' (làm tròn lên từ '+fq(ex)+' vì mua nguyên '+u+')':''}${pr?' × '+vnd(Math.round(pr))+' = '+vnd(Math.round(lack*pr)):', chưa có giá'}`:need?', đủ cho cả mùa':''}.${each}${tail}`};
      // Đổi cách nhập định mức: chuyển số đang có sang cách mới, không mất
      bindSeg(el,(n)=>{if(n!=='bm')return pv();const cov=md()==='cover';
        if(cov){const L=QS.map(i=>[i.name.slice(2),pq(i.value)]).filter(a=>a[1]>0);if(L.length){if(L[0][1]<=1)ci.value=f6(1/L[0][1]);fc.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',String(L.some(a=>a[0]===b.dataset.s))))}}
        else{const v=pq(ci.value),S=onS();if(v>0)QS.forEach(i=>i.value=S.includes(i.name.slice(2))?f6(1/v):'')}
        el.querySelector('[data-bmq]').hidden=cov;el.querySelector('[data-bmc]').hidden=!cov;relab()});
      if(fc)fc.addEventListener('click',ev=>{const b=ev.target.closest('[data-s]');if(!b)return;b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));pv()});
      if(op)op.addEventListener('click',ev=>{const b=ev.target.closest('[data-st]');if(!b)return;op.querySelectorAll('[data-st]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));el.querySelectorAll('[data-stf]').forEach(f=>f.hidden=f.dataset.stf!==b.dataset.st);pv()});
      const uc=el.querySelector('[data-units]');
      if(uc)uc.addEventListener('click',ev=>{const b=ev.target.closest('[data-u]');if(!b)return;ui.value=b.dataset.u;uc.querySelectorAll('[data-u]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));relab()});
      if(ui)ui.addEventListener('input',()=>{if(uc)uc.querySelectorAll('[data-u]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.u===ui.value.trim())));relab()});
      el.addEventListener('input',e=>{if(e.target!==ui)pv()});relab();
      const done=()=>{if(o.after)o.after();else closeSheet()};
      el.addEventListener('click',async ev=>{const s=ev.target.closest('[data-save]'),x=ev.target.closest('[data-del]');
      if(!s&&!x)return;
      if(x){if(!window.confirm('Xoá "'+m.name+'"? Món này sẽ không còn trong kế hoạch, giá cost và kho.'+(moves?' '+moves+' dòng kho của món này cũng không còn được tính.':'')))return;return busy(x,async()=>{try{await save('material',id,{active:false});S.pl=null;toast('Đã xoá món');closeSheet()}catch(e){fieldErr(el,errText(e))}})}
      const nm=el.querySelector('[name=name]').value.trim(),u=uv(),cov=md()==='cover',stt=nk?stv():'edit';
      if(nm.length<2)return fieldErr(el,'Nhập tên món.');if(u.length>16)return fieldErr(el,'Đơn vị tối đa 16 ký tự.');
      const bom={};let bad='';
      if(cov){const v=pq(ci.value),S=onS();if(v!=null&&v!==0){if(isNaN(v)||v<0.001||v>1e6)bad='Số phần 1 '+u+' gói được chưa đúng.';else if(!S.length)bad='Chọn set dùng món này.';else S.forEach(k=>bom[k]=Math.round(1e8/v)/1e8)}}
      else QS.forEach(i=>{const v=pq(i.value);if(v==null||v===0)return;if(isNaN(v)||v>1000||v<1e-6){bad='Định mức chưa đúng.';return}bom[i.name.slice(2)]=Math.round(v*1e8)/1e8});
      if(bad)return fieldErr(el,bad);
      let pr,co=null,buy=null;
      if(stt==='da'){const q=pq(val('bq')),a=money(val('ba')),bx=segVal(el,'bx');
        if(q==null||isNaN(q)||q<=0||q>100000)return fieldErr(el,'Nhập số lượng đã mua, VD 5 hoặc 2,5.');if(a!=null&&isNaN(a))return fieldErr(el,ERR.money);
        if(bx!=='none'&&!(a>0))return fieldErr(el,'Nhập số tiền đã trả để ghi chi, hoặc chọn Không ghi chi.');pr=a>0?Math.round(a/q):0;buy={q,a,bx}}
      else if(stt==='co'){co=pq(val('opening'));if(co==null||isNaN(co)||co<=0||co>100000)return fieldErr(el,'Nhập số đang có, tối đa 100.000.');pr=money(val('price2'));if(pr!=null&&isNaN(pr))return fieldErr(el,ERR.money)}
      else{pr=money(val('price'));if(pr!=null&&isNaN(pr))return fieldErr(el,ERR.money);
        if(!kv){const oi=el.querySelector('[name=opening]');co=oi?pq(oi.value):null;if(co!=null&&(isNaN(co)||co>100000))return fieldErr(el,'Hàng có sẵn chưa đúng, tối đa 100.000.')}}
      const data={...(id?{}:{campaign_id:c.id}),name:nm,price:pr||0,kind:segVal(el,'kind'),bom,track:el.querySelector('[name=track]').checked};
      if(kv){const g=el.querySelector('[name=g]').value;Object.assign(data,{unit:u,bom_mode:cov?'cover':'qty',group_id:g?+g:null});if(nk)data.opening=co||0}
      else{data.price_state=segVal(el,'st');if(el.querySelector('[name=opening]'))data.opening=co||0}
      fieldErr(el,'');await busy(s,async()=>{try{const j=await save('material',id||null,data);S.pl=null;
        const mid=id||(j&&j.r&&j.r.materials&&j.r.materials[0]&&j.r.materials[0].id);
        if(buy&&mid){try{await save('buy',null,{campaign_id:c.id,on_date:today(),note:'',vendor:'',expense:buy.bx==='none'?'none':'new',paid:buy.bx==='paid',list:[{material_id:mid,qty:Math.round(buy.q*100)/100,amount:buy.a==null?null:buy.a}]});toast('Đã thêm món và ghi lần mua')}
          catch(e2){toast('Đã lưu món, chưa ghi được lần mua');return buySheet(c,[mid],{msg:e2&&e2.message==='no_capital'&&e2.data&&e2.data.left!=null?'Đã lưu món. TK KINH DOANH LÀNH còn '+tr(e2.data.left)+', chưa đủ để ghi Đã trả. Chọn Chưa trả rồi xin thêm vốn.':'Đã lưu món, chưa ghi được lần mua: '+errText(e2)})}}
        else toast('Đã lưu món');done()}catch(e){fieldErr(el,errText(e))}})})}});
}
// Hàng có sẵn: đếm hàng còn trong kho trước khi mua, ghi nhiều món một lần
function coSheet(c,ids,after){
  const pre=ids&&ids.length?new Set(ids):null,M=mats(c).filter(m=>!pre||pre.has(m.id)),p=planMua(c);if(!M.length)return matSheet(c,null);
  openSheet({key:'co'+(pre?'-'+[...pre].join('-'):''),title:pre&&M.length===1?'Đếm hàng có sẵn · '+esc(M[0].name):'Hàng có sẵn',sub:'Hàng còn từ trước, đã trả tiền. Số này trừ vào số cần mua, giá cost tính lại ngay',
    body:`<div class="fl"><span>Món <small>số có sẵn</small></span><div class="lst">${M.map(m=>`<div class="csr" style="grid-template-columns:minmax(0,1fr) 112px"><span style="font-size:14px"><b style="display:block">${esc(m.name)}</b><span class="xs">cần cả mùa ${fq(needOf(m,p))} ${esc(unitOf(m))}${m.track?'':' · không theo dõi kho'}</span></span><input class="in" data-co="${m.id}" inputmode="decimal" placeholder="0" value="${opn(m)?fq(opn(m)):''}" aria-label="Có sẵn ${esc(m.name)}"></div>`).join('')}</div></div>
      <p class="xs">Hàng mua trong mùa này ghi ở Mua hàng, không ghi ở đây.</p>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu hàng có sẵn</button>`,
    bind(el){el.querySelector('[data-save]').addEventListener('click',async ev=>{const list=[];let bad=false;
      el.querySelectorAll('[data-co]').forEach(i=>{const q=pq(i.value)||0,m=M.find(y=>y.id===+i.dataset.co);if(isNaN(q)||q>100000){bad=true;return}if(m&&Math.abs(q-opn(m))>1e-6)list.push({id:m.id,opening:Math.round(q*100)/100})});
      if(bad)return fieldErr(el,'Hàng có sẵn chưa đúng, tối đa 100.000.');if(!list.length)return after?after():closeSheet();fieldErr(el,'');
      await busy(ev.target,async()=>{try{await save('opening',null,{list});S.pl=null;toast('Đã lưu hàng có sẵn');if(after)after();else closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}
// Ghi lần mua một món (bản vẽ 21/12/2026, thêm đặt cọc): hàng đã về hay mới đặt cọc, phát sinh, khoản chi, sau khi lưu số nào đổi
function buyOne(c,r,o){
  const m=r.m,p=planMua(c),s=mvStat(m),u=esc(unitOf(m)),qt=qtyOf(m,p),co=r.co,st=MEAS.includes(unitOf(m).toLowerCase())?0.1:1;
  const k1=(c.sets||[]).find(z=>+(m.bom||{})[z.code]>0),q1=k1?+m.bom[k1.code]:0,cov=m.bom_mode==='cover'&&q1>0,N=cov?nN(1/q1):0;
  const B=s.buys.slice().sort((a,b)=>a.on_date.localeCompare(b.on_date)||a.id-b.id),rv0=s.amt+s.noamt*r.cp,lbd=s.lb?s.lb.on_date:'';
  const ctx=(B.length?`<b>Đã mua trước đó:</b> ${fq(s.nhap)} ${u}, ${vnd(Math.round(rv0))} (${B.map(b=>fd(b.on_date).slice(0,5)).join(', ')}).`:'<b>Chưa mua lần nào.</b>')+(s.dat?` Đang đặt ${fq(s.dat)} ${u}, cọc ${vnd(s.dep)}, chờ hàng về.`:'');
  // Tiền hàng cả mùa và cost mỗi phần nếu thêm lần này (cùng cách tính với Giá cost)
  const sim=(md,q,a,x,dp,d)=>{const cp=a>0&&q>0&&(d>=lbd)?Math.round(a/q):r.cp;let nh=s.nhap,am=s.amt,noa=s.noamt,dt=s.dat,dv=s.datv,dno=s.datno,de=s.dep;
    if(md==='dat'){dt+=q;if(a>0)dv+=a;else dno+=q;de+=dp}else{nh+=q;am+=(a>0?a:0)+x;if(!(a>0))noa+=q}
    const rest=Math.max(0,qt-co-nh-dt+s.hao),g=am+noa*cp+dv+dno*cp+rest*cp;return {nh,dt,g,rest,cp,rv:am+noa*cp,eff:qt>0?g/qt:cp,
      doi:monDoi(m,p,md==='dat'?{dat:q,datv:a>0?a:0,datno:a>0?0:q,dep:dp,cp}:{nhap:q,amt:(a>0?a:0)+x,noamt:a>0?0:q,cp})}};
  const k0=kcost(c,r,p),c0=k0?k0.v:null,M0=o&&o.mode==='dat'?'dat':'nhan';
  openSheet({key:'buy-'+m.id,title:'Ghi lần mua',sub:esc(m.name)+' · đơn vị '+u+(cov?' · 1 '+u+' gói '+fq(N)+' phần':''),
    body:`${o.msg?`<div class="note note--do"><span>${P(I.alert,18)}</span><span>${esc(o.msg)}</span></div>`:''}
      <div class="note"><span>${P(I.info,18)}</span><span>${ctx} Cả mùa cần ${fq(r.need)} ${u}${co?', có sẵn '+fq(co):''}.</span></div>
      <div class="fl"><span>Hàng đã về chưa?</span>${seg('bst',M0,[['nhan','Đã nhận hàng'],['dat','Mới đặt cọc, chưa về']])}</div>
      <div class="two two--st"><label class="fl"><span><span data-lq>Số lượng mua lần này</span> <small>${u}</small></span><input class="in" name="q" inputmode="decimal" placeholder="${r.lack?fq(r.lack):'0'}" autocomplete="off" data-autofocus></label><label class="fl"><span><span data-la>Tiền hàng</span> <small data-las></small></span>${moneyIn('a',null,'VD 200k')}</label></div>
      <div data-bf="nhan"><label class="fl"><span>Phát sinh <small>ship, bốc xếp… tuỳ chọn, cộng vào tiền hàng</small></span>${moneyIn('x',null,'VD 30k')}</label></div>
      <div data-bf="dat" hidden><label class="fl"><span>Tiền cọc đã trả</span>${moneyIn('dep',null,'VD 500k')}</label></div>
      <span class="xs" data-uu></span>
      <div class="two"><label class="fl"><span data-ld>Ngày mua</span><input class="in" type="date" name="d" value="${today()}" max="${today()}"></label><label class="fl"><span>Nơi mua <small>tuỳ chọn</small></span><input class="in" name="vendor" autocomplete="off"></label></div>
      <div class="fl"><span data-lk>Khoản chi</span>${seg('ex','new',[['new','Ghi vào Chi phí'],['none','Không ghi chi']])}<div data-paidf>${seg('paid','1',[['1','Đã trả'],['0','Chưa trả']])}</div>
        <span class="xs" data-lkx></span></div>
      <div data-capwarn style="display:contents"></div>
      <div class="box box--be"><span class="cap">Sau khi lưu</span><span class="xs" data-after style="display:grid;gap:6px"></span></div>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-askcap hidden>Xin thêm vốn</button><button type="button" class="b b--do b--w" data-save>Lưu lần mua</button>`,
    bind(el){bindMoney(el);let need=0;
      const md=()=>segVal(el,'bst'),mode=()=>segVal(el,'ex'),mn=n=>{const v=money(el.querySelector(`[name=${n}]`).value);return v==null||isNaN(v)?v:v};
      const val=()=>({q:pq(el.querySelector('[name=q]').value),a:mn('a'),x:mn('x'),dp:mn('dep'),d:el.querySelector('[name=d]').value||today()});
      const lab=()=>{const dat=md()==='dat';el.querySelectorAll('[data-bf]').forEach(f=>f.hidden=f.dataset.bf!==(dat?'dat':'nhan'));
        el.querySelector('[data-lq]').textContent=dat?'Số lượng đặt':'Số lượng mua lần này';el.querySelector('[data-la]').textContent=dat?'Tổng tiền hàng':'Tiền hàng';
        el.querySelector('[data-las]').textContent=dat?'giá đã chốt, tuỳ chọn':'';el.querySelector('[name=a]').placeholder=dat?'VD 2,3tr':'VD 200k';el.querySelector('[data-ld]').textContent=dat?'Ngày đặt':'Ngày mua';el.querySelector('[data-lk]').textContent=dat?'Khoản chi tiền cọc':'Khoản chi';
        el.querySelector('[data-lkx]').textContent=dat?'Ghi vào Chi phí thì tiền cọc thành một khoản chi riêng. Khi hàng về, bấm Nhận hàng để trả phần còn lại và ghi phát sinh, phần đó thành khoản chi thứ hai.'
          :'Ghi vào Chi phí thì khoản chi tự tạo đúng tiền hàng cộng phát sinh, hai bên luôn khớp. Không ghi chi khi là hàng được tặng, hoặc khoản này đã ghi ở Chi phí từ trước.';
        el.querySelector('[data-save]').dataset.l=dat?'Lưu đơn đặt':'Lưu lần mua'};
      const upd=()=>{lab();const dat=md()==='dat',{q,a,x,dp,d}=val(),af=el.querySelector('[data-after]'),f=el.querySelector('[data-paidf]');f.hidden=mode()!=='new';
        el.querySelector('[data-uu]').textContent=q>0&&a>0?'Tự tính: '+vnd(Math.round(a/q))+' mỗi '+unitOf(m)+(dat?' theo giá đã chốt':''):'';
        if(!(q>0)){af.textContent=dat?'Nhập số lượng đặt và tiền cọc.':'Nhập số lượng và tiền hàng của lần mua này.';chk(0);return}
        const X=sim(dat?'dat':'nhan',q,a>0?a:0,x>0?x:0,dp>0?dp:0,d),L=[];
        if(dat){L.push(`<span>Đặt <b>${fq(q)} ${u}</b>, cọc <b>${dp>0?vnd(dp):'0đ'}</b>${a>0?`, còn phải trả <b>${vnd(Math.max(0,a-(dp||0)))}</b> khi nhận (chưa gồm phát sinh)`:`. Chưa có tổng tiền hàng nên tạm tính theo ${r.cp?vnd(Math.round(r.cp))+' mỗi '+u:'giá dự kiến'}`}.</span>`);
          L.push('<span>Hàng chưa vào kho, nhưng không còn tính vào Còn thiếu. Hàng về thì bấm Nhận hàng.</span>')}
        else L.push(`<span>Đã mua <b>${fq(X.nh)} ${u}, ${vnd(Math.round(X.rv))}</b>${s.nhap?` (${vnd(Math.round(rv0))} + ${a>0?vnd(a+(x||0)):'chưa nhập tiền'})`:''}${x>0?`, gồm phát sinh ${vnd(x)}`:''}.</span>`);
        if(p&&q1){const v1=X.eff*q1,pre=c0!=null&&Math.round(c0)!==Math.round(v1)?` (trước đó ${vnd(Math.round(c0))})`:'';
          L.push(cov?`<span>Cost mỗi phần${dat?' dự kiến':''}: ${X.rest>1e-6||dat?'tiền hàng cả mùa ':''}${vnd(Math.round(X.g))} ÷ ${fq(qt/q1)} phần = <b>${vnd(Math.round(v1))}</b>${pre}.</span>`
            :`<span>Mỗi ${u} tính ${vnd(Math.round(X.eff))}, cost mỗi phần ${(c.sets||[]).filter(z=>+(m.bom||{})[z.code]>0).map(z=>short(z.name)+' <b>'+vnd(Math.round(X.eff*+m.bom[z.code]))+'</b>').join(', ')}${pre}.</span>`)}
        const pd=segVal(el,'paid')==='1'?'đã trả':'chưa trả';
        if(dat)L.push(`<span>${mode()==='none'?'Không tạo khoản chi cho tiền cọc.':dp>0?`Chi phí thêm khoản "Cọc mua ${esc(m.name)} · ${fq(q)} ${u}" ${vnd(dp)}, ${pd}.`:'Nhập tiền cọc để ghi chi.'}</span>`);
        else L.push(`<span>${mode()==='none'?'Không tạo khoản chi. Đối soát sẽ nhắc nếu lần mua này cần có chi.':a>0?`Chi phí thêm khoản "Mua ${esc(m.name)} · ${fq(q)} ${u}" ${vnd(a+(x||0))}${x>0?' (gồm phát sinh '+vnd(x)+')':''}, ${pd}.`:'Nhập tiền hàng để ghi chi.'}</span>`);
        const top=up(qt,st);if(co+X.nh+X.dt-s.hao>top+1e-6)L.push(`<span class="neg">${dat?'Đặt và mua':'Đã mua'} ${fq(X.nh+X.dt)} ${u}, nhiều hơn định mức ${fq(Math.max(0,top-co))} ${u}.${cov?` Nếu vì 1 ${u} không gói đủ ${fq(N)} phần, sửa định mức để mùa sau tính đúng.`:' Phần dư vẫn tính vào cost mùa này.'}</span>`);
        if(p)L.push(`<span>${nsSau(c,{g:X.doi})}</span>`);af.innerHTML=L.join('');chk(mode()==='new'?(dat?(dp>0?dp:0):(a>0?a+(x||0):0)):0)};
      // 2B: chi chiến dịch đã nối trả từ TK KINH DOANH LÀNH, chỉ được Đã trả khi còn đủ vốn
      const chk=t=>{const w=el.querySelector('[data-capwarn]'),pb=el.querySelector('[data-seg="paid"] [data-v="1"]'),ub=el.querySelector('[data-seg="paid"] [data-v="0"]'),ask=el.querySelector('[data-askcap]'),sv=el.querySelector('[data-save]'),L0=sv.dataset.l||'Lưu lần mua';
        if(!t||!linked(c)||c.sn_capital==null){need=0;w.innerHTML='';pb.disabled=false;ask.hidden=true;sv.textContent=L0;sv.className='b b--do b--w';return}
        const left=capLeft(c);need=t>left+1000?t-Math.max(0,left):0;
        if(need){pb.disabled=true;if(pb.getAttribute('aria-pressed')==='true'){pb.setAttribute('aria-pressed','false');ub.setAttribute('aria-pressed','true')}
          w.innerHTML=`<div class="note note--do"><span>${P(I.alert,18)}</span><span>TK KINH DOANH LÀNH còn <b>${tr(Math.max(0,left))}</b>, khoản này <b>${tr(t)}</b>, thiếu <b>${tr(need)}</b>. Lưu là Chưa trả.</span></div>`;ask.hidden=false;ask.textContent='Lưu, xin thêm '+tr(need)+' vốn';sv.textContent='Lưu, chưa trả';sv.className='b b--o b--w'}
        else{pb.disabled=false;w.innerHTML='';ask.hidden=true;sv.textContent=L0;sv.className='b b--do b--w'}};
      bindSeg(el,()=>upd());el.addEventListener('input',upd);upd();
      el.addEventListener('click',async ev=>{const b=ev.target.closest('[data-save],[data-askcap]');if(!b)return;const ask=b.hasAttribute('data-askcap'),{q,a,x,dp,d}=val(),em=mode(),dat=md()==='dat';
        if(q==null||isNaN(q)||q<=0||q>100000)return fieldErr(el,dat?'Nhập số lượng đặt, VD 100.':'Nhập số lượng mua lần này, VD 1 hoặc 2,5.');
        if((a!=null&&isNaN(a))||(x!=null&&isNaN(x))||(dp!=null&&isNaN(dp)))return fieldErr(el,ERR.money);
        if(dat){if(em!=='none'&&!(dp>0))return fieldErr(el,'Nhập tiền cọc đã trả, hoặc chọn Không ghi chi.');if(a>0&&dp>a)return fieldErr(el,'Tiền cọc lớn hơn tổng tiền hàng.')}
        else if(em!=='none'&&!(a>0))return fieldErr(el,'Nhập tiền hàng để ghi chi, hoặc chọn Không ghi chi.');
        const line={material_id:m.id,qty:Math.round(q*100)/100,amount:a==null?null:a};if(dat)line.deposit=dp==null?null:dp;else line.extra=x==null?null:x;
        const data={campaign_id:c.id,on_date:d,note:'',vendor:el.querySelector('[name=vendor]').value,expense:em,paid:ask?false:segVal(el,'paid')==='1',status:dat?'dat':'nhan',list:[line]};
        fieldErr(el,'');await busy(b,async()=>{try{const j=await save('buy',null,data),E=(j&&j.r&&j.r.expenses)||[];S.pl=null;
          if(ask&&K.capSheet){K.capSheet(c,{amount:need,expense_ids:E.map(e=>e.id),note:(dat?'Cọc mua ':'Mua ')+m.name+' '+dm(d)});toast(dat?'Đã lưu đơn đặt, chưa trả':'Đã ghi lần mua, chưa trả');return}
          toast(dat?(em==='new'?'Đã lưu đơn đặt và khoản chi tiền cọc':'Đã lưu đơn đặt'):(em==='new'?'Đã ghi lần mua và khoản chi':'Đã ghi lần mua'));if(o.after)o.after();else closeSheet()}
          catch(e){fieldErr(el,e&&e.message==='no_capital'&&e.data&&e.data.left!=null?'TK KINH DOANH LÀNH còn '+tr(e.data.left)+', chưa đủ. Chọn Chưa trả rồi xin thêm vốn.':errText(e))}})})}});
}
// Nhận hàng đã đặt cọc: trả phần còn lại, ghi phát sinh (ship), hàng vào kho
function recvOne(c,id,o){
  o=o||{};const y=D().stock_moves.find(z=>z.id===id);if(!y||y.status!=='dat')return;const m=D().materials.find(z=>z.id===y.material_id);if(!m)return;
  const x=stock(c),r=x.rows.find(z=>z.m.id===m.id),p=planMua(c),s=mvStat(m),u=esc(unitOf(m)),dep=+(y.deposit||0),tot=y.amount!=null?+y.amount:null,de=y.deposit_expense_id?D().expenses.find(z=>z.id===y.deposit_expense_id):null,cq=de?0:dep;
  const cp0=r?r.cp:curPrice(m),co=r?r.co:opn(m),qt=qtyOf(m,p),lbd=s.lb?s.lb.on_date:'',k1=(c.sets||[]).find(z=>+(m.bom||{})[z.code]>0),q1=k1?+m.bom[k1.code]:0,cov=m.bom_mode==='cover'&&q1>0;
  const k0=r?kcost(c,r,p):null,c0=k0?k0.v:null;
  const sim=(q,rest,xt,d)=>{const a=dep+rest,cp=a>0&&q>0&&d>=lbd?Math.round(a/q):cp0,nh=s.nhap+q,am=s.amt+a+xt,dt=s.dat-(+y.qty),dv=s.datv-(tot||0),dno=s.datno-(tot==null?+y.qty:0),rst=Math.max(0,qt-co-nh-dt+s.hao),g=am+s.noamt*cp+dv+dno*cp+rst*cp;
    return {nh,g,eff:qt>0?g/qt:cp,rv:am+s.noamt*cp,rst,doi:monDoi(m,p,{nhap:q,amt:a+xt,dat:-(+y.qty),datv:-(tot||0),datno:tot==null?-(+y.qty):0,dep:-dep,cp})}};
  openSheet({key:'recv-'+id,title:'Nhận hàng',sub:esc(m.name)+' · đơn vị '+u,
    body:`<div class="note"><span>${P(I.info,18)}</span><span><b>Đặt ${fq(y.qty)} ${u} ngày ${dm(y.on_date)}</b>, cọc ${vnd(dep)}${tot!=null?`, tổng tiền hàng ${vnd(tot)}, còn trả <b>${vnd(Math.max(0,tot-dep))}</b>`:', chưa chốt tổng tiền hàng'}.${dep?(de?' Tiền cọc đã ghi chi.':' <b>Tiền cọc chưa ghi chi</b>, lưu ở đây thì ghi luôn.'):''}</span></div>
      <div class="two two--st"><label class="fl"><span>Số lượng nhận <small>${u}</small></span><input class="in" name="q" inputmode="decimal" value="${fq(y.qty)}" autocomplete="off"></label><label class="fl"><span>Trả thêm lúc nhận <small>ngoài tiền cọc</small></span>${moneyIn('rest',tot!=null?Math.max(0,tot-dep):null,'VD 2,2tr',' data-autofocus')}</label></div>
      <label class="fl"><span>Phát sinh <small>ship, bốc xếp… tuỳ chọn, cộng vào tiền hàng</small></span>${moneyIn('x',null,'VD 50k')}</label>
      <div class="two"><label class="fl"><span>Ngày nhận</span><input class="in" type="date" name="d" value="${today()}" min="${esc(y.on_date)}" max="${today()}"></label><label class="fl"><span>Nơi mua <small>tuỳ chọn</small></span><input class="in" name="vendor" autocomplete="off"></label></div>
      <div class="fl"><span>Khoản chi lúc nhận</span>${seg('ex','new',[['new','Ghi vào Chi phí'],['none','Không ghi chi']])}<div data-paidf>${seg('paid','1',[['1','Đã trả'],['0','Chưa trả']])}</div>
        <span class="xs">Khoản chi lúc nhận = trả thêm + phát sinh. ${cq?'Tiền cọc thành một khoản chi riêng, ghi Đã trả.':'Tiền cọc đã là khoản chi riêng, không ghi lại.'}</span></div>
      <div data-capwarn style="display:contents"></div>
      <div class="box box--be"><span class="cap">Sau khi lưu</span><span class="xs" data-after style="display:grid;gap:6px"></span></div>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-askcap hidden>Xin thêm vốn</button><button type="button" class="b b--do b--w" data-save>Lưu, nhập kho</button>`,
    bind(el){bindMoney(el);let need=0;
      const val=()=>({q:pq(el.querySelector('[name=q]').value),rest:money(el.querySelector('[name=rest]').value),x:money(el.querySelector('[name=x]').value),d:el.querySelector('[name=d]').value||today()}),mode=()=>segVal(el,'ex');
      const upd=()=>{const {q,rest,x,d}=val(),af=el.querySelector('[data-after]');el.querySelector('[data-paidf]').hidden=mode()!=='new';
        if(!(q>0)||rest==null||isNaN(rest)){af.textContent='Nhập số lượng nhận và số tiền trả thêm (0 nếu đã trả hết qua tiền cọc).';chk(0);return}
        const xt=x>0?x:0,t=dep+rest+xt,X=sim(q,rest,xt,d),L=[];
        L.push(`<span>Lần mua này: cọc ${vnd(dep)} + trả thêm ${vnd(rest)}${xt?' + phát sinh '+vnd(xt):''} = <b>${vnd(t)}</b>${q<+y.qty-1e-9?`. Nhận thiếu ${fq(+y.qty-q)} ${u} so với đơn đặt`:''}.</span>`);
        L.push(`<span>Vào kho ${fq(q)} ${u}. Đã mua <b>${fq(X.nh)} ${u}, ${vnd(Math.round(X.rv))}</b>.</span>`);
        if(p&&q1){const v1=X.eff*q1,pre=c0!=null&&Math.round(c0)!==Math.round(v1)?` (trước đó ${vnd(Math.round(c0))})`:'';
          L.push(cov?`<span>Cost mỗi phần: ${X.rst>1e-6?'tiền hàng cả mùa ':''}${vnd(Math.round(X.g))} ÷ ${fq(qt/q1)} phần = <b>${vnd(Math.round(v1))}</b>${pre}.</span>`
            :`<span>Mỗi ${u} tính ${vnd(Math.round(X.eff))}, cost mỗi phần ${(c.sets||[]).filter(z=>+(m.bom||{})[z.code]>0).map(z=>short(z.name)+' <b>'+vnd(Math.round(X.eff*+m.bom[z.code]))+'</b>').join(', ')}${pre}.</span>`)}
        if(cq)L.push(`<span>${mode()==='none'?`Tiền cọc ${vnd(cq)} vẫn chưa ghi vào Chi phí.`:`Chi phí thêm khoản "Cọc mua ${esc(m.name)} · ${fq(y.qty)} ${u}" ${vnd(cq)}, đã trả.`}</span>`);
        L.push(`<span>${rest+xt<1?'Không cần khoản chi lúc nhận: đã trả hết qua tiền cọc.':mode()==='none'?'Không tạo khoản chi lúc nhận. Đối soát sẽ nhắc.':`Chi phí thêm khoản "Mua ${esc(m.name)} · ${fq(q)} ${u}" ${vnd(rest+xt)}${xt?' (gồm phát sinh '+vnd(xt)+')':''}, ${segVal(el,'paid')==='1'?'đã trả':'chưa trả'}.`}</span>`);
        if(p)L.push(`<span>${nsSau(c,{g:X.doi})}</span>`);af.innerHTML=L.join('');chk(mode()==='new'?rest+xt+cq:0)};
      const chk=t=>{const w=el.querySelector('[data-capwarn]'),pb=el.querySelector('[data-seg="paid"] [data-v="1"]'),ub=el.querySelector('[data-seg="paid"] [data-v="0"]'),ask=el.querySelector('[data-askcap]'),sv=el.querySelector('[data-save]');
        if(!t||!linked(c)||c.sn_capital==null){need=0;w.innerHTML='';pb.disabled=false;ask.hidden=true;sv.textContent='Lưu, nhập kho';sv.className='b b--do b--w';return}
        const left=capLeft(c);need=t>left+1000?t-Math.max(0,left):0;
        if(need){pb.disabled=true;if(pb.getAttribute('aria-pressed')==='true'){pb.setAttribute('aria-pressed','false');ub.setAttribute('aria-pressed','true')}
          w.innerHTML=`<div class="note note--do"><span>${P(I.alert,18)}</span><span>TK KINH DOANH LÀNH còn <b>${tr(Math.max(0,left))}</b>, khoản này <b>${tr(t)}</b>, thiếu <b>${tr(need)}</b>. Lưu là Chưa trả.</span></div>`;ask.hidden=false;ask.textContent='Lưu, xin thêm '+tr(need)+' vốn';sv.textContent='Lưu, chưa trả';sv.className='b b--o b--w'}
        else{pb.disabled=false;w.innerHTML='';ask.hidden=true;sv.textContent='Lưu, nhập kho';sv.className='b b--do b--w'}};
      bindSeg(el,()=>upd());el.addEventListener('input',upd);upd();
      el.addEventListener('click',async ev=>{const b=ev.target.closest('[data-save],[data-askcap]');if(!b)return;const ask=b.hasAttribute('data-askcap'),{q,rest,x,d}=val(),em=mode();
        if(q==null||isNaN(q)||q<=0||q>100000)return fieldErr(el,'Nhập số lượng nhận, VD 100.');
        if(rest==null)return fieldErr(el,'Nhập số tiền trả thêm lúc nhận, 0 nếu đã trả hết qua tiền cọc.');if(isNaN(rest)||(x!=null&&isNaN(x)))return fieldErr(el,ERR.money);
        const data={qty:Math.round(q*100)/100,rest,extra:x==null?null:x,on_date:d,expense:em,paid:ask?false:segVal(el,'paid')==='1',vendor:el.querySelector('[name=vendor]').value};
        fieldErr(el,'');await busy(b,async()=>{try{const pc=!need||cq<=capLeft(c)+1000,E0=cq&&em==='new'?await ghiChi(id,{paid:pc,vendor:data.vendor}):[];
          const j=await save('receive',id,data),E=[...(pc?[]:E0),...((j&&j.r&&j.r.expenses)||[])];S.pl=null;
          if(ask&&K.capSheet){K.capSheet(c,{amount:need,expense_ids:E.map(e=>e.id),note:'Mua '+m.name+' '+dm(d)});toast('Đã nhập kho, chưa trả');return}
          toast('Đã nhận hàng, nhập kho');if(o.after)o.after();else closeSheet()}
          catch(e){fieldErr(el,e&&e.message==='no_capital'&&e.data&&e.data.left!=null?'TK KINH DOANH LÀNH còn '+tr(e.data.left)+', chưa đủ. Chọn Chưa trả rồi xin thêm vốn.':errText(e))}})})}});
}
// Mua hàng: mỗi món một dòng số lượng + thành tiền; chọn Ghi vào Chi phí thì mỗi dòng thành một khoản chi, kho và chi luôn khớp
function buySheet(c,ids,o){
  o=o||{};if(!kvOn())return recvSheet(c);
  const x=stock(c),pre=ids&&ids.length?new Set(ids):null,L=pre?x.rows.filter(r=>pre.has(r.m.id)):x.rows,ex=o.expense?D().expenses.find(e=>e.id===o.expense):null,G=groups(c),one=L.length===1;
  if(!L.length)return matSheet(c,null);
  if(one&&!ex)return buyOne(c,L[0],o);
  const line=r=>`<div class="bl" data-line="${r.m.id}"><div><b style="font-size:14px">${esc(r.m.name)}</b><span class="xs" style="display:block">${r.lack?'còn mua '+fq(r.lack)+' '+esc(unitOf(r.m)):'đã đủ cả mùa'}${lastPrice(r.m)!=null?' · giá mua gần nhất '+vnd(lastPrice(r.m))+'/'+esc(unitOf(r.m)):r.cp?' · giá dự kiến '+vnd(r.cp)+'/'+esc(unitOf(r.m)):''}</span></div>
    <div class="two"><label class="fl"><span>Số lượng <small>${esc(unitOf(r.m))}</small></span><input class="in" data-q inputmode="decimal" placeholder="${r.lack?fq(r.lack):'0'}" aria-label="Số lượng ${esc(r.m.name)}"${one?' data-autofocus':''}></label><label class="fl"><span>Thành tiền</span><input class="in" data-money data-a inputmode="numeric" placeholder="VD 200k" aria-label="Thành tiền ${esc(r.m.name)}"></label></div><span class="xs" data-uu></span></div>`;
  const grouped=one||!G.length?L.map(line).join(''):[...G.map(g=>({n:g.name,A:L.filter(r=>r.m.group_id===g.id)})),{n:'Chưa xếp nhóm',A:L.filter(r=>!G.some(g=>g.id===r.m.group_id))}].filter(b=>b.A.length).map(b=>`<span class="cap" style="margin-top:6px">${esc(b.n)}</span>`+b.A.map(line).join('')).join('');
  openSheet({key:'buy-'+(ex?'e'+ex.id:one?L[0].m.id:'all'),title:ex?'Gắn khoản chi vào món':one?'Mua thêm '+esc(L[0].m.name):'Mua hàng',sub:ex?esc(ex.name)+' · '+vnd(ex.amount):'Ghi số về kho kèm số tiền',
    body:`${ex?`<div class="note"><span>${P(I.info,18)}</span><span>Nhập số lượng và thành tiền từng món có trong khoản chi này. Tổng nên bằng <b>${vnd(ex.amount)}</b>.</span></div>`:''}
      <div class="two"><label class="fl"><span>Ngày mua</span><input class="in" type="date" name="d" value="${ex?esc(ex.spent_on):today()}" max="${today()}"></label>${ex?'':'<label class="fl"><span>Nơi mua</span><input class="in" name="vendor" autocomplete="off"></label>'}</div>
      <div class="fl"><span>${one?'Món':'Món đã mua'} ${one?'':'<small>chỉ điền món có mua</small>'}</span><div class="lst">${grouped}</div></div>
      ${ex?'':`<div class="fl"><span>Chi phí</span>${seg('ex','new',[['new','Ghi vào Chi phí'],['none','Không ghi chi']])}</div>
      <div class="fl" data-paidf><span>Thanh toán</span>${seg('paid','1',[['1','Đã trả'],['0','Chưa trả']])}</div><div data-capwarn style="display:contents"></div>`}
      <label class="fl"><span>Ghi chú</span><input class="in" name="note" placeholder="VD đợt 1" autocomplete="off"></label>
      <div class="box box--be"><span class="cap">Sau khi lưu</span><span class="xs" data-after></span></div>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-askcap hidden>Xin thêm vốn</button><button type="button" class="b b--do b--w" data-save>Lưu lần mua</button>`,
    bind(el){bindMoney(el);let need=0;
      const rd=()=>[...el.querySelectorAll('[data-line]')].map(b=>({b,id:+b.dataset.line,q:pq(b.querySelector('[data-q]').value),a:money(b.querySelector('[data-a]').value)})).filter(r=>r.q!=null&&r.q!==0||r.a!=null);
      const mode=()=>ex?'link':segVal(el,'ex');
      const upd=()=>{const R=rd(),t=sum(R,r=>r.a>0?r.a:0);
        el.querySelectorAll('[data-line]').forEach(b=>{const q=pq(b.querySelector('[data-q]').value),a=money(b.querySelector('[data-a]').value),m=D().materials.find(y=>y.id===+b.dataset.line);b.querySelector('[data-uu]').textContent=q>0&&a>0?'≈ '+vnd(Math.round(a/q))+'/'+unitOf(m):''});
        const f=el.querySelector('[data-paidf]');if(f)f.hidden=mode()!=='new';
        const af=el.querySelector('[data-after]'),pd=!ex&&segVal(el,'paid')==='1';
        af.textContent=!R.length?'Điền số lượng và thành tiền ở món đã mua.':ex?`Tổng ${vnd(t)} so với khoản chi ${vnd(ex.amount)}${Math.abs(t-ex.amount)>=1?', lệch '+vnd(Math.abs(t-ex.amount)):', khớp'}. Kho cộng số về, khoản chi gắn với ${R.length} món.`
          :mode()==='new'?`Kho cộng số về ${R.length} món. Tạo ${R.length} khoản chi ${pd?'đã trả':'chưa trả'}, tổng ${vnd(t)}, tên dạng "Mua <món> · <số> <đơn vị>". Giá mua gần nhất của món lấy theo lần mua này.`
          :`Chỉ cộng vào kho, không tạo khoản chi. Phần Đối soát sẽ nhắc nếu lần mua chưa có chi.`;
        const P1=planMua(c),ds=ex?ex.cat==='nhap'||ex.cat==='baobi'?-t:0:0;if(P1&&R.some(r=>r.q>0))af.insertAdjacentHTML('beforeend',`<span style="display:block;margin-top:6px">${nsSau(c,{g:ds+sum(R.filter(r=>r.q>0),r=>{const m=D().materials.find(y=>y.id===r.id);return m?monDoi(m,P1,{nhap:r.q,amt:r.a>0?r.a:0,noamt:r.a>0?0:r.q,cp:r.a>0?Math.round(r.a/r.q):null}):0})})}</span>`);chk(t)};
      // 2B: chi chiến dịch đã nối trả từ TK KINH DOANH LÀNH, chỉ được Đã trả khi còn đủ vốn (giống Ghi chi)
      const chk=t=>{const w=el.querySelector('[data-capwarn]');if(!w||mode()!=='new'||!linked(c)||c.sn_capital==null){need=0;if(w)w.innerHTML='';return}
        const left=capLeft(c),pb=el.querySelector('[data-seg="paid"] [data-v="1"]'),ub=el.querySelector('[data-seg="paid"] [data-v="0"]'),ask=el.querySelector('[data-askcap]'),sv=el.querySelector('[data-save]');
        need=t>left+1000?t-Math.max(0,left):0;
        if(need){pb.disabled=true;if(pb.getAttribute('aria-pressed')==='true'){pb.setAttribute('aria-pressed','false');ub.setAttribute('aria-pressed','true')}
          w.innerHTML=`<div class="note note--do"><span>${P(I.alert,18)}</span><span>TK KINH DOANH LÀNH còn <b>${tr(Math.max(0,left))}</b>, lần mua này <b>${tr(t)}</b>, thiếu <b>${tr(need)}</b>. Lưu là Chưa trả.</span></div>`;ask.hidden=false;ask.textContent='Lưu, xin thêm '+tr(need)+' vốn';sv.textContent='Lưu, chưa trả';sv.className='b b--o b--w'}
        else{pb.disabled=false;w.innerHTML='';ask.hidden=true;sv.textContent='Lưu lần mua';sv.className='b b--do b--w'}};
      bindSeg(el,()=>upd());el.addEventListener('input',upd);upd();
      el.addEventListener('click',async ev=>{const s=ev.target.closest('[data-save],[data-askcap]');if(!s)return;const ask=s.hasAttribute('data-askcap'),R=rd(),md=mode();
        if(!R.length)return fieldErr(el,'Nhập số lượng ít nhất một món.');
        if(R.some(r=>r.q==null||isNaN(r.q)||r.q<=0||r.q>100000))return fieldErr(el,'Số lượng chưa đúng, VD 5 hoặc 2,5.');
        if(R.some(r=>r.a!=null&&isNaN(r.a)))return fieldErr(el,ERR.money);
        if(md!=='none'&&R.some(r=>!(r.a>0)))return fieldErr(el,'Nhập thành tiền từng món để ghi chi, hoặc chọn Không ghi chi.');
        const data={campaign_id:c.id,on_date:el.querySelector('[name=d]').value,note:el.querySelector('[name=note]').value,expense:md,list:R.map(r=>({material_id:r.id,qty:Math.round(r.q*100)/100,amount:r.a==null?null:r.a}))};
        if(ex)data.expense_id=ex.id;else{data.vendor=el.querySelector('[name=vendor]').value;data.paid=ask?false:segVal(el,'paid')==='1'}
        fieldErr(el,'');await busy(s,async()=>{try{const j=await save('buy',null,data),E=(j&&j.r&&j.r.expenses)||[];S.pl=null;
          if(ask&&K.capSheet){K.capSheet(c,{amount:need,expense_ids:E.map(e=>e.id),note:'Mua hàng '+dm(data.on_date)});toast('Đã ghi lần mua, chưa trả');return}
          toast(md==='new'?'Đã ghi lần mua và khoản chi':'Đã ghi lần mua');if(o.after)o.after();else closeSheet()}
          catch(e){fieldErr(el,e&&e.message==='no_capital'&&e.data&&e.data.left!=null?'TK KINH DOANH LÀNH còn '+tr(e.data.left)+', chưa đủ. Chọn Chưa trả rồi xin thêm vốn.':errText(e))}})})}});
}
// Một dòng kho: sửa lần mua, xoá. Có tiền mà chưa có khoản chi thì nút Lưu ghi luôn vào Chi phí (29/12/2026: trước đó phải bấm
// riêng nút Ghi chi tiền cọc, bấm Lưu đơn đặt thì kho có tiền cọc mà Chi phí không có)
function mvSheet(c,id){
  const m=D().stock_moves.find(y=>y.id===id);if(!m)return;
  const x=D().materials.find(y=>y.id===m.material_id),u=x?unitOf(x):'',e=m.expense_id?D().expenses.find(y=>y.id===m.expense_id):null,solo=!!e&&D().stock_moves.filter(y=>y.expense_id===e.id).length===1,buy=m.kind==='nhap'&&kvOn();
  const dat=buy&&m.status==='dat',dp=+(m.deposit||0),de=m.deposit_expense_id?D().expenses.find(y=>y.id===m.deposit_expense_id):null;
  const TT={nhap:'Lần mua',hao:'Hao hụt',bieu:'Set biếu'};
  const expBox=(ee,isDep)=>ee?`<div class="note"><span>${P(I.check,18)}</span><span>${isDep?'Tiền cọc đã ghi chi':'Đã ghi chi'}: <b>${esc(ee.name)}</b> · ${vnd(ee.amount)} · ${ee.paid?'đã trả '+dm(ee.spent_on):'chưa trả'}.${isDep?' Sửa tiền cọc ở đây thì khoản chi đổi theo.':solo?' Sửa số tiền ở đây thì khoản chi đổi theo.':' Khoản chi này gắn nhiều lần mua, sửa số tiền ở Chi phí.'}</span></div><button type="button" class="b b--g" data-exp="${ee.id}">Mở khoản chi</button>`:'';
  // Còn phần nào chưa có khoản chi: đơn đặt là tiền cọc, đã nhận là tiền trả lúc nhận (và tiền cọc nếu cọc cũng chưa ghi)
  const cho=buy&&(dat?!de:!e&&!(de&&mvRest(m)===0)||dp>0&&!de),kc=(a,xt,dv)=>!cho?0:dat?Math.max(0,dv||0):mvChua({...m,amount:a,extra:xt});
  const exForm=`<div class="fl"><span>${dat?'Khoản chi tiền cọc':'Khoản chi'}</span>${seg('ex','new',[['new','Ghi vào Chi phí'],['none','Không ghi chi']])}<div data-paidf>${seg('paid','1',[['1','Đã trả'],['0','Chưa trả']])}</div></div>
      ${dat?`<div class="two" data-paidf><label class="fl"><span>Ngày trả cọc</span><input class="in" type="date" name="ngay" value="${today()}" max="${today()}"></label><label class="fl"><span>Nơi mua <small>tuỳ chọn</small></span><input class="in" name="vendor" autocomplete="off"></label></div>`
        :'<label class="fl" data-paidf><span>Nơi mua <small>tuỳ chọn</small></span><input class="in" name="vendor" autocomplete="off"></label>'}
      <div data-capwarn style="display:contents"></div>
      <div class="box box--be"><span class="cap">Sau khi lưu</span><span class="xs" data-after></span></div>`;
  const nsBox=plan(c)&&x?'<p class="xs" data-nsl></p>':'';
  const body=!buy?`<p class="xs">${m.kind==='nhap'?'Số về kho.':m.kind==='hao'?'Đã trừ khỏi kho vì hỏng, mất.':'Đã trừ khỏi kho cho set biếu.'}${m.note?' '+esc(m.note):''}</p>`
    :dat?`<div class="note"><span>${P(I.info,18)}</span><span>Hàng chưa về, chưa vào kho. Hàng về thì bấm <b>Nhận hàng</b> để trả phần còn lại và ghi phát sinh.</span></div>
      <div class="two two--st"><label class="fl"><span>Số lượng đặt <small>${esc(u)}</small></span><input class="in" name="q" inputmode="decimal" value="${fq(m.qty)}"></label><label class="fl"><span>Tổng tiền hàng <small>tuỳ chọn</small></span>${moneyIn('a',m.amount==null?null:+m.amount,'VD 2,7tr')}</label></div>
      <div class="two"><label class="fl"><span>Tiền cọc</span>${moneyIn('dep',dp||null,'VD 500k')}</label><label class="fl"><span>Ngày đặt</span><input class="in" type="date" name="d" value="${esc(m.on_date)}" max="${today()}"></label></div>
      <label class="fl"><span>Ghi chú</span><input class="in" name="note" value="${esc(m.note||'')}" autocomplete="off"></label>
      ${de?expBox(de,true):exForm}${nsBox}`
    :`<div class="two two--st"><label class="fl"><span>Số lượng <small>${esc(u)}</small></span><input class="in" name="q" inputmode="decimal" value="${fq(m.qty)}"></label><label class="fl"><span>Tiền hàng <small>${dp?'gồm cọc '+vnd(dp):''}</small></span>${moneyIn('a',m.amount==null?null:+m.amount,'VD 200k')}</label></div>
      <div class="two"><label class="fl"><span>Phát sinh <small>ship, bốc xếp…</small></span>${moneyIn('x',m.extra==null?null:+m.extra,'VD 30k')}</label><label class="fl"><span>Ngày mua</span><input class="in" type="date" name="d" value="${esc(m.on_date)}" max="${today()}"></label></div>
      <label class="fl"><span>Ghi chú</span><input class="in" name="note" value="${esc(m.note||'')}" autocomplete="off"></label>
      ${de?expBox(de,true):''}${e?expBox(e,false):!cho?'<p class="xs">Đã trả hết qua tiền cọc, không cần khoản chi lúc nhận.</p>':''}${cho?exForm:''}${nsBox}`;
  openSheet({key:'mv-'+id,title:(dat?'Đơn đặt':TT[m.kind])+' · '+esc(x?x.name:'Món đã xoá'),sub:(dat?'đặt ':'')+dm(m.on_date)+' · '+fq(m.qty)+' '+esc(u)+(dat&&dp?' · cọc '+vnd(dp):''),
    body,
    foot:`<p class="err" role="alert"></p>${dat?(cho?'<button type="button" class="b b--do b--w" data-save>Lưu đơn đặt</button><button type="button" class="b b--o b--w" data-recv>Nhận hàng</button>':'<button type="button" class="b b--do b--w" data-recv>Nhận hàng</button><button type="button" class="b b--o b--w" data-save>Lưu đơn đặt</button>'):buy?'<button type="button" class="b b--do b--w" data-save>Lưu lần mua</button>':''}<button type="button" class="b b--g b--w" data-del>${dat?'Xoá đơn đặt':'Xoá dòng này'}</button>`,
    bind(el){bindMoney(el);
      const val=()=>{const g=n=>{const i=el.querySelector(`[name=${n}]`);return i?money(i.value):null};return {q:pq(el.querySelector('[name=q]').value),a:g('a'),xt:g('x'),dv:g('dep')}};
      // Sửa số tiền, số lượng ở đây thì tiền hàng cả mùa và lãi đổi bao nhiêu
      const nsl=()=>{const P1=planMua(c),h=el.querySelector('[data-nsl]');if(!h||!P1||!x||x.active===false)return;const {q,a,xt,dv}=val();if(!(q>0)||[a,xt,dv].some(v=>v!=null&&isNaN(v)))return h.innerHTML='';
        const s0=mvStat(x),cp=s0.lb&&s0.lb.id===m.id&&a>0?Math.round(a/q):curPrice(x),g0=m.amount==null,g1=!(a>0);
        h.innerHTML=nsSau(c,{g:monDoi(x,P1,dat?{dat:q-(+m.qty),datv:(a||0)-(+m.amount||0),datno:(g1?q:0)-(g0?+m.qty:0),dep:(dv||0)-dp,cp}:{nhap:q-(+m.qty),amt:(a||0)+(xt||0)-(+m.amount||0)-(+m.extra||0),noamt:(g1?q:0)-(g0?+m.qty:0),cp})})};
      const upd=()=>{nsl();if(!cho)return;const {q,a,xt,dv}=val(),t=kc(a||null,xt||null,dv)||0,md=segVal(el,'ex')==='new',pd=()=>segVal(el,'paid')==='1',ng=el.querySelector('[name=ngay]'),af=el.querySelector('[data-after]'),sb=el.querySelector('[data-save]');
        el.querySelectorAll('[data-paidf]').forEach(f=>f.hidden=!md);capGate(el,c,md?t:0);
        af.innerHTML=!t?(dat?'Chưa nhập tiền cọc nên chỉ lưu đơn đặt.':'Chưa nhập tiền hàng nên chỉ lưu lần mua.')
          :md?e?`Khoản chi "${esc(e.name)}" tăng thêm ${vnd(t)} vì gộp tiền cọc chưa ghi.`:`Chi phí thêm khoản "${dat?'Cọc mua':'Mua'} ${esc(x?x.name:'')} · ${fq(q>0?q:m.qty)} ${esc(u)}" ${vnd(t)}, ${pd()?'đã trả'+(ng&&ng.value?' ngày '+dm(ng.value):''):'chưa trả'}.${soSau(c,t,pd())}`
          :`Không ghi chi. ${vnd(t)} chỉ nằm ở Hàng và kho, sổ Tiền còn lại không trừ khoản này.`;
        sb.textContent=t&&md?'Lưu và ghi chi '+vnd(t):dat?'Lưu đơn đặt':'Lưu lần mua'};
      if(buy){bindSeg(el,upd);el.addEventListener('input',upd);upd()}
      el.addEventListener('click',async ev=>{const sv=ev.target.closest('[data-save]'),dl=ev.target.closest('[data-del]'),rc=ev.target.closest('[data-recv]');if(!sv&&!dl&&!rc)return;
      if(rc)return dat&&(val().dv||0)!==dp?fieldErr(el,'Tiền cọc vừa sửa chưa lưu. Bấm Lưu trước, rồi mở lại để Nhận hàng.'):recvOne(c,id);
      if(dl){if(!window.confirm(dat?'Xoá đơn đặt này?':'Xoá dòng kho này?'))return;
        const L=[e&&solo?e:null,de].filter(Boolean),w=L.length&&window.confirm('Xoá luôn '+L.map(z=>'khoản chi "'+z.name+'" '+vnd(z.amount)).join(' và ')+'? Bấm Huỷ để giữ khoản chi'+(dat?' (VD mất cọc).':'.'));
        return busy(dl,async()=>{try{await save('stock-delete',id,{with_expense:!!w});S.pl=null;toast(w?'Đã xoá kèm khoản chi':'Đã xoá');closeSheet()}catch(err){fieldErr(el,errText(err))}})}
      const {q,a,xt,dv}=val();
      if(q==null||isNaN(q)||q<=0||q>100000)return fieldErr(el,'Số lượng chưa đúng, VD 5 hoặc 2,5.');if((a!=null&&isNaN(a))||(xt!=null&&isNaN(xt))||(dv!=null&&isNaN(dv)))return fieldErr(el,ERR.money);
      if(dat&&a>0&&dv>a)return fieldErr(el,'Tiền cọc lớn hơn tổng tiền hàng.');
      if(!dat&&e&&solo&&!(a>0))return fieldErr(el,'Lần mua đã ghi chi cần có tiền hàng.');if(dat&&de&&!(dv>0))return fieldErr(el,'Tiền cọc đã ghi chi cần lớn hơn 0.');
      const data={qty:Math.round(q*100)/100,amount:a,on_date:el.querySelector('[name=d]').value,note:el.querySelector('[name=note]').value};if(dat)data.deposit=dv;else data.extra=xt;
      const t=cho&&segVal(el,'ex')==='new'?kc(a,xt,dv):0,ng=el.querySelector('[name=ngay]'),o=t?{paid:segVal(el,'paid')==='1',vendor:el.querySelector('[name=vendor]').value,ngay:ng?ng.value:null}:null;let luu=false;
      fieldErr(el,'');await busy(sv,async()=>{try{await suaMua(id,data);S.pl=null;luu=true;if(o)await ghiChi(id,o);
          toast((dat?'Đã lưu đơn đặt':'Đã lưu lần mua')+(o?', ghi chi '+vnd(t):''));closeSheet()}
        catch(err){fieldErr(el,err&&err.message==='ngay'?capErr(err):luu?(dat?'Đơn đặt':'Lần mua')+' đã lưu nhưng chưa ghi được khoản chi. '+capErr(err):err&&err.message==='no_capital'&&err.data&&err.data.left!=null?'TK KINH DOANH LÀNH còn '+tr(err.data.left)+', chưa đủ cho số tiền này.':errText(err))}})})}});
}
// Ghi một lần mọi khoản đã nhập ở Hàng và kho mà chưa có trong Chi phí (mở từ Tiền còn lại, Đối soát)
function ghiChiSheet(c){
  const L=chuaGhi(c),mt=m=>D().materials.find(y=>y.id===m.material_id),nm=m=>esc((mt(m)||{}).name||''),sl=m=>fq(m.qty)+' '+esc(mt(m)?unitOf(mt(m)):'');
  if(!L.length)return toast('Không còn khoản nào chưa ghi chi');
  openSheet({key:'ghichi',title:'Ghi vào Chi phí',sub:L.length+' khoản đã nhập ở Hàng và kho, chưa có trong Chi phí',
    body:`<div class="fl"><span>Khoản cần ghi <small>bỏ chọn khoản không trả từ tài khoản này</small></span><div class="lst">${L.map(({m,v})=>`<label class="ck" style="padding:9px 12px"><input type="checkbox" name="mv" value="${m.id}" checked><span class="grow"><b style="display:block">${nm(m)}</b><span class="xs">${m.status==='dat'?'tiền cọc · '+sl(m)+' đặt ':'đã nhận · '+sl(m)+' mua '}${dm(m.on_date)}</span></span><b>${vnd(v)}</b></label>`).join('')}</div></div>
      <div class="fl"><span>Thanh toán</span>${seg('paid','1',[['1','Đã trả'],['0','Chưa trả']])}</div>
      ${L.some(o=>o.m.status==='dat')?`<label class="fl"><span>Ngày trả cọc <small>sửa cho đúng ngày chuyển tiền</small></span><input class="in" type="date" name="ngay" value="${today()}" max="${today()}"></label>`:''}
      <div data-capwarn style="display:contents"></div>
      <div class="box box--be"><span class="cap">Sau khi lưu</span><span class="xs" data-after></span></div>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Ghi vào Chi phí</button>`,
    bind(el){const pick=()=>{const S1=new Set([...el.querySelectorAll('[name=mv]:checked')].map(i=>+i.value));return chuaGhi(c).filter(o=>S1.has(o.m.id))};
      const upd=()=>{const A=pick(),t=sum(A,o=>o.v),sb=el.querySelector('[data-save]');capGate(el,c,t);const pd=segVal(el,'paid')==='1',ng=el.querySelector('[name=ngay]');
        el.querySelector('[data-after]').innerHTML=A.length?`Chi phí thêm ${A.length} khoản, tổng <b>${vnd(t)}</b>, ${pd?'đã trả'+(ng&&ng.value&&A.every(o=>o.m.status==='dat')?' ngày '+dm(ng.value):''):'chưa trả'}.${soSau(c,t,pd)}`:'Chọn ít nhất một khoản.';
        sb.textContent=A.length?`Ghi ${A.length} khoản, ${vnd(t)}`:'Ghi vào Chi phí';sb.disabled=!A.length};
      bindSeg(el,upd);el.addEventListener('input',upd);upd();
      el.querySelector('[data-save]').addEventListener('click',async ev=>{const A=pick(),pd=segVal(el,'paid')==='1',ng=el.querySelector('[name=ngay]');if(!A.length)return;let n=0,t=0;
        fieldErr(el,'');await busy(ev.target,async()=>{try{for(const o of A){await ghiChi(o.m.id,{paid:pd,vendor:'',ngay:ng?ng.value:null});n++;t+=o.v}S.pl=null;toast(`Đã ghi ${n} khoản chi, ${vnd(t)}`);closeSheet()}
          catch(err){upd();fieldErr(el,(n?`Đã ghi ${n} trên ${A.length} khoản. `:'')+capErr(err))}})})}});
}
function grpSheet(c,id){
  const g=id?(D().groups||[]).find(y=>y.id===id):{name:''};if(!g)return;const n=id?mats(c).filter(m=>m.group_id===id).length:0;
  openSheet({key:'grp-'+(id||'new'),title:id?'Sửa nhóm':'Thêm nhóm',sub:esc(c.name),
    body:`<label class="fl"><span>Tên nhóm</span><input class="in" name="name" value="${esc(g.name)}" placeholder="VD Giấy gói, dây" maxlength="40" autocomplete="off" data-autofocus></label>
      <p class="xs">${id?n+' món trong nhóm. Xoá nhóm thì các món chuyển sang Chưa xếp nhóm, không mất món nào.':'Tạo xong bấm + Món ở dòng nhóm để thêm món vào nhóm, hoặc chọn nhóm khi sửa món.'}</p>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu nhóm</button>${id?'<button type="button" class="b b--g b--w" data-del>Xoá nhóm</button>':''}`,
    bind(el){el.addEventListener('click',async ev=>{const s=ev.target.closest('[data-save]'),x=ev.target.closest('[data-del]');if(!s&&!x)return;
      if(x){if(!window.confirm('Xoá nhóm "'+g.name+'"? '+n+' món chuyển sang Chưa xếp nhóm.'))return;return busy(x,async()=>{try{await save('group-delete',id,{});toast('Đã xoá nhóm');closeSheet()}catch(e){fieldErr(el,errText(e))}})}
      const nm=el.querySelector('[name=name]').value.trim();if(nm.length<2)return fieldErr(el,'Tên nhóm cần từ 2 ký tự.');
      fieldErr(el,'');await busy(s,async()=>{try{await save('group',id||null,{...(id?{}:{campaign_id:c.id}),name:nm});toast('Đã lưu nhóm');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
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
      <div class="fl"><span>Món <small>số về · đơn giá</small></span><div class="lst">${x.T.map(r=>`<div class="csr" style="grid-template-columns:minmax(0,1fr) 92px 120px"><span style="font-size:14px"><b style="display:block">${esc(r.m.name)}</b><span class="xs">${r.lack?'còn thiếu '+r.lack:'đã đủ'}</span></span><input class="in" data-q="${r.m.id}" inputmode="numeric" placeholder="0" aria-label="Số về ${esc(r.m.name)}"><input class="in" data-money data-p="${r.m.id}" inputmode="numeric" placeholder="${mfmt(r.m.price)}" aria-label="Đơn giá ${esc(r.m.name)}"></div>`).join('')}</div></div>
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
      <label class="fl" data-hao><span>Món hỏng, thiếu</span><select class="in" name="m">${M.map(m=>`<option value="${m.id}">${esc(m.name)} (${esc(unitOf(m))})</option>`).join('')}</select></label>
      <label class="fl" data-bieu hidden><span>Set</span><select class="in" name="s">${(c.sets||[]).map(s=>`<option value="${esc(s.code)}">${esc(s.name)}</option>`).join('')}</select></label>
      <div class="two"><label class="fl"><span>Số lượng <small>theo đơn vị món, hoặc số set biếu</small></span><input class="in" name="q" inputmode="decimal" value="1"></label><label class="fl"><span>Ngày</span><input class="in" type="date" name="d" value="${today()}" max="${today()}"></label></div>
      <label class="fl"><span>Ghi chú</span><input class="in" name="note" autocomplete="off"></label>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu</button>`,
    bind(el){bindSeg(el,(n,v)=>{el.querySelector('[data-hao]').hidden=v!=='hao';el.querySelector('[data-bieu]').hidden=v!=='bieu'});
      el.querySelector('[data-save]').addEventListener('click',async ev=>{const k=segVal(el,'k'),q=pq(el.querySelector('[name=q]').value);if(!q||isNaN(q)||q>100000)return fieldErr(el,'Nhập số lượng, VD 3 hoặc 0,5.');if(k==='bieu'&&q%1)return fieldErr(el,'Số set biếu là số nguyên.');
        const s=el.querySelector('[name=s]').value,list=k==='hao'?[{material_id:+el.querySelector('[name=m]').value,kind:'hao',qty:Math.round(q*100)/100}]:M.filter(m=>+(m.bom||{})[s]>0).map(m=>({material_id:m.id,kind:'bieu',qty:Math.round(q*m.bom[s]*100)/100})).filter(x=>x.qty>=0.01);
        if(!list.length)return fieldErr(el,'Set này chưa có món nào theo dõi kho.');
        fieldErr(el,'');await busy(ev.target,async()=>{try{await save('stock',null,{campaign_id:c.id,on_date:el.querySelector('[name=d]').value,note:el.querySelector('[name=note]').value||(k==='bieu'?name(c,s)+' × '+q:''),list});toast('Đã ghi');closeSheet()}catch(e){fieldErr(el,errText(e))}})})}});
}
/* Âm lịch Việt Nam (múi giờ +7), theo thuật toán của Hồ Ngọc Đức */
const AM=(()=>{const PI=Math.PI,dr=PI/180,TZ=7,fl=Math.floor;
  const jdn=(d,m,y)=>{const a=fl((14-m)/12),yy=y+4800-a,mm=m+12*a-3;let j=d+fl((153*mm+2)/5)+365*yy+fl(yy/4)-fl(yy/100)+fl(yy/400)-32045;if(j<2299161)j=d+fl((153*mm+2)/5)+365*yy+fl(yy/4)-32083;return j};
  const nm=k=>{const T=k/1236.85,T2=T*T,T3=T2*T;let J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;J+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);
    const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;
    let C=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*dr*M);C=C-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(dr*2*Mp);C=C-0.0004*Math.sin(dr*3*Mp);
    C=C+0.0104*Math.sin(dr*2*F)-0.0051*Math.sin(dr*(M+Mp));C=C-0.0074*Math.sin(dr*(M-Mp))+0.0004*Math.sin(dr*(2*F+M));C=C-0.0004*Math.sin(dr*(2*F-M))-0.0006*Math.sin(dr*(2*F+Mp));
    C=C+0.0010*Math.sin(dr*(2*F-Mp))+0.0005*Math.sin(dr*(2*Mp+M));const dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+C-dt};
  const nmd=k=>fl(nm(k)+0.5+TZ/24);
  const sl=j=>{const T=(j-2451545.0)/36525,T2=T*T,M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2,L0=280.46645+36000.76983*T+0.0003032*T2;
    let D=(1.914600-0.004817*T-0.000014*T2)*Math.sin(dr*M);D+=(0.019993-0.000101*T)*Math.sin(dr*2*M)+0.000290*Math.sin(dr*3*M);let L=(L0+D)*dr;return L-PI*2*fl(L/(PI*2))};
  const sld=d=>fl(sl(d-0.5-TZ/24)/PI*6);
  const m11=y=>{const k=fl((jdn(31,12,y)-2415021)/29.530588853);let n=nmd(k);if(sld(n)>=9)n=nmd(k-1);return n};
  const leapOff=a11=>{const k=fl((a11-2415021.076998695)/29.530588853+0.5);let last=0,i=1,arc=sld(nmd(k+i));do{last=arc;i++;arc=sld(nmd(k+i))}while(arc!==last&&i<14);return i-1};
  const C=new Map();
  // 'YYYY-MM-DD' → [ngày, tháng, năm âm, nhuận 0/1]
  const of=s=>{if(C.has(s))return C.get(s);const y=+s.slice(0,4),m=+s.slice(5,7),d=+s.slice(8,10),dn=jdn(d,m,y),k=fl((dn-2415021.076998695)/29.530588853);
    let ms=nmd(k+1);if(ms>dn)ms=nmd(k);let a11=m11(y),b11=a11,ly;if(a11>=ms){ly=y;a11=m11(y-1)}else{ly=y+1;b11=m11(y+1)}
    const ld=dn-ms+1,df=fl((ms-a11)/29);let lp=0,lm=df+11;if(b11-a11>365){const L=leapOff(a11);if(df>=L){lm=df+10;if(df===L)lp=1}}if(lm>12)lm-=12;if(lm>=11&&df<4)ly-=1;
    const r=[ld,lm,ly,lp];C.set(s,r);return r};
  const CAN=['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'],CHI=['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
  const year=y=>CAN[y%10]+' '+CHI[y%12];
  return {of,year}})();
const AMN=s=>new Date(Date.parse(s+'T00:00:00Z')+864e5).toISOString().slice(0,10);
// Mốc âm lịch quanh Tết Nguyên Đán, hiện thẳng trên lịch
function amEv(d){const [ld,lm,ly,lp]=AM.of(d);if(lp)return null;
  if(lm===12&&ld===23)return {l:'Ông Công Ông Táo'};
  if(lm===12){const n=AM.of(AMN(d));if(n[0]===1&&n[1]===1)return {l:'Giao thừa'}}
  if(lm===1&&ld===1)return {l:'Mùng 1 Tết '+AM.year(ly),t:1};
  if(lm===1&&(ld===2||ld===3))return {l:'Mùng '+ld+' Tết',t:1};
  if(lm===1&&ld===15)return {l:'Rằm tháng Giêng'};
  return null}
const amTxt=d=>{const [ld,lm,,lp]=AM.of(d);return ld+'/'+lm+(lp?' nhuận':'')};
// Mùng 1 Tết sắp tới tính từ hôm nay (trong vòng 400 ngày)
let TETC=null;
function nextTet(t){if(TETC&&TETC[0]===t)return TETC[1];let d=t,r=null;for(let i=0;i<400;i++){const a=AM.of(d);if(a[0]===1&&a[1]===1&&!a[3]){r=[d,a[2]];break}d=AMN(d)}TETC=[t,r];return r}
/* ---------------- Calendar: lịch tháng, việc có hạn, ghi chú theo ngày, mốc kế hoạch ---------------- */
const WD=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],WD2=['T2','T3','T4','T5','T6','T7','CN'];
const isoOf=(y,m,d)=>new Date(Date.UTC(y,m,d)).toISOString().slice(0,10),dowOf=s=>new Date(s+'T00:00:00Z').getUTCDay();
// Mốc lấy từ kế hoạch đang dùng; chưa có kế hoạch thì lấy ngày bắt đầu, kết thúc của chiến dịch
function keyDates(c){const p=plan(c);
  if(!p)return [[c.start_date,'Mở bán',1],[c.end_date,'Kết thúc bán',0]].filter(a=>a[0]);
  const end=p.cityCut||p.end;
  return [[p.start,'Mở bán',1],...(p.waves||[]).flatMap(w=>[[w.by,'Chốt đợt mua '+w.n,0],[w.at,'Hàng đợt '+w.n+' về',0]]),[p.provCut,'Hạn đơn đi tỉnh',0],[end,'Hạn đơn nội thành',0],p.end&&p.end!==end?[p.end,'Kết thúc bán',0]:null].filter(a=>a&&a[0])}
function calMap(c){const M=new Map(),add=(d,x)=>{if(!d)return;if(!M.has(d))M.set(d,[]);M.get(d).push(x)},t=today();
  keyDates(c).forEach(([d,l,m])=>add(d,{k:'moc',l,m}));
  D().tasks.filter(x=>x.campaign_id===c.id&&x.due).sort((a,b)=>(stOf(a)==='done')-(stOf(b)==='done')||a.id-b.id).forEach(x=>add(x.due,{k:'task',x,late:stOf(x)!=='done'&&x.due<t}));
  (D().notes||[]).filter(n=>n.campaign_id===c.id).sort((a,b)=>a.id-b.id).forEach(n=>add(n.on_date,{k:'note',n}));
  return M}
const calChip=(it,full)=>it.k==='am'?`<span class="cal__c cal__c--am${it.t?' cal__c--tet':''}">${P(IC.moon,12)}<span>${esc(it.l)}</span></span>`:it.k==='moc'?`<span class="cal__c cal__c--moc${it.m?' cal__c--ban':''}">${P(IC.flag,12)}<span>${esc(it.l)}</span></span>`
  :it.k==='note'?`<button type="button" class="cal__c cal__c--note" ${cd('note',it.n.id)} title="${esc(it.n.text)}">${P(IC.lines,12)}<span>${esc(it.n.text)}</span></button>`
  :`<button type="button" class="cal__c cal__c--task${stOf(it.x)==='done'?' is-done':it.late?' is-late':''}" ${cd('task',it.x.id)} title="${esc(it.x.name+(it.x.assignee?' · '+it.x.assignee:''))}" style="--c:${AC[it.x.area]||'var(--nhat)'}"><span>${esc(it.x.name)}${full&&it.x.assignee?' · '+esc(it.x.assignee):''}</span></button>`;
function rCal(c){
  const t=today(),ym=S.calm||t.slice(0,7),y=+ym.slice(0,4),m=+ym.slice(5,7)-1,off=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7,nd=new Date(Date.UTC(y,m+1,0)).getUTCDate(),cells=Math.ceil((off+nd)/7)*7,M=calMap(c);
  const ld=keyDates(c).find(a=>a[2]),dd=ld?dn(ld[0])-dn(t):null;
  const IT=d=>{const e=amEv(d),L=M.get(d)||[];return e?[{k:'am',...e},...L]:L},tet=nextTet(t),td=tet?dn(tet[0])-dn(t):null;
  const cell=i=>{const d=isoOf(y,m,i-off+1),inM=i>=off&&i<off+nd,X=IT(d),ban=X.some(x=>x.k==='moc'&&x.m),tt=X.some(x=>x.k==='am'&&x.t),sh=X.slice(0,3),more=X.length-sh.length,n=+d.slice(8),a=AM.of(d);
    return `<div class="cal__d${inM?'':' is-out'}${d===t?' is-today':''}${ban?' is-ban':''}${tt?' is-tet':''}${d<t?' is-past':''}" ${cd('cday')} data-day="${d}" role="gridcell">
      <button type="button" class="cal__n" ${cd('cday')} data-day="${d}" aria-label="${WD[dowOf(d)]}, ${fd(d)}, âm lịch ${amTxt(d)}${X.length?', '+X.length+' mục':''}">${n}</button>
      <span class="cal__am${a[0]===1||a[0]===15?' is-r':''}${a[0]===1?' is-1':''}" aria-hidden="true">${a[0]}<span class="cal__amm">/${a[1]}${a[3]?'N':''}</span></span>
      <div class="cal__it">${sh.map(x=>calChip(x)).join('')}${more>0?`<span class="cal__more">+${more} mục</span>`:''}</div></div>`};
  // Danh sách theo ngày trong tháng: trên điện thoại ô lịch chỉ hiện vạch màu, đọc chi tiết ở đây
  const days=Array.from({length:nd},(_,i)=>isoOf(y,m,i+1)).filter(d=>IT(d).length);
  const ag=days.map(d=>`<div class="cal__ar${d===t?' is-today':''}"><button type="button" class="cal__ad" ${cd('cday')} data-day="${d}"><b>${WD2[(dowOf(d)+6)%7]}</b><span class="num">${dm(d)}</span><span class="cal__ada">${amTxt(d)} âm</span></button><div class="cal__al">${IT(d).map(x=>calChip(x,1)).join('')}</div></div>`).join('');
  const nm=(k)=>{const a=new Date(Date.UTC(y,m+k,1));return 'tháng '+(a.getUTCMonth()+1)};
  return `<section class="cd cal">
    <div class="cal__hd"><div class="cal__nav"><button type="button" class="cal__ar2" ${cd('calm')} data-v="-1" aria-label="Xem ${nm(-1)}">${P(IC.chl,20)}</button><h3>Tháng ${m+1}/${y}</h3><button type="button" class="cal__ar2" ${cd('calm')} data-v="1" aria-label="Xem ${nm(1)}">${P(IC.chr,20)}</button></div>
      <div class="acts">${ym!==t.slice(0,7)?`<button type="button" class="b b--o b--sm" ${cd('calm')} data-v="0">Về hôm nay</button>`:''}<button type="button" class="b b--do b--sm" ${cd('cday')} data-day="${ym===t.slice(0,7)?t:ym+'-01'}">${P(I.plus,16)}Thêm việc, ghi chú</button></div></div>
    ${gvCalm()?'':gvBar('lich')}
    ${ld||tet?`<div class="cal__lns">${ld?`<p class="cal__ln">${P(IC.flag,16)}<span>Mở bán <b class="num">${fd(ld[0])}</b>${dd>0?` · còn <b class="num">${dd}</b> ngày`:dd===0?' · <b>hôm nay</b>':` · đã bán được <b class="num">${-dd}</b> ngày`}</span></p>`:''}${tet?`<p class="cal__ln cal__ln--tet">${P(IC.moon,16)}<span>Tết ${AM.year(tet[1])}, mùng 1 là <b class="num">${fd(tet[0])}</b>${td>0?` · còn <b class="num">${td}</b> ngày`:' · <b>hôm nay</b>'}</span></p>`:''}</div>`:''}
    <div class="cal__leg"><span><i class="cal__k cal__k--ban"></i>Mở bán</span><span><i class="cal__k cal__k--moc"></i>Mốc kế hoạch</span><span><i class="cal__k cal__k--task"></i>Việc đến hạn</span><span><i class="cal__k cal__k--note"></i>Ghi chú</span><span><i class="cal__k cal__k--late"></i>Quá hạn</span><span><i class="cal__k cal__k--am"></i>Tết, lịch âm</span><span class="cal__lg2"><b class="cal__amx">13/11</b>ngày âm dưới ngày dương</span></div>
    <div class="cal__g" role="grid" aria-label="Lịch tháng ${m+1}/${y}"><div class="cal__w" role="row">${WD2.map(w=>`<span role="columnheader">${w}</span>`).join('')}</div><div class="cal__b">${Array.from({length:cells},(_,i)=>cell(i)).join('')}</div></div>
    <p class="xs cal__tip">Bấm vào một ngày để thêm việc đến hạn hoặc ghi chú cần lưu ý. Bấm vào việc, ghi chú để sửa.</p>${gvCalm()?gvBar('lich'):''}
  </section>
  <section class="cd cal__ag"><div class="hd"><h3>Trong tháng ${m+1}</h3><span class="xs">${days.length?days.length+' ngày có mục':''}</span></div>${days.length?`<div class="lst">${ag}</div>`:'<p class="xs">Tháng này chưa có việc, ghi chú hay mốc nào.</p>'}</section>`;
}
// Một ngày: mốc, việc đến hạn, ghi chú; thêm việc hoặc ghi chú cho đúng ngày này
function daySheet(c,d){
  const X=calMap(c).get(d)||[],e=amEv(d),a=AM.of(d),back=()=>daySheet(c,d),Mo=X.filter(x=>x.k==='moc'),T=X.filter(x=>x.k==='task'),N=X.filter(x=>x.k==='note');
  const st=x=>stOf(x)==='done'?tag('Đã xong','pos'):x.due<today()?tag('Quá hạn','neg'):stOf(x)==='doing'?tag('Đang làm','xanh'):tag('Cần làm');
  openSheet({key:'day-'+d,title:WD[dowOf(d)]+', '+fd(d),sub:`Âm lịch ${amTxt(d)}, năm ${AM.year(a[2])} · ${esc(c.name)}`,
    body:`${e?`<div class="cal__mr cal__mr--am${e.t?' is-tet':''}">${P(IC.moon,18)}<b>${esc(e.l)}</b><span class="xs">âm lịch</span></div>`:''}${Mo.length?`<div class="lst">${Mo.map(x=>`<div class="cal__mr${x.m?' is-ban':''}">${P(IC.flag,18)}<b>${esc(x.l)}</b><span class="xs">mốc kế hoạch</span></div>`).join('')}</div>`:''}
      <div class="fl"><span>Việc đến hạn</span>${T.length?`<div class="lst">${T.map(({x})=>`<button type="button" class="lr cal__tr" data-x="task" data-id="${x.id}"><span class="bv__dot" style="background:${AC[x.area]||'var(--nhat)'}"></span><span style="flex:1 1 auto;min-width:0"><b style="display:block${stOf(x)==='done'?';text-decoration:line-through;color:var(--nhat)':''}">${esc(x.name)}</b><span class="xs">${[x.area,x.assignee?'Người làm: '+x.assignee:''].filter(Boolean).map(esc).join(' · ')||'Chưa chọn mảng'}</span></span>${st(x)}</button>`).join('')}</div>`:'<p class="xs">Chưa có việc đến hạn ngày này.</p>'}</div>
      <div class="fl"><span>Ghi chú</span>${N.length?`<div class="lst">${N.map(({n})=>`<button type="button" class="lr cal__tr" data-x="note" data-id="${n.id}">${P(IC.lines,18)}<span style="flex:1 1 auto;min-width:0;white-space:pre-line">${esc(n.text)}</span></button>`).join('')}</div>`:'<p class="xs">Chưa có ghi chú.</p>'}</div>`,
    foot:`<button type="button" class="b b--do b--w" data-addt>${P(I.plus,16)}Thêm việc đến hạn ngày này</button><button type="button" class="b b--o b--w" data-addn>${P(I.plus,16)}Thêm ghi chú</button>`,
    bind(el){el.addEventListener('click',ev=>{const r=ev.target.closest('[data-x]');
      if(r)return r.dataset.x==='task'?taskSheet(c,+r.dataset.id,{after:back}):noteSheet(c,+r.dataset.id,{after:back});
      if(ev.target.closest('[data-addt]'))return taskSheet(c,null,{due:d,after:back});
      if(ev.target.closest('[data-addn]'))return noteSheet(c,null,{day:d,after:back})})}});
}
function noteSheet(c,id,o){
  o=o||{};const n=id?(D().notes||[]).find(x=>x.id===id):{on_date:o.day||today(),text:''};if(!n)return;
  const done=()=>{if(o.after)o.after();else closeSheet()};
  openSheet({key:'note-'+(id||'new'),title:id?'Sửa ghi chú':'Thêm ghi chú',sub:esc(c.name)+' · hiện trên Calendar',
    body:`<label class="fl"><span>Ngày</span><input class="in" type="date" name="d" value="${esc(n.on_date)}"></label>
      <label class="fl"><span>Ghi chú <small>mốc này cần lưu ý gì</small></span><textarea class="in" name="t" rows="4" maxlength="300" placeholder="VD Nhắc khách cũ chốt đơn trước ngày này" data-autofocus>${esc(n.text)}</textarea></label>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu ghi chú</button>${id?'<button type="button" class="b b--o b--w" data-del>Xoá ghi chú</button>':''}`,
    bind(el){el.addEventListener('click',async ev=>{const s=ev.target.closest('[data-save]'),x=ev.target.closest('[data-del]');
      if(x){if(!window.confirm('Xoá ghi chú này?'))return;return busy(x,async()=>{try{await save('note-delete',id,{});toast('Đã xoá ghi chú');done()}catch(e){fieldErr(el,errText(e))}})}
      if(!s)return;const d=el.querySelector('[name=d]').value,tx=el.querySelector('[name=t]').value.trim();
      if(!d)return fieldErr(el,'Chọn ngày.');if(!tx)return fieldErr(el,'Nhập nội dung ghi chú.');
      fieldErr(el,'');await busy(s,async()=>{try{await save('note',id||null,{...(id?{}:{campaign_id:c.id}),on_date:d,text:tx});toast('Đã lưu ghi chú');done()}catch(e){fieldErr(el,errText(e))}})})}});
}
function taskSheet(c,id,o){
  o=o||{};const t0=id?D().tasks.find(x=>x.id===id):{name:'',due:o.due||today(),area:S.tf||'Hàng',status:'todo',assignee:''};if(!t0)return;
  const t={...t0},lk=id?gvLink(id):null;
  const ppl=[...new Set(D().tasks.map(x=>x.assignee).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'vi')).slice(0,8),done=()=>{if(o.after)o.after();else closeSheet()};
  openSheet({key:'task-'+(id||'new'),title:id?'Sửa việc':'Thêm việc',sub:esc(c.name),
    body:`<label class="fl"><span>Việc</span><input class="in" name="name" value="${esc(t.name)}" autocomplete="off" maxlength="120" data-autofocus></label>
      <div class="fl"><label class="fl"><span>Người thực hiện <small>tuỳ chọn</small></span><input class="in" name="who" value="${esc(t.assignee||'')}" maxlength="40" autocomplete="off" placeholder="Tên người làm việc này"></label>${ppl.length?`<div class="chips" data-who>${ppl.map(n=>`<button type="button" class="chip" data-v="${esc(n)}" aria-pressed="${t.assignee===n}">${P(IC.user,14)}${esc(n)}</button>`).join('')}</div>`:''}</div>
      <div class="fl"><span>Cột</span>${seg('tst',stOf(t),COLS)}</div>
      <label class="fl"><span>Hạn <small>có hạn thì hiện trên Calendar${gvOn()?' và Google Calendar':''}</small></span><input class="in" type="date" name="due" value="${esc(t.due||'')}"></label>
      <div class="fl"><span>Mảng</span><div class="chips" data-chips>${AREAS.map(a=>`<button type="button" class="chip" data-v="${a}" aria-pressed="${t.area===a}"><span class="bv__dot" style="background:${AC[a]}"></span>${a}</button>`).join('')}</div></div>
      <label class="fl"><span>Ghi chú</span><textarea class="in" name="note" rows="3" maxlength="8000">${esc(t.note||'')}</textarea></label>
      ${lk?`<p class="gv__on">${P(IC.gcal,18)}<span>Việc này có trên Google Calendar${t.due?'':', chưa có hạn nên chưa hiện trên lịch'}.</span>${/^https:\/\//.test(lk.web||'')?`<a class="lk" href="${esc(lk.web)}" target="_blank" rel="noopener">Mở</a>`:''}</p>`:''}`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-save>Lưu việc</button>${id?'<button type="button" class="b b--o b--w" data-del>Xoá việc</button>':''}`,
    bind(el){bindSeg(el);const wi=el.querySelector('[name=who]'),wc=el.querySelector('[data-who]');
      if(wc)wi.addEventListener('input',()=>wc.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===wi.value.trim()))));
      el.addEventListener('click',async ev=>{const wh=ev.target.closest('[data-who] .chip');if(wh){const on=wh.getAttribute('aria-pressed')!=='true';wi.value=on?wh.dataset.v:'';wc.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(on&&b===wh)));return}
      const ch=ev.target.closest('[data-chips] .chip');if(ch){el.querySelectorAll('[data-chips] .chip').forEach(b=>b.setAttribute('aria-pressed',String(b===ch)));return}
      const s=ev.target.closest('[data-save]'),x=ev.target.closest('[data-del]');
      if(x){if(!window.confirm('Xoá việc "'+t.name+'"?'+(lk?'\nViệc này cũng bị xoá trên Google Calendar.':'')))return;return busy(x,async()=>{try{await save('task-delete',id,{});toast('Đã xoá việc');done()}catch(e){fieldErr(el,errText(e))}})}
      if(!s)return;const nm=el.querySelector('[name=name]').value.trim();if(nm.length<2)return fieldErr(el,'Nhập tên việc.');
      const a=el.querySelector('[data-chips] .chip[aria-pressed="true"]');fieldErr(el,'');
      const v={name:nm,assignee:wi.value.trim().replace(/\s+/g,' '),due:el.querySelector('[name=due]').value,area:a?a.dataset.v:'',note:el.querySelector('[name=note]').value,status:segVal(el,'tst')};
      if(id)Object.keys(v).forEach(k=>{const old=k==='status'?stOf(t):t[k]||'',now=k==='note'?v[k].trim():v[k];if(old===now)delete v[k]});
      if(id&&!Object.keys(v).length)return done();
      await busy(s,async()=>{try{await save('task',id||null,{...(id?{}:{campaign_id:c.id}),...v});toast('Đã lưu việc');done()}catch(e){fieldErr(el,errText(e))}})})}});
}

/* ---------------- Google Calendar: đồng bộ hai chiều việc (24/12/2026) ----------------
   Máy chủ (api/viec.js) so hai bên và chép qua lại. Ở đây chỉ gọi đồng bộ và hiện trạng thái:
   mở Lịch việc, Calendar thì hỏi Google mỗi 20 giây, tab khác mỗi 2 phút, vừa lưu việc thì đẩy ngay. */
const GV={run:false,again:null,at:0,err:'',moi:false,ket:[]};
const gv=()=>D().gviec||null,gvOn=()=>{const g=gv();return !!(g&&g.on)};
let GL=null;const gvLink=id=>{const g=gv();if(!g||!g.on)return null;if(!GL||GL.k!==g.links)GL={k:g.links,m:new Map((g.links||[]).map(l=>[+l.id,l]))};return GL.m.get(+id)||null};
const hm=s=>{const f=ft(s);return dayKey(s)===today()?f.slice(6):f};
// Việc đang mở mà chưa có bên Google
const gvWait=()=>gvOn()?D().tasks.filter(x=>stOf(x)!=='done'&&!gvLink(x.id)&&(D().campaigns.find(c=>c.id===x.campaign_id)||{}).status!=='settled').length:0;
const GVE={'het-quyen':['Google đã ngắt quyền. Nối lại để việc tiếp tục đồng bộ, việc cũ không bị trùng.',1],'thieu-quyen':['Google chưa cho sửa Việc cần làm. Nối lại và tick ô quyền đó.',1],
  'chua-bat-api':['Google Tasks API chưa bật trong Google Cloud. Bật xong bấm Thử lại.',0],'chua-co-chien-dich':['Có việc mới từ Google nhưng chưa có chiến dịch nào đang mở để nhận.',0]};
const NOI={huy:'Chưa nối: bạn đã đóng màn hình xin quyền của Google.','thieu-quyen':'Chưa nối được: ở màn hình Google cần tick ô cho xem và sửa Việc cần làm.','het-han':'Phiên nối đã hết hạn, bấm nối lại.','chua-cai':'Chưa có mã Google cho phần này trên Vercel. Thêm xong hai mã rồi bấm lại.',loi:'Google báo lỗi khi nối, bấm nối lại.'};
const gvErr=()=>{const g=gv();return g&&g.on?GV.err||g.err||'':''},gvCalm=()=>gvOn()&&!gvErr();
function gvMark(x){if(!gvOn()||stOf(x)==='done'&&!gvLink(x.id))return '';const l=gvLink(x.id);
  return l?`<span class="gv__m" title="Có trên Google Calendar${x.due?'':', chưa có hạn nên chưa hiện trên lịch'}">${P(IC.gcal,15)}</span>`:`<span class="gv__m gv__m--cho" title="Chờ đưa lên Google Calendar">${P(IC.cho,14)}</span>`}
function gvBar(ve){const g=gv();if(!g)return '';
  if(!g.on)return `<div class="gv gv--moi" data-gvbar="${ve}"><span class="gv__i">${P(IC.gcal,20)}</span><div class="gv__t"><b>Tạo việc một nơi, có ở cả hai</b><span>Việc trên Google Calendar tự vào đây và ngược lại. Chỉ lấy việc của Lành.</span>${S.gvm?`<span class="neg" role="alert">${esc(NOI[S.gvm]||NOI.loi)}</span>`:''}</div><a class="b b--o b--sm" href="/quan-ly/google?noi=viec&ve=${ve}" data-gvgo>Nối Google Calendar</a></div>`;
  const e=gvErr(),n=gvWait(),x=GVE[e];
  if(e)return `<div class="gv gv--loi" data-gvbar="${ve}"><span class="gv__i">${P(IC.gcal,20)}</span><div class="gv__t"><b>Google Calendar chưa đồng bộ được</b><span>${x?x[0]:'Google hoặc mạng đang bận, sẽ tự thử lại.'}${g.ok_at?` Lần gần nhất ${hm(g.ok_at)}.`:''}</span></div>${x&&x[1]?`<a class="b b--o b--sm" href="/quan-ly/google?noi=viec&ve=${ve}" data-gvgo>Nối lại</a>`:`<button type="button" class="b b--o b--sm${GV.run?' is-busy':''}" ${cd('gvnow')}>Thử lại</button>`}</div>`;
  return `<button type="button" class="gv" data-gvbar="${ve}" ${cd('gv')}><span class="gv__i${GV.run&&GV.show?' is-run':''}">${P(GV.run&&GV.show?IC.cho:IC.gcal,20)}</span><span class="gv__t"><b>Google Calendar</b><span>${GV.run&&GV.show||!g.ok_at?'Đang đồng bộ…':'Đã đồng bộ lúc '+hm(g.ok_at)}${GV.ket.length?` · <b class="warn">${GV.ket.length} việc chưa khớp</b>`:n?` · ${n} việc chờ đưa lên`:''}</span></span>${P(IC.chr,18)}</button>`}
const gvPaint=()=>document.querySelectorAll('[data-gvbar]').forEach(e=>{const h=gvBar(e.dataset.gvbar);if(h)e.outerHTML=h});
async function gvCall(body){const r=await fetch('/api/viec',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'upstream');return j}
// mode: auto (tự cập nhật), push (vừa lưu việc), now (bấm tay, soát đủ). Đang chạy thì xếp thêm một lượt, không chạy chồng
async function gvSync(mode){
  if(DEMO||!gvOn())return;
  if(GV.run){if(mode!=='auto')GV.again=mode==='now'||GV.again==='now'?'now':'push';return}
  GV.run=true;GV.show=mode!=='auto'||GV.moi;GV.at=Date.now();if(GV.show)gvPaint();let more=false;
  try{
    const n0=(gv().links||[]).length,moi=GV.moi,j=await gvCall({action:'sync',mode});GV.err='';if(!j.why)GV.ket=j.stuck||[];GV.moi=false;more=!!j.more;K.touch();
    const d=D(),del=j.deleted||[];if(j.state)d.gviec=j.state;
    (j.tasks||[]).forEach(r=>{const i=d.tasks.findIndex(x=>x.id===r.id);if(i>=0)d.tasks[i]=r;else d.tasks.push(r)});
    if(del.length)d.tasks=d.tasks.filter(x=>!del.some(y=>y.id===x.id));
    const err=gvErr();
    if(moi&&!err){const up=Math.max(0,(gv().links||[]).length-n0-(j.added||0));toast('Đã nối Google Calendar'+(up||j.added?': '+[up?up+' việc lên Google':'',j.added?j.added+' việc vào đây':''].filter(Boolean).join(', '):''))}
    else if(j.added)toast(j.added===1?'Có việc mới từ Google Calendar':'Có '+j.added+' việc mới từ Google Calendar');
    else if(del.length)toast(del.length===1?'Đã xoá "'+del[0].name+'" theo Google Calendar':'Đã xoá '+del.length+' việc theo Google Calendar');
    else if(mode==='now'&&!err)toast('Đã đồng bộ với Google Calendar');
  }catch(e){if(e.message!=='login')GV.err='mang'}
  if(mode==='now'&&gvErr())toast('Chưa đồng bộ được với Google Calendar');
  GV.run=false;GV.show=false;const a=GV.again;GV.again=null;render();gvPaint();
  if(a)gvSync(a);else if(more)gvSync('push');
}
function gvSheet(){const g=gv();if(!g||!g.on)return;const open=D().tasks.filter(x=>stOf(x)!=='done'&&gvLink(x.id)).length,li=esc(g.list||'Lành Gift');
  openSheet({key:'gv',title:'Google Calendar',sub:esc(g.email||''),
    body:`<div class="note note--la"><span>${P(I.check,18)}</span><span>${g.ok_at?'Đã đồng bộ lúc '+hm(g.ok_at)+'. ':''}${open} việc đang mở có ở cả hai nơi.</span></div>${GV.ket.length?`<div class="note"><span>${P(I.alert,18)}</span><span>Google chưa cho sửa: ${GV.ket.map(x=>'<b>'+esc(x)+'</b>').join(', ')}. Mở việc đó trên Google xem lại, dashboard sẽ tự thử lại.</span></div>`:''}
      <div class="fl"><span>Tạo việc từ Google Calendar</span><ol class="gv__ol"><li>Chọn <b>Việc cần làm</b>, không chọn Sự kiện.</li><li>Gõ <b>[Lành]</b> ở đầu tên việc, hoặc chọn danh sách <b>${li}</b>.</li></ol><span class="xs">Việc khác trong tài khoản Google này không hiện ở đây và không được lưu.</span></div>
      <div class="fl"><span>Đồng bộ những gì</span><div class="gv__kv"><b>Hai chiều</b><span>Tên, ngày, ghi chú, đánh dấu xong, xoá việc</span><b>Chỉ ở đây</b><span>Mảng, người thực hiện, cột Đang làm</span><b>Chỉ ở Google</b><span>Giờ hẹn và nhắc nhở</span></div></div>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-now>Đồng bộ ngay</button><button type="button" class="b b--o b--w" data-off>Ngắt kết nối</button>`,
    bind(el){el.addEventListener('click',async ev=>{const n=ev.target.closest('[data-now]'),o=ev.target.closest('[data-off]');
      if(n){closeSheet();return gvSync('now')}
      if(!o||!window.confirm('Ngắt kết nối Google Calendar?\nViệc ở hai bên giữ nguyên, chỉ thôi đồng bộ.'))return;
      await busy(o,async()=>{try{const j=await gvCall({action:'disconnect'});K.touch();D().gviec=j.state;GV.err='';closeSheet();render();toast('Đã ngắt Google Calendar')}catch(e){fieldErr(el,'Chưa ngắt được, thử lại.')}})})}})}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-gvgo]');if(a){a.classList.add('is-busy');setTimeout(()=>a.classList.remove('is-busy'),8000)}});

/* ---------------- sự kiện ---------------- */
let mv=true;
function goSub(k){S.sub=k;S.nst=0;mv=true;if(S.tab!=='chien-dich')K.setTab('chien-dich');else{K.hash();render();window.scrollTo({top:0})}gvTick()}
const gvTick=()=>{const hot=S.tab==='chien-dich'&&(S.sub==='viec'||S.sub==='lich');if(gvOn()&&!GV.run&&Date.now()-GV.at>(GV.moi?0:hot?18000:110000))gvSync(GV.moi?'now':'auto')};
// Tìm món ở Hàng và kho: lọc tại chỗ, không vẽ lại trang để ô tìm giữ con trỏ
function kNone(q,f){const t=(KSF.find(x=>x[0]===f)||[])[1];
  return q.trim()?`Không có món nào khớp "<b>${esc(q)}</b>"${t?` trong mục ${esc(t)}`:''}. Thử tên ngắn hơn, ${t?'bấm Tất cả, ':''}hoặc xoá ô tìm.`:`Không có món nào ở mục ${esc(t||'')}.`}
function kFilter(q){S.kq=q;kApply()}
// Lọc tại chỗ theo ô tìm và chip trạng thái (chip chỉ có ở cách xem Mua hàng)
function kApply(){const W=document.querySelector('#main')||document,q=S.kq||'',ch=W.querySelector('.ksf'),f=ch?S.kf||'':'',act=!!(q.trim()||f);let n=0;
  W.querySelectorAll('[data-kq]').forEach(r=>{const h=kqHit(q,r.dataset.kq)&&(!f||r.dataset.ks===f);r.hidden=!h;if(h&&r.tagName==='TR')n++});
  W.querySelectorAll('[data-kg]').forEach(g=>{g.hidden=act&&!g.querySelector('tr[data-kq]:not([hidden])')});
  W.querySelectorAll('tr[data-kgh]').forEach(h=>{let t=h.nextElementSibling,v=!act;while(t&&!t.hasAttribute('data-kgh')){if(t.hasAttribute('data-kq')&&!t.hidden)v=true;t=t.nextElementSibling}h.hidden=!v});
  if(ch)ch.querySelectorAll('[data-cd=kf]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===f)));
  const tot=W.querySelectorAll('tr[data-kq]').length,cnt=W.querySelector('[data-kcount]'),no=W.querySelector('[data-knone]');
  W.querySelectorAll('[data-kx]').forEach(e=>e.hidden=act);
  if(cnt)cnt.textContent=act?n+' / '+tot+' món':'';if(no){no.hidden=!(act&&!n);const v=no.querySelector('[data-knt]');if(v)v.innerHTML=kNone(q,f)}}
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-ksearch]');if(i)kFilter(i.value)});
document.addEventListener('keydown',e=>{const i=e.target.closest&&e.target.closest('[data-ksearch]');
  if(i&&e.key==='Escape'&&i.value){e.preventDefault();i.value='';kFilter('');return}
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName||''))&&!e.target.isContentEditable&&!document.querySelector('#sheet-root.on')){const k=document.querySelector('[data-ksearch],[data-ctq]');if(k){e.preventDefault();k.focus();k.select()}}});
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-cd]');if(!t)return;const a=t.dataset.cd,id=t.dataset.id!=null?+t.dataset.id:null,c=K.camp();
  if(a==='sub')return goSub(t.dataset.id);
  if(a==='tf'){S.tf=t.dataset.id;return render()}
  if(a==='add'){S.add=t.dataset.id;S.addd=null;render();return addFocus()}
  if(a==='addx'){S.add=null;return render()}
  if(a==='kv'){S.kv=t.dataset.v;return render()}
  if(a==='kf'){const v=t.dataset.v||'';S.kf=S.kf===v?'':v;return kApply()}
  if(a==='calm'){const v=+t.dataset.v,cur=S.calm||today().slice(0,7);if(!v)S.calm=today().slice(0,7);else{const x=new Date(Date.UTC(+cur.slice(0,4),+cur.slice(5,7)-1+v,1));S.calm=x.toISOString().slice(0,7)}return render()}
  if(!c)return;
  if(a==='nsg'){S.nsg={...(S.nsg||{}),[id]:!(S.nsg||{})[id]};return render()}
  if(a==='xinvon'){const N=ngan(c);return K.capSheet(c,{amount:N?N.short+N.q.cut:null,note:N?nsLoi(N)[1]+' '+nsLoi(N)[2]:''})}
  if(a==='item')itemSheet(c,id);else if(a==='mat')matSheet(c,id);else if(a==='matg')matSheet(c,null,{group_id:id||null});else if(a==='grp')grpSheet(c,id);else if(a==='buy')buySheet(c,id!=null?[id]:null);else if(a==='mv')mvSheet(c,id);else if(a==='exlink')buySheet(c,null,{expense:id});else if(a==='co')coSheet(c);else if(a==='jar')jarSheet(c);else if(a==='recv')recvSheet(c);else if(a==='loss')lossSheet(c);else if(a==='recv1')recvOne(c,id);else if(a==='ghichi')ghiChiSheet(c);else if(a==='task')taskSheet(c,id);else if(a==='note')noteSheet(c,id);else if(a==='gv')gvSheet();else if(a==='gvnow')gvSync('now');else if(a==='cday')daySheet(c,t.dataset.day);
  else if(a==='scen'){const d=draft(c),s=d.p.scen[id];d.p.sets.forEach(x=>{if(s.t[x.code]!=null)x.target=s.t[x.code]});['ads','ship','content'].forEach(k=>{if(s[k]!=null)d.p[k]=s[k]});d.hu=d.hu0;d.key=id;d.ask=false;render()}
  else if(a==='ask'){draft(c).ask=true;render()}else if(a==='no'){draft(c).ask=false;render()}else if(a==='undo'){S.pl=null;render()}
  else if(a==='ok')planSave(c,t);
  else if(a==='pack')busy(t,async()=>{try{await save('pack',id,{on:true});toast('Đã đánh dấu gói xong')}catch(err){toast(errText(err))}});
  else if(a==='mvdel'){if(window.confirm('Xoá dòng kho này?'))busy(t,async()=>{try{await save('stock-delete',id,{});toast('Đã xoá')}catch(err){toast(errText(err))}})}
});
document.addEventListener('change',async e=>{const t=e.target.closest('[data-cd="tick"]');if(!t)return;taskPut(+t.dataset.id,{status:t.checked?'done':'todo',pos:null})});
document.addEventListener('input',e=>{const t=e.target,c=t.dataset&&(t.dataset.rg||t.id==='nst')?K.camp():null;if(!c)return;if(t.dataset.rg)planInput(c,t);else nstInput(c,t)});

const CT=window.LanhCT?window.LanhCT({...K,IC,KQ,AM,WD,dowOf}):null;
return {SUBS,al,chuaGhi,subNav,costMini,tier,tierPrice,floor,plan,ngan,track,mocOf,nsDai,nsCho,nsChi,nsSau,
  view(c){return ({'theo-doi':rTrack,'ke-hoach':rPlan,'ngan-sach':rNgan,'gia-cost':rCost,kho:rStock,viec:rTasks,lich:rCal,content:CT&&CT.view}[S.sub]||rTrack)(c)},
  moved(){const x=mv;mv=false;return x},
  // Google Calendar: gọi sau mỗi lượt tải số liệu, sau khi lưu việc, và khi vừa nối xong quay về
  tick:()=>gvTick(),push:()=>gvSync('push'),noi(k){if(k==='xong'){GV.moi=true;S.gvm=null}else S.gvm=k},
  // Đang kéo thanh ở Kế hoạch thì lượt tự cập nhật 20 giây không vẽ lại màn hình
  // Đang kéo thẻ hoặc đang gõ thẻ mới ở Lịch việc cũng vậy
  busy(){const a=document.activeElement;if(dg&&dg.on)return true;if(CT&&S.tab==='chien-dich'&&S.sub==='content')return CT.yen();if(S.tab!=='chien-dich'||!a)return false;return S.sub==='ke-hoach'&&a.dataset&&!!a.dataset.rg||S.sub==='ngan-sach'&&nstOn||S.sub==='viec'&&!!(a.closest&&a.closest('[data-addform]')&&a.value)},
  // Hộp Ghi đơn: gợi ý giá theo bậc; hỏi lại khi bán dưới giá sàn
  underFloor(c,items){return items.map(i=>({i,f:floor(c,i.code)})).filter(x=>x.f&&x.i.price<x.f)},
  merge(j){const d=D(),up=(L,r)=>{const i=L.findIndex(x=>x.id===r.id);if(i>=0)L[i]=r;else L.push(r)};
    if(j.plan){d.plans.forEach(p=>{if(p.campaign_id===j.plan.campaign_id)p.status='old'});d.plans.unshift(j.plan)}
    if(j.campaign)up(d.campaigns,j.campaign);
    (j.materials||[]).forEach(m=>{if(m.active===false)d.materials=d.materials.filter(x=>x.id!==m.id);else up(d.materials,m)});
    // Danh sách kho luôn thay mảng mới để bộ đếm từng món tính lại
    if(j.stock){const A=d.stock_moves.slice();j.stock.forEach(r=>{const i=A.findIndex(x=>x.id===r.id);if(i>=0)A[i]=r;else A.unshift(r)});d.stock_moves=A}
    if(j.stock_deleted)d.stock_moves=d.stock_moves.filter(x=>x.id!==j.stock_deleted);
    if(j.expenses&&j.expenses.length){j.expenses.forEach(e=>up(d.expenses,e));d.expenses.sort((a,b)=>b.spent_on.localeCompare(a.spent_on)||b.id-a.id)}
    if(j.expense_deleted)d.expenses=d.expenses.filter(x=>x.id!==j.expense_deleted);if(j.expenses_deleted)d.expenses=d.expenses.filter(x=>!j.expenses_deleted.includes(x.id));
    if(j.group){if(!d.groups)d.groups=[];up(d.groups,j.group)}if(j.group_deleted&&d.groups)d.groups=d.groups.filter(x=>x.id!==j.group_deleted);
    if(j.task)up(d.tasks,j.task);if(j.task_deleted)d.tasks=d.tasks.filter(x=>x.id!==j.task_deleted);
    if(j.note){if(!d.notes)d.notes=[];up(d.notes,j.note)}if(j.note_deleted&&d.notes)d.notes=d.notes.filter(x=>x.id!==j.note_deleted);
    if(j.content){if(!d.contents)d.contents=[];up(d.contents,j.content)}if(j.content_deleted&&d.contents)d.contents=d.contents.filter(x=>x.id!==j.content_deleted);
    if(j.order)up(d.orders,j.order);if(j.expense)up(d.expenses,j.expense)}};
};
