// Lịch chạy hằng ngày (vercel.json > crons) gọi để dự án Supabase miễn phí không bị tạm dừng vì không hoạt động.
// 24/12/2026: tiện đó đồng bộ Lịch việc với Google Calendar một lượt, phòng ngày không ai mở dashboard mà lần đẩy trước bị lỗi mạng.
// Địa chỉ này ai cũng gọi được nên mỗi 6 giờ mới chạy lại, và không trả thông tin nào ra ngoài.
const { rpc, noStore } = require('./_lib');
const { sync } = require('./_viec');

module.exports = async (req, res) => {
  noStore(res);
  try {
    const v = await rpc('ping', {});
    try { await Promise.race([sync({ mode: 'auto', min: 21600 }), new Promise(r => setTimeout(r, 25000).unref())]); } catch (e) { console.error('ping viec', String(e && e.message).slice(0, 120)); }
    return res.status(200).json({ ok: v === 1, at: new Date().toISOString() });
  } catch (e) {
    console.error('ping', e.message);
    return res.status(502).json({ ok: false });
  }
};
