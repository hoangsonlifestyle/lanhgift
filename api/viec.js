// Đồng bộ Lịch việc với Google Calendar. Cần đăng nhập.
// GET: đã nối hay chưa, lần đồng bộ gần nhất. POST {action:'sync', mode}: chạy một lượt. POST {action:'disconnect'}: ngắt, thu hồi quyền.
// Nối tài khoản Google: /quan-ly/google?noi=viec (api/bo-google.js).
const { env, sessionEmail, rpc, noStore } = require('./_lib');
const { sync, unseal, revoke } = require('./_viec');

module.exports = async (req, res) => {
  noStore(res);
  const email = sessionEmail(req);
  if (!email) return res.status(401).json({ error: 'login' });
  try {
    if (req.method === 'GET') return res.status(200).json({ state: await rpc('gviec', { p_key: env('BO_KEY'), p_action: 'state' }) });
    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    if (b.action === 'sync') {
      const mode = ['auto', 'push', 'now'].includes(b.mode) ? b.mode : 'auto';
      return res.status(200).json(await sync({ mode }));
    }
    if (b.action === 'disconnect') {
      const r = await rpc('gviec', { p_key: env('BO_KEY'), p_action: 'disconnect', p_data: { by: email } });
      if (r.token) { try { await revoke(unseal(r.token)); } catch (e) { /* khoá cũ hỏng thì thôi, bên mình đã xoá */ } }
      return res.status(200).json({ state: r.state });
    }
    return res.status(400).json({ error: 'bad_input' });
  } catch (e) {
    console.error('viec', String((e && e.message) || e).slice(0, 200));
    return res.status(502).json({ error: 'upstream' });
  }
};
