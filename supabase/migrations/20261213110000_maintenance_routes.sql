create table public.maintenance_routes (
  path text primary key check (
    length(path) <= 256 and path ~ '^(/|(/[A-Za-z0-9_-]+)+)$'
    and path !~ '^/(admin|auth|maintenance|telegram|_next)(/|$)'
  ),
  message text not null default '' check (length(message) <= 300),
  enabled boolean not null default false
);

alter table public.maintenance_routes enable row level security;
revoke all on public.maintenance_routes from public, anon, authenticated;
grant select on public.maintenance_routes to anon, authenticated;
grant insert, update, delete on public.maintenance_routes to authenticated;

create policy "Read active maintenance notices"
on public.maintenance_routes for select to anon, authenticated
using (enabled);

create policy "Admins manage maintenance"
on public.maintenance_routes for all to authenticated
using ((select auth.jwt()) -> 'app_metadata' -> 'admin' = 'true'::jsonb)
with check ((select auth.jwt()) -> 'app_metadata' -> 'admin' = 'true'::jsonb);

create policy "Respect tournament maintenance during registration"
on public.inscriptions as restrictive for insert to authenticated, anon
with check (
  coalesce((select auth.jwt()) -> 'app_metadata' -> 'admin' = 'true'::jsonb, false)
  or not exists (
    select 1 from public.maintenance_routes
    where enabled and path in (
      '/', '/torneos', '/torneos/' || tournament_id,
      '/torneos/' || tournament_id || '/inscripcion'
    )
  )
);
