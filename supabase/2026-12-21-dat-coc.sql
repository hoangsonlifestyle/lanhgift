-- 2026-12-21 · Đặt cọc khi mua hàng, phát sinh khi nhận (ship, bốc xếp).
-- Đã áp dụng 21/12/2026 (Sơn viết "Duyệt production" 14:18), tên migration dat_coc_2026_12_21. bo3_save trên production khớp bản này (md5 9c10091f…).
-- status 'dat': đã đặt cọc, hàng chưa về (chưa vào kho). amount = tổng tiền hàng (có thể chưa biết), deposit = tiền cọc.
-- Khi nhận: status 'nhan', amount = cọc + phần trả thêm, extra = phát sinh. Khoản chi lúc nhận = amount − deposit + extra.
alter table public.stock_moves add column if not exists status text not null default 'nhan' check (status in ('nhan', 'dat'));
alter table public.stock_moves add column if not exists deposit bigint check (deposit is null or (deposit >= 0 and deposit <= 2000000000));
alter table public.stock_moves add column if not exists deposit_expense_id bigint references public.expenses(id) on delete set null;
alter table public.stock_moves add column if not exists extra bigint check (extra is null or (extra >= 0 and extra <= 100000000));
comment on column public.stock_moves.status is 'nhan: hàng đã về kho; dat: đã đặt cọc, hàng chưa về';
comment on column public.stock_moves.deposit is 'Tiền cọc đã trả cho lần mua này';
comment on column public.stock_moves.extra is 'Phát sinh khi nhận hàng (ship, bốc xếp), tính vào tiền hàng';

CREATE OR REPLACE FUNCTION public.bo3_save(p_key text, p_action text, p_id bigint, p_data jsonb)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare d jsonb := coalesce(p_data, '{}'::jsonb); v_camp bigint; e jsonb; n integer; k text; b jsonb := '{}'::jsonb;
  vp public.campaign_plans; vm public.materials; vs public.stock_moves; vt public.campaign_tasks; vo public.orders; vx public.expenses; vc public.campaigns;
  ids bigint[] := '{}'; mids bigint[] := '{}'; eids bigint[] := '{}'; q numeric; a bigint; mode text; v_exp bigint; cnt integer; g public.material_groups;
  vn public.campaign_notes; st text; v_x bigint; dep bigint; v_rest bigint;
begin
  if not private.bo_ok(p_key) then raise exception 'forbidden' using errcode = '42501'; end if;
  if jsonb_typeof(d) <> 'object' or length(d::text) > 20000 then raise exception 'bad_input' using errcode = 'P0001'; end if;
  if d ? 'campaign_id' then
    v_camp := private.int0(d->'campaign_id');
    if not exists (select 1 from public.campaigns where id = v_camp) then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
    perform private.camp_editable(v_camp);
  end if;

  if p_action = 'plan' then
    if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
    if jsonb_typeof(d->'plan') is distinct from 'object' or jsonb_typeof(d->'plan'->'sets') is distinct from 'array'
       or jsonb_array_length(d->'plan'->'sets') not between 1 and 12 then
      raise exception 'invalid_plan' using errcode = 'P0001';
    end if;
    perform 1 from public.campaigns where id = v_camp for update;
    select coalesce(max(version), 0) + 1 into n from public.campaign_plans where campaign_id = v_camp;
    update public.campaign_plans set status = 'old' where campaign_id = v_camp and status = 'official';
    insert into public.campaign_plans (campaign_id, version, data, note)
      values (v_camp, n, d->'plan', left(nullif(btrim(coalesce(d->>'note', '')), ''), 300)) returning * into vp;
    select * into vc from public.campaigns where id = v_camp;
    if jsonb_typeof(d->'campaign') = 'object' then
      select * into vc from public.bo2_campaign_save(p_key, v_camp,
        (select coalesce(jsonb_object_agg(x.key, x.value), '{}'::jsonb) from jsonb_each(d->'campaign') x
          where x.key in ('target_revenue', 'budget', 'sets', 'start_date', 'end_date')));
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('plan', vp.id, 'official', jsonb_build_object('campaign', v_camp, 'version', n));
    return json_build_object('plan', row_to_json(vp), 'campaign', row_to_json(vc));

  elsif p_action = 'material' then
    if p_id is null then
      if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
      vm.campaign_id := v_camp; vm.kind := 'hang'; vm.price := 0; vm.price_state := 'tam'; vm.bom := '{}'::jsonb; vm.track := false; vm.active := true; vm.opening := 0; vm.unit := 'cái'; vm.bom_mode := 'qty';
      select coalesce(max(sort), 0) + 10 into vm.sort from public.materials where campaign_id = v_camp;
    else
      select * into vm from public.materials where id = p_id for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      perform private.camp_editable(vm.campaign_id);
    end if;
    if d ? 'name' then vm.name := btrim(regexp_replace(coalesce(d->>'name', ''), '\s+', ' ', 'g')); end if;
    if vm.name is null or char_length(vm.name) not between 2 and 60 then raise exception 'invalid_name' using errcode = 'P0001'; end if;
    if d ? 'kind' then vm.kind := d->>'kind'; end if;
    if vm.kind is null or vm.kind not in ('mut', 'hang', 'baobi') then raise exception 'bad_input' using errcode = 'P0001'; end if;
    if d ? 'unit' then vm.unit := left(btrim(regexp_replace(coalesce(d->>'unit', ''), '\s+', ' ', 'g')), 16); end if;
    if vm.unit is null or vm.unit = '' then vm.unit := 'cái'; end if;
    if d ? 'bom_mode' then vm.bom_mode := case when d->>'bom_mode' = 'cover' then 'cover' else 'qty' end; end if;
    if d ? 'group_id' then
      if jsonb_typeof(d->'group_id') = 'null' or private.int0(d->'group_id') = 0 then vm.group_id := null;
      else
        select x.id into vm.group_id from public.material_groups x where x.id = private.int0(d->'group_id') and x.campaign_id = vm.campaign_id;
        if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      end if;
    end if;
    if d ? 'price' then vm.price := coalesce(private.money_or_null(d->'price', 10000000), 0); end if;
    if d ? 'price_state' then vm.price_state := case when d->>'price_state' = 'chot' then 'chot' else 'tam' end; end if;
    if d ? 'track' then vm.track := coalesce((d->>'track')::boolean, false); end if;
    if d ? 'active' then vm.active := coalesce((d->>'active')::boolean, true); end if;
    if d ? 'opening' then vm.opening := coalesce(private.qty_or_null(d->'opening', 100000, 2), 0); end if;
    if d ? 'bom' then
      if jsonb_typeof(d->'bom') <> 'object' then raise exception 'bad_input' using errcode = 'P0001'; end if;
      for k in select jsonb_object_keys(d->'bom') loop
        if k !~ '^[a-z0-9-]{2,40}$' then raise exception 'bad_input' using errcode = 'P0001'; end if;
        q := private.qty_or_null(d->'bom'->k, 1000, 8);
        if q is not null and q > 0 then b := b || jsonb_build_object(k, q); end if;
      end loop;
      vm.bom := b;
    end if;
    if p_id is null then
      insert into public.materials (campaign_id, name, kind, price, price_state, bom, track, sort, active, opening, unit, bom_mode, group_id)
        values (vm.campaign_id, vm.name, vm.kind, vm.price, vm.price_state, vm.bom, vm.track, vm.sort, true, vm.opening, vm.unit, vm.bom_mode, vm.group_id) returning * into vm;
    else
      update public.materials set name = vm.name, kind = vm.kind, price = vm.price, price_state = vm.price_state, bom = vm.bom,
        track = vm.track, active = vm.active, opening = vm.opening, unit = vm.unit, bom_mode = vm.bom_mode, group_id = vm.group_id, updated_at = now() where id = p_id returning * into vm;
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('material', vm.id, case when p_id is null then 'create' else 'update' end, d);
    return json_build_object('materials', json_build_array(row_to_json(vm)));

  elsif p_action = 'opening' then
    if jsonb_typeof(d->'list') is distinct from 'array' or jsonb_array_length(d->'list') not between 1 and 60 then raise exception 'bad_input' using errcode = 'P0001'; end if;
    for e in select x.value from jsonb_array_elements(d->'list') x loop
      select * into vm from public.materials where id = private.int0(e->'id') for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      perform private.camp_editable(vm.campaign_id);
      update public.materials set opening = coalesce(private.qty_or_null(e->'opening', 100000, 2), 0), updated_at = now() where id = vm.id;
      mids := mids || vm.id;
    end loop;
    insert into public.audit (entity, entity_id, action, data) values ('material', null, 'opening', d);
    return json_build_object('materials', (select coalesce(json_agg(m order by m.sort), '[]'::json) from public.materials m where m.id = any (mids)));

  elsif p_action = 'material-prices' then
    if jsonb_typeof(d->'list') is distinct from 'array' or jsonb_array_length(d->'list') not between 1 and 60 then raise exception 'bad_input' using errcode = 'P0001'; end if;
    for e in select x.value from jsonb_array_elements(d->'list') x loop
      select * into vm from public.materials where id = private.int0(e->'id') for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      perform private.camp_editable(vm.campaign_id);
      update public.materials set price = coalesce(private.money_or_null(e->'price', 10000000), price),
        price_state = case when e->>'price_state' = 'chot' then 'chot' else 'tam' end, updated_at = now() where id = vm.id;
      mids := mids || vm.id;
    end loop;
    insert into public.audit (entity, entity_id, action, data) values ('material', null, 'prices', d);
    return json_build_object('materials', (select coalesce(json_agg(m order by m.sort), '[]'::json) from public.materials m where m.id = any (mids)));

  elsif p_action = 'stock' then
    if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
    if jsonb_typeof(d->'list') is distinct from 'array' or jsonb_array_length(d->'list') not between 1 and 60 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
    begin vs.on_date := (d->>'on_date')::date;
    exception when others then raise exception 'invalid_date' using errcode = 'P0001'; end;
    if vs.on_date is null then raise exception 'invalid_date' using errcode = 'P0001'; end if;
    for e in select x.value from jsonb_array_elements(d->'list') x loop
      select * into vm from public.materials where id = private.int0(e->'material_id') and campaign_id = v_camp for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      k := e->>'kind'; q := private.qty_or_null(e->'qty', 100000, 2);
      if k is null or k not in ('nhap', 'hao', 'bieu') or q is null or q <= 0 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
      a := case when k = 'nhap' then private.money_or_null(e->'amount', 2000000000) end;
      insert into public.stock_moves (campaign_id, material_id, kind, qty, on_date, note, amount)
        values (v_camp, vm.id, k, q, vs.on_date, left(nullif(btrim(coalesce(d->>'note', '')), ''), 200), a) returning * into vs;
      ids := ids || vs.id;
      -- Nhận hàng có đơn giá: lấy luôn làm giá chốt để tính giá cost
      if k = 'nhap' and e ? 'price' and private.money_or_null(e->'price', 10000000) is not null then
        update public.materials set price = private.money_or_null(e->'price', 10000000), price_state = 'chot', updated_at = now() where id = vm.id;
      end if;
      mids := mids || vm.id;
    end loop;
    insert into public.audit (entity, entity_id, action, data) values ('stock', v_camp, 'create', d);
    return json_build_object(
      'stock', (select coalesce(json_agg(s order by s.id desc), '[]'::json) from public.stock_moves s where s.id = any (ids)),
      'materials', (select coalesce(json_agg(m order by m.sort), '[]'::json) from public.materials m where m.id = any (mids)));

  elsif p_action = 'stock-delete' then
    select * into vs from public.stock_moves where id = p_id for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(vs.campaign_id);
    delete from public.stock_moves where id = p_id;
    insert into public.audit (entity, entity_id, action, data) values ('stock', p_id, 'delete', to_jsonb(vs));
    -- Xoá kèm khoản chi lúc nhận và khoản chi tiền cọc, nếu không lần mua nào khác dùng chung
    if coalesce((d->>'with_expense')::boolean, false) then
      if vs.expense_id is not null and not exists (select 1 from public.stock_moves y where y.expense_id = vs.expense_id or y.deposit_expense_id = vs.expense_id) then
        perform public.bo2_expense_delete(p_key, vs.expense_id); eids := eids || vs.expense_id;
      end if;
      if vs.deposit_expense_id is not null and not exists (select 1 from public.stock_moves y where y.expense_id = vs.deposit_expense_id or y.deposit_expense_id = vs.deposit_expense_id) then
        perform public.bo2_expense_delete(p_key, vs.deposit_expense_id); eids := eids || vs.deposit_expense_id;
      end if;
    end if;
    if array_length(eids, 1) is not null then
      return json_build_object('stock_deleted', p_id, 'expense_deleted', eids[1], 'expenses_deleted', to_json(eids));
    end if;
    return json_build_object('stock_deleted', p_id);

  -- Mua hàng (20/12/2026): mỗi dòng một món về kho kèm thành tiền. Ghi chi thì mỗi dòng một khoản chi (qua bo2_expense_save,
  -- giữ quy tắc vốn của Sơn Nga), hoặc gắn cả lần mua vào một khoản chi đã có.
  elsif p_action = 'buy' then
    if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
    if jsonb_typeof(d->'list') is distinct from 'array' or jsonb_array_length(d->'list') not between 1 and 30 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
    begin vs.on_date := (d->>'on_date')::date;
    exception when others then raise exception 'invalid_date' using errcode = 'P0001'; end;
    if vs.on_date is null then raise exception 'invalid_date' using errcode = 'P0001'; end if;
    mode := coalesce(d->>'expense', 'new');
    if mode not in ('new', 'none', 'link') then raise exception 'bad_input' using errcode = 'P0001'; end if;
    -- Đặt cọc, hàng chưa về (21/12/2026): chỉ ghi tiền cọc, hàng chưa vào kho
    st := case when d->>'status' = 'dat' then 'dat' else 'nhan' end;
    if st = 'dat' and mode = 'link' then raise exception 'bad_input' using errcode = 'P0001'; end if;
    if mode = 'link' then
      select * into vx from public.expenses where id = private.int0(d->'expense_id') and campaign_id = v_camp for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      v_exp := vx.id; eids := eids || vx.id;
    end if;
    for e in select x.value from jsonb_array_elements(d->'list') x loop
      select * into vm from public.materials where id = private.int0(e->'material_id') and campaign_id = v_camp and active for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      q := private.qty_or_null(e->'qty', 100000, 2);
      if q is null or q <= 0 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
      a := private.money_or_null(e->'amount', 2000000000);
      v_x := case when st = 'nhan' then private.money_or_null(e->'extra', 100000000) end;
      dep := case when st = 'dat' then private.money_or_null(e->'deposit', 2000000000) end;
      if st = 'dat' then
        if a is not null and dep is not null and dep > a then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
        if mode = 'new' then
          if dep is null or dep < 1 then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
          vx := public.bo2_expense_save(p_key, null, jsonb_build_object('campaign_id', v_camp, 'spent_on', vs.on_date,
            'cat', case when vm.kind = 'baobi' then 'baobi' else 'nhap' end, 'name', left('Cọc mua ' || vm.name || ' · ' || replace(trim_scale(q)::text, '.', ',') || ' ' || vm.unit, 120),
            'amount', dep, 'vendor', d->'vendor', 'paid', coalesce(d->'paid', 'true'::jsonb), 'note', d->'note'));
          v_exp := vx.id; eids := eids || vx.id;
        end if;
        insert into public.stock_moves (campaign_id, material_id, kind, qty, on_date, note, amount, status, deposit, deposit_expense_id)
          values (v_camp, vm.id, 'nhap', q, vs.on_date, left(nullif(btrim(coalesce(d->>'note', '')), ''), 200), a, 'dat', dep,
                  case when mode = 'new' then v_exp end) returning * into vs;
      else
        if mode = 'new' then
          if a is null or a < 1 then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
          vx := public.bo2_expense_save(p_key, null, jsonb_build_object('campaign_id', v_camp, 'spent_on', vs.on_date,
            'cat', case when vm.kind = 'baobi' then 'baobi' else 'nhap' end, 'name', left('Mua ' || vm.name || ' · ' || replace(trim_scale(q)::text, '.', ',') || ' ' || vm.unit, 120),
            'amount', a + coalesce(v_x, 0), 'vendor', d->'vendor', 'paid', coalesce(d->'paid', 'true'::jsonb), 'note', d->'note'));
          v_exp := vx.id; eids := eids || vx.id;
        end if;
        insert into public.stock_moves (campaign_id, material_id, kind, qty, on_date, note, amount, expense_id, extra)
          values (v_camp, vm.id, 'nhap', q, vs.on_date, left(nullif(btrim(coalesce(d->>'note', '')), ''), 200), a,
                  case when mode = 'none' then null else v_exp end, v_x) returning * into vs;
      end if;
      ids := ids || vs.id;
      mids := mids || vm.id;
    end loop;
    insert into public.audit (entity, entity_id, action, data) values ('stock', v_camp, 'buy', d);
    return json_build_object(
      'stock', (select coalesce(json_agg(s order by s.id desc), '[]'::json) from public.stock_moves s where s.id = any (ids)),
      'materials', (select coalesce(json_agg(m order by m.sort), '[]'::json) from public.materials m where m.id = any (mids)),
      'expenses', (select coalesce(json_agg(x order by x.id), '[]'::json) from public.expenses x where x.id = any (eids)));

  -- Sửa một lần mua; khoản chi chỉ gắn với lần mua này thì sửa theo cho khớp
  elsif p_action = 'buy-edit' then
    select * into vs from public.stock_moves where id = p_id and kind = 'nhap' for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(vs.campaign_id);
    select * into vm from public.materials where id = vs.material_id;
    if d ? 'qty' then
      q := private.qty_or_null(d->'qty', 100000, 2);
      if q is null or q <= 0 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
      vs.qty := q;
    end if;
    if d ? 'amount' then vs.amount := private.money_or_null(d->'amount', 2000000000); end if;
    if d ? 'extra' then vs.extra := private.money_or_null(d->'extra', 100000000); end if;
    if d ? 'deposit' then vs.deposit := private.money_or_null(d->'deposit', 2000000000); end if;
    if vs.deposit is not null and vs.amount is not null and vs.deposit > vs.amount then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
    if d ? 'on_date' then
      begin vs.on_date := (d->>'on_date')::date;
      exception when others then raise exception 'invalid_date' using errcode = 'P0001'; end;
      if vs.on_date is null then raise exception 'invalid_date' using errcode = 'P0001'; end if;
    end if;
    if d ? 'note' then vs.note := left(nullif(btrim(coalesce(d->>'note', '')), ''), 200); end if;
    update public.stock_moves set qty = vs.qty, amount = vs.amount, extra = vs.extra, deposit = vs.deposit, on_date = vs.on_date, note = vs.note where id = p_id returning * into vs;
    -- Khoản chi lúc nhận = tiền hàng − tiền cọc + phát sinh
    if vs.expense_id is not null then
      select count(*) into cnt from public.stock_moves x where x.expense_id = vs.expense_id;
      v_rest := coalesce(vs.amount, 0) - coalesce(vs.deposit, 0) + coalesce(vs.extra, 0);
      if cnt = 1 then
        if vs.amount is null or v_rest < 1 then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
        select name into k from public.expenses where id = vs.expense_id;
        vx := public.bo2_expense_save(p_key, vs.expense_id, jsonb_build_object('amount', v_rest, 'spent_on', vs.on_date,
          'name', case when k like 'Mua %' then left('Mua ' || vm.name || ' · ' || replace(trim_scale(vs.qty)::text, '.', ',') || ' ' || vm.unit, 120) else k end));
        eids := eids || vx.id;
      end if;
    end if;
    -- Khoản chi tiền cọc đổi theo tiền cọc; đơn còn chờ hàng thì đổi cả ngày
    if vs.deposit_expense_id is not null and (d ? 'deposit' or (vs.status = 'dat' and (d ? 'on_date' or d ? 'qty'))) then
      if vs.deposit is null or vs.deposit < 1 then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
      select name into k from public.expenses where id = vs.deposit_expense_id;
      vx := public.bo2_expense_save(p_key, vs.deposit_expense_id, case when vs.status = 'dat'
        then jsonb_build_object('amount', vs.deposit, 'spent_on', vs.on_date, 'name', case when k like 'Cọc mua %' then left('Cọc mua ' || vm.name || ' · ' || replace(trim_scale(vs.qty)::text, '.', ',') || ' ' || vm.unit, 120) else k end)
        else jsonb_build_object('amount', vs.deposit) end);
      eids := eids || vx.id;
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('stock', p_id, 'update', d);
    return json_build_object('stock', json_build_array(row_to_json(vs)),
      'materials', (select coalesce(json_agg(m), '[]'::json) from public.materials m where m.id = vs.material_id),
      'expenses', (select coalesce(json_agg(x), '[]'::json) from public.expenses x where x.id = any (eids)));

  -- Ghi chi cho lần mua chưa có khoản chi: tạo khoản mới hoặc gắn vào khoản đã có
  elsif p_action = 'buy-link' then
    select * into vs from public.stock_moves where id = p_id and kind = 'nhap' for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(vs.campaign_id);
    select * into vm from public.materials where id = vs.material_id;
    mode := coalesce(d->>'expense', 'new');
    if vs.status = 'dat' then
      -- Đơn đặt: ghi chi cho tiền cọc
      if vs.deposit_expense_id is not null then raise exception 'bad_input' using errcode = 'P0001'; end if;
      if d ? 'deposit' then vs.deposit := private.money_or_null(d->'deposit', 2000000000); end if;
      if vs.deposit is null or vs.deposit < 1 or (vs.amount is not null and vs.deposit > vs.amount) then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
      if mode = 'link' then
        select * into vx from public.expenses where id = private.int0(d->'expense_id') and campaign_id = vs.campaign_id for update;
        if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      elsif mode = 'new' then
        vx := public.bo2_expense_save(p_key, null, jsonb_build_object('campaign_id', vs.campaign_id, 'spent_on', vs.on_date,
          'cat', case when vm.kind = 'baobi' then 'baobi' else 'nhap' end, 'name', left('Cọc mua ' || vm.name || ' · ' || replace(trim_scale(vs.qty)::text, '.', ',') || ' ' || vm.unit, 120),
          'amount', vs.deposit, 'vendor', d->'vendor', 'paid', coalesce(d->'paid', 'true'::jsonb), 'note', d->'note'));
      else
        raise exception 'bad_input' using errcode = 'P0001';
      end if;
      update public.stock_moves set deposit = vs.deposit, deposit_expense_id = vx.id where id = p_id returning * into vs;
    else
      if vs.expense_id is not null then raise exception 'bad_input' using errcode = 'P0001'; end if;
      if d ? 'amount' then vs.amount := private.money_or_null(d->'amount', 2000000000); end if;
      v_rest := coalesce(vs.amount, 0) - coalesce(vs.deposit, 0) + coalesce(vs.extra, 0);
      if mode = 'link' then
        select * into vx from public.expenses where id = private.int0(d->'expense_id') and campaign_id = vs.campaign_id for update;
        if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      elsif mode = 'new' then
        if vs.amount is null or v_rest < 1 then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
        vx := public.bo2_expense_save(p_key, null, jsonb_build_object('campaign_id', vs.campaign_id, 'spent_on', vs.on_date,
          'cat', case when vm.kind = 'baobi' then 'baobi' else 'nhap' end, 'name', left('Mua ' || vm.name || ' · ' || replace(trim_scale(vs.qty)::text, '.', ',') || ' ' || vm.unit, 120),
          'amount', v_rest, 'vendor', d->'vendor', 'paid', coalesce(d->'paid', 'true'::jsonb), 'note', d->'note'));
      else
        raise exception 'bad_input' using errcode = 'P0001';
      end if;
      update public.stock_moves set amount = vs.amount, expense_id = vx.id where id = p_id returning * into vs;
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('stock', p_id, 'link', d);
    return json_build_object('stock', json_build_array(row_to_json(vs)), 'expenses', json_build_array(row_to_json(vx)),
      'materials', (select coalesce(json_agg(m), '[]'::json) from public.materials m where m.id = vs.material_id));

  -- Nhận hàng đã đặt cọc (21/12/2026): trả phần còn lại, ghi phát sinh (ship, bốc xếp), hàng vào kho
  elsif p_action = 'receive' then
    select * into vs from public.stock_moves where id = p_id and kind = 'nhap' and status = 'dat' for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(vs.campaign_id);
    select * into vm from public.materials where id = vs.material_id;
    if d ? 'qty' then
      q := private.qty_or_null(d->'qty', 100000, 2);
      if q is null or q <= 0 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
      vs.qty := q;
    end if;
    a := private.money_or_null(d->'rest', 2000000000);
    if a is null then raise exception 'invalid_amount' using errcode = 'P0001'; end if;
    v_x := private.money_or_null(d->'extra', 100000000);
    if d ? 'on_date' then
      begin vs.on_date := (d->>'on_date')::date;
      exception when others then raise exception 'invalid_date' using errcode = 'P0001'; end;
      if vs.on_date is null then raise exception 'invalid_date' using errcode = 'P0001'; end if;
    end if;
    mode := coalesce(d->>'expense', 'new');
    if mode not in ('new', 'none') then raise exception 'bad_input' using errcode = 'P0001'; end if;
    v_rest := a + coalesce(v_x, 0); v_exp := null;
    if mode = 'new' and v_rest >= 1 then
      vx := public.bo2_expense_save(p_key, null, jsonb_build_object('campaign_id', vs.campaign_id, 'spent_on', vs.on_date,
        'cat', case when vm.kind = 'baobi' then 'baobi' else 'nhap' end, 'name', left('Mua ' || vm.name || ' · ' || replace(trim_scale(vs.qty)::text, '.', ',') || ' ' || vm.unit, 120),
        'amount', v_rest, 'vendor', d->'vendor', 'paid', coalesce(d->'paid', 'true'::jsonb), 'note', d->'note'));
      v_exp := vx.id; eids := eids || vx.id;
    end if;
    update public.stock_moves set status = 'nhan', qty = vs.qty, amount = coalesce(vs.deposit, 0) + a, extra = v_x, on_date = vs.on_date,
      expense_id = v_exp where id = p_id returning * into vs;
    insert into public.audit (entity, entity_id, action, data) values ('stock', p_id, 'receive', d);
    return json_build_object('stock', json_build_array(row_to_json(vs)),
      'materials', (select coalesce(json_agg(m), '[]'::json) from public.materials m where m.id = vs.material_id),
      'expenses', (select coalesce(json_agg(e2 order by e2.id), '[]'::json) from public.expenses e2 where e2.id = any (eids)));

  -- Nhóm hàng
  elsif p_action = 'group' then
    if p_id is null then
      if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
      g.campaign_id := v_camp;
      select coalesce(max(sort), 0) + 10 into g.sort from public.material_groups where campaign_id = v_camp;
    else
      select * into g from public.material_groups where id = p_id for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
      perform private.camp_editable(g.campaign_id);
    end if;
    if d ? 'name' then g.name := btrim(regexp_replace(coalesce(d->>'name', ''), '\s+', ' ', 'g')); end if;
    if g.name is null or char_length(g.name) not between 2 and 40 then raise exception 'invalid_name' using errcode = 'P0001'; end if;
    if d ? 'sort' then g.sort := private.int0(d->'sort'); end if;
    if p_id is null then
      insert into public.material_groups (campaign_id, name, sort) values (g.campaign_id, g.name, g.sort) returning * into g;
    else
      update public.material_groups set name = g.name, sort = g.sort where id = p_id returning * into g;
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('group', g.id, case when p_id is null then 'create' else 'update' end, d);
    return json_build_object('group', row_to_json(g));

  elsif p_action = 'group-delete' then
    select * into g from public.material_groups where id = p_id for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(g.campaign_id);
    with u as (update public.materials set group_id = null, updated_at = now() where group_id = p_id returning id)
      select coalesce(array_agg(id), '{}') into mids from u;
    delete from public.material_groups where id = p_id;
    insert into public.audit (entity, entity_id, action, data) values ('group', p_id, 'delete', to_jsonb(g));
    return json_build_object('group_deleted', p_id,
      'materials', (select coalesce(json_agg(m order by m.sort), '[]'::json) from public.materials m where m.id = any (mids)));

  elsif p_action = 'task' then
    if p_id is null then
      if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
      vt.campaign_id := v_camp; vt.status := 'todo';
    else
      select * into vt from public.campaign_tasks where id = p_id for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    end if;
    if d ? 'name' then vt.name := btrim(regexp_replace(coalesce(d->>'name', ''), '\s+', ' ', 'g')); end if;
    if vt.name is null or char_length(vt.name) not between 2 and 120 then raise exception 'invalid_name' using errcode = 'P0001'; end if;
    if d ? 'due' then
      begin vt.due := nullif(d->>'due', '')::date;
      exception when others then raise exception 'invalid_date' using errcode = 'P0001'; end;
    end if;
    if d ? 'area' then vt.area := left(nullif(btrim(coalesce(d->>'area', '')), ''), 20); end if;
    if d ? 'assignee' then vt.assignee := left(nullif(btrim(regexp_replace(coalesce(d->>'assignee', ''), '\s+', ' ', 'g')), ''), 40); end if;
    if d ? 'note' then vt.note := left(nullif(btrim(coalesce(d->>'note', '')), ''), 1000); end if;
    if d ? 'status' then vt.status := d->>'status'; end if;
    if vt.status is null or vt.status not in ('todo', 'doing', 'done') then raise exception 'bad_input' using errcode = 'P0001'; end if;
    vt.done_at := case when vt.status = 'done' then coalesce(vt.done_at, now()) else null end;
    if d ? 'pos' then vt.pos := case when jsonb_typeof(d->'pos') = 'number' then (d->>'pos')::double precision end; end if;
    if p_id is null then
      insert into public.campaign_tasks (campaign_id, name, due, area, note, status, pos, done_at, assignee)
        values (vt.campaign_id, vt.name, vt.due, vt.area, vt.note, vt.status, vt.pos, vt.done_at, vt.assignee) returning * into vt;
    else
      update public.campaign_tasks set name = vt.name, due = vt.due, area = vt.area, note = vt.note, status = vt.status, pos = vt.pos, done_at = vt.done_at, assignee = vt.assignee where id = p_id returning * into vt;
    end if;
    return json_build_object('task', row_to_json(vt));

  elsif p_action = 'task-delete' then
    delete from public.campaign_tasks where id = p_id returning * into vt;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    insert into public.audit (entity, entity_id, action, data) values ('task', p_id, 'delete', to_jsonb(vt));
    return json_build_object('task_deleted', p_id);

  -- Ghi chú theo ngày, hiện trên Calendar (21/12/2026)
  elsif p_action = 'note' then
    if p_id is null then
      if v_camp is null then raise exception 'invalid_campaign' using errcode = 'P0001'; end if;
      vn.campaign_id := v_camp;
    else
      select * into vn from public.campaign_notes where id = p_id for update;
      if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    end if;
    if d ? 'on_date' then
      begin vn.on_date := (d->>'on_date')::date;
      exception when others then raise exception 'invalid_date' using errcode = 'P0001'; end;
    end if;
    if vn.on_date is null then raise exception 'invalid_date' using errcode = 'P0001'; end if;
    if d ? 'text' then vn.text := left(btrim(coalesce(d->>'text', '')), 300); end if;
    if vn.text is null or vn.text = '' then raise exception 'invalid_name' using errcode = 'P0001'; end if;
    if p_id is null then
      insert into public.campaign_notes (campaign_id, on_date, text) values (vn.campaign_id, vn.on_date, vn.text) returning * into vn;
    else
      update public.campaign_notes set on_date = vn.on_date, text = vn.text where id = p_id returning * into vn;
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('note', vn.id, case when p_id is null then 'create' else 'update' end, d);
    return json_build_object('note', row_to_json(vn));

  elsif p_action = 'note-delete' then
    delete from public.campaign_notes where id = p_id returning * into vn;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    insert into public.audit (entity, entity_id, action, data) values ('note', p_id, 'delete', to_jsonb(vn));
    return json_build_object('note_deleted', p_id);

  elsif p_action = 'pack' then
    select * into vo from public.orders where id = p_id for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(vo.campaign_id);
    update public.orders set packed_at = case when coalesce((d->>'on')::boolean, true) then coalesce(packed_at, now()) else null end
      where id = p_id returning * into vo;
    return json_build_object('order', row_to_json(vo));

  elsif p_action = 'ad-channel' then
    select * into vx from public.expenses where id = p_id for update;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    perform private.camp_editable(vx.campaign_id);
    k := nullif(d->>'channel', '');
    if k is not null and k not in ('facebook', 'tiktok', 'google', 'khac') then raise exception 'bad_input' using errcode = 'P0001'; end if;
    update public.expenses set ad_channel = k where id = p_id returning * into vx;
    return json_build_object('expense', row_to_json(vx));
  end if;
  raise exception 'bad_input' using errcode = 'P0001';
end $function$;
