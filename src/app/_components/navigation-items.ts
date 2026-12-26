import { Trophy, Award, Users, Shield, Home } from "lucide-react";
import { appRoutes } from "@/lib/app-routes";

export const navigationItems = [
  {
    href: appRoutes.HOME,
    label: "Inicio",
    icon: Home,
    match: [appRoutes.HOME],
  },
  {
    href: appRoutes.TOURNAMENTS,
    label: "Torneos",
    icon: Trophy,
    match: [appRoutes.TOURNAMENTS, appRoutes.ADMIN_TOURNAMENTS],
  },
  {
    href: appRoutes.LEAGUE_LADDER,
    label: "Liga",
    icon: Award,
    match: [appRoutes.LEAGUE, appRoutes.ADMIN_LEAGUE],
  },
  {
    href: appRoutes.ASSOCIATION,
    label: "Asociación",
    icon: Users,
    match: [appRoutes.ASSOCIATION, appRoutes.ADMIN_ASSOCIATION],
  },
  {
    href: appRoutes.TEAM,
    label: "Equipo",
    icon: Shield,
    match: [appRoutes.TEAM, appRoutes.ADMIN_TEAM],
  },
] as const;

export function getCurrentLocation(
  pathname: string,
  item: (typeof navigationItems)[number],
): "page" | "location" | undefined {
  if (pathname === item.href) return "page";

  return item.match.some(
    (route: string): boolean =>
      pathname === route || pathname.startsWith(`${route}/`),
  )
    ? "location"
    : undefined;
}
