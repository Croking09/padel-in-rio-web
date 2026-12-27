alter table public.maintenance_routes
  drop constraint maintenance_routes_path_check,
  add constraint maintenance_routes_path_check check (
    length(path) <= 256 and path ~ '^(/|(/[A-Za-z0-9_-]+)+)$'
    and path !~ '^/(admin|auth|maintenance|_next)(/|$)'
  );
