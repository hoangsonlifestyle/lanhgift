"""Mặt trống đồng Ngọc Lũ vẽ phẳng, đúng thứ tự 16 vành và chiều chuyển động (ngược kim đồng hồ).
Tâm: ngôi sao 14 tia, xen giữa là hoạ tiết lông công.
Vành 1, 5, 11, 15: hàng chấm nhỏ. Vành 2, 4, 7, 9, 13, 14: vòng tròn chấm giữa có tiếp tuyến. Vành 3: chữ S gãy khúc.
Vành 6: người hoá trang lông chim, nhà sàn mái cong, giã gạo, đánh trống. Vành 8: hai nhóm 10 con hươu xen hai tốp chim (6 và 8).
Vành 10: 18 chim Lạc bay xen 18 chim đậu. Vành 12, 16: răng cưa.
Mọi hình quay đầu sang trái khi chân hướng vào tâm, tức đi ngược chiều kim đồng hồ.
Dùng cho cả bản SVG dự phòng (symbol #trongdong) lẫn tấm mặt nạ của phim giấy."""
import math, re
GOLD='#F2C25A'
f1=lambda v:('%.1f'%v).rstrip('0').rstrip('.') if '.' in '%.1f'%v else '%.1f'%v
def n(v):
    s=f1(v); return '0' if s in('-0','') else s
def pt(r,a):  # a: độ, 0 ở đỉnh, tăng theo chiều kim đồng hồ
    t=math.radians(a); return r*math.sin(t),-r*math.cos(t)
def P(*xy): return ' '.join(('M' if i==0 else 'L')+n(x)+','+n(y) for i,(x,y) in enumerate(xy))
def S(d,w): return f'<path d="{d}" stroke-width="{n(w)}"/>'
def F(d): return f'<path d="{d}" fill="{GOLD}" stroke="none" fill-rule="evenodd"/>'
def ring(r,w): return f'<circle r="{n(r)}" stroke-width="{n(w)}"/>'
def O(x,y,r): return f'M{n(x-r)},{n(y)}a{n(r)},{n(r)} 0 1,0 {n(2*r)},0a{n(r)},{n(r)} 0 1,0 {n(-2*r)},0Z'
def dots(r,k,w):
    p=2*math.pi*r/k; return f'<circle r="{n(r)}" stroke-width="{n(w)}" stroke-dasharray="0 {p:.3f}"/>'

# ---------- chim Lạc bay. Khung 0..895 x 50..400 (một nhịp của vành 10) ----------
def chimlac():
    fill=['M4,80C96,86 196,98 290,97C312,82 352,80 370,104L372,113L470,107C492,106 500,118 500,134L500,160L404,167C392,168 385,164 380,158C370,172 350,180 330,176C306,172 296,160 284,150C200,132 100,108 4,92C-3,90 -3,80 4,80Z',
          # khe mỏ, mắt, hai vòng chấm trên mào
          'M150,109C200,113 250,119 288,129C290,125 291,121 291,118C245,112 200,108 150,106Z', O(334,130,20),O(334,130,10),O(424,137,15.5),O(424,137,7),O(468,134,15.5),O(468,134,7)]
    o=F(''.join(fill))
    # lông mào
    o+=S('M394,103L374,62M418,101L400,60M442,100L425,60M466,99L450,61',11)
    # cổ và mình: hai đường chạy song song, uốn xuống rồi vút lên theo đuôi
    o+=S('M316,178C340,226 384,270 470,274C556,278 634,262 700,240',15)+S('M356,176C376,214 414,242 476,244C540,246 590,236 628,224',15)
    # đuôi xoè: viền, vạch ngang, chùm lông cuối
    o+=S('M596,226L862,130M640,266L884,208',12)
    o+=S('M650,222L660,246M682,211L692,238M714,200L725,230M746,190L757,222M778,179L789,214M808,169L819,206',7.5)
    o+=S('M836,164L894,146M842,181L902,166M848,198L906,188',9)
    # cánh trên: sống cánh, dải chấm, lông ngang, chùm lông đầu cánh
    o+=S('M521,238L521,98L541,60',12)+S('M545,226L545,104',9)
    o+=S('M560,226L592,222M560,208L594,205M560,190L595,188M560,172L596,170M560,154L596,152M560,136L597,134M560,118L598,116',9.5)
    o+=S('M548,100L566,62M568,100L586,62M588,100L606,62',9.5)
    # cánh dưới
    o+=S('M521,280L521,352L541,390',12)+S('M545,282L545,346',9)
    o+=S('M560,284L590,284M560,302L588,302M560,320L588,320M560,338L588,338',9.5)
    o+=S('M548,352L564,386M567,352L583,386M586,352L601,384',9.5)
    # hai chân duỗi sau, ngón xoè
    o+=S('M612,282L642,318L806,268M742,288L790,258M604,296L634,342L838,290M758,311L812,276',10)
    return o
# ---------- hai kiểu chim đậu, mỏ dài chúc xuống và mỏ ngắn vênh lên ----------
def chimdau1():   # mỏ dài khoẻ, ngậm mồi
    o=F('M36,190C70,186 104,188 134,184C152,170 184,166 206,172C246,178 280,192 302,212L296,230L326,246L322,268L300,296L274,326L256,314C244,306 226,300 206,292C186,288 160,278 140,264C104,244 64,218 36,200C32,197 32,191 36,190Z'
        +'M70,199C98,214 122,230 146,240C142,226 136,212 130,200Z'+O(176,204,15)+O(176,204,7)
        +'M206,214C232,214 262,222 284,240L278,250C256,234 230,226 204,228ZM200,246C224,246 248,256 268,274L260,284C242,268 222,260 198,260Z')
    return o+S('M226,300L234,342L204,366M246,308L254,342L268,368',10)+S('M190,374L286,374',9)
def chimdau2():   # mỏ ngắn vênh lên, đuôi cụt
    o=F('M104,176C116,190 128,200 144,206C158,190 186,186 206,194C246,200 282,212 304,232L300,248L328,262L322,284L276,336L258,322C240,316 222,310 206,304C182,300 160,290 150,272C146,262 142,250 136,240C120,230 106,216 98,198Z'
        +O(180,222,14)+O(180,222,6.5)+'M212,232C238,234 264,242 284,258L278,268C258,254 234,248 210,246ZM206,264C230,266 250,276 268,292L260,302C244,288 226,280 204,278Z')
    return o+S('M228,312L236,346L208,368M248,320L256,346L270,368',10)+S('M192,374L288,374',9)
# ---------- hươu: đực có sừng nhánh, cái không sừng. Khung 100 x 110, chân chạm 108 ----------
def huou(duc):
    o=F('M4,41C8,36 14,33 18,31C22,28 28,28 32,33C38,38 42,45 48,48C60,46 76,46 86,51C91,54 92,60 90,66C86,72 80,74 72,73C62,75 50,75 42,73C35,71 31,65 29,58C27,52 26,47 22,44C16,45 10,46 5,46C2,45 2,43 4,41Z'+O(22,36,2.6)
        +'M46,56C58,54 72,54 82,57L82,60C72,57.5 58,57.5 46,59.5ZM46,64C58,62.5 70,62.5 80,65L79,68C69,66 58,66 47,67.5Z')
    o+=S('M37,68C35,76 32,82 31,88L35,106M46,72C47,80 48,86 47,91L42,106M75,71C73,78 71,83 73,88L80,94L77,106M85,65C86,73 85,79 87,84L94,91L92,106',4.2)+S('M89,53C93,51 95,48 96,44',4)
    if duc: o+=S('M25,30C24,20 34,10 50,5M26,20L16,10M33,12L27,2M42,8L40,-2',3.4)+S('M31,31C33,23 42,17 56,15',3)
    else: o+=S('M27,30L36,21M31,33L41,27',4)
    return o
# ---------- chim mỏ ngắn bay của vành 8. Khung 100 x 80 ----------
def chimnho():
    o=F('M1,29C8,26 15,24 21,23C25,16 36,16 40,24C44,32 52,38 62,40L94,24L97,30L70,46L98,38L99,45L66,54C50,56 38,48 31,36C27,37 22,35 20,31C13,31 7,31 1,29Z'+O(30.5,25.5,3.4)
        # cánh trên và cánh dưới xoè, có khe lông
        +'M41,30L43,12C44,6 47,2 52,0L68,3C63,8 61,13 61,19L62,37C54,37 46,35 41,30ZM48,28L50,28L50.5,10L48.8,10ZM54,31L56,31L56,12L54.2,12Z'
        +'M46,55C52,57 58,57 65,55L66,66C67,71 69,75 73,79L58,79C52,75 48,70 47,64ZM52,60L52.8,72L54.6,72L54,60ZM58.5,60L59.5,72L61.3,72L60.5,60Z')
    return o
# ---------- người hoá trang lông chim. Khung 60 x 104, chân chạm 102 ----------
def nguoi(k):
    # đầu, mũ lông chim hình đầu chim, áo và váy xoè hai vạt
    o=F('M20,33C20,28 24,25 29,25C34,25 37,29 37,34C37,39 33,42 29,42C24,42 20,39 20,33Z'+O(26.5,33,2.2)+'M22,44L36,44L38,64L20,64ZM26,48L25,61L28,61L28,48ZM31,48L31,61L34,61L33,48Z')
    o+=S('M23,27C16,18 18,6 28,1M28,25C25,15 31,5 42,3M33,27C34,18 42,11 53,12M36,31C41,25 48,22 56,24',3.6)+S('M20,31L11,28',3)
    o+=S('M21,66L9,86M26,66L18,89M33,66L44,89M37,65L53,84',3.8)+S('M8,87L20,91M42,91L55,86',3)
    o+=S('M27,68L24,84L28,101L20,102M33,68L38,83L36,101L28,102',3.8)
    if k==0: o+=S('M23,47L12,55L6,46M36,48L45,56L52,50',3.6)+S('M7,60L5,30',3)+F('M-2,24C2,30 2,34 -2,40L10,36L10,28Z')          # cầm rìu
    elif k==1: o+=S('M23,47L13,54L9,46M35,48L25,56L12,50',3.6)+S('M19,38L8,46C2,44 0,32 4,14M8,46C8,34 9,22 12,8M8,46C13,38 14,28 13,20',2.8)   # thổi khèn
    elif k==2: o+=S('M23,47L12,52L7,60M36,48L42,58L36,64',3.6)+S('M12,26L3,98',3)+F('M-1,88L7,89L2,104Z')+S('M12,26L18,20M11,32L18,27M10,38L17,34',2.4)   # giáo lông chim chúc mũi
    else: o+=S('M23,47L11,50L3,42M36,48L46,44L53,36',3.6)                                                                          # vừa đi vừa múa
    return o
# ---------- nhà sàn mái cong hình thuyền, chim đậu trên nóc. Khung 130 x 104 ----------
def nhasan():
    o=S('M4,18C22,38 44,42 65,42C86,42 108,38 126,18',5)+S('M12,34C28,54 46,57 65,57C84,57 102,54 118,34',4)
    o+=S('M4,18C0,12 4,6 10,8M126,18C130,12 126,6 120,8',4)
    o+=S('M22,34L26,46M32,39L35,51M42,42L44,54M53,43L54,56M65,44L65,56M77,43L76,56M88,42L86,54M98,39L95,51M108,34L104,46',3)
    # chim trên nóc
    o+=F('M46,26L56,23C59,17 67,17 70,22C78,26 88,24 96,16L98,20C92,32 80,38 68,36C62,36 58,32 56,28Z'+O(62,22.5,2))
    # cột chống, sàn, vách, người ngồi trong nhà
    o+=S('M28,56L20,102M102,56L110,102',5)+S('M24,84L106,84',4.4)+S('M42,86L42,102M65,86L65,102M88,86L88,102',3.6)
    o+=S('M31,60L31,80M37,61L37,80M93,61L93,80M99,60L99,80',2.8)
    for x in (52,65,78): o+=F(O(x,64,4.2)+f'M{x-5},70L{x+5},70L{x+6},81L{x-6},81Z')
    return o
# ---------- nhà mái tròn. Khung 74 x 100 ----------
def nhatron():
    o=S('M6,100L6,58C6,26 22,10 37,10C52,10 68,26 68,58L68,100',4.8)+S('M16,100L16,60C16,36 26,22 37,22C48,22 58,36 58,60L58,100',3.4)
    o+=S('M7,50L16,54M10,38L19,44M16,27L24,34M24,17L30,26M37,11L37,22M50,17L44,26M58,27L50,34M64,38L55,44M67,50L58,54M6,64L16,66M6,78L16,79M68,64L58,66M68,78L58,79',3)
    o+=S('M37,10C31,4 33,-2 40,-3',3.4)+F(O(37,52,5.6)+'M30,60L44,60L46,78L28,78Z')+S('M34,80L32,98M41,80L43,98M30,63L22,72M44,63L52,72',3.4)
    return o
# ---------- đôi giã gạo chày đôi. Khung 92 x 104 ----------
def giagao():
    o=''
    for s in (1,-1):
        X=lambda x:46+s*(x-46)
        o+=F(O(X(16),36,6.4)+f'M{n(X(10))},45L{n(X(23))},45L{n(X(25))},66L{n(X(8))},66Z')
        o+=S(f'M{n(X(13))},31C{n(X(5))},22 {n(X(5))},12 {n(X(12))},5M{n(X(17))},30C{n(X(13))},20 {n(X(17))},9 {n(X(24))},7',3.4)
        o+=S(f'M{n(X(11))},67L{n(X(3))},88M{n(X(20))},67L{n(X(28))},86M{n(X(14))},68L{n(X(12))},101L{n(X(19))},102M{n(X(19))},68L{n(X(22))},84L{n(X(20))},102',3.6)
        o+=S(f'M{n(X(20))},48L{n(X(36))},40M{n(X(21))},56L{n(X(38))},56',3.4)
    o+=S('M36,10L43,84M56,10L49,84',4)+S('M34,12L28,6M36,18L30,13M58,12L64,6M56,18L62,13',2.6)
    return o+F('M35,82L57,82L52,93L58,103L34,103L40,93Z')
# ---------- sàn đánh trống: người ngồi trên cầm gậy gõ dàn trống đặt dưới. Khung 118 x 104 ----------
def dantrong():
    o=S('M4,60L114,60',4.6)+S('M10,62L6,102M108,62L112,102',4.2)
    for i in range(4):
        x=19+i*26.6
        o+=F(O(x+4,24,5.6)+f'M{n(x-2)},32L{n(x+9)},32L{n(x+13)},55L{n(x-5)},55Z')+S(f'M{n(x+2)},19C{n(x-4)},12 {n(x)},4 {n(x+7)},3M{n(x+7)},19C{n(x+6)},12 {n(x+11)},7 {n(x+17)},8',3)
        o+=S(f'M{n(x-1)},36L{n(x-8)},42M{n(x-8)},28L{n(x-7)},76',3)+F(f'M{n(x-13)},78L{n(x+4)},78L{n(x+1)},86L{n(x+5)},100L{n(x-14)},100L{n(x-10)},86Z'+f'M{n(x-8)},82L{n(x-1)},82L{n(x-1)},84L{n(x-8)},84Z')
    return o

# ---------- lắp cả mặt trống ----------
def lac(lap=True):
    """trả (defs, thân). Bán kính ngoài 482, sao bán kính 72 đúng như bản cũ để nối liền với mặt trời"""
    D=[]; B=[]; M=lambda i,g,t: D.append(f'<g id="{i}"><g transform="{t}">{g}</g></g>')
    U=lambda i,a,r=0: f'<use href="#{i}" transform="rotate({n(a)})"/>'
    # sao 14 tia và lông công
    star=[]
    for i in range(14): star+= [pt(72,i*360/14),pt(24,(i+.5)*360/14)]
    B.append(F(P(*star)+'Z'))
    lg=S('M0,-30C-5.4,-42 -6.4,-54 -4.6,-66M0,-30C5.4,-42 6.4,-54 4.6,-66',1.3)+S('M-2.4,-46L0,-42L2.4,-46M-2.8,-51L0,-47L2.8,-51',1)+f'<circle cy="-60" r="2.8" stroke-width="1.1"/>'+F(O(0,-60,1.1))
    D.append(f'<g id="tdg">{lg}</g>')
    for i in range(14): B.append(U('tdg',(i+.5)*360/14))
    B+=[ring(77,1.6)]
    def tron(rc,h,k,i,q=11,w=1.15):
        """vòng tròn chấm giữa có tiếp tuyến: k vòng chia đều, gộp nhóm cho gọn"""
        a=360/k; m=k//q; R=h*.40; g='';t=''
        for j in range(m):
            x,y=pt(rc,j*a); g+=O(x,y,R)
            al=math.acos(min(1,2*R/(2*math.pi*rc/k))); dr,da=R*math.sin(al),math.degrees(R*math.cos(al)/rc); t+=P(pt(rc+dr,j*a+da),pt(rc-dr,(j+1)*a-da))
            dt=pt(rc,j*a); D_.append(dt)
        dd=''.join(O(x,y,R*.30) for x,y in D_); D_.clear()
        D.append(f'<g id="{i}">{S(g+t,w)}{F(dd)}</g>'); return [U(i,s*360/q) for s in range(q)]
    D_=[]
    def saw(r0,r1,k,out,i,q=12):
        """răng cưa đặc, đáy một phía"""
        a=360/k; m=k//q; d=''
        for j in range(m): d+=P(pt(r0 if out else r1,(j-.44)*a),pt(r1 if out else r0,j*a),pt(r0 if out else r1,(j+.44)*a))+'Z'
        D.append(f'<g id="{i}">{F(d)}</g>'); return [U(i,s*360/q) for s in range(q)]
    # vành 1..5
    B+=[dots(81.6,60,2.3),ring(86,.9)]+tron(93.2,13.2,44,'tda')+[ring(100.4,.9)]
    a=360/40; sg=''
    for j in range(4): sg+=P(*[pt(r,(j+u)*a) for u,r in ((.06,108.6),(.06,103),(.38,103),(.62,117.8),(.94,117.8),(.94,112.2))])
    D.append(f'<g id="tdb">{S(sg,1.5)}</g>'); B+=[U('tdb',s*36) for s in range(10)]
    B+=[ring(120.4,.9)]+tron(127.6,13.2,55,'tdc')+[ring(134.8,.9),dots(139.2,96,2.3),ring(143.6,1.5)]
    # vành 6: người và nhà. Một nửa sáu người, nửa kia bảy người như trống thật
    rf=147.6; h6=64.; k=h6/104; HN={'tdn0':(nguoi(0),52),'tdn1':(nguoi(1),52),'tdn2':(nguoi(2),52),'tdn3':(nguoi(3),52),'tdns':(nhasan(),130),'tdnt':(nhatron(),76),'tdgg':(giagao(),92),'tddt':(dantrong(),120)}
    CX={'tdn0':29,'tdn1':29,'tdn2':29,'tdn3':29,'tdns':65,'tdnt':37,'tdgg':46,'tddt':59}
    for i,(g,w) in HN.items(): M(i,g,f'translate({n(-CX[i]*k)},{n(-rf-h6*.985)}) scale({k:.3f})')
    rm=rf+h6*.40
    for h,seq in enumerate((['tdn2','tdn1','tdn3','tdn0','tdn1','tdn3','tdns','tdgg','tddt','tdnt'],['tdn2','tdn1','tdn3','tdn0','tdn1','tdn3','tdn0','tdns','tdgg','tddt','tdnt'])):
        tot=sum(HN[i][1]*k for i in seq); gap=(math.pi*rm-tot)/len(seq); pos=0.
        for i in seq: w=HN[i][1]*k; B.append(U(i,h*180+(pos+gap/2+w/2)/rm*180/math.pi)); pos+=w+gap
    # vành 7..9
    B+=[ring(217,1.5)]+tron(224.6,13.6,99,'tdd')+[ring(232.2,1.5)]
    M('tdhd',huou(True),f'translate(-24,-292.5) scale(.51)'); M('tdhc',huou(False),'translate(-24,-292.5) scale(.51)'); M('tdcn',chimnho(),'translate(-22.5,-287) scale(.45)')
    # 10 hươu, 6 chim, 10 hươu, 8 chim
    sl=[('h',i) for i in range(10)]+[('c',i) for i in range(6)]+[('h',i) for i in range(10)]+[('c',i) for i in range(8)]; wd=lambda t:1.05 if t=='h' else .91; T=sum(wd(t) for t,_ in sl); q=0
    for t,i in sl: a=(q+wd(t)/2)/T*360; q+=wd(t); B.append(U('tdcn' if t=='c' else ('tdhd','tdhc')[i%2],a))
    B+=[ring(304,1.5)]+tron(311.6,13.6,132,'tde',q=12)+[ring(319.2,1.6)]
    # vành 10: chim Lạc
    r10=350.6; sc=2*math.pi*r10/18/895
    M('tdcl',chimlac(),f'translate(0,{n(-r10)}) scale({sc:.4f}) translate(-450,-225)')
    M('tdda',chimdau1(),f'rotate({n(-300*sc/r10*180/math.pi)}) translate(0,{n(-r10)}) scale({sc:.4f}) translate(-180,-229)'); M('tddb',chimdau2(),f'rotate({n(-300*sc/r10*180/math.pi)}) translate(0,{n(-r10)}) scale({sc:.4f}) translate(-180,-229)')
    for i in range(18): B+=[U('tdcl',i*20),U(('tdda','tddb')[i%2],i*20)]
    # vành 11..16
    B+=[ring(381.6,1.6),dots(387,204,2.6),ring(392.2,1)]+saw(394.6,408,120,True,'tdf')+[ring(410.4,1)]+tron(418,13.6,176,'tdh',q=16)+[ring(425.6,1)]+tron(433.2,13.6,176,'tdi',q=16)+[ring(440.8,1),dots(446.2,236,2.6),ring(451.4,1)]+saw(453.8,468,132,False,'tdk')+[ring(471,1.8),ring(480,3.2)]
    return ''.join(D),''.join(B)
def symbol():
    d,b=lac(); return f'<g fill="none" stroke="{GOLD}" stroke-linecap="round" stroke-linejoin="round">{d}</g>',f'<g id="trongdong" fill="none" stroke="{GOLD}" stroke-linecap="round" stroke-linejoin="round">{b}</g>'
def svg(px,col='#fff',bg=None,vb=482):
    d,b=symbol(); s=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{px}" height="{px}" viewBox="{-vb} {-vb} {2*vb} {2*vb}"><defs>{d}</defs>'+(f'<rect x="-500" y="-500" width="1000" height="1000" fill="{bg}"/>' if bg else '')+b+'</svg>'
    return s.replace(GOLD,col).replace('<use href=','<use xlink:href=')
if __name__=='__main__':
    import sys, resvg_py, cv2, numpy as np
    d,b=symbol(); print('dài',len(d)+len(b)); import gzip; print('nén',len(gzip.compress((d+b).encode())))
    px=int(sys.argv[1]) if len(sys.argv)>1 else 1800
    im=cv2.imdecode(np.frombuffer(bytes(resvg_py.svg_to_bytes(svg_string=svg(px,'#F3CD84','#C3301F'),skip_system_fonts=True)),np.uint8),1); cv2.imwrite('/tmp/trong.png',im); print(im.shape)
