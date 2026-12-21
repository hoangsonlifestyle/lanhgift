-- 2026-12-21 · Số dư ngân hàng thật của TK KINH DOANH LÀNH, lấy từ Sơn Nga Family (SePay), để so với tiền sổ của chiến dịch.
-- Đã áp dụng 21/12/2026 (Sơn viết "Duyệt production" 15:13), tên migration bank_tkkd_2026_12_21. sync_report, bo2_data trên production khớp bản này (md5 8abf0360…, f5282105…).
-- Chỉ lưu số dư và giờ giao dịch, không lưu số tài khoản. Sơn Nga gửi qua /api/sync (khoá đồng bộ), chỉ giữ số mới nhất.
create table if not exists public.bank_balances (
  account text primary key check (account in ('tkkd')),
  balance bigint not null check (balance between -100000000000 and 100000000000),
  bank_at timestamptz not null,
  received_at timestamptz not null default now(),
  source text not null default 'sync' check (source in ('sync', 'webhook', 'doi-soat'))
);
comment on table public.bank_balances is 'Số dư ngân hàng do Sơn Nga Family gửi sang (SePay). tkkd = TK KINH DOANH LÀNH. bank_at = giờ giao dịch có số dư này';
alter table public.bank_balances enable row level security;
revoke all on public.bank_balances from anon, authenticated;

CREATE OR REPLACE FUNCTION public.sync_report(p_key text, p_data jsonb)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare d jsonb := coalesce(p_data, '{}'::jsonb); e jsonb; c public.campaigns; rq public.capital_requests; n integer := 0;
  v_sn text; v_st text; v_cap numeric; v_bal numeric; v_at timestamptz;
begin
  if not private.sync_ok(p_key) then raise exception 'forbidden' using errcode = '42501'; end if;
  if jsonb_typeof(d) <> 'object' then raise exception 'bad_input' using errcode = 'P0001'; end if;

  for e in select x.value from jsonb_array_elements(case when jsonb_typeof(d->'decisions') = 'array' then d->'decisions' else '[]' end) x loop
    if coalesce(e->>'id', '') !~ '^[0-9]{1,18}$' or coalesce(e->>'status', '') not in ('da-duyet', 'tu-choi') then continue; end if;
    update public.capital_requests set status = e->>'status', decided_at = now(),
      decided_amount = case when e->>'status' = 'da-duyet' and jsonb_typeof(e->'amount') = 'number'
                            and (e->>'amount')::numeric between 0 and 2000000000 then trunc((e->>'amount')::numeric)::bigint end,
      reply = left(nullif(btrim(coalesce(e->>'reply', '')), ''), 300)
    where id = (e->>'id')::bigint and status = 'cho-duyet' returning * into rq;
    if found and rq.kind = 'tao' and rq.status = 'da-duyet' and coalesce(e->>'sn_id', '') ~ '^CD-[0-9]{4,}$'
       and not exists (select 1 from public.campaigns where sn_id = e->>'sn_id') then
      update public.campaigns set sn_id = e->>'sn_id',
        status = case when status = 'draft' and coalesce(start_date, current_date) <= (now() at time zone 'Asia/Ho_Chi_Minh')::date then 'running' else status end
      where id = rq.campaign_id and sn_id is null;
    end if;
  end loop;

  for e in select x.value from jsonb_array_elements(case when jsonb_typeof(d->'campaigns') = 'array' then d->'campaigns' else '[]' end) x loop
    select * into c from public.campaigns where code = e->>'code' for update;
    if not found then continue; end if;
    v_sn := coalesce(e->>'sn_id', '');
    if v_sn ~ '^CD-[0-9]{4,}$' and c.sn_id is null and not exists (select 1 from public.campaigns where sn_id = v_sn) then
      update public.campaigns set sn_id = v_sn where id = c.id;
      c.sn_id := v_sn;
    end if;
    if c.sn_id is null or (v_sn <> '' and v_sn <> c.sn_id) then continue; end if;
    v_st := case when e->>'status' in ('draft', 'running', 'settled') then e->>'status' end;
    v_cap := case when jsonb_typeof(e->'capital') = 'number' and abs((e->>'capital')::numeric) < 1e12 then trunc((e->>'capital')::numeric) end;
    update public.campaigns set
      sn_capital = coalesce(v_cap::bigint, sn_capital),
      sn_status = coalesce(v_st, sn_status),
      sn_synced_at = now(),
      settled_at = case when v_st = 'settled' then coalesce(settled_at, now()) when status = 'settled' and v_st in ('draft', 'running') then null else settled_at end,
      status = case when v_st = 'settled' then 'settled' when status = 'settled' and v_st in ('draft', 'running') then 'closed' else status end
    where id = c.id;
  end loop;

  for e in select x.value from jsonb_array_elements(case when jsonb_typeof(d->'items') = 'array' then d->'items' else '[]' end) x loop
    n := n + 1;
    exit when n > 5000;
    if coalesce(e->>'ref', '') !~ '^(O:[A-Za-z0-9-]{3,30}|E:[0-9]{1,18})$' then continue; end if;
    if e->>'state' = 'xoa' then
      delete from public.sync_items where ref = e->>'ref';
    elsif e->>'state' in ('ok', 'cho-von', 'loi') then
      insert into public.sync_items (ref, campaign_id, state, message, updated_at)
      values (e->>'ref', (select id from public.campaigns where code = e->>'campaign'), e->>'state',
              left(nullif(btrim(coalesce(e->>'message', '')), ''), 300), now())
      on conflict (ref) do update set campaign_id = coalesce(excluded.campaign_id, public.sync_items.campaign_id),
        state = excluded.state, message = excluded.message, updated_at = now();
    end if;
  end loop;

  -- Số dư ngân hàng TK KINH DOANH LÀNH (21/12/2026): Sơn Nga gửi kèm lượt đồng bộ và khi SePay báo giao dịch mới.
  -- at = giờ giao dịch ngân hàng (giờ Việt Nam 'yyyy-mm-dd hh:mm:ss' hoặc ISO). Chỉ giữ số mới nhất theo giờ giao dịch.
  if jsonb_typeof(d->'bank') = 'object' and d->'bank'->>'account' = 'tkkd' and jsonb_typeof(d->'bank'->'balance') = 'number' then
    v_bal := (d->'bank'->>'balance')::numeric;
    begin
      v_at := case when coalesce(d->'bank'->>'at', '') ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$'
                   then (d->'bank'->>'at')::timestamp at time zone 'Asia/Ho_Chi_Minh' else (d->'bank'->>'at')::timestamptz end;
    exception when others then v_at := null; end;
    if abs(v_bal) < 1e11 and v_at is not null and v_at <= now() + interval '10 minutes' and v_at > now() - interval '400 days' then
      insert into public.bank_balances (account, balance, bank_at, received_at, source)
      values ('tkkd', trunc(v_bal)::bigint, v_at, now(), case when d->'bank'->>'source' in ('sync', 'webhook', 'doi-soat') then d->'bank'->>'source' else 'sync' end)
      on conflict (account) do update set balance = excluded.balance, bank_at = excluded.bank_at, received_at = excluded.received_at, source = excluded.source
        where public.bank_balances.bank_at <= excluded.bank_at;
    end if;
  end if;

  if jsonb_typeof(d->'run') = 'object' then
    insert into public.sync_runs (source, added, updated, deleted, failed, pending, message)
    values (case when d->'run'->>'source' in ('tab', 'nut', 'cron', 'duyet') then d->'run'->>'source' else 'nut' end,
      private.int0(d->'run'->'added'), private.int0(d->'run'->'updated'), private.int0(d->'run'->'deleted'),
      private.int0(d->'run'->'failed'), private.int0(d->'run'->'pending'), left(nullif(btrim(coalesce(d->'run'->>'message', '')), ''), 300));
    delete from public.sync_runs where id < (select id from public.sync_runs order by id desc offset 299 limit 1);
  end if;
  if d->>'unlock' = 'true' then delete from private.settings where key = 'sync_lock'; end if;
  return json_build_object('ok', true, 'at', now());
end $function$
;

CREATE OR REPLACE FUNCTION public.bo2_data(p_key text)
 RETURNS json
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if not private.bo_ok(p_key) then raise exception 'forbidden' using errcode = '42501'; end if;
  return json_build_object(
    'campaigns', (select coalesce(json_agg(c order by c.id), '[]'::json) from public.campaigns c),
    'sources', (select coalesce(json_agg(s order by s.sort, s.key), '[]'::json) from public.sources s),
    'orders', (select coalesce(json_agg(o order by o.created_at desc), '[]'::json)
                 from (select * from public.orders order by created_at desc limit 5000) o),
    'expenses', (select coalesce(json_agg(e order by e.spent_on desc, e.id desc), '[]'::json) from public.expenses e),
    'capital_requests', (select coalesce(json_agg(r order by r.id desc), '[]'::json)
                           from (select * from public.capital_requests order by id desc limit 300) r),
    'sync_items', (select coalesce(json_agg(json_build_object('ref', i.ref, 'campaign_id', i.campaign_id, 'state', i.state,
                     'message', i.message, 'at', i.updated_at)), '[]'::json) from public.sync_items i),
    'sync_runs', (select coalesce(json_agg(r order by r.id desc), '[]'::json)
                    from (select * from public.sync_runs order by id desc limit 10) r),
    'bank', (select coalesce(json_agg(json_build_object('account', b.account, 'balance', b.balance, 'at', b.bank_at, 'received_at', b.received_at, 'source', b.source)), '[]'::json)
               from public.bank_balances b),
    'at', now());
end $function$
;
