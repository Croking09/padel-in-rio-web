"use client";

import { Skeleton } from "@/shared/components/ui/skeleton";
import { appRoutes } from "@/lib/app-routes";
import { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import NavigationFeedback from "@/shared/components/navigation-feedback";
import { usePathname } from "next/navigation";
import { Trophy, Award, Users, Shield, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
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
];

function getScrollY() {
  return (
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0
  );
}

function BottomTabBarContent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = getScrollY();

    const update = () => {
      const y = getScrollY();
      const delta = y - lastY.current;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (y < 0 || y > maxScroll) {
        ticking.current = false;

        return;
      }

      if (Math.abs(delta) > 12) {
        if (y < 60) {
          setVisible(true);
        } else {
          setVisible(delta < 0);
        }

        lastY.current = y;
      }

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 z-50 w-full px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] transition-transform duration-300 will-change-transform lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <ul
        className={cn(
          "mx-auto flex max-w-sm items-center justify-around rounded-full",
          "border glass-navigation px-2 py-2",
        )}
      >
        {tabs.map(({ href, label, icon: Icon, match }) => {
          const isActive = match.some(
            (route) => pathname === route || pathname.startsWith(`${route}/`),
          );

          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-2 rounded-full p-2 text-xs font-medium transition-all duration-300",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-5" />
                <span>{label}</span>
                <NavigationFeedback className="absolute right-2 top-2" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function BottomTabBar() {
  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 z-50 w-full px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="glass-navigation mx-auto flex max-w-sm rounded-full border p-2">
            {tabs.map(({ href }) => (
              <div
                key={href}
                className="flex flex-1 flex-col items-center gap-2 p-2"
              >
                <Skeleton className="size-5" />
                <Skeleton className="h-4 w-full max-w-12" />
              </div>
            ))}
          </div>
        </div>
      }
    >
      <BottomTabBarContent />
    </Suspense>
  );
}
