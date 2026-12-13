drop function public.save_month_assignments(bigint, jsonb);

create function public.confirm_month_assignments(
  p_month_id bigint,
  p_assignments jsonb,
  p_use_fifth_category boolean
) returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if auth.jwt() -> 'app_metadata' -> 'admin' is distinct from 'true'::jsonb then
    raise insufficient_privilege;
  end if;

  if p_use_fifth_category is null or jsonb_typeof(p_assignments) is distinct from 'array' then
    raise invalid_parameter_value;
  end if;

  -- The conditional update locks the month and rechecks its status after concurrent writes.
  update public.months
  set status = 'locked', has_fifth_category = p_use_fifth_category
  where id = p_month_id and status = 'draft';

  if not found then
    raise no_data_found;
  end if;

  delete from public.player_category_assignments where month_id = p_month_id;

  insert into public.player_category_assignments (month_id, player_id, category_id)
  select p_month_id, a.player_id, a.category_id
  from jsonb_to_recordset(p_assignments) as a(player_id bigint, category_id bigint);

  if not found or exists (
    select 1
    from public.categories c
    left join public.player_category_assignments a
      on a.category_id = c.id and a.month_id = p_month_id
    group by c.id, c."order"
    having case
      when not p_use_fifth_category and c."order" = 5 then count(a.id) <> 0
      when not p_use_fifth_category and c."order" = 4 then count(a.id) = 0 or count(a.id) % 4 <> 0
      else count(a.id) <> 8
    end
  ) then
    raise invalid_parameter_value;
  end if;
end;
$$;

revoke execute on function public.confirm_month_assignments(bigint, jsonb, boolean) from public, anon;
grant execute on function public.confirm_month_assignments(bigint, jsonb, boolean) to authenticated;
