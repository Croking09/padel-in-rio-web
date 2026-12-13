import type { MaintenanceRoute } from "./types/route";

export function findMaintenanceRoute(
  routes: MaintenanceRoute[],
  pathname: string,
): MaintenanceRoute | undefined {
  return routes
    .filter(
      ({ path, enabled }) =>
        enabled &&
        (path === "/" || pathname === path || pathname.startsWith(path + "/")),
    )
    .sort((a, b) => b.path.length - a.path.length)[0];
}

export function isConfigurablePath(path: unknown): path is string {
  return (
    typeof path === "string" &&
    path.length <= 256 &&
    /^(\/|(?:\/[A-Za-z0-9_-]+)+)$/.test(path) &&
    !/^\/(admin|auth|maintenance|telegram|_next)(\/|$)/.test(path)
  );
}
