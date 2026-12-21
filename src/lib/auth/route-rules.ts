import { appRoutes } from "@/lib/app-routes";

// Rutas que se sirven directamente, sin comprobar auth (pero sí refrescan sesión)
const BYPASS_PREFIXES = [
  "/manifest",
  "/_next",
  "/icons",
  "/tutorial-instalacion",
  "/screenshots",
];

export function isBypassPath(pathname: string): boolean {
  if (BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return true;
  }

  // PDFs públicos de la asociación
  return (
    pathname.startsWith(`${appRoutes.ASSOCIATION}/`) &&
    pathname.endsWith(".pdf")
  );
}

export function isAdminPath(pathname: string): boolean {
  return pathname.startsWith(appRoutes.ADMIN_PREFIX);
}

// Solo las rutas que EXIGEN sesión (aparte de /admin, gestionado aparte)
const PROTECTED_PATH_REGEXES: RegExp[] = [
  new RegExp(
    `^${appRoutes.TOURNAMENTS}/[^/]+${appRoutes.TOURNAMENT_REGISTRATION_SUFFIX}$`,
  ),
];

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PATH_REGEXES.some((re) => re.test(pathname));
}
