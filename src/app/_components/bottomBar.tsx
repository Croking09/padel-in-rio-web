"use client";

import { Skeleton } from "@/shared/components/ui/skeleton";
import { getCurrentLocation, navigationItems } from "./navigation-items";
import { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import NavigationFeedback from "@/shared/components/navigation-feedback";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const barPosition: string =
  "pointer-events-none fixed inset-x-[max(env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))] bottom-0 z-navigation px-1 sm:px-4 pb-(--navigation-offset) lg:hidden";
const barPanel: string =
  "glass-navigation mx-auto flex max-w-sm items-center justify-around rounded-full border px-1 py-2 sm:max-w-md md:max-w-lg short-viewport:py-1 short-viewport:sm:max-w-xl";
const barItem: string =
  "flex min-h-comfortable flex-col items-center justify-center gap-2 px-1 py-2 short-viewport:flex-row short-viewport:py-1";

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

      const directionThresholdPx = 12;
      if (y < 60 || maxScroll - y <= directionThresholdPx) {
        setVisible(true);
        lastY.current = y;
      } else if (Math.abs(delta) > directionThresholdPx) {
        setVisible(delta < 0);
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
      aria-label="Principal"
      className={cn(
        barPosition,
        "transition-transform duration-slow ease-state focus-within:translate-y-0 focus-within:transition-none",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <ul className={cn(barPanel, "pointer-events-auto")}>
        {navigationItems.map((item) => {
          const { href, label, icon: Icon } = item;
          const current = getCurrentLocation(pathname, item);

          return (
            <li key={href} className="flex-auto">
              <Link
                href={href}
                aria-current={current}
                className={cn(
                  barItem,
                  "group navigation-indicator [--indicator-offset:0rem] [--indicator-width:1.25rem] rounded-full text-xs md:text-sm font-medium transition-colors duration-normal ease-state active:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring",
                  current
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "size-5 transition-[scale,color] duration-release ease-release group-active:scale-(--press-scale-icon) group-active:duration-press group-active:ease-entrance",
                    current && "text-primary",
                  )}
                />
                <span className="short-viewport:max-sm:sr-only">{label}</span>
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
        <div aria-hidden="true" className={barPosition}>
          <div className={barPanel}>
            {navigationItems.map(({ href }) => (
              <div key={href} className={cn(barItem, "flex-auto")}>
                <Skeleton className="size-5" />
                <Skeleton className="h-4 w-full max-w-12 md:h-5 short-viewport:max-sm:hidden" />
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
