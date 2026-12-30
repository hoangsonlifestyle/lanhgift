/* Tab Content trong Chiến dịch: câu trả lời khách và bài đăng, bấm Copy là dán được vào Zalo, Messenger, Facebook.
   Bản gốc nằm ở đây; Sơn sửa, thêm, ẩn trên màn hình thì lưu ở bảng campaign_contents (key trùng bản gốc = bản Sơn sửa).
   {giá Sum Vầy}, {giá Đoàn Viên} tự đổi theo giá set đang bán của chiến dịch; {phí ship thấp nhất} là 30.000đ, từ 30/01 là 50.000đ. [ngoặc vuông] là chỗ phải điền trước khi gửi.
   Giọng viết theo 33 bài Tết 2026 trên facebook.com/lanhgift: xưng Lành, gọi khách ơi, cả nhà; câu ngắn, vui; kết bằng nha, nhen, ạ. */
window.LANH_CONTENT=(()=>{'use strict';
const GR={
  'tra-loi':[['mo-dau','Mở đầu'],['set','Thông tin set'],['mut','Mứt và trà'],['ship','Giá và ship'],['dat','Đặt hàng'],['kho','Câu khó'],['khach-cu','Khách cũ']],
  'bai-dang':[['mo-ban','Mở bán'],['giu-nhip','Giữ nhịp tháng 1'],['chot-don','Chốt đơn, chúc Tết'],['moi-ngay','Bài ngắn']]};
// [mã, nhóm, tên, dùng khi nào, nội dung, {tu: dùng từ ngày, den: dùng tới hết ngày}]
const TL=[
['tl-chao','mo-dau','Khách mới nhắn, hỏi chung chung','Khách nhắn “hi”, “tư vấn em”, “shop ơi”',
`Dạ Lành chào khách ạ 🌿
Tết này nhà Lành có 2 set quà, xếp trong giỏ tre đan tay:

🔴 Set Sum Vầy {giá Sum Vầy}: 3 hũ mứt 250ml. Hợp tặng bạn bè, đồng nghiệp.
🟡 Set Đoàn Viên {giá Đoàn Viên}: 4 hũ mứt 500ml, trà hoa đậu biếc và bao lì xì. Hợp biếu gia đình, đối tác.

Khách tặng ai, cần mấy giỏ và nhận ngày nào để Lành tư vấn kỹ hơn nha?`],
['tl-gia','mo-dau','“Giá bao nhiêu vậy shop?”','',
`Dạ giá 2 set năm nay đây ạ:
🔴 Set Sum Vầy: {giá Sum Vầy}
🟡 Set Đoàn Viên: {giá Đoàn Viên}

Giá này có sẵn giỏ tre và gói quà, chưa gồm phí ship (từ {phí ship thấp nhất}). Khách nhận quà rồi mới thanh toán ạ.
Khách thích set nào để Lành gửi ảnh với từng món bên trong nha?`],
['tl-con-hang','mo-dau','“Shop còn hàng không ạ?”','Xem Hàng và kho trước khi gửi',
`Dạ còn khách ơi! Khách lấy set nào, mấy giỏ, nhận ngày nào để Lành giữ hàng liền nha 🧺`],
['tl-xem-anh','mo-dau','“Cho mình xem ảnh thật”','Gửi kèm 2, 3 ảnh chụp thật',
`Dạ ảnh thật của 2 set đây khách ơi 📸
Khách muốn ngắm kỹ hơn thì ghé lanhgift.com nha. Giỏ Đoàn Viên trên đó xoay được, mở từng hộp ra coi luôn ạ.`],
['tl-binh-luan','mo-dau','Trả lời bình luận hỏi giá dưới bài','Nhắn tin cho khách trước rồi mới trả lời bình luận',
`Dạ Lành nhắn tin cho khách rồi ạ, khách xem tin nhắn chờ giúp Lành nha 🌿 Cần gấp thì khách nhắn Zalo 0976 723 931 cho nhanh ạ.`],
['tl-im-lang','mo-dau','Khách hỏi xong rồi im','Nhắn lại sau 1 ngày, chỉ nhắn một lần',
`Dạ Lành nhắn khách chút xíu thôi ạ 🌿 Khách còn phân vân giữa 2 set không, để Lành gợi ý theo người nhận nha?
Khách cần quà trước ngày nào thì nói Lành một tiếng, Lành canh lịch giao cho khỏi trễ ạ.`],
['tl-tu-dong','mo-dau','Tin trả lời tự động','Dán vào mục tin nhắn tự động của page và Zalo',
`Dạ Lành chào khách ạ 🌿 Lành nhận được tin rồi, đang gói quà nên trả lời chậm chút xíu thôi nha.
Khách để lại giúp Lành: tặng ai, set nào, mấy giỏ, ngày cần nhận. Lành xem là trả lời liền ạ!
Trong lúc chờ, khách ghé lanhgift.com xem trước 2 set quà nha. Cần gấp thì nhắn Zalo 0976 723 931 ạ.`],

['tl-sum-vay','set','Set Sum Vầy, đầy đủ','Gửi kèm ảnh set',
`🔴 SET SUM VẦY · {giá Sum Vầy}
Quà Tết nhẹ nhàng, tinh tế cho bạn bè, đồng nghiệp.

Bao gồm:
• 3 hũ mứt 250ml: sấu giòn chua cay, mơ cam thảo, mơ nho vàng
• Giỏ tre đan thủ công, sau Tết còn dùng tiếp
• Gói quà Lành Gift, gói tay từng hộp

Mứt dùng trong 1 năm, để nơi thoáng mát.
Ship từ {phí ship thấp nhất}, khách nhận quà rồi mới thanh toán ạ 🌿`],
['tl-doan-vien','set','Set Đoàn Viên, đầy đủ','Gửi kèm ảnh set',
`🟡 SET ĐOÀN VIÊN · {giá Đoàn Viên}
Quà Tết đủ đầy cho gia đình, người thân và đối tác.

Bao gồm:
• 4 hũ mứt 500ml: sấu giòn chua cay, mơ cam thảo, mận vàng dẻo rừng, táo ta sấy dẻo
• 1 hũ trà hoa đậu biếc để mời khách đầu năm
• 1 set bao lì xì Xuân Ánh Nguyệt để mừng tuổi
• Giỏ tre đan thủ công, sau Tết còn dùng tiếp
• Gói quà Lành Gift, gói tay từng hộp

Mứt dùng trong 1 năm, để nơi thoáng mát.
Ship từ {phí ship thấp nhất}, khách nhận quà rồi mới thanh toán ạ 🌿`],
['tl-so-sanh','set','“Hai set khác nhau chỗ nào?”','',
`Dạ khác nhau ở độ đủ đầy khách nha:

🔴 Sum Vầy {giá Sum Vầy}: 3 vị mứt, hũ 250ml. Gọn nhẹ, hợp tặng bạn bè, đồng nghiệp.
🟡 Đoàn Viên {giá Đoàn Viên}: 4 vị mứt, hũ 500ml to gấp đôi, thêm trà hoa đậu biếc và bao lì xì. Hợp biếu ba mẹ, họ hàng, đối tác.

Cả hai đều nằm trong giỏ tre đan tay, gói quà sẵn. Khách tặng ai để Lành chọn giúp nha?`],
['tl-goi-y','set','“Tặng sếp, tặng ba mẹ thì chọn set nào?”','',
`Dạ Lành gợi ý vầy nha khách:
• Bạn bè, đồng nghiệp: Set Sum Vầy, nhẹ nhàng mà vẫn chỉn chu
• Ba mẹ, ông bà, họ hàng: Set Đoàn Viên, hũ to cả nhà ăn chung, có trà mời khách
• Sếp, đối tác: Set Đoàn Viên, đủ đầy, biếu trang trọng hơn

Khách tặng nhiều người khác nhau thì lấy cả 2 set trong một đơn cũng được ạ.`],

['tl-loai-mut','mut','“Mứt năm nay có loại gì?”','',
`Dạ mứt Tết năm nay nhà Lành có 5 vị ạ:
• Sấu giòn chua cay: giòn, vừa chua vừa cay, ăn một miếng là muốn miếng nữa
• Mơ cam thảo: chua ngọt, thơm mùi cam thảo
• Mơ nho vàng: chua chua ngọt ngọt, dễ ăn
• Mận vàng dẻo rừng: dẻo, chua dịu
• Táo ta sấy dẻo: dẻo, ngọt thanh

Set Sum Vầy có 3 vị đầu. Set Đoàn Viên có sấu, mơ cam thảo, mận và táo ạ.`],
['tl-doi-vi','mut','“Đổi vị mứt trong set được không?”','',
`Dạ mứt trong mỗi set Lành phối sẵn rồi nên chưa đổi vị được ạ, khách thông cảm giúp Lành nha 🙏
🔴 Set Sum Vầy: sấu giòn chua cay, mơ cam thảo, mơ nho vàng
🟡 Set Đoàn Viên: sấu giòn chua cay, mơ cam thảo, mận vàng dẻo rừng, táo ta sấy dẻo
Khách thích vị nào hơn để Lành gợi ý set hợp nha?`],
['tl-mut-vi','mut','“Mứt có ngọt quá không, có cay không?”','',
`Dạ mứt năm nay đa phần chua ngọt, dễ nhâm nhi khách ơi. Riêng hũ sấu giòn có vị cay, nhà có em bé hoặc người không ăn cay thì khách dặn người nhận giúp Lành nha 🌶️`],
['tl-tra','mut','“Trà hoa đậu biếc pha sao?”','',
`Dạ dễ lắm khách ơi! Cho ít trà vào ấm, rót nước nóng, đợi vài phút là nước lên màu xanh biếc. Vắt thêm miếng chanh, trà chuyển qua màu tím, mời khách đầu năm nhìn vui lắm ạ 💙
Khách thích ngọt thì thêm chút mật ong nha.`],
['tl-han-dung','mut','“Để được bao lâu, bảo quản sao?”','',
`Dạ mứt dùng trong 1 năm, khách để nơi thoáng mát, tránh nắng là được ạ. Mở nắp rồi thì đậy kín lại và dùng sớm cho ngon nha 🌿`],
['tl-dung-tich','mut','“Mỗi hũ bao nhiêu gram?”','',
`Dạ hũ mứt nhà Lành tính theo dung tích ạ: Set Sum Vầy là hũ 250ml, Set Đoàn Viên là hũ 500ml, to gấp đôi, cả nhà nhâm nhi mấy ngày Tết luôn khách ơi 🌿`],
['tl-thanh-phan','mut','“Thành phần mứt có gì?”','Khách hỏi chất bảo quản, nơi sản xuất: gửi ảnh nhãn hũ, trả lời đúng như nhãn ghi',
`Dạ thành phần chính là trái cây đúng như tên từng hũ ạ: sấu, mơ, nho vàng, mận vàng và táo ta.
Khách cần xem kỹ hơn thì Lành chụp nhãn từng hũ gửi khách liền. Khách hoặc người nhận kiêng món nào thì nói Lành kiểm giúp trước khi gói nha 🌿`],
['tl-suc-khoe','mut','“Người tiểu đường, mẹ bầu, em bé dùng được không?”','Không tư vấn thay bác sĩ',
`Dạ mứt có đường, nên người tiểu đường hoặc đang ăn kiêng thì khách hỏi bác sĩ trước giúp Lành nha. Mẹ bầu và người đang uống thuốc cũng nên hỏi bác sĩ trước khi dùng trà hoa đậu biếc ạ.
Em bé ăn mứt thì người lớn xem kỹ có hạt không, bỏ hạt và xé nhỏ rồi mới cho bé ăn nha 🙏`],
['tl-hu','mut','“Hũ với giỏ ăn xong dùng làm gì?”','',
`Dạ hũ dùng lại được khách ơi! Ăn hết mứt, khách rửa sạch, lau khô là đựng hạt, đựng kẹo được ạ. Giỏ tre cũng vậy, sau Tết để trái cây hay đồ lặt vặt đều xinh ♻️`],

['tl-ship','ship','“Phí ship bao nhiêu, bao lâu tới?”','Dùng tới hết 29/01',
`Dạ phí ship nhà Lành đây ạ 🚚
• Nội thành TP.HCM: 30.000đ, giao trong 4 giờ
• Đi tỉnh: 50.000đ, giao trong 3 ngày
Mỗi phí ship gửi được tối đa 2 giỏ.

Từ 30/01 ship nội thành vào giá Tết, 50.000 đến 100.000đ. Đơn đi tỉnh Lành nhận tới hết 28/01. Khách đặt sớm cho nhẹ ship nha!`,{den:'2027-01-29'}],
['tl-ship-tet','ship','Phí ship cận Tết','Dùng từ 30/01 tới 04/02',
`Dạ từ 30/01 phí ship vào giá Tết ạ 🚚 Nội thành TP.HCM 50.000 đến 100.000đ tuỳ khu vực, mỗi phí ship gửi được tối đa 2 giỏ.
Khách cho Lành xin địa chỉ nhận, Lành báo đúng số rồi mới chốt đơn nha. Đơn đi tỉnh Lành đã chốt hôm 28/01 để quà kịp về trước Tết ạ.`,{tu:'2027-01-30'}],
['tl-tinh','ship','“Bên mình có ship tỉnh không em?”','Dùng tới hết 28/01',
`Dạ có khách ơi, bên em ship mọi miền tổ quốc ạ 🌿 Đi tỉnh 50.000đ cho tối đa 2 giỏ, tầm 3 ngày là tới.
Khách đặt chậm nhất 28/01 để quà kịp về trước Tết nha. Cho Lành xin tỉnh thành nhận hàng với số giỏ ạ.`,{den:'2027-01-28'}],
['tl-nhieu-gio','ship','“Mua 3, 4 giỏ thì ship tính sao?”','Dùng tới hết 29/01',
`Dạ cứ 2 giỏ là một phí ship ạ. 3 đến 4 giỏ gửi về cùng một chỗ là 2 phí: nội thành 60.000đ, đi tỉnh 100.000đ.
Mỗi giỏ gửi một nơi thì Lành tính ship theo từng địa chỉ. Khách gửi danh sách nơi nhận, Lành cộng sẵn cho khách xem trước nha.`,{den:'2027-01-29'}],
['tl-thanh-toan','ship','“Có phải chuyển khoản trước không?”','',
`Dạ không cần đâu khách ơi. Khách nhận quà rồi mới thanh toán, gồm tiền quà và phí ship ạ. Khách muốn chuyển khoản trước cũng được nha 🌿`],
['tl-giam-gia','ship','“Có giảm giá không shop?”','Sửa lại khi Lành mở ưu đãi',
`Dạ 2 set đang bán theo giá niêm yết: Sum Vầy {giá Sum Vầy}, Đoàn Viên {giá Đoàn Viên} ạ. Khi nào có ưu đãi, Lành đăng liền trên page để cả nhà cùng biết nha.
Mẹo nhỏ cho khách: gom 2 giỏ gửi về cùng một chỗ thì chỉ tốn một phí ship ạ 🌿`],
['tl-che-mac','ship','“Sao mắc vậy?”','',
`Dạ Lành hiểu ạ. Mỗi giỏ nhà Lành là giỏ tre đan tay, mứt chọn từng loại, từng hộp đều gói tay, nên người nhận mở ra là thấy mình được để tâm 🌿
Khách muốn nhẹ ngân sách hơn thì Set Sum Vầy {giá Sum Vầy} vẫn đủ giỏ tre và gói quà chỉn chu ạ. Khách tính tầm bao nhiêu một phần để Lành gợi ý nha?`],
['tl-cua-hang','ship','“Shop ở đâu, ghé xem được không?”','',
`Dạ Lành bán online nên chưa có cửa hàng để khách ghé ạ. Khách xem từng set ở lanhgift.com, hoặc để Lành gửi ảnh, video thật qua đây nha. Khách nhận quà rồi mới thanh toán nên cứ yên tâm ạ 🧺`],

['tl-dat','dat','“Đặt sao shop?”','',
`Dạ khách gửi Lành mấy thông tin này nha:
1. Set và số giỏ:
2. Tên người nhận:
3. Số điện thoại:
4. Địa chỉ nhận:
5. Ngày muốn nhận:

Lành báo lại tổng tiền với phí ship rồi lên đơn liền ạ 🎁`],
['tl-xac-nhan','dat','Xác nhận đơn','Điền phần trong ngoặc vuông rồi gửi',
`Dạ Lành xác nhận đơn của khách nha ✅
• Quà: [số giỏ] Set [tên set]
• Người nhận: [tên], [số điện thoại]
• Địa chỉ: [địa chỉ]
• Ngày giao: [ngày]
• Trả khi nhận hàng: [tiền quà] + ship [phí ship] = [tổng]

Khách xem giúp Lành đúng hết chưa ạ? Đúng rồi là Lành gói quà liền nha 🌿`],
['tl-gui-tang','dat','“Gửi thẳng cho người nhận, đừng để giá được không?”','Khách chọn chuyển khoản trước thì gửi kèm thông tin chuyển khoản',
`Dạ được khách ơi 🎁 Lành giao thẳng cho người nhận, trong giỏ không để giá ạ.
Khách chuyển khoản trước tiền quà với phí ship thì người nhận không phải trả gì. Khách muốn thu tiền lúc nhận hàng (COD) thì dặn Lành trước nha.
Khách cho Lành xin tên, số điện thoại, địa chỉ người nhận và tên người tặng ạ.`],
['tl-dang-giao','dat','Báo đơn đang giao','',
`Dạ giỏ quà của khách lên đường rồi ạ 🛵 Nội thành khoảng 4 giờ, đi tỉnh khoảng 3 ngày là tới. Khách để ý điện thoại để shipper gọi giúp Lành nha!`],
['tl-thiep','dat','“Có in thiệp, ghi lời chúc không?”','Báo phí trước khi in, nếu thiệp đó có tính phí',
`Dạ Lành có hỗ trợ in thiệp gửi kèm quà ạ 💌 Tuỳ yêu cầu mà thiệp miễn phí hoặc có tính thêm phí, Lành báo trước rồi mới in nha.
Khách gửi Lành lời chúc, tên người tặng và số giỏ cần thiệp ạ.`],
['tl-yeu-cau','dat','“Mua lẻ từng hũ mứt được không?”','Kiểm hàng xong mới trả lời khách được hay không',
`Dạ khách muốn lấy vị nào, mấy hũ ạ? Lành kiểm hàng xíu rồi báo lại khách liền nha 🌿`],
['tl-doi-don','dat','“Mình muốn đổi ngày, đổi địa chỉ”','',
`Dạ được ạ, khách gửi Lành tên, số điện thoại đã đặt và thông tin mới nha. Đơn chưa giao thì Lành đổi liền. Đơn đã lên đường thì Lành gọi shipper hỏi rồi báo lại khách ngay ạ.`],
['tl-cam-on','dat','Sau khi khách nhận quà','Gửi 1 ngày sau khi giao xong',
`Dạ Lành cảm ơn khách đã chọn quà nhà Lành Tết này ạ 🌿 Quà tới nơi ổn không khách, người nhận có thích không ạ?
Khách thấy vui thì để lại cho Lành vài dòng ở đây nha: https://g.page/r/CTLkXfZvhdN2EBM/review
Chúc khách và gia đình một cái Tết an lành!`],

['tl-loi','kho','Khách báo hàng vỡ, thiếu, lỗi','Trả lời càng sớm càng tốt',
`Dạ Lành xin lỗi khách ạ. Khách chụp giúp Lành ảnh giỏ, hũ bị lỗi và thùng hàng, kèm số điện thoại đặt đơn nha. Lành kiểm tra liền và báo cách xử lý cho khách sớm nhất ạ 🙏`],
['tl-doi-tra','kho','“Không ưng có đổi trả được không?”','',
`Dạ được ạ. Trong 3 ngày từ lúc nhận, hàng còn nguyên vẹn thì Lành nhận đổi trả, hoàn tiền 100%. Khách nhắn Lành số điện thoại đặt đơn và lý do để Lành hỗ trợ nha 🌿`],
['tl-tre','kho','Đơn tới trễ','Gọi bên giao hàng xong thì báo lại khách',
`Dạ Lành xin lỗi vì khách phải chờ ạ. Lành đang gọi bên giao hàng kiểm tra đơn của khách, có tin là Lành báo ngay. Khách cần quà trước mấy giờ để Lành hối giúp nha 🙏`],
['tl-cong-ty','kho','Công ty hỏi số lượng lớn, VAT, in logo','Mùa này Lành chỉ bán khách lẻ',
`Dạ mùa này Lành tập trung khách lẻ, chưa nhận in logo và chưa xuất hoá đơn VAT ạ. Bên mình chỉ cần quà tặng, không cần hoá đơn thì cho Lành xin số giỏ với ngày nhận, Lành xem hàng rồi báo lại liền nha 🌿`],
['tl-can-tet','kho','“Sát Tết rồi còn giao không?”','Dùng từ 29/01 tới 04/02',
`Dạ nội thành TP.HCM Lành nhận đơn tới hết 28 Tết (04/02) ạ. Đơn đi tỉnh Lành đã chốt hôm 28/01 để quà kịp về.
Phí ship cận Tết cao hơn ngày thường, Lành báo đúng số trước khi chốt đơn nha. Khách ở khu nào để Lành xem ship liền ạ?`,{tu:'2027-01-29'}],

['tl-khach-cu','khach-cu','Nhắn khách đã mua Tết năm ngoái','Gửi từng người, từ 01/01',
`Dạ Lành chào khách ạ 🌿 Tết năm ngoái khách đã chọn quà nhà Lành, Lành vẫn nhớ và cảm ơn nhiều lắm.
Tết Đinh Mùi này Lành có 5 vị mứt mới, vẫn nằm trong giỏ tre đan tay:

🔴 Set Sum Vầy {giá Sum Vầy}: sấu giòn chua cay, mơ cam thảo, mơ nho vàng, hũ 250ml
🟡 Set Đoàn Viên {giá Đoàn Viên}: sấu giòn chua cay, mơ cam thảo, mận vàng dẻo rừng, táo ta sấy dẻo, hũ 500ml, thêm trà hoa đậu biếc và bao lì xì

Khách cần quà cho ai thì nhắn Lành giữ trước nha. Năm nay chưa cần cũng không sao, Lành chúc khách một năm mới thật an lành ạ!`,{tu:'2027-01-01'}],
['tl-nhac-chot','khach-cu','Nhắc khách trước hạn đơn tỉnh','Gửi từ 25/01 tới 27/01',
`Dạ Lành nhắc nhẹ khách xíu ạ: đơn đi tỉnh Lành nhận tới hết 28/01 để quà kịp về trước Tết. Khách còn giỏ nào cần gửi thì nhắn Lành set, số giỏ và địa chỉ, Lành gói liền nha 🧺`,{tu:'2027-01-25',den:'2027-01-28'}]
];
// [mã, nhóm, tên, ngày gợi ý, ảnh hoặc video đi kèm, nội dung]
const BD=[
['bd-nha-hang','mo-ban','Nhá hàng trước ngày mở bán','2026-12-31','Ảnh giỏ tre còn trống, hoặc hũ mứt che bớt nhãn',
`CÒN MỘT ĐÊM NỮA THÔI LÀ NHÀ LÀNH MỞ BÁN QUÀ TẾT 🌿
Năm nay 5 vị mứt mới toanh, giỏ tre vẫn đan tay, từng hộp vẫn tự tay Lành gói.
Cả nhà đoán thử trong giỏ có mứt gì nè? Gợi ý: có một món ăn vô nhăn mặt mà tay vẫn bốc tiếp 😆
Hẹn cả nhà ngày mai, 01/01 nha!
#lanhgift #quatet`],
['bd-mo-ban','mo-ban','Mở bán, giới thiệu 2 set','2027-01-01','Ảnh 2 set chụp chung. Ghim bài này lên đầu page',
`LÀNH GIFT – GIỎ QUÀ TẾT ĐINH MÙI 2027 CHÍNH THỨC MỞ BÁN 🌿

Tết là dịp để trao nhau những điều tốt lành. Lành Gift mang đến những giỏ quà Tết mộc mạc nhưng chỉn chu, được tạo nên từ tinh thần sống xanh, an lành, tử tế.

Không chạy theo hộp quà cầu kỳ hay hình thức phô trương, Lành lựa chọn con đường khác:
🧺 Giỏ tre đan thủ công 100%
🌱 Mứt chọn lọc kỹ, 5 vị mới cho mùa này
♻️ Nói không với nhựa dùng một lần
🎁 Đóng gói thủ công, mộc mạc nhưng tinh tế

CÁC SET QUÀ TẾT NHÀ LÀNH
🔴 SET SUM VẦY – {giá Sum Vầy}
Phù hợp làm quà Tết nhẹ nhàng, tinh tế cho bạn bè, đồng nghiệp.
Bao gồm:
03 hũ mứt 250ml:
• Sấu giòn chua cay
• Mơ cam thảo
• Mơ nho vàng
Giỏ tre đan thủ công
Gói quà Lành Gift

🟡 SET ĐOÀN VIÊN – {giá Đoàn Viên}
Phù hợp làm quà Tết cho gia đình, người thân và đối tác.
Bao gồm:
04 hũ mứt 500ml:
• Sấu giòn chua cay
• Mơ cam thảo
• Mận vàng dẻo rừng
• Táo ta sấy dẻo
01 hũ trà hoa đậu biếc
Set bao lì xì Xuân Ánh Nguyệt
Giỏ tre đan thủ công
Gói quà Lành Gift

🚚 Ship từ 30.000đ, giao toàn quốc, nhận quà rồi mới thanh toán.
📩 Nhắn tin cho Lành hoặc Zalo 0976 723 931 để được tư vấn và đặt quà. Hàng gói tay nên số lượng có hạn cho mùa Tết này nha cả nhà!

#lanhgift #quatet #songxanh`],
['bd-mui-lanh','mo-ban','Chuyện Mùi Lành','2027-01-02','Ảnh chữ MÙI, hoặc quay màn hình cuộn web lanhgift.com',
`Người mình biết Tết tới bằng mùi, trước cả khi nhìn lịch.
Mùi nắng hanh cuối năm.
Mùi nồi mứt liu riu trên bếp.
Mùi nan tre mới đan.
Rồi mùi nhà, lúc vừa mở cửa.

Năm nay là năm Mùi, nên Lành gom từng mùi Tết vào một chiếc giỏ, gói lại bằng tay, gửi về nhà cho cả nhà mình.
Mở giỏ ra là thấy Tết 🌿

Cả nhà ghé lanhgift.com, cuộn một vòng theo hành trình Mùi Lành rồi tự tay mở thử giỏ quà nha.
#lanhgift #muilanh #quatet`],
['bd-sum-vay','mo-ban','Giới thiệu Set Sum Vầy','2027-01-04','Ảnh Set Sum Vầy, chụp gần 3 hũ mứt',
`SET SUM VẦY – NHỎ XINH MÀ ĐỦ TẾT 🔴
Cho đồng nghiệp bàn kế bên. Cho nhỏ bạn thân lâu rồi chưa gặp. Cho cô hàng xóm hay cho rau.
Quà không cần to, đúng người đúng lúc là vui rồi.

Bao gồm:
• Sấu giòn chua cay, ăn một miếng là tỉnh cả người
• Mơ cam thảo, chua ngọt thơm thơm
• Mơ nho vàng, nhâm nhi với trà hết buổi chiều
• Giỏ tre đan tay, sau Tết còn xài tiếp
3 hũ mứt 250ml, gói quà sẵn, {giá Sum Vầy}.

📩 Nhắn Lành số giỏ với ngày nhận là xong nha cả nhà!
#lanhgift #setsumvay #quatet`],
['bd-doan-vien','mo-ban','Giới thiệu Set Đoàn Viên','2027-01-06','Ảnh Set Đoàn Viên đặt giữa bàn trà',
`SET ĐOÀN VIÊN – MỞ RA LÀ CẢ NHÀ XÚM LẠI 🟡
Ba mẹ hay nói “thôi đừng mua gì”. Mà có giỏ quà để giữa bàn trà là ai ghé cũng khoe.

Bao gồm:
• 4 hũ mứt 500ml: sấu giòn chua cay, mơ cam thảo, mận vàng dẻo rừng, táo ta sấy dẻo
• 1 hũ trà hoa đậu biếc để mời khách
• 1 set bao lì xì Xuân Ánh Nguyệt để mừng tuổi
• Giỏ tre đan tay, gói quà từng hộp
{giá Đoàn Viên} cho cả một bàn trà Tết.

📩 Inbox Lành để giữ giỏ nha!
#lanhgift #setdoanvien #quatet`],

['bd-5-vi','giu-nhip','5 vị mứt, hỏi cả nhà thích vị nào','2027-01-08','Ảnh 5 loại mứt xếp hàng, đánh số 1 tới 5',
`TEAM CHUA, TEAM NGỌT, TEAM CAY ĐIỂM DANH 🙋
Mứt Tết nhà Lành năm nay có 5 vị:
1. Sấu giòn chua cay
2. Mơ cam thảo
3. Mơ nho vàng
4. Mận vàng dẻo rừng
5. Táo ta sấy dẻo

Cả nhà chọn số mấy? Bình luận cho Lành biết với. Lành cá số 1 thắng đó nha 😆
#lanhgift #muttet`],
['bd-tra','giu-nhip','Trà hoa đậu biếc đổi màu','2027-01-10','Video rót trà, vắt chanh cho trà đổi màu',
`“Trà gì mà biết đổi màu vậy Lành?”
- Dạ trà hoa đậu biếc đó khách ơi! Rót nước nóng vô là lên màu xanh biếc, vắt thêm miếng chanh là chuyển qua tím 💙💜
- Khách tới nhà đầu năm mà có màn này là cả bàn trầm trồ liền ạ.
- Trà nằm sẵn trong Set Đoàn Viên nha cả nhà.
#lanhgift #trahoadaubiec`],
['bd-nguoi-nhan','giu-nhip','Lành bắt đầu từ người nhận','2027-01-12','Ảnh tay đang gói quà, hoặc ảnh khách nhận quà đã xin phép',
`Làm quà Tết, nhà Lành không bắt đầu bằng câu: “Năm nay bán gì?”
Mà bắt đầu bằng câu: người nhận cần gì trong mấy ngày Tết?

Có người cần sự chỉn chu, để đem biếu sếp, biếu đối tác.
Có người cần sự ấm áp, để ba mẹ mở ra là cười.
Có người chỉ cần một món nhỏ, để biết mình được nhớ tới.

Vậy nên mỗi giỏ nhà Lành có mứt cho cả nhà ăn chung, có giỏ tre để xài tiếp sau Tết, và từng hộp đều được gói bằng tay.
Mộc mạc không có nghĩa là đơn giản. Tinh tế không cần phô trương.

Cả nhà đang tìm quà cho ai? Kể Lành nghe, Lành gợi ý cho nha 🌿
#lanhgift #quatet`],
['bd-ship-tinh','giu-nhip','“Bên mình có ship đơn tỉnh không em?”','2027-01-14','Ảnh chụp đơn đi tỉnh, che tên và số điện thoại khách',
`“Bên mình có ship đơn tỉnh không em?”
- Dạ có khách ơi, bên em ship mọi miền tổ quốc ạ!
- Đi tỉnh 50.000đ cho tối đa 2 giỏ, tầm 3 ngày là tới. Nội thành TP.HCM 30.000đ, trong 4 giờ là có quà.
- Nhận quà rồi mới thanh toán nha khách.

Đơn đi tỉnh Lành nhận tới hết 28/01 để quà kịp về trước Tết, nên cả nhà ở xa nhắn Lành sớm nhen 🚚
#lanhgift`],
['bd-video-goi','giu-nhip','Video một giỏ quà được gói thế nào','2027-01-16','Reels, TikTok: quay từ giỏ trống tới giỏ xong',
`Từ một chiếc giỏ tre trống tới một giỏ quà Tết, nhà Lành làm hết bằng tay 🎁
Lót giấy rơm, xếp từng hộp, buộc dây, gắn tua. Cả nhà thích khúc nào nhất?
#lanhgift #quatet #goiqua`],
['bd-gio-tre','giu-nhip','Giỏ tre sau Tết làm được gì','2027-01-19','Ảnh giỏ tre để trái cây, cắm hoa khô',
`Ăn hết mứt rồi, giỏ tre nhà Lành còn làm được gì? ♻️
• Để trái cây trên bàn
• Cắm hoa khô ở góc nhà
• Đựng đồ chơi cho mấy đứa nhỏ
• Xách đi chợ cho có nét

Hũ mứt rửa sạch cũng đựng hạt, đựng kẹo được luôn. Quà Tết mà xài tới ra Giêng vẫn thấy thương 🌿
Cả nhà còn cách nào hay nữa, chỉ Lành với!
#lanhgift #songxanh`],
['bd-thuong-tet','giu-nhip','Thưởng Tết về chưa?','2027-01-22','Ảnh Set Đoàn Viên cạnh bao lì xì',
`Thưởng Tết về chưa cả nhà? 💌
Về rồi thì trích một xíu cho người nhà trước nha: ba mẹ một giỏ, ngoại một giỏ, còn lại để dành lì xì là vừa đẹp.
🟡 Set Đoàn Viên {giá Đoàn Viên}: 4 hũ mứt 500ml, trà hoa đậu biếc, bao lì xì, giỏ tre.
Nhà ở tỉnh thì nhắn Lành chậm nhất 28/01 cho quà kịp về tới nơi nhen!
#lanhgift #quatet`],

['bd-chot-tinh-3','chot-don','Còn 3 ngày nhận đơn tỉnh','2027-01-25','Ảnh nhiều giỏ đã gói, chờ gửi đi',
`CÒN 3 NGÀY NHẬN ĐƠN ĐI TỈNH 🚚
Hết 28/01 là Lành chốt đơn tỉnh để quà kịp về tới nhà trước Tết.
Cả nhà gửi quà về quê, gửi cho người ở xa thì nhắn Lành liền hôm nay nha. Set nào, mấy giỏ, địa chỉ ở đâu, vậy là đủ!
#lanhgift #quatet`],
['bd-chot-tinh','chot-don','Ngày cuối nhận đơn tỉnh','2027-01-28','Ảnh xe chở hàng, hoặc giỏ quà trên xe',
`NAY LÀ NGÀY CUỐI LÀNH NHẬN ĐƠN ĐI TỈNH ⏰
Qua hôm nay Lành chỉ giao nội thành TP.HCM thôi nha cả nhà. Ai còn giỏ quà chưa gửi về quê thì nhắn Lành liền tay!
#lanhgift`],
['bd-truoc-30','chot-don','Mai phí ship vào giá Tết','2027-01-29','Ảnh một giỏ quà, chữ to “Đặt hôm nay ship 30.000đ”',
`Mai 30/01 là phí ship vào giá Tết rồi cả nhà ơi.
Đặt trong hôm nay thì nội thành TP.HCM vẫn 30.000đ. Từ mai là 50.000 đến 100.000đ tuỳ khu vực.
Ai đang tính tới tính lui thì tính lẹ giùm Lành nha 🌿
#lanhgift`],
['bd-ong-tao','chot-don','Đưa ông Táo, 23 tháng Chạp','2027-01-30','Ảnh giỏ quà cạnh bếp, hoặc mâm cúng ông Táo',
`Ông Táo lên đường rồi, quà Tết nhà mình xong chưa? 🐟
Chưa xong cũng không sao, nhà Lành vẫn đang gói quà đây. Nội thành TP.HCM nhắn một tiếng là Lành xếp lịch giao liền nha cả nhà!
#lanhgift #ongcongongtao`],
['bd-27-tet','chot-don','27 Tết','2027-02-03','Ảnh hoặc video đang gói gấp',
`NÓNGGGGG – 27 TẾT RỒI, AI CHƯA CÓ QUÀ GIƠ TAY 🙋
Nước đến chân mới nhảy à? Không sao, Lành nhảy chung với khách!
Nội thành TP.HCM Lành nhận đơn tới hết ngày mai, 28 Tết. Nhắn Lành liền nha cả nhà!
#lanhgift`],
['bd-28-tet','chot-don','28 Tết, ngày cuối nhận đơn','2027-02-04','Ảnh những giỏ cuối cùng của mùa',
`28 TẾT – NGÀY CUỐI LÀNH NHẬN ĐƠN NĂM NAY 🧧
Còn giỏ nào Lành gói giỏ đó, hết là hẹn cả nhà mùa sau nha. Ai cần thì nhắn Lành liền!
#lanhgift`],
['bd-chuc-tet','chot-don','Chúc Tết, cảm ơn khách','2027-02-06','Ảnh bàn trà ngày Tết có giỏ quà',
`MÙNG 1 TẾT ĐINH MÙI 🌿
Lành chúc cả nhà năm mới an lành, trong nhà lúc nào cũng thơm mùi Tết, ai cũng có người nhớ tới.
Cảm ơn cả nhà đã cho giỏ quà nhà Lành ngồi chung bàn trà năm nay.
#lanhgift #tetdinhmui`],

['bd-con-hang','moi-ngay','“Shop còn hàng không ạ?”','','Ảnh các giỏ đang chờ giao',
`“Shop còn hàng không ạ?”
- Còn khách ơi! Mà hàng nhà Lành gói tay, nên khách nhắn sớm chừng nào Lành giữ giỏ chắc chừng đó nha 🧺
#lanhgift`],
['bd-don-sang','moi-ngay','Khoe đơn buổi sáng','','Ảnh đơn thật, che tên và số điện thoại khách',
`Đơn sáng nay nhà Lành, quá là dễ thương 🧺
Mấy giỏ này chiều là lên đường về nhà mới rồi nha cả nhà!
#lanhgift`],
['bd-don-di','moi-ngay','Khoe đơn lên đường','','Ảnh shipper nhận hàng, đã hỏi ý họ',
`Lành dễ thương, anh shipper cũng dễ thương 🛵
Giỏ quà nhà Lành đi chơi Tết đây!
#lanhgift`],
['bd-goc-goi','moi-ngay','Khoe góc gói quà','','Ảnh bàn gói quà trong ngày',
`Gói tới đâu, Tết tới đó 🌿
Góc gói quà nhà Lành hôm nay nè cả nhà. Hàng thủ công nên số lượng có hạn, cả nhà nhanh tay nhanh chân nhen!
#lanhgift`],
['bd-khach-iu','moi-ngay','Nhắc nhẹ, dễ thương','','Ảnh một giỏ quà',
`Khách iu cần quà, Lành iu có quà.
Vậy là mình hợp nhau quá rồi còn gì nữa 🥰
Nhắn Lành nha!
#lanhgift`],
['bd-cap-bao','moi-ngay','Khi một set gần hết','','Chỉ đăng khi Hàng và kho báo gần hết thật. Set nào hết trước thì đổi tên set',
`CẤP BÁO: Set Sum Vầy đang hết rất nhanh! 🔴
Nhanh tay thì còn, chậm tay thì vẫn còn Set Đoàn Viên cả nhà mình ơi 🟡
#lanhgift`]
];
const O=(a,i)=>({key:a[0],kind:'tra-loi',grp:a[1],title:a[2],hint:a[3],post_on:'',body:a[4],i,...a[5]});
const Q=(a,i)=>({key:a[0],kind:'bai-dang',grp:a[1],title:a[2],hint:a[4],post_on:a[3],body:a[5],i});
return {GR,'tet-2027':[...TL.map(O),...BD.map(Q)]};
})();

/* Màn hình Content. Chỗ gắn: chien-dich.js (mục con "content"). Chưa có bảng campaign_contents thì chỉ xem và copy. */
window.LanhCT=K=>{'use strict';
const {esc,vnd,P,I,IC,KQ,AM,WD,dowOf,S,DEMO,today,peak,SHIP,toast,save,busy,openSheet,closeSheet,seg,segVal,bindSeg,fieldErr,errText}=K;
const LC=window.LANH_CONTENT,KN={'tra-loi':'Trả lời khách','bai-dang':'Bài đăng'};
const IX={copy:'<rect x="8.5" y="8.5" width="11.5" height="12" rx="2.6"/><path d="M15.5 5.6A2.1 2.1 0 0 0 13.4 3.5H6.1A2.1 2.1 0 0 0 4 5.6v8.3A2.1 2.1 0 0 0 6.1 16"/>',
  anh:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="8.8" cy="10" r="1.5"/><path d="M20.5 15l-4.6-4.2L7.5 19"/>',but:'<path d="M4.5 19.5l.9-4L16 4.9a1.7 1.7 0 0 1 2.4 0l.7.7a1.7 1.7 0 0 1 0 2.4L8.5 18.6z"/>'};
const kho=()=>K.data().contents,sua=()=>{const c=K.camp();return Array.isArray(kho())&&!!c&&c.status!=='settled'};
const kd=()=>S.ctk==='bai-dang'?'bai-dang':'tra-loi',nhom=(k,g)=>LC.GR[k].some(a=>a[0]===g)?g:LC.GR[k][LC.GR[k].length-1][0];
const goc=c=>LC[c.code]||(DEMO&&/^tet/.test(c.code)?LC['tet-2027']:[]);
/* Tìm theo đầu từ, không cần dấu: gõ "ông táo" không dính "không" */
const sach=t=>' '+KQ(t).replace(/[^a-z0-9.]+/g,' ').trim(),trung=(q,x)=>{const w=sach(q).trim();return !w||w.split(' ').every(a=>x.includes(' '+a))};
/* {giá Sum Vầy} → giá set đang bán; {phí ship thấp nhất} → phí nội thành ngày thường hoặc cận Tết */
const ten=t=>KQ(t).replace(/^set /,'');
const dien=(c,t)=>String(t).replace(/\{phí ship thấp nhất\}/gi,()=>vnd(peak()?50000:SHIP.hcm)).replace(/\{giá ([^{}\n]+)\}/gi,(m,n)=>{const s=(c.sets||[]).find(x=>ten(x.name)===ten(n));return s&&s.price?vnd(s.price):m});
const hien=(c,t)=>esc(dien(c,t)).replace(/\[[^\[\]\n]{1,40}\]/g,m=>'<mark>'+m+'</mark>').replace(/\{giá [^{}\n]*\}/gi,m=>'<mark class="is-do">'+m+'</mark>');
const lay=r=>({kind:r.kind,grp:nhom(r.kind,r.grp),title:r.title,hint:r.hint||'',post_on:r.post_on||'',body:r.body});
const giong=(a,b)=>['grp','title','hint','post_on','body'].every(k=>(a[k]||'')===(b[k]||''));
/* Bản gốc trong mã nguồn, đè bằng bản Sơn sửa, thêm bản Sơn tự viết */
function muc(c){const G=goc(c),R=(kho()||[]).filter(r=>r.campaign_id===c.id),by={};R.forEach(r=>{if(r.key)by[r.key]=r});
  const L=G.map(g=>{const r=by[g.key];return r?{...g,...lay(r),goc:g,id:r.id,an:!!r.hidden}:{...g,goc:g,an:false}});
  R.forEach(r=>{if(!r.key||!G.some(g=>g.key===r.key))L.push({...lay(r),key:'r'+r.id,id:r.id,an:!!r.hidden,i:1e6+r.id})});
  L.forEach(x=>{x.q=sach([x.title,x.hint,tenNhom(x),dien(c,x.body)].join(' '))});return L}
const tim=(c,k)=>muc(c).find(x=>x.key===k);
const loc=(L,k,g)=>L.filter(x=>x.kind===k&&(g==='an'?x.an:!x.an&&(!g||x.grp===g))&&trung(S.ctq||'',x.q));
/* Ngày dương kèm ngày âm: 30/01 là 23 tháng Chạp, 03/02 là 27 Tết */
const ngay=s=>{const [ld,lm,,lp]=AM.of(s);return WD[dowOf(s)]+' · '+(lm===12&&ld>=24?ld+' Tết':lm===12?ld+' tháng Chạp':lm===1&&ld<=3?'mùng '+ld+' Tết':ld+'/'+lm+(lp?' nhuận':'')+' âm lịch')};
const gan=s=>{const n=Math.round((Date.parse(s)-Date.parse(today()))/864e5);return n===0?'<span class="tg tg--neg">Hôm nay</span>':n===1?'<span class="tg tg--warn">Ngày mai</span>':n>1&&n<8?`<span class="tg">Còn ${n} ngày</span>`:''};

const dm=s=>s.slice(8,10)+'/'+s.slice(5,7),hetHan=x=>!!x.den&&today()>x.den;
const han=x=>hetHan(x)?`<span class="tg tg--neg">Hết hạn ${dm(x.den)}</span>`:x.tu&&today()<x.tu?`<span class="tg tg--warn">Dùng từ ${dm(x.tu)}</span>`:'';

let CP={},CPT=0,BAN='';const NHAP={};
const nhan=(b,ok)=>{b.classList.toggle('is-ok',ok);b.innerHTML=P(ok?I.check:IX.copy,17)+`<span>${ok?'Đã copy':'Copy'}</span>`};
function the(c,x){const mo=!!(S.ctm&&S.ctm[x.key]),m=/^\d{4}-(\d{2})-(\d{2})/.exec(x.post_on||''),ok=CP.k===x.key&&Date.now()-CP.at<2400;
  return `<article class="ct${mo?' is-mo':''}" data-ct="${esc(x.key)}"><div class="ct__h">${m?`<span class="dt"><b>${m[2]}</b><small>Th${+m[1]}</small></span>`:''}<div class="grow"><h4>${esc(x.title)}</h4>${m?`<p class="xs">${ngay(x.post_on)}</p>`:''}</div>${m?gan(x.post_on):han(x)}</div>
    ${x.hint?`<p class="ct__a">${P(x.kind==='bai-dang'?IX.anh:I.info,15)}<span>${esc(x.hint)}</span></p>`:''}
    <div class="ct__b"><p>${hien(c,x.body)}</p><button type="button" class="ct__mo" data-cta="mo" aria-expanded="${mo}" hidden>${mo?'Thu gọn':'Xem hết'}</button></div>
    <div class="ct__f"><button type="button" class="b b--o ct__cp${ok?' is-ok':''}" data-cta="copy" aria-label="Copy: ${esc(x.title)}">${P(ok?I.check:IX.copy,17)}<span>${ok?'Đã copy':'Copy'}</span></button>${sua()?x.an?`<button type="button" class="b b--g" data-cta="hien">Hiện lại</button>`:`<button type="button" class="b b--g" data-cta="sua" aria-label="Sửa: ${esc(x.title)}">${P(IX.but,15)}Sửa</button>`:''}</div></article>`}
/* Đang tìm: mẫu có từ khoá ngay ở tên đứng trước. Không tìm: trả lời khách chia theo nhóm; bài đăng chia theo ngày, bài kế tiếp nằm trên cùng. Mẫu hết hạn luôn xuống cuối */
const tenNhom=x=>(LC.GR[x.kind].find(a=>a[0]===x.grp)||[])[1]||'';
function khoi(k,L,q){const cu=x=>hetHan(x)?1:0;
  if(q){const d=x=>cu(x)*9+(trung(q,sach(x.title))?0:trung(q,sach(x.title+' '+x.hint+' '+tenNhom(x)))?1:2);return [['Mẫu khớp',L.map(x=>[d(x),x]).sort((a,b)=>a[0]-b[0]||a[1].i-b[1].i).map(a=>a[1])]]}
  if(k==='tra-loi')return LC.GR[k].map(([g,t])=>[t,L.filter(x=>x.grp===g).sort((a,b)=>cu(a)-cu(b)||a.i-b.i)]).filter(a=>a[1].length);
  const t=today(),N=L.filter(x=>x.post_on).sort((a,b)=>a.post_on<b.post_on?-1:a.post_on>b.post_on?1:a.i-b.i);
  return [['Sắp đăng',N.filter(x=>x.post_on>=t)],['Đăng lúc nào cũng được',L.filter(x=>!x.post_on).sort((a,b)=>a.i-b.i)],['Đã qua ngày',N.filter(x=>x.post_on<t).reverse()]].filter(a=>a[1].length)}
function ds(c,A){const k=kd(),L=loc(A,k,S.ctg||''),q=(S.ctq||'').trim(),k2=k==='tra-loi'?'bai-dang':'tra-loi';
  if(L.length)return khoi(k,L,q).map(([t,M])=>`<section class="ct-s"><h3 class="ct-s__h">${esc(t)}<i>${M.length}</i></h3><div class="ct-g">${M.map(x=>the(c,x)).join('')}</div></section>`).join('');
  const o=q?loc(A,k2,'').length:0,t=S.ctg&&S.ctg!=='an'?(LC.GR[k].find(a=>a[0]===S.ctg)||[])[1]:'';
  return `<section class="cd empty"><p>${q?`Không có mẫu nào khớp “<b>${esc(q)}</b>”${t?' trong nhóm '+esc(t):''}. Thử từ ngắn hơn, VD ship, mứt, giá.`:'Chưa có content ở đây.'}</p>${o?`<button type="button" class="b b--o b--sm" data-cta="loai" data-v="${k2}">Xem ${o} mẫu khớp bên ${KN[k2]}</button>`:''}</section>`}
function chip(A){const k=kd(),g=S.ctg||'',n=x=>loc(A,k,x).length,an=A.filter(x=>x.kind===k&&x.an).length;
  return [['','Tất cả'],...LC.GR[k].filter(([v])=>v===g||A.some(x=>x.kind===k&&!x.an&&x.grp===v)),...(an||g==='an'?[['an','Đã ẩn']]:[])].map(([v,t])=>`<button type="button" class="chip" data-cta="nhom" data-v="${v}" aria-pressed="${g===v}">${esc(t)}<i>${n(v)}</i></button>`).join('')}
const loai=A=>Object.keys(KN).map(k=>`<button type="button" data-cta="loai" data-v="${k}" aria-pressed="${kd()===k}">${KN[k]}<i>${loc(A,k,'').length}</i></button>`).join('');
/* Số liệu không đổi thì lượt tự cập nhật 20 giây không vẽ lại, giữ ô tìm và chỗ đang bôi chọn */
const ban=c=>c?JSON.stringify([c.id,c.sets,kho(),today()]):'';
function view(c){const A=muc(c);BAN=ban(c);requestAnimationFrame(vua);
  if(!A.length)return `<section class="cd"><h3>Chưa có content</h3><p class="s">Viết sẵn câu trả lời khách hay hỏi và bài đăng cho chiến dịch này, lúc cần chỉ bấm Copy.</p>${sua()?`<div class="acts"><button type="button" class="b b--do" data-cta="them">${P(I.plus,16)}Thêm content</button></div>`:''}</section>`;
  return `<div class="ct-bar" role="search"><div class="seg ct-seg" role="group" aria-label="Loại content" id="ct-lo">${loai(A)}</div><label class="ksr__f">${P(IC.find,18)}<input class="in" type="search" data-ctq value="${esc(S.ctq||'')}" placeholder="Tìm, VD ship, sấu, giá" aria-label="Tìm trong Content" autocomplete="off" enterkeyhint="search"></label>${sua()?`<button type="button" class="b b--o ct-them" data-cta="them" aria-label="Thêm content">${P(I.plus,17)}<span>Thêm content</span></button>`:''}</div>
    <div class="chips ksf" role="group" aria-label="Lọc theo nhóm" id="ct-ch">${chip(A)}</div><div class="ct-ds" id="ct-ds">${ds(c,A)}</div><span class="ct-noi" id="ct-noi" role="status"></span>`}
function ve(){const c=K.camp(),d=document.getElementById('ct-ds');if(!c||!d)return;const A=muc(c);document.getElementById('ct-lo').innerHTML=loai(A);document.getElementById('ct-ch').innerHTML=chip(A);d.innerHTML=ds(c,A);vua()}
/* Chỉ hiện nút Xem hết khi nội dung bị cắt */
function vua(){const L=[...document.querySelectorAll('#ct-ds .ct')].map(e=>{const p=e.querySelector('.ct__b p');return [e.querySelector('.ct__mo'),e.classList.contains('is-mo')||p.scrollHeight>p.clientHeight+3]});L.forEach(([b,v])=>{b.hidden=!v})}
let rz=0;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(vua)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(vua);

function chepTay(t){const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;font-size:16px';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
async function chep(t){try{await navigator.clipboard.writeText(t);return true}catch(e){return chepTay(t)}}
async function copy(c,b,k){const x=tim(c,k);if(!x)return;const t=dien(c,x.body);if(!await chep(t))return toast('Máy chưa cho copy. Bấm giữ vào nội dung để chọn rồi copy.');
  document.querySelectorAll('.ct__cp.is-ok').forEach(e=>nhan(e,false));CP={k,at:Date.now()};if(b.isConnected)nhan(b,true);
  clearTimeout(CPT);CPT=setTimeout(()=>{CP={};document.querySelectorAll('.ct__cp.is-ok').forEach(e=>nhan(e,false))},2400);
  const nhac=hetHan(x)?`Đã copy. Mẫu này chỉ dùng tới hết ${dm(x.den)}, xem lại trước khi gửi.`:/\{giá /i.test(t)?'Đã copy, nhưng còn chỗ chưa có giá set':/\[[^\[\]\n]{1,40}\]/.test(t)?'Đã copy. Điền chỗ trong ngoặc vuông trước khi gửi.':'';
  if(nhac)toast(nhac);const n=document.getElementById('ct-noi');if(n)n.textContent='Đã copy: '+x.title}

/* Hộp viết: gõ dở mà lỡ đóng thì mở lại vẫn còn */
function soan(c,k){const x=k?tim(c,k):null;if(k&&!x)return;const nk=c.id+':'+(k||'moi'),nh=NHAP[nk],v=nh||x||{kind:kd(),grp:S.ctg&&S.ctg!=='an'?S.ctg:LC.GR[kd()][0][0],title:'',hint:'',post_on:'',body:''};
  const nhomOpt=(kk,g)=>LC.GR[kk].map(([a,t])=>`<option value="${a}"${a===g?' selected':''}>${esc(t)}</option>`).join('');
  const nhanSo=[...(c.sets||[]).map(s=>'{giá '+s.name.replace(/^Set /,'')+'}'),'{phí ship thấp nhất}'];
  openSheet({key:'ct-'+(k||'moi'),title:k?'Sửa content':'Thêm content',sub:esc(c.name)+(k?' · '+KN[x.kind]:''),
    body:`${nh?`<div class="note"><span>${P(I.info,18)}</span><span>Đang mở lại phần gõ dở lần trước. <button type="button" class="ct__bo" data-bo>Bỏ phần gõ dở</button></span></div>`:''}
      ${k?'':`<div class="fl"><span>Loại</span>${seg('loai',v.kind,Object.entries(KN))}</div>`}
      <label class="fl"><span>Tên <small>để tìm cho nhanh</small></span><input class="in" name="t" maxlength="120" value="${esc(v.title)}" placeholder="VD “Có gói quà theo màu không?”" autocomplete="off"${k?'':' data-autofocus'}></label>
      <label class="fl"><span>Nội dung <small data-dem></small></span><textarea class="in ct__ta" name="b" rows="11" maxlength="6000">${esc(v.body)}</textarea></label>
      <p class="xs">Gõ ${nhanSo.map(esc).join(', ')} thì lúc copy tự thành số đang áp dụng.</p>
      <div class="two ct__2"><label class="fl"><span>Nhóm</span><select class="in" name="g">${nhomOpt(v.kind,v.grp)}</select></label><label class="fl" data-bd><span>Ngày đăng <small>có thể để trống</small></span><input class="in" type="date" name="d" value="${esc(v.post_on||'')}"></label></div>
      <label class="fl"><span data-hl></span><input class="in" name="h" maxlength="200" value="${esc(v.hint)}" autocomplete="off"></label>`,
    foot:`<p class="err" role="alert"></p><button type="button" class="b b--do b--w" data-luu>Lưu</button>${x?`<div class="two">${x.goc?`<button type="button" class="b b--o" data-goc${x.id&&!giong(x.goc,x)?'':' disabled'}>Về bản gốc</button><button type="button" class="b b--o" data-an>Ẩn mẫu này</button>`:`<button type="button" class="b b--o" data-an>Ẩn mẫu này</button><button type="button" class="b b--o" data-xoa>Xoá</button>`}</div>`:''}`,
    bind(el){const q=n=>el.querySelector(`[name=${n}]`);let kk=v.kind,bo=false;
      const doi=()=>{el.querySelector('[data-bd]').hidden=kk!=='bai-dang';el.querySelector('.ct__2').classList.toggle('is-1',kk!=='bai-dang');el.querySelector('[data-hl]').innerHTML=kk==='bai-dang'?'Ảnh, video đi kèm':'Dùng khi nào <small>có thể để trống</small>'};
      const dem=()=>{const n=q('b').value.length;el.querySelector('[data-dem]').textContent=n?n.toLocaleString('vi-VN')+' ký tự':''};
      const gia=()=>({kind:kk,grp:q('g').value,title:q('t').value.replace(/\s+/g,' ').trim(),hint:q('h').value.replace(/\s+/g,' ').trim(),post_on:kk==='bai-dang'?q('d').value:'',body:q('b').value.normalize('NFC').replace(/\r\n?/g,'\n').trim()});
      doi();dem();bindSeg(el,(n,val)=>{kk=val;q('g').innerHTML=nhomOpt(kk,LC.GR[kk][0][0]);doi();ghi()});
      const ghi=()=>{if(!bo)NHAP[nk]={...gia(),title:q('t').value,hint:q('h').value,body:q('b').value}};
      el.addEventListener('input',()=>{dem();ghi();fieldErr(el,'')});
      const xong=async(b,fn,msg)=>{fieldErr(el,'');await busy(b,async()=>{try{const r=await fn();bo=true;delete NHAP[nk];closeSheet();ve();toast(msg);return r}catch(e){fieldErr(el,errText(e))}})};
      const goi=(d,h)=>save('content',x&&x.id||null,{campaign_id:c.id,...(x&&x.goc?{key:x.key}:{}),...d,post_on:d.post_on||null,hidden:h});
      el.addEventListener('click',async ev=>{const b=ev.target.closest('[data-luu],[data-goc],[data-an],[data-xoa],[data-bo]');if(!b)return;
        if('bo' in b.dataset){bo=true;delete NHAP[nk];return soan(c,k)}
        if('goc' in b.dataset){if(!window.confirm('Bỏ bản đã sửa, dùng lại bản gốc?'))return;return xong(b,()=>save('content-delete',x.id,{}),'Đã về bản gốc')}
        if('xoa' in b.dataset){if(!window.confirm('Xoá hẳn mẫu này?'))return;return xong(b,()=>save('content-delete',x.id,{}),'Đã xoá mẫu')}
        if('an' in b.dataset)return xong(b,()=>goi(lay(x),true),'Đã ẩn, xem lại ở mục Đã ẩn');
        const d=gia();if(d.title.length<2){fieldErr(el,'Đặt tên cho mẫu này.');return q('t').focus()}if(!d.body){fieldErr(el,'Nội dung đang trống.');return q('b').focus()}
        xong(b,async()=>{const r=await goi(d,false);S.ctk=d.kind;if(S.ctg&&S.ctg!==d.grp)S.ctg='';if(S.ctq&&!trung(S.ctq,sach(d.title+' '+d.hint+' '+dien(c,d.body))))S.ctq='';const i=document.querySelector('[data-ctq]');if(i)i.value=S.ctq||'';return r},k?'Đã lưu':'Đã thêm mẫu mới')})}})}

document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-ctq]');if(i){S.ctq=i.value;ve()}});
document.addEventListener('keydown',e=>{const i=e.target.closest&&e.target.closest('[data-ctq]');if(i&&e.key==='Escape'&&i.value){e.preventDefault();i.value='';S.ctq='';ve()}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cta]');if(!b)return;const a=b.dataset.cta,c=K.camp(),w=b.closest('[data-ct]'),k=w?w.dataset.ct:null;if(!c)return;
  if(a==='copy')return copy(c,b,k);
  if(a==='loai'){S.ctk=b.dataset.v;S.ctg='';return ve()}
  if(a==='nhom'){S.ctg=S.ctg===b.dataset.v?'':b.dataset.v;return ve()}
  if(a==='mo'){const m=S.ctm||(S.ctm={});if(m[k])delete m[k];else m[k]=1;const on=!!m[k];w.classList.toggle('is-mo',on);b.setAttribute('aria-expanded',on);b.textContent=on?'Thu gọn':'Xem hết';if(!on&&w.getBoundingClientRect().top<70)w.scrollIntoView({block:'nearest'});return}
  if(a==='them')return soan(c,null);if(a==='sua')return soan(c,k);
  if(a==='hien'){const x=tim(c,k);if(x)busy(b,async()=>{try{if(x.goc&&giong(x.goc,x))await save('content-delete',x.id,{});else await save('content',x.id,{...lay(x),post_on:x.post_on||null,hidden:false});ve();toast('Đã hiện lại')}catch(err){toast(errText(err))}})}});
return {view,yen:()=>!!document.getElementById('ct-ds')&&BAN===ban(K.camp())}};
