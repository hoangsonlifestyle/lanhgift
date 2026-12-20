-- Lành Quản lý · Hàng và kho: hàng có sẵn (20/12/2026)
-- Hàng còn từ trước mùa, đã trả tiền. Số cần mua = cần cả mùa − có sẵn; giá cost tính hàng có sẵn giá 0.
-- Đã áp dụng lên Supabase lanh-gift-orders ngày 20/12/2026 (Sơn duyệt), migration hang_co_san_2026_12_20.
-- Thêm vào bản ghi món, không đổi gì cho bản dashboard cũ (bản cũ không gửi trường opening nên giữ nguyên số).

alter table public.materials add column if not exists opening integer not null default 0
  check (opening between 0 and 100000);
comment on column public.materials.opening is 'Hàng có sẵn trong kho từ trước mùa, không cần mua, tính giá 0';

-- bo3_save: action material nhận opening; action mới opening ghi nhiều món một lần.
-- Sửa đúng từng đoạn trong hàm đang chạy (bản 2026-12-07), dừng lại nếu không thấy đoạn nào.
do $patch$
declare src text; dst text; f text[]; r text[]; i int;
begin
  src := pg_get_functiondef('public.bo3_save(text,text,bigint,jsonb)'::regprocedure);
  f := array[
    'vm.track := false; vm.active := true;',
    E'    if d ? \'active\' then vm.active := coalesce((d->>\'active\')::boolean, true); end if;\n    if d ? \'bom\' then',
    E'insert into public.materials (campaign_id, name, kind, price, price_state, bom, track, sort, active)\n        values (vm.campaign_id, vm.name, vm.kind, vm.price, vm.price_state, vm.bom, vm.track, vm.sort, true)',
    'track = vm.track, active = vm.active, updated_at = now() where id = p_id',
    E'  elsif p_action = \'material-prices\' then'];
  r := array[
    'vm.track := false; vm.active := true; vm.opening := 0;',
    E'    if d ? \'active\' then vm.active := coalesce((d->>\'active\')::boolean, true); end if;\n'
      || E'    if d ? \'opening\' then vm.opening := coalesce(private.money_or_null(d->\'opening\', 100000), 0); end if;\n'
      || E'    if d ? \'bom\' then',
    E'insert into public.materials (campaign_id, name, kind, price, price_state, bom, track, sort, active, opening)\n        values (vm.campaign_id, vm.name, vm.kind, vm.price, vm.price_state, vm.bom, vm.track, vm.sort, true, vm.opening)',
    'track = vm.track, active = vm.active, opening = vm.opening, updated_at = now() where id = p_id',
    E'  elsif p_action = \'opening\' then\n'
      || E'    if jsonb_typeof(d->\'list\') is distinct from \'array\' or jsonb_array_length(d->\'list\') not between 1 and 60 then raise exception \'bad_input\' using errcode = \'P0001\'; end if;\n'
      || E'    for e in select x.value from jsonb_array_elements(d->\'list\') x loop\n'
      || E'      select * into vm from public.materials where id = private.int0(e->\'id\') for update;\n'
      || E'      if not found then raise exception \'not_found\' using errcode = \'P0001\'; end if;\n'
      || E'      perform private.camp_editable(vm.campaign_id);\n'
      || E'      update public.materials set opening = coalesce(private.money_or_null(e->\'opening\', 100000), 0), updated_at = now() where id = vm.id;\n'
      || E'      mids := mids || vm.id;\n'
      || E'    end loop;\n'
      || E'    insert into public.audit (entity, entity_id, action, data) values (\'material\', null, \'opening\', d);\n'
      || E'    return json_build_object(\'materials\', (select coalesce(json_agg(m order by m.sort), \'[]\'::json) from public.materials m where m.id = any (mids)));\n\n'
      || E'  elsif p_action = \'material-prices\' then'];
  dst := src;
  for i in 1..array_length(f, 1) loop
    if (length(dst) - length(replace(dst, f[i], ''))) / length(f[i]) <> 1 then
      raise exception 'bo3_save: đoạn % không khớp đúng một lần', i;
    end if;
    dst := replace(dst, f[i], r[i]);
  end loop;
  execute dst;
end
$patch$;
