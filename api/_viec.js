// Đồng bộ hai chiều Lịch việc với Google Calendar (mục "Việc cần làm" = Google Tasks). Sơn yêu cầu 24/12/2026.
// Quy tắc:
//  - Việc của Lành bên Google = nằm trong danh sách "Lành Gift", hoặc tên mở đầu bằng [Lành], Lành: hay Lành ở bất kỳ danh sách nào.
//    Tiêu đề việc khác chỉ đọc để lọc ngay trong lúc chạy, không lưu, không ghi nhật ký.
//  - Đồng bộ: tên, ngày, ghi chú, xong hay chưa. Google Tasks API không cho đọc, ghi giờ của việc. Mảng, người thực hiện, cột Đang làm chỉ có ở dashboard.
//  - So với bản hai bên giống nhau lần trước (base): bên nào đổi thì chép sang bên kia; cả hai cùng đổi một mục thì giữ bản sửa sau.
//  - Xoá một bên thì bên kia cũng xoá, trừ hai trường hợp giữ lại trên dashboard: việc đã xong, và việc vừa được sửa.
const crypto = require('crypto');
const { env, rpc } = require('./_lib');

const TASKS = 'https://tasks.googleapis.com/tasks/v1';
const SCOPE = 'https://www.googleapis.com/auth/tasks';
const HOME = 'Lành Gift', TAG = '[Lành] ';
const MAX_NAME = 120, MAX_NOTE = 8192, MAX_PUSH = 25, BUDGET = 18000;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------------- khoá truy cập ---------------- */
// Mã Google riêng cho phần việc, tạo ở chế độ cá nhân (chỉ tài khoản tạo ra mã mới cấp quyền được, không hết hạn sau 7 ngày).
// Không dùng chung với mã của nút đăng nhập: mã đó đang ở chế độ thử nghiệm, quyền sửa việc sẽ tự hết sau 7 ngày.
const client = () => ({ id: env('GOOGLE_TASKS_CLIENT_ID'), secret: env('GOOGLE_TASKS_CLIENT_SECRET') });
// Khoá Google cất trong cơ sở dữ liệu dưới dạng mã hoá; chìa giải mã suy từ BO_KEY nên chỉ máy chủ Vercel mở được
const box = () => Buffer.from(crypto.hkdfSync('sha256', env('BO_KEY'), 'lanh', 'google-viec-v1', 32));
function seal(text) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', box(), iv);
  const ct = Buffer.concat([c.update(String(text), 'utf8'), c.final()]);
  return ['v1', iv.toString('base64url'), c.getAuthTag().toString('base64url'), ct.toString('base64url')].join('.');
}
function unseal(s) {
  const [v, iv, tag, ct] = String(s || '').split('.');
  if (v !== 'v1' || !iv || !tag || !ct) throw new GErr('het-quyen');
  try {
    const d = crypto.createDecipheriv('aes-256-gcm', box(), Buffer.from(iv, 'base64url'));
    d.setAuthTag(Buffer.from(tag, 'base64url'));
    return Buffer.concat([d.update(Buffer.from(ct, 'base64url')), d.final()]).toString('utf8');
  } catch (e) { throw new GErr('het-quyen'); }
}

/* ---------------- gọi Google ---------------- */
class GErr extends Error { constructor(code, status, msg) { super(msg || code); this.code = code; this.status = status || 0; } }

let AT = null; // khoá ngắn hạn dùng lại trong lúc máy chủ còn ấm
async function access(refresh) {
  const c = client(), k = crypto.createHash('sha256').update(c.id + '|' + refresh).digest('hex');
  if (AT && AT.k === k && AT.exp > Date.now() + 60000) return AT.tok;
  let r, j;
  try {
    r = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh, client_id: c.id, client_secret: c.secret }).toString(),
    });
    j = await r.json();
  } catch (e) { throw new GErr('mang'); }
  if (!r.ok || !j.access_token) throw new GErr(r.status >= 500 || r.status === 429 ? 'ban' : 'het-quyen', r.status);
  AT = { k, tok: j.access_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
  return AT.tok;
}
async function revoke(refresh) {
  try { await fetch('https://oauth2.googleapis.com/revoke', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ token: refresh }).toString(), signal: AbortSignal.timeout(5000) }); } catch (e) { /* ngắt bên mình vẫn tính */ }
}

function reason(j) {
  const e = (j && j.error) || {}, L = [].concat(e.errors || [], e.details || []).map(x => String((x && x.reason) || ''));
  return { L, msg: String(e.message || '').slice(0, 200) };
}
async function call(tok, method, path, query, body) {
  const url = TASKS + path + (query ? '?' + new URLSearchParams(query) : '');
  for (let i = 0; ; i++) {
    let r, text;
    try {
      r = await fetch(url, {
        method, headers: Object.assign({ Authorization: 'Bearer ' + tok }, body ? { 'Content-Type': 'application/json' } : {}),
        body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(8000),
      });
      text = await r.text();
    } catch (e) {
      // Tạo việc mà đứt mạng giữa chừng thì không gọi lại, lượt sau nhận ra việc trùng tên trùng ngày và nối vào
      if (method === 'GET' && i < 1) { await sleep(300); continue; }
      throw new GErr('mang');
    }
    let j = null; try { j = text ? JSON.parse(text) : null; } catch (e) { j = null; }
    if (r.ok) return j;
    const { L, msg } = reason(j), limit = r.status === 429 || L.some(x => /rateLimit|quota/i.test(x));
    if (r.status === 404 || r.status === 410) throw new GErr('khong-co', r.status, msg);
    if (r.status === 401) { AT = null; throw new GErr('het-phien', 401, msg); }
    if ((limit || (r.status >= 500 && method === 'GET')) && i < 2) { await sleep(500 * (i + 1)); continue; }
    if (limit || r.status >= 500) throw new GErr('ban', r.status, msg);
    if (r.status === 403 && L.some(x => /accessNotConfigured|SERVICE_DISABLED/.test(x))) throw new GErr('chua-bat-api', 403, msg);
    if (r.status === 403 && L.some(x => /SCOPE|insufficientPermissions/i.test(x))) throw new GErr('thieu-quyen', 403, msg);
    throw new GErr('loi', r.status, msg);
  }
}
const FIELDS = 'id,title,notes,due,status,completed,updated,deleted,webViewLink';
function google(tok) {
  const e = encodeURIComponent, at = (l, id) => `/lists/${e(l)}/tasks` + (id ? '/' + e(id) : '');
  const pages = async (path, q) => {
    const out = []; let pageToken = '';
    for (let i = 0; i < 40; i++) {
      const j = await call(tok, 'GET', path, pageToken ? { ...q, pageToken } : q) || {};
      out.push(...(j.items || [])); pageToken = j.nextPageToken; if (!pageToken) break;
    }
    return out;
  };
  return {
    lists: () => pages('/users/@me/lists', { maxResults: '100', fields: 'nextPageToken,items(id,title)' }),
    getList: id => call(tok, 'GET', '/users/@me/lists/' + e(id), { fields: 'id,title' }),
    mkList: title => call(tok, 'POST', '/users/@me/lists', null, { title }),
    list: (l, q) => pages(at(l), { maxResults: '100', fields: `nextPageToken,items(${FIELDS})`, ...q }),
    get: (l, id) => call(tok, 'GET', at(l, id), { fields: FIELDS }),
    insert: (l, body) => call(tok, 'POST', at(l), { fields: FIELDS }, body),
    patch: (l, id, body) => call(tok, 'PATCH', at(l, id), { fields: FIELDS }, body),
    del: (l, id) => call(tok, 'DELETE', at(l, id)),
  };
}

/* ---------------- quy đổi hai bên ---------------- */
const ws = s => String(s == null ? '' : s).normalize('NFC').replace(/\s+/g, ' ').trim();
const cut = (s, n, end) => { if (s.length <= n) return s; const a = Array.from(s); return a.length <= n ? s : a.slice(0, n - end.length).join('').trimEnd() + end; };
const noteOf = s => cut(String(s == null ? '' : s).normalize('NFC').replace(/\r\n?/g, '\n').trim(), MAX_NOTE, '');
const long = s => Array.from(s).length;

const RE_TAG = /^(?:[[({【#]\s*l[àa]nh(?:\s*gift)?(?=[\s\])}】:|–—-]|$)\s*[\])}】]?\s*[:|–—-]?|l[àa]nh(?:\s*gift)?\s*[:|–—-])\s*/i;
const RE_BARE = /^(?:lành(?!\s+(?:mạnh|lặn|tính|nghề))|l[àa]nh\s?gift)(?=[\s,.]|$)/i;
// Tên việc bên Google: có phải của Lành không, phần dấu đứng trước và tên hiện trên dashboard
function tag(title) {
  const s = ws(title), m = RE_TAG.exec(s);
  if (m && long(s.slice(m[0].length)) >= 2) return { lanh: true, prefix: m[0], name: s.slice(m[0].length) };
  return { lanh: !!m || RE_BARE.test(s), prefix: '', name: s };
}
function fromG(x) {
  const g = tag(x.title);
  return { lanh: g.lanh, prefix: g.prefix, v: { t: cut(g.name, MAX_NAME, '…'), n: noteOf(x.notes), d: x.due ? String(x.due).slice(0, 10) : '', s: x.status === 'completed' ? 1 : 0 } };
}
const fromD = t => ({ t: ws(t.name), n: noteOf(t.note), d: t.due || '', s: t.status === 'done' ? 1 : 0 });
const raw = t => ({ name: t.name, due: t.due || '', note: t.note || '', status: t.status });
const same = (a, b) => a.t === b.t && a.n === b.n && a.d === b.d && a.s === b.s;
const key = name => ws(name).toLowerCase().replace(/^lành(?:\s*gift)?\s+/, '');
// Danh sách của Lành bên Google: đúng tên "Lành Gift" trước, rồi tới tên mở đầu bằng Lành Gift, Lành (cho cả biểu tượng đứng trước)
const RE_HOME = [/^l[àa]nh\s*gift$/iu, /^[^\p{L}\p{N}]*l[àa]nh\s*gift(?!\p{L})/iu, /^[^\p{L}\p{N}]*lành(?!\p{L})(?!\s+(?:mạnh|lặn|tính|nghề))/iu];
const homeOf = L => { for (const re of RE_HOME) { const l = L.find(x => re.test(ws(x.title))); if (l) return l; } return null; };
const dueG = d => (d ? d + 'T00:00:00.000Z' : null);

async function pool(xs, n, fn) {
  const q = xs.slice(); let err = null;
  await Promise.all(Array.from({ length: Math.min(n, q.length) }, async () => { while (q.length && !err) { const x = q.shift(); try { await fn(x); } catch (e) { err = err || e; } } }));
  if (err) throw err;
}

/* ---------------- một lượt đồng bộ ----------------
   b: dữ liệu mở lượt (gviec 'begin'). api: các lệnh gọi Google. R: kết quả ghi dần, để lỡ đứt giữa chừng thì phần đã làm vẫn được lưu.
   R.grace: vừa xoá bên Google chưa tới chừng này thì chờ lượt sau, phòng khi bấm Hoàn tác. */
async function plan(b, api, R, t0 = Date.now()) {
  const ops = R.ops, tasks = new Map((b.tasks || []).map(t => [t.id, t]));
  const byG = new Map((b.links || []).map(l => [l.g_id, l.g_list])), used = new Set(), G = new Map();
  // Việc chuyển danh sách để lại một bản "đã xoá" ở danh sách cũ: ưu tiên bản còn sống, rồi tới bản ở đúng danh sách đang nối
  const put = (x, list) => { const o = G.get(x.id); if (!o || (o.x.deleted && (!x.deleted || byG.get(x.id) === list))) G.set(x.id, { x, list }); };
  const recent = x => Date.parse(x.completed || x.updated) >= Date.parse(b.connected_at); // việc xong từ trước khi nối thì không tính
  const since = b.cursor_at ? new Date(Date.parse(b.cursor_at) - 90000).toISOString() : null;
  let full = !!b.full || !b.list_id || !since, home = b.list_id, lists = (b.lists || []).slice();
  if (!lists.length) full = true;

  // 1. Đọc Google: thường chỉ hỏi phần mới đổi; 10 phút một lần soát đủ
  const load = async () => {
    G.clear();
    if (full) {
      const all = await api.lists();
      // Danh sách đang nối mà không thấy: hỏi thẳng cho chắc trước khi coi là đã bị xoá, tránh lập lại rồi đưa việc lên hai lần
      for (const id of new Set([home, ...(b.links || []).map(l => l.g_list)])) if (id && !all.some(l => l.id === id)) {
        try { const l = await api.getList(id); if (l && l.id) all.push(l); } catch (e) { if (e.code !== 'khong-co') throw e; }
      }
      let h = all.find(l => l.id === home) || homeOf(all);
      if (!h) { h = await api.mkList(HOME); all.push(h); }
      home = h.id; lists = all.map(l => l.id);
      R.list_id = h.id; R.list_name = ws(h.title); R.lists = lists;
    }
    // Phần mới đổi gồm cả việc xong, việc xoá. Soát đủ thì đọc thêm toàn bộ việc đang mở (riêng Lành Gift: cả việc đã xong)
    await pool(lists, 6, async id => {
      const q = [];
      if (since) q.push({ showCompleted: 'true', showHidden: 'true', showDeleted: 'true', updatedMin: since });
      if (full) q.push(id === home ? { showCompleted: 'true', showHidden: 'true' } : { showCompleted: 'false' });
      for (const x of q) for (const t of await api.list(id, x)) put(t, id);
    });
  };
  try { await load(); } catch (e) { if (full || e.code !== 'khong-co') throw e; full = true; await load(); }
  R.full = full;

  // Việc biến mất khỏi danh sách cũ: có thể vừa được chuyển sang danh sách khác. Tìm cùng mã, hoặc mã mới cùng tên cùng ngày.
  // Ở danh sách khác mà không mang dấu Lành thì phải giống hệt và vừa đổi, để không dính nhầm một việc riêng trùng tên
  let swept = full;
  const moved = async L => {
    if (!swept) { swept = true; await pool(lists, 6, async id => { for (const x of await api.list(id, { showCompleted: 'false' })) put(x, id); }); }
    const h = G.get(L.g_id); if (h && !h.x.deleted) return h;
    for (const c of G.values()) {
      if (c.x.deleted || byG.has(c.x.id) || used.has(c.x.id)) continue;
      const g = fromG(c.x), v = g.v; if (v.t !== L.base.t || v.d !== L.base.d || (v.s && !recent(c.x))) continue;
      if (c.list === home || g.lanh || (v.n === L.base.n && since && Date.parse(c.x.updated) >= Date.parse(since))) return c;
    }
    return null;
  };

  const free = new Map(); // việc trên dashboard chưa có bên Google
  const linked = new Set((b.links || []).map(l => l.task_id));
  for (const t of tasks.values()) if (!linked.has(t.id) && !t.locked) free.set(t.id, t);

  // 2. So từng mục rồi chép sang bên còn lại
  const merge = async (L, T, h, lan = 0) => {
    const g = h ? fromG(h.x) : null, B = L.base, D = fromD(T), V = g ? { ...g.v } : { ...B }, N = {}, up = [], down = [];
    if (long(V.t) < 2) V.t = B.t; // tên bên Google đang trống: chờ gõ xong
    for (const k of ['t', 'n', 'd', 's']) {
      N[k] = D[k]; if (V[k] === D[k]) continue;
      const gc = V[k] !== B[k], dc = D[k] !== B[k];
      if (gc && (!dc || Date.parse(h.x.updated) > Date.parse(T.updated_at))) { N[k] = V[k]; down.push(k); } else up.push(k);
    }
    const prefix = g ? g.prefix : L.prefix || '', list = h ? h.list : L.g_list, web = (h && h.x.webViewLink) || L.web || null;
    if (up.length) {
      const body = {};
      if (up.includes('t')) body.title = prefix + N.t;
      if (up.includes('n')) body.notes = N.n;
      if (up.includes('d')) body.due = dueG(N.d);
      if (up.includes('s')) { body.status = N.s ? 'completed' : 'needsAction'; if (!N.s) body.completed = null; }
      try { await api.patch(list, L.g_id, body); } catch (e) {
        if (e.code !== 'khong-co') throw e;
        // Google nói không có: hỏi lại cho chắc. Vẫn còn mà không cho sửa thì để riêng việc này lại, không tạo bản thứ hai
        let con = lan > 0; if (!con) try { con = !(await api.get(list, L.g_id)).deleted; } catch (x) { if (x.code !== 'khong-co') throw x; }
        if (con) throw new GErr('loi', 404, 'Google không cho sửa việc này');
        const z = G.get(L.g_id); if (z && z.list === list) z.x = { ...z.x, deleted: true };
        return lost(L, T, false, lan + 1);
      }
    }
    const link = { id: T.id, g: L.g_id, list, prefix, base: N, web };
    if (down.length) {
      const to = {};
      if (down.includes('t')) to.name = N.t;
      if (down.includes('n')) to.note = N.n;
      if (down.includes('d')) to.due = N.d;
      if (down.includes('s')) { to.status = N.s ? 'done' : 'todo'; if (N.s) to.done_at = h.x.completed || h.x.updated; }
      ops.push({ k: 'set', if: raw(T), to, ...link });
    } else if (up.length || !same(N, B) || list !== L.g_list || prefix !== (L.prefix || '') || web !== (L.web || null) || (h && L.miss_at)) ops.push({ k: 'base', ...link });
  };
  // Việc không còn bên Google. giu: mất vì cả danh sách bị xoá, dashboard giữ lại hết.
  // ngo: Google chỉ trả "không có", không kèm dấu đã xoá. Muốn xoá trên dashboard thì phải gặp lại lần nữa sau ít nhất 4 phút
  const lost = async (L, T, giu, lan = 0, ngo = false) => {
    const h = await moved(L);
    if (h && h.x.id === L.g_id) return merge(L, T, h, lan);
    if (h) {
      const L2 = { ...L, g_id: h.x.id, g_list: h.list, prefix: fromG(h.x).prefix, web: h.x.webViewLink || null };
      used.add(h.x.id); free.delete(T.id); ops.push({ k: 'off', g: L.g_id }, { k: 'link', id: T.id, g: L2.g_id, list: L2.g_list, prefix: L2.prefix, base: L.base, web: L2.web });
      return merge(L2, T, h, lan);
    }
    const D = fromD(T);
    if (giu || D.s || !same(D, L.base)) { ops.push({ k: 'off', g: L.g_id }); free.set(T.id, T); }
    else if (ngo && !(L.miss_at && Date.parse(b.now) - Date.parse(L.miss_at) >= 240000)) ops.push({ k: 'miss', g: L.g_id });
    else ops.push({ k: 'del', id: T.id, if: raw(T) });
  };

  // Một việc bị Google từ chối thì ghi lại rồi đi tiếp; lỗi chung (mạng, quyền, quá tải) mới dừng cả lượt
  const one = async (T, fn) => { try { await fn(); } catch (e) { if (e.code !== 'loi') throw e; R.stuck.push(T ? T.name : ''); console.error('viec ket', e.status, e.message); } };

  for (const L of b.links || []) await one(tasks.get(L.task_id), async () => {
    const T = tasks.get(L.task_id); let h = G.get(L.g_id) || null;
    if (h && h.x.deleted && h.list !== L.g_list) h = null; // dấu xoá ở danh sách cũ, không phải ở chỗ đang nối
    let dead = !!(h && h.x.deleted), ngo = false;
    if (T && T.locked) return;
    // Cả danh sách bên Google đã bị xoá: không xoá theo trên dashboard, việc còn mở được đưa lên lại
    if (!h && full && !lists.includes(L.g_list)) { used.add(L.g_id); if (T) await lost(L, T, true); else ops.push({ k: 'off', g: L.g_id }); return; }
    if (!T) {
      if (!dead) try { await api.del(h ? h.list : L.g_list, L.g_id); } catch (e) { if (e.code !== 'khong-co') throw e; }
      ops.push({ k: 'off', g: L.g_id }); used.add(L.g_id); return;
    }
    if (!h && full && !(L.base.s && T.status === 'done')) {
      try { const x = await api.get(L.g_list, L.g_id); if (x.deleted) dead = true; else h = { x, list: L.g_list }; } catch (e) { if (e.code !== 'khong-co') throw e; dead = ngo = true; }
    }
    if (dead && h && R.grace && t0 - Date.parse(h.x.updated) < R.grace) return;
    if (dead) await lost(L, T, false, 0, ngo); else await merge(L, T, h);
  });

  // 3. Việc của Lành mới có bên Google
  for (const h of [...G.values()].sort((a, c) => String(a.x.due || '9').localeCompare(String(c.x.due || '9')))) {
    if (h.x.deleted || byG.has(h.x.id) || used.has(h.x.id)) continue;
    const g = fromG(h.x), v = g.v;
    if (!(h.list === home || g.lanh) || long(v.t) < 2) continue;
    if (v.s && !recent(h.x)) continue;
    // Cùng tên cùng ngày với một việc đã nối mà lượt này không thấy: có thể là việc đó vừa đổi danh sách và đổi mã
    const old = (b.links || []).find(L => !G.has(L.g_id) && !used.has(L.g_id) && !L.base.s && L.base.t === v.t && L.base.d === v.d && tasks.has(L.task_id));
    if (old) {
      used.add(old.g_id); let gone = false, ngo = false;
      try { gone = !!(await api.get(old.g_list, old.g_id)).deleted; } catch (e) { if (e.code !== 'khong-co') throw e; gone = ngo = true; }
      if (gone) { await lost(old, tasks.get(old.task_id), false, 0, ngo); if (used.has(h.x.id)) continue; }
    }
    used.add(h.x.id);
    const link = { g: h.x.id, list: h.list, prefix: g.prefix, web: h.x.webViewLink || null };
    const twin = [...free.values()].filter(t => key(t.name) === key(v.t) && (t.due || '') === v.d && (v.s || t.status !== 'done')).sort((a, c) => (a.status === 'done') - (c.status === 'done'))[0];
    if (twin) {
      const base = { t: v.t, n: '', d: v.d, s: 0 };
      free.delete(twin.id); ops.push({ k: 'link', id: twin.id, base, ...link });
      await one(twin, () => merge({ g_id: h.x.id, g_list: h.list, task_id: twin.id, prefix: g.prefix, base, web: link.web }, twin, h));
    } else if (b.camp) {
      ops.push({ k: 'new', camp: b.camp, name: v.t, due: v.d, note: v.n, status: v.s ? 'done' : 'todo', done_at: v.s ? h.x.completed || h.x.updated : null, base: v, ...link });
    } else R.err = 'chua-co-chien-dich';
  }

  // 4. Việc đang mở trên dashboard chưa có bên Google. Hạn xa đưa lên trước để hạn gần nằm trên cùng danh sách
  const up = [...free.values()].filter(t => t.status !== 'done').sort((a, c) => String(c.due || '9').localeCompare(String(a.due || '9')) || c.id - a.id);
  for (let i = 0; i < up.length; i++) {
    if (i >= MAX_PUSH || Date.now() - t0 > BUDGET) { R.more = true; break; }
    const t = up[i], v = fromD(t), g = tag(v.t), body = { title: g.lanh ? v.t : TAG + v.t };
    // Bên Google đã có sẵn việc y tên y ngày (chưa gắn dấu Lành): nối vào, khỏi hiện hai lần trên lịch
    const c = v.d && [...G.values()].find(x => { if (x.x.deleted || byG.has(x.x.id) || used.has(x.x.id)) return false; const w = fromG(x.x).v; return !w.s && w.d === v.d && key(w.t) === key(v.t); });
    if (c) {
      const w = fromG(c.x), base = { t: w.v.t, n: '', d: w.v.d, s: 0 }, web = c.x.webViewLink || null;
      used.add(c.x.id); ops.push({ k: 'link', id: t.id, g: c.x.id, list: c.list, prefix: w.prefix, base, web });
      await one(t, () => merge({ g_id: c.x.id, g_list: c.list, task_id: t.id, prefix: w.prefix, base, web }, t, c)); continue;
    }
    if (v.n) body.notes = v.n; if (v.d) body.due = dueG(v.d);
    await one(t, async () => {
      const x = await api.insert(home, body);
      ops.push({ k: 'link', id: t.id, g: x.id, list: home, prefix: g.lanh ? g.prefix : TAG, base: v, web: x.webViewLink || null });
    });
  }
}

// mode: 'auto' (mỗi lượt tự cập nhật), 'push' (vừa lưu việc trên dashboard), 'now' (bấm Đồng bộ ngay, soát đủ)
async function sync({ mode = 'auto', min = 15 } = {}) {
  const K = env('BO_KEY'), go = () => rpc('gviec', { p_key: K, p_action: 'begin', p_data: mode === 'auto' ? { min } : { force: true, full: mode === 'now' } });
  let b = await go();
  for (let i = 0; i < 14 && !b.go && b.why === 'dang-chay' && mode !== 'auto'; i++) { await sleep(800); b = await go(); }
  if (!b.go) return { state: b.state, why: b.why, added: 0, deleted: [], tasks: [] };
  const mk = () => ({ ops: [], stuck: [], grace: mode === 'now' ? 0 : 20000 });
  let R = mk(), err = null;
  for (let i = 0; i < 2; i++) {
    try { err = null; await plan(b, google(await access(unseal(b.token))), R); break; } catch (e) {
      err = e.code || 'loi';
      if (!e.code) console.error('viec', e && e.stack); else if (e.code !== 'mang') console.error('viec', e.code, e.status, e.message);
      if (e.code === 'het-phien' && i === 0 && !R.ops.length) { R = mk(); continue; }
      if (e.code === 'het-phien') err = i ? 'het-quyen' : 'ban'; else if (e.code === 'khong-co') err = 'ban';
      break;
    }
  }
  const p = { lock: b.lock, ops: R.ops, full: !!R.full, cursor_at: b.now, err: err || R.err || null };
  if (R.list_id) Object.assign(p, { list_id: R.list_id, list_name: R.list_name, lists: R.lists });
  const r = await rpc('gviec', { p_key: K, p_action: 'apply', p_data: p });
  if (r.bad && r.bad.length) console.error('viec bo qua', JSON.stringify(r.bad.map(x => [x.k, x.id, String(x.loi).slice(0, 120)])));
  delete r.bad;
  return Object.assign(r, { more: !!R.more, stuck: R.stuck.filter(Boolean).slice(0, 5) });
}

module.exports = { SCOPE, GErr, client, seal, unseal, revoke, sync, plan, google, tag, homeOf, fromG, fromD };
