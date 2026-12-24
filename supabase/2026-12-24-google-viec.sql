-- Đồng bộ hai chiều Lịch việc với Google Calendar (mục "Việc cần làm", tức Google Tasks). Sơn yêu cầu 24/12/2026.
-- Chỉ bổ sung: 1 cột giờ sửa, 2 bảng riêng tư, 1 hàm. Nới ghi chú của việc từ 1.000 lên 8.192 ký tự cho bằng Google, khỏi cụt chữ.
-- Máy chủ Vercel (api/_viec.js) nói chuyện với Google; ở đây chỉ giữ dấu nối, bản đồng bộ gần nhất và áp thay đổi trong một lượt.

-- 1. Giờ sửa gần nhất: hai bên cùng sửa một mục thì giữ bản sửa sau -------------------------------------------
alter table public.campaign_tasks add column if not exists updated_at timestamptz;
update public.campaign_tasks set updated_at = coalesce(done_at, created_at) where updated_at is null;
alter table public.campaign_tasks alter column updated_at set default now(), alter column updated_at set not null;

create or replace function private.task_touch() returns trigger
language plpgsql set search_path to '' as $function$
begin
  if (new.name, new.due, new.note, new.status) is distinct from (old.name, old.due, old.note, old.status) then new.updated_at := now(); end if;
  return new;
end $function$;
drop trigger if exists campaign_tasks_touch on public.campaign_tasks;
create trigger campaign_tasks_touch before update on public.campaign_tasks for each row execute function private.task_touch();

-- 2. Ghi chú dài bằng Google --------------------------------------------------------------------------------
alter table public.campaign_tasks drop constraint if exists campaign_tasks_note_check;
alter table public.campaign_tasks add constraint campaign_tasks_note_check check (note is null or char_length(note) <= 8192);
do $m$
declare s text := pg_get_functiondef('public.bo3_save(text,text,bigint,jsonb)'::regprocedure);
  a text := 'vt.note := left(nullif(btrim(coalesce(d->>''note'', '''')), ''''), 1000);';
  b text := 'vt.note := left(nullif(btrim(coalesce(d->>''note'', '''')), ''''), 8192);';
begin
  if position(b in s) > 0 then return; end if;
  if length(s) - length(replace(s, a, '')) <> length(a) then raise exception 'bo3_save khác bản đã kiểm, dừng lại'; end if;
  execute replace(s, a, b);
end $m$;

-- 3. Kết nối Google và dấu nối từng việc (schema private: API không đọc thẳng được) -----------------------------
create table if not exists private.gviec (
  id smallint primary key default 1 check (id = 1),
  email text not null,
  token text not null,                      -- khoá truy cập Google đã mã hoá ở máy chủ Vercel; trống = đã ngắt
  connected_by text,
  connected_at timestamptz not null default now(),
  list_id text, list_name text,             -- danh sách "Lành Gift" bên Google
  lists jsonb not null default '[]'::jsonb,  -- mã các danh sách để hỏi nhanh, không lưu tên danh sách khác
  cursor_at timestamptz,                    -- lần sau chỉ hỏi Google phần đổi từ mốc này
  full_at timestamptz, ok_at timestamptz, try_at timestamptz,
  err text check (err is null or char_length(err) <= 40),
  lock_id text, lock_until timestamptz
);
create table if not exists private.gviec_link (
  g_id text primary key,
  g_list text not null,
  task_id bigint not null unique,            -- không khoá ngoại: việc bị xoá trên dashboard thì dòng này nhắc xoá bên Google
  prefix text not null default '',           -- phần "[Lành] " đứng trước tên bên Google
  base jsonb not null,                       -- bản hai bên giống nhau ở lần đồng bộ gần nhất: t tên, n ghi chú, d hạn, s xong
  web text,
  from_g boolean not null default false,
  miss_at timestamptz,                       -- lần đầu Google trả "không có" mà không kèm dấu đã xoá; phải lặp lại sau vài phút mới tin
  linked_at timestamptz not null default now()
);
revoke all on private.gviec, private.gviec_link from public, anon, authenticated;

create or replace function private.gviec_state() returns json
language sql stable security definer set search_path to '' as $function$
  select coalesce((select case when g.token = '' then json_build_object('on', false, 'email', g.email)
      else json_build_object('on', true, 'email', g.email, 'list', g.list_name, 'ok_at', g.ok_at, 'err', g.err,
        'links', (select coalesce(json_agg(json_build_object('id', k.task_id, 'web', k.web, 'g', k.from_g)), '[]'::json) from private.gviec_link k)) end
    from private.gviec g where g.id = 1), json_build_object('on', false))
$function$;
revoke all on function private.gviec_state(), private.task_touch() from public, anon, authenticated;

-- 4. Hàm dùng chung cho máy chủ -----------------------------------------------------------------------------
create or replace function public.gviec(p_key text, p_action text, p_data jsonb default '{}'::jsonb) returns json
language plpgsql security definer set search_path to '' as $function$
declare d jsonb := coalesce(p_data, '{}'::jsonb); v private.gviec; o jsonb; f jsonb; w jsonb; t public.campaign_tasks; pre public.campaign_tasks;
  ids bigint[] := '{}'; added bigint[] := '{}'; gone jsonb := '[]'::jsonb; v_lock text; v_full boolean; v_camp bigint; v_min integer; bad jsonb := '[]'::jsonb;
begin
  if not private.bo_ok(p_key) then raise exception 'forbidden' using errcode = '42501'; end if;
  if jsonb_typeof(d) <> 'object' then raise exception 'bad_input' using errcode = 'P0001'; end if;

  if p_action = 'state' then
    return private.gviec_state();

  elsif p_action = 'connect' then
    if coalesce(d->>'email', '') = '' or coalesce(d->>'token', '') = '' then raise exception 'bad_input' using errcode = 'P0001'; end if;
    select * into v from private.gviec where id = 1 for update;
    -- Sang tài khoản Google khác: bỏ dấu nối cũ, việc đang mở sẽ được đưa lên tài khoản mới
    if found and v.email <> lower(d->>'email') then delete from private.gviec_link; end if;
    insert into private.gviec as g (id, email, token, connected_by) values (1, lower(d->>'email'), d->>'token', left(d->>'by', 120))
      on conflict (id) do update set
        list_id = case when g.email = excluded.email then g.list_id end, list_name = case when g.email = excluded.email then g.list_name end,
        email = excluded.email, token = excluded.token, connected_by = excluded.connected_by, connected_at = now(),
        lists = '[]'::jsonb, cursor_at = null, full_at = null, ok_at = null, try_at = null, err = null, lock_id = null, lock_until = null;
    insert into public.audit (entity, action, data) values ('google_viec', 'connect', jsonb_build_object('email', lower(d->>'email'), 'by', d->>'by'));
    return private.gviec_state();

  elsif p_action = 'disconnect' then
    select * into v from private.gviec where id = 1 for update;
    if not found or v.token = '' then return json_build_object('state', private.gviec_state()); end if;
    update private.gviec set token = '', err = null, lock_id = null, lock_until = null where id = 1;
    insert into public.audit (entity, action, data) values ('google_viec', 'disconnect', jsonb_build_object('email', v.email, 'by', d->>'by'));
    return json_build_object('token', v.token, 'state', private.gviec_state());

  -- Mở một lượt đồng bộ: giữ khoá để hai máy cùng mở dashboard không đồng bộ chồng nhau
  elsif p_action = 'begin' then
    select * into v from private.gviec where id = 1 for update;
    if not found or v.token = '' then return json_build_object('go', false, 'why', 'chua-noi', 'state', private.gviec_state()); end if;
    if v.lock_until > now() then return json_build_object('go', false, 'why', 'dang-chay', 'state', private.gviec_state()); end if;
    v_min := greatest(case when v.err is null then 5 else 60 end, least(86400, coalesce((d->>'min')::integer, 15)));
    if not coalesce((d->>'force')::boolean, false) and v.try_at > now() - make_interval(secs => v_min) then
      return json_build_object('go', false, 'why', 'moi-xong', 'state', private.gviec_state());
    end if;
    v_lock := replace(gen_random_uuid()::text, '-', '');
    v_full := coalesce((d->>'full')::boolean, false) or v.list_id is null or v.cursor_at is null or v.full_at is null or v.full_at < now() - interval '10 minutes';
    update private.gviec set lock_id = v_lock, lock_until = now() + interval '60 seconds', try_at = now() where id = 1;
    return json_build_object('go', true, 'lock', v_lock, 'full', v_full, 'now', now(), 'token', v.token, 'email', v.email, 'connected_at', v.connected_at,
      'list_id', v.list_id, 'lists', v.lists, 'cursor_at', v.cursor_at,
      'camp', coalesce(private.running_campaign(), (select c.id from public.campaigns c where c.status <> 'settled' order by c.id desc limit 1)),
      'tasks', (select coalesce(json_agg(json_build_object('id', x.id, 'name', x.name, 'due', x.due, 'note', x.note, 'status', x.status,
                  'updated_at', x.updated_at, 'locked', c.status = 'settled') order by x.id), '[]'::json)
                from public.campaign_tasks x join public.campaigns c on c.id = x.campaign_id),
      'links', (select coalesce(json_agg(row_to_json(k)), '[]'::json) from private.gviec_link k));

  -- Áp kết quả của lượt đồng bộ, tất cả trong một giao dịch, rồi mở khoá
  elsif p_action = 'apply' then
    select * into v from private.gviec where id = 1 for update;
    if not found or v.lock_id is null or v.lock_id is distinct from d->>'lock' then raise exception 'lock_lost' using errcode = 'P0001'; end if;
    -- Mỗi mục một khối riêng: một mục lỗi thì bỏ qua mục đó, các mục khác vẫn vào
    for o in select x.value from jsonb_array_elements(case when jsonb_typeof(d->'ops') = 'array' then d->'ops' else '[]'::jsonb end) x loop
    begin
      f := o->'to'; w := o->'if';

      if o->>'k' = 'new' then
        -- Việc mới tạo bên Google. Trùng tên việc cũ (việc lặp lại) thì theo mảng, người làm của lần trước
        v_camp := (o->>'camp')::bigint;
        if exists (select 1 from public.campaigns where id = v_camp and status <> 'settled') and not exists (select 1 from private.gviec_link where g_id = o->>'g') then
          pre := null;
          select * into pre from public.campaign_tasks where campaign_id = v_camp and lower(name) = lower(o->>'name') order by id desc limit 1;
          insert into public.campaign_tasks (campaign_id, name, due, note, status, done_at, area, assignee)
            values (v_camp, o->>'name', nullif(o->>'due', '')::date, nullif(o->>'note', ''), o->>'status',
              case when o->>'status' = 'done' then coalesce((o->>'done_at')::timestamptz, now()) end, pre.area, pre.assignee) returning * into t;
          insert into private.gviec_link (g_id, g_list, task_id, prefix, base, web, from_g)
            values (o->>'g', o->>'list', t.id, coalesce(o->>'prefix', ''), o->'base', o->>'web', true);
          insert into public.audit (entity, entity_id, action, data) values ('task', t.id, 'google-create', jsonb_build_object('name', t.name, 'due', t.due));
          ids := ids || t.id; added := added || t.id;
        end if;

      elsif o->>'k' = 'link' then
        insert into private.gviec_link (g_id, g_list, task_id, prefix, base, web)
          values (o->>'g', o->>'list', (o->>'id')::bigint, coalesce(o->>'prefix', ''), o->'base', o->>'web') on conflict do nothing;

      elsif o->>'k' = 'base' then
        update private.gviec_link set g_list = coalesce(o->>'list', g_list), prefix = coalesce(o->>'prefix', prefix), base = o->'base', web = coalesce(o->>'web', web), miss_at = null
          where task_id = (o->>'id')::bigint and g_id = o->>'g';

      elsif o->>'k' = 'miss' then
        update private.gviec_link set miss_at = coalesce(miss_at, now()) where g_id = o->>'g';

      elsif o->>'k' = 'off' then
        delete from private.gviec_link where g_id = o->>'g';

      elsif o->>'k' in ('set', 'del') then
        -- Chỉ sửa khi việc vẫn y như lúc đọc; vừa có người sửa trên dashboard thì để lượt sau so lại
        select * into t from public.campaign_tasks where id = (o->>'id')::bigint for update;
        if found and (t.name, coalesce(t.due::text, ''), coalesce(t.note, ''), t.status) is not distinct from
           (w->>'name', coalesce(w->>'due', ''), coalesce(w->>'note', ''), w->>'status') then
          if o->>'k' = 'del' then
            delete from public.campaign_tasks where id = t.id;
            delete from private.gviec_link where task_id = t.id;
            insert into public.audit (entity, entity_id, action, data) values ('task', t.id, 'google-delete', to_jsonb(t));
            gone := gone || jsonb_build_array(jsonb_build_object('id', t.id, 'name', t.name));
          else
            update public.campaign_tasks set
              name = case when f ? 'name' then f->>'name' else name end,
              due = case when f ? 'due' then nullif(f->>'due', '')::date else due end,
              note = case when f ? 'note' then nullif(f->>'note', '') else note end,
              status = case when f ? 'status' then f->>'status' else status end,
              done_at = case when not f ? 'status' then done_at when f->>'status' = 'done' then coalesce((f->>'done_at')::timestamptz, now()) end,
              pos = case when f ? 'status' then null else pos end
              where id = t.id;
            update private.gviec_link set g_list = coalesce(o->>'list', g_list), prefix = coalesce(o->>'prefix', prefix), base = o->'base', web = coalesce(o->>'web', web), miss_at = null
              where task_id = t.id and g_id = o->>'g';
            insert into public.audit (entity, entity_id, action, data) values ('task', t.id, 'google-update', jsonb_build_object('from', w, 'to', f));
            ids := ids || t.id;
          end if;
        end if;
      end if;
    exception when others then
      bad := bad || jsonb_build_array(jsonb_build_object('k', o->>'k', 'id', o->>'id', 'loi', sqlerrm));
    end;
    end loop;
    update private.gviec set
      list_id = case when d ? 'list_id' then d->>'list_id' else list_id end, list_name = case when d ? 'list_name' then left(d->>'list_name', 200) else list_name end,
      lists = case when jsonb_typeof(d->'lists') = 'array' then d->'lists' else lists end,
      cursor_at = case when d->>'err' is null and d ? 'cursor_at' then (d->>'cursor_at')::timestamptz else cursor_at end,
      full_at = case when d->>'err' is null and coalesce((d->>'full')::boolean, false) then now() else full_at end,
      ok_at = case when d->>'err' is null then now() else ok_at end, err = left(d->>'err', 40), lock_id = null, lock_until = null where id = 1;
    return json_build_object('added', coalesce(array_length(added, 1), 0), 'deleted', gone, 'bad', bad, 'state', private.gviec_state(),
      'tasks', (select coalesce(json_agg(x order by x.id), '[]'::json) from public.campaign_tasks x where x.id = any (ids)));
  end if;
  raise exception 'bad_input' using errcode = 'P0001';
end $function$;
revoke all on function public.gviec(text, text, jsonb) from public, authenticated;
grant execute on function public.gviec(text, text, jsonb) to anon, service_role;

-- 5. Dữ liệu dashboard kèm trạng thái đồng bộ --------------------------------------------------------------------
create or replace function public.bo3_data(p_key text) returns json
language plpgsql stable security definer set search_path to '' as $function$
begin
  if not private.bo_ok(p_key) then raise exception 'forbidden' using errcode = '42501'; end if;
  return json_build_object(
    'plans', (select coalesce(json_agg(p order by p.id desc), '[]'::json)
                from (select * from public.campaign_plans order by id desc limit 40) p),
    'materials', (select coalesce(json_agg(m order by m.sort, m.id), '[]'::json) from public.materials m where m.active),
    'stock_moves', (select coalesce(json_agg(s order by s.on_date desc, s.id desc), '[]'::json)
                      from (select * from public.stock_moves order by id desc limit 5000) s),
    'tasks', (select coalesce(json_agg(t order by t.due nulls last, t.id), '[]'::json) from public.campaign_tasks t),
    'groups', (select coalesce(json_agg(g order by g.sort, g.id), '[]'::json) from public.material_groups g),
    'notes', (select coalesce(json_agg(n order by n.on_date, n.id), '[]'::json) from public.campaign_notes n),
    'gviec', private.gviec_state());
end $function$;
