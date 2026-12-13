drop function public.confirm_month_assignments(bigint, jsonb, boolean);
drop function public.generate_month_matches(bigint, jsonb);

-- Retain legacy assignments for unfinished months until their first confirmation.
update public.months set status = 'draft' where status = 'locked';
alter table public.months alter column status drop default;
alter type public.month_status rename to legacy_month_status;
create type public.month_status as enum ('draft', 'confirmed');
alter table public.months alter column status type public.month_status
  using status::text::public.month_status;
alter table public.months alter column status set default 'draft';
drop type public.legacy_month_status;

create function public.generate_month_matches(
  p_month_id bigint,
  p_matches jsonb,
  p_use_fifth_category boolean
) returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  fixture record;
  day_ids bigint[];
  new_match_id bigint;
begin
  if auth.jwt() -> 'app_metadata' -> 'admin' is distinct from 'true'::jsonb then
    raise insufficient_privilege;
  end if;

  if p_use_fifth_category is null or jsonb_typeof(p_matches) is distinct from 'array'
    or jsonb_array_length(p_matches) = 0 then
    raise invalid_parameter_value;
  end if;

  -- Concurrent confirmations serialize here. Only the first may claim a draft.
  update public.months
  set status = 'confirmed', has_fifth_category = p_use_fifth_category
  where id = p_month_id and status = 'draft';
  if not found or exists (select 1 from public.matchdays where month_id = p_month_id) then
    raise no_data_found;
  end if;

  if exists (
    select 1 from jsonb_to_recordset(p_matches) as f(matchday int, category_id bigint, players jsonb)
    where f.matchday is null or f.matchday not in (1, 2) or f.category_id is null
      or jsonb_array_length(f.players) is distinct from 4
  ) then
    raise invalid_parameter_value;
  end if;

  -- Each active player must appear once per day in the same category.
  if exists (
    select 1
    from jsonb_to_recordset(p_matches) as f(matchday int, category_id bigint, players jsonb)
    cross join lateral jsonb_array_elements_text(f.players) as p(id)
    left join public.members m on m.id = p.id::bigint and m.is_active
    group by p.id::bigint
    having count(*) <> 2 or count(m.id) <> 2 or count(distinct f.matchday) <> 2
      or count(distinct f.category_id) <> 1
  ) or exists (
    select 1
    from public.categories c
    full join jsonb_to_recordset(p_matches) as f(category_id bigint) on f.category_id = c.id
    group by c.id, c."order"
    having case
      when c.id is null then true
      when not p_use_fifth_category and c."order" = 5 then count(f.category_id) <> 0
      when not p_use_fifth_category and c."order" = 4 then count(f.category_id) < 2
      else count(f.category_id) <> 4
    end
  ) then
    raise invalid_parameter_value;
  end if;

  with days as (
    insert into public.matchdays (month_id, "order")
    values (p_month_id, 1), (p_month_id, 2)
    returning id, "order"
  )
  select array_agg(id order by "order") into day_ids from days;

  for fixture in
    select * from jsonb_to_recordset(p_matches) as f(matchday int, category_id bigint, players jsonb)
  loop
    insert into public.matches (matchday_id, category_id)
    values (day_ids[fixture.matchday], fixture.category_id)
    returning id into new_match_id;

    insert into public.match_participants (match_id, player_id)
    select new_match_id, value::bigint from jsonb_array_elements_text(fixture.players);
  end loop;
end;
$$;

revoke execute on function public.generate_month_matches(bigint, jsonb, boolean) from public, anon;
grant execute on function public.generate_month_matches(bigint, jsonb, boolean) to authenticated;

CREATE OR REPLACE FUNCTION public.get_ascensor(p_month_id integer)
 RETURNS TABLE(category_id integer, category_name text, category_order integer, player_id integer, full_name text, nickname text, points integer, diff integer, games_for integer, matches_played integer)
 LANGUAGE sql
 STABLE
AS $function$
WITH sets_base AS (
  SELECT
    s.*,
    j.month_id,
    m.category_id,
    c.points_per_set,

    CASE
      WHEN p1.substitute_id IS NOT NULL THEN NULL
      ELSE s.pair1_player1_id
    END AS real_p1_j1,

    CASE
      WHEN p2.substitute_id IS NOT NULL THEN NULL
      ELSE s.pair1_player2_id
    END AS real_p1_j2,

    CASE
      WHEN p3.substitute_id IS NOT NULL THEN NULL
      ELSE s.pair2_player1_id
    END AS real_p2_j1,

    CASE
      WHEN p4.substitute_id IS NOT NULL THEN NULL
      ELSE s.pair2_player2_id
    END AS real_p2_j2

  FROM public.sets s
  JOIN public.matches m
    ON m.id = s.match_id

  JOIN public.matchdays j
    ON j.id = m.matchday_id

  JOIN public.categories c
    ON c.id = m.category_id

  LEFT JOIN public.match_participants p1
    ON p1.match_id = s.match_id
    AND p1.player_id = s.pair1_player1_id

  LEFT JOIN public.match_participants p2
    ON p2.match_id = s.match_id
    AND p2.player_id = s.pair1_player2_id

  LEFT JOIN public.match_participants p3
    ON p3.match_id = s.match_id
    AND p3.player_id = s.pair2_player1_id

  LEFT JOIN public.match_participants p4
    ON p4.match_id = s.match_id
    AND p4.player_id = s.pair2_player2_id
),

expanded_sets AS (
  SELECT
    match_id,
    month_id,
    category_id,
    points_per_set,
    real_p1_j1 AS player_id,
    pair1_score AS gf,
    pair2_score AS ga,
    (pair1_score > pair2_score) AS win
  FROM sets_base

  UNION ALL

  SELECT
    match_id,
    month_id,
    category_id,
    points_per_set,
    real_p1_j2,
    pair1_score,
    pair2_score,
    (pair1_score > pair2_score)
  FROM sets_base

  UNION ALL

  SELECT
    match_id,
    month_id,
    category_id,
    points_per_set,
    real_p2_j1,
    pair2_score,
    pair1_score,
    (pair2_score > pair1_score)
  FROM sets_base

  UNION ALL

  SELECT
    match_id,
    month_id,
    category_id,
    points_per_set,
    real_p2_j2,
    pair2_score,
    pair1_score,
    (pair2_score > pair1_score)
  FROM sets_base
),

classification AS (
  SELECT
    category_id,
    player_id,

    SUM(CASE WHEN win THEN points_per_set ELSE 0 END)
      + COUNT(DISTINCT match_id) * 5 AS points,

    SUM(gf - ga) AS diff,
    SUM(gf) AS games_for,

    COUNT(DISTINCT match_id) AS matches_played

  FROM expanded_sets
  WHERE month_id = p_month_id
    AND player_id IS NOT NULL
  GROUP BY category_id, player_id
),

players_in_categories AS (
  SELECT DISTINCT
    m.category_id,
    p.player_id,
    s.nickname,
    s.full_name
  FROM public.matchdays d
  JOIN public.matches m ON m.matchday_id = d.id
  JOIN public.match_participants p ON p.match_id = m.id
  JOIN public.members s ON s.id = p.player_id
  WHERE d.month_id = p_month_id
)

SELECT
  cat.id AS category_id,
  cat.name AS category_name,
  cat.order AS category_order,
  p.player_id,
  p.full_name,
  p.nickname,
  COALESCE(c.points, 0) AS points,
  COALESCE(c.diff, 0) AS diff,
  COALESCE(c.games_for, 0) AS games_for,
  COALESCE(c.matches_played, 0) AS matches_played
FROM players_in_categories p
JOIN public.categories cat
  ON cat.id = p.category_id
LEFT JOIN classification c
  ON c.category_id = p.category_id
  AND c.player_id = p.player_id
ORDER BY
  cat.order,
  points DESC,
  diff DESC,
  games_for DESC;
$function$
;


