// Dashboard Lành: GET trả toàn bộ dữ liệu (chiến dịch, nguồn đơn, đơn, chi phí, yêu cầu vốn, đồng bộ); POST {action, id, data} để ghi. Cần đăng nhập.
// Mọi kiểm tra nghiệp vụ nằm trong hàm Supabase bo2_*; ở đây chỉ chặn đầu vào lạ và đổi lỗi thành mã ngắn.
const { env, authed, rpc, noStore } = require('./_lib');

const SAVE = { order: 'bo2_order_save', expense: 'bo2_expense_save', campaign: 'bo2_campaign_save' };
// Màn hình Chiến dịch (07/12/2026): kế hoạch, giá cost, kho, việc; một hàm ghi chung bo3_save
// 23/12/2026: thêm receive (nhận hàng đã đặt cọc) và note, note-delete (ghi chú Calendar); thiếu ở đây thì API trả bad_input
const CD = new Set(['plan', 'material', 'material-prices', 'opening', 'stock', 'stock-delete', 'buy', 'buy-edit', 'buy-link', 'receive', 'group', 'group-delete',
  'task', 'task-delete', 'note', 'note-delete', 'pack', 'ad-channel']);
// 30/12/2026: Content (câu trả lời khách, bài đăng) của chiến dịch, bảng campaign_contents, hàm bo4_data và bo4_save
const CT = new Set(['content', 'content-delete']);
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function fail(res, e) {
  const msg = String((e && e.message) || '');
  const code = /^[a-z_]{3,40}$/.test(msg) ? msg : 'invalid';
  if (e && e.status && e.status < 500) {
    // Thiếu vốn: kèm số còn trong TK KINH DOANH LÀNH để màn hình gợi ý xin thêm đúng số
    if (code === 'no_capital' && /^\d{1,13}$/.test(e.hint || '')) return res.status(400).json({ error: code, left: Number(e.hint) });
    return res.status(400).json({ error: code });
  }
  console.error('bo', msg);
  return res.status(502).json({ error: 'upstream' });
}

module.exports = async (req, res) => {
  noStore(res);
  if (!authed(req)) return res.status(401).json({ error: 'login' });
  try {
    if (req.method === 'GET') {
      // Dữ liệu màn hình Chiến dịch lỗi thì đơn và chi vẫn phải mở được
      const [data, more, ct] = await Promise.all([
        rpc('bo2_data', { p_key: env('BO_KEY') }),
        rpc('bo3_data', { p_key: env('BO_KEY') }).catch((e) => { console.error('bo3', String(e && e.message)); return null; }),
        // Phần Content lỗi thì trả null: màn hình vẫn xem và copy bản gốc, chỉ ẩn nút sửa
        rpc('bo4_data', { p_key: env('BO_KEY') }).catch((e) => { console.error('bo4', String(e && e.message)); return null; }),
      ]);
      return res.status(200).json(Object.assign(data, more || {}, { contents: Array.isArray(ct) ? ct : null }));
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
    const b = isObj(req.body) ? req.body : {};
    const id = b.id === null || b.id === undefined || b.id === '' ? null : Number(b.id);
    if (id !== null && (!Number.isSafeInteger(id) || id < 1)) return res.status(400).json({ error: 'bad_input' });

    if (b.action === 'expense-delete') {
      if (id === null) return res.status(400).json({ error: 'bad_input' });
      await rpc('bo2_expense_delete', { p_key: env('BO_KEY'), p_id: id });
      return res.status(200).json({ id });
    }
    if (b.action === 'capreq') {
      if (!isObj(b.data) || JSON.stringify(b.data).length > 2000) return res.status(400).json({ error: 'bad_input' });
      const row = await rpc('bo2_capreq_save', { p_key: env('BO_KEY'), p_data: b.data });
      return res.status(200).json({ row });
    }
    if (b.action === 'capreq-cancel') {
      if (id === null) return res.status(400).json({ error: 'bad_input' });
      await rpc('bo2_capreq_cancel', { p_key: env('BO_KEY'), p_id: id });
      return res.status(200).json({ id });
    }
    if (b.action === 'sources') {
      if (!Array.isArray(b.list) || b.list.length > 40 || JSON.stringify(b.list).length > 6000) return res.status(400).json({ error: 'bad_input' });
      const list = await rpc('bo2_sources_save', { p_key: env('BO_KEY'), p_list: b.list });
      return res.status(200).json({ sources: list });
    }
    if (CD.has(b.action)) {
      if (!isObj(b.data) || JSON.stringify(b.data).length > 16000) return res.status(400).json({ error: 'bad_input' });
      const r = await rpc('bo3_save', { p_key: env('BO_KEY'), p_action: b.action, p_id: id, p_data: b.data });
      return res.status(200).json({ r });
    }
    if (CT.has(b.action)) {
      if (!isObj(b.data) || JSON.stringify(b.data).length > 16000) return res.status(400).json({ error: 'bad_input' });
      const r = await rpc('bo4_save', { p_key: env('BO_KEY'), p_action: b.action, p_id: id, p_data: b.data });
      return res.status(200).json({ r });
    }
    const fn = SAVE[b.action];
    if (!fn || !isObj(b.data) || JSON.stringify(b.data).length > 8000) return res.status(400).json({ error: 'bad_input' });
    const row = await rpc(fn, { p_key: env('BO_KEY'), p_id: id, p_data: b.data });
    return res.status(200).json({ row });
  } catch (e) {
    return fail(res, e);
  }
};
