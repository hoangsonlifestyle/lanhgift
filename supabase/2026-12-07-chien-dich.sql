-- Màn hình Chiến dịch trên Lành Quản lý (07/12/2026): bản kế hoạch, vật tư và giá cost, kho, việc.
-- Chỉ thêm bảng, thêm cột trống được và hai hàm bo3_*; không sửa các hàm bo2_*, sync_* đang chạy.
-- Repo công khai: KHÔNG ghi giá vốn, kế hoạch thật vào file này. Số thật chỉ nằm trong cơ sở dữ liệu.

create table public.campaign_plans (
  id bigint generated always as identity primary key,
  campaign_id bigint not null references public.campaigns(id),
  version integer not null check (version >= 1),
  status text not null default 'official' check (status in ('official', 'old')),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  note text check (note is null or char_length(note) <= 300),
  created_at timestamptz not null default now(),
  unique (campaign_id, version)
);
create unique index campaign_plans_one_official on public.campaign_plans (campaign_id) where status = 'official';

create table public.materials (
  id bigint generated always as identity primary key,
  campaign_id bigint not null references public.campaigns(id),
  name text not null check (char_length(name) between 2 and 60),
  kind text not null default 'hang' check (kind in ('mut', 'hang', 'baobi')),
  price integer not null default 0 check (price between 0 and 10000000),
  price_state text not null default 'tam' check (price_state in ('tam', 'chot')),
  bom jsonb not null default '{}'::jsonb check (jsonb_typeof(bom) = 'object'),
  track boolean not null default false,
  sort integer not null default 100,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
create index materials_campaign_idx on public.materials (campaign_id, sort);
comment on column public.materials.bom is 'Định mức: mã set -> số lượng cho một phần quà';

create table public.stock_moves (
  id bigint generated always as identity primary key,
  campaign_id bigint not null references public.campaigns(id),
  material_id bigint not null references public.materials(id),
  kind text not null check (kind in ('nhap', 'hao', 'bieu')),
  qty integer not null check (qty between 1 and 100000),
  on_date date not null,
  note text check (note is null or char_length(note) <= 200),
  created_at timestamptz not null default now()
);
create index stock_moves_campaign_idx on public.stock_moves (campaign_id, material_id);

create table public.campaign_tasks (
  id bigint generated always as identity primary key,
  campaign_id bigint not null references public.campaigns(id),
  name text not null check (char_length(name) between 2 and 120),
  due date,
  area text check (area is null or char_length(area) <= 20),
  note text check (note is null or char_length(note) <= 1000),
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  pos double precision,
  auto boolean not null default false,
  done_at timestamptz,
  created_at timestamptz not null default now()
);
comment on column public.campaign_tasks.pos is 'Thứ tự thẻ trong cột khi Sơn kéo tay; trống = xếp theo hạn';
create index campaign_tasks_campaign_idx on public.campaign_tasks (campaign_id, due);

alter table public.campaign_plans enable row level security;
alter table public.materials enable row level security;
alter table public.stock_moves enable row level security;
alter table public.campaign_tasks enable row level security;
revoke all on public.campaign_plans, public.materials, public.stock_moves, public.campaign_tasks from anon, authenticated;

alter table public.orders add column packed_at timestamptz;
comment on column public.orders.packed_at is 'Lúc bấm Đã gói ở Hàng và kho; trống = chưa gói';
alter table public.expenses add column ad_channel text check (ad_channel is null or ad_channel in ('facebook', 'tiktok', 'google', 'khac'));
comment on column public.expenses.ad_channel is 'Kênh của khoản chi quảng cáo, để tính chi quảng cáo mỗi đơn';

-- Dữ liệu thêm cho dashboard, gọi cùng bo2_data
create function public.bo3_data(p_key text) returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.bo_ok(p_key) then raise exception 'forbidden' using errcode = '42501'; end if;
  return json_build_object(
    'plans', (select coalesce(json_agg(p order by p.id desc), '[]'::json)
                from (select * from public.campaign_plans order by id desc limit 40) p),
    'materials', (select coalesce(json_agg(m order by m.sort, m.id), '[]'::json) from public.materials m where m.active),
    'stock_moves', (select coalesce(json_agg(s order by s.on_date desc, s.id desc), '[]'::json)
                      from (select * from public.stock_moves order by id desc limit 5000) s),
    'tasks', (select coalesce(json_agg(t order by t.due nulls last, t.id), '[]'::json) from public.campaign_tasks t));
end $$;

-- Một cửa ghi cho màn hình Chiến dịch
create function public.bo3_save(p_key text, p_action text, p_id bigint, p_data jsonb) returns json
language plpgsql security definer set search_path = '' as $$
declare d jsonb := coalesce(p_data, '{}'::jsonb); v_camp bigint; e jsonb; n integer; k text; b jsonb := '{}'::jsonb;
  vp public.campaign_plans; vm public.materials; vs public.stock_moves; vt public.campaign_tasks; vo public.orders; vx public.expenses; vc public.campaigns;
  ids bigint[] := '{}'; mids bigint[] := '{}';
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
      vm.campaign_id := v_camp; vm.kind := 'hang'; vm.price := 0; vm.price_state := 'tam'; vm.bom := '{}'::jsonb; vm.track := false; vm.active := true;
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
    if d ? 'price' then vm.price := coalesce(private.money_or_null(d->'price', 10000000), 0); end if;
    if d ? 'price_state' then vm.price_state := case when d->>'price_state' = 'chot' then 'chot' else 'tam' end; end if;
    if d ? 'track' then vm.track := coalesce((d->>'track')::boolean, false); end if;
    if d ? 'active' then vm.active := coalesce((d->>'active')::boolean, true); end if;
    if d ? 'bom' then
      if jsonb_typeof(d->'bom') <> 'object' then raise exception 'bad_input' using errcode = 'P0001'; end if;
      for k in select jsonb_object_keys(d->'bom') loop
        if k !~ '^[a-z0-9-]{2,40}$' then raise exception 'bad_input' using errcode = 'P0001'; end if;
        n := private.money_or_null(d->'bom'->k, 100);
        if n is not null and n > 0 then b := b || jsonb_build_object(k, n); end if;
      end loop;
      vm.bom := b;
    end if;
    if p_id is null then
      insert into public.materials (campaign_id, name, kind, price, price_state, bom, track, sort, active)
        values (vm.campaign_id, vm.name, vm.kind, vm.price, vm.price_state, vm.bom, vm.track, vm.sort, true) returning * into vm;
    else
      update public.materials set name = vm.name, kind = vm.kind, price = vm.price, price_state = vm.price_state, bom = vm.bom,
        track = vm.track, active = vm.active, updated_at = now() where id = p_id returning * into vm;
    end if;
    insert into public.audit (entity, entity_id, action, data) values ('material', vm.id, case when p_id is null then 'create' else 'update' end, d);
    return json_build_object('materials', json_build_array(row_to_json(vm)));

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
      k := e->>'kind'; n := private.int0(e->'qty');
      if k is null or k not in ('nhap', 'hao', 'bieu') or n is null or n not between 1 and 100000 then raise exception 'invalid_items' using errcode = 'P0001'; end if;
      insert into public.stock_moves (campaign_id, material_id, kind, qty, on_date, note)
        values (v_camp, vm.id, k, n, vs.on_date, left(nullif(btrim(coalesce(d->>'note', '')), ''), 200)) returning * into vs;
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
    return json_build_object('stock_deleted', p_id);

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
    if d ? 'note' then vt.note := left(nullif(btrim(coalesce(d->>'note', '')), ''), 1000); end if;
    if d ? 'status' then vt.status := d->>'status'; end if;
    if vt.status is null or vt.status not in ('todo', 'doing', 'done') then raise exception 'bad_input' using errcode = 'P0001'; end if;
    vt.done_at := case when vt.status = 'done' then coalesce(vt.done_at, now()) else null end;
    if d ? 'pos' then vt.pos := case when jsonb_typeof(d->'pos') = 'number' then (d->>'pos')::double precision end; end if;
    if p_id is null then
      insert into public.campaign_tasks (campaign_id, name, due, area, note, status, pos, done_at)
        values (vt.campaign_id, vt.name, vt.due, vt.area, vt.note, vt.status, vt.pos, vt.done_at) returning * into vt;
    else
      update public.campaign_tasks set name = vt.name, due = vt.due, area = vt.area, note = vt.note, status = vt.status, pos = vt.pos, done_at = vt.done_at where id = p_id returning * into vt;
    end if;
    return json_build_object('task', row_to_json(vt));

  elsif p_action = 'task-delete' then
    delete from public.campaign_tasks where id = p_id returning * into vt;
    if not found then raise exception 'not_found' using errcode = 'P0001'; end if;
    insert into public.audit (entity, entity_id, action, data) values ('task', p_id, 'delete', to_jsonb(vt));
    return json_build_object('task_deleted', p_id);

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
end $$;

revoke all on function public.bo3_data(text) from public;
revoke all on function public.bo3_save(text, text, bigint, jsonb) from public;
grant execute on function public.bo3_data(text) to anon, service_role;
grant execute on function public.bo3_save(text, text, bigint, jsonb) to anon, service_role;
revoke execute on function public.bo3_data(text), public.bo3_save(text, text, bigint, jsonb) from authenticated;

-- Giá niêm yết Set Đoàn Viên đổi thành 699.000đ (đã công khai trên web)
create or replace function private.set_price(p_set text, out name text, out price integer)
language sql immutable set search_path = '' as $$
  select case p_set when 'sum-vay' then 'Set Sum Vầy' when 'doan-vien' then 'Set Đoàn Viên' end,
         case p_set when 'sum-vay' then 399000 when 'doan-vien' then 699000 end
$$;
