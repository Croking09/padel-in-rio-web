"use client";

import { Suspense, type ReactElement } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavigationFeedback from "@/shared/components/navigation-feedback";
import { getCurrentLocation, navigationItems } from "./navigation-items";

function NavigationLinks({ pathname }: { pathname: string }): ReactElement {
  return (
    <ul className="flex items-center gap-6 text-base font-bold uppercase xl:gap-8 xl:text-lg 2xl:text-xl">
      {navigationItems.slice(1).map((item) => (
        <li key={item.href}>
          <Link
            className="navigation-indicator press-feedback inline-flex min-h-comfortable items-center rounded-sm py-2 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring active:text-primary [&[aria-current]]:text-primary"
            href={item.href}
            aria-current={getCurrentLocation(pathname, item)}
          >
            {item.label}
            <NavigationFeedback className="absolute -right-2.5 top-1/2 -translate-y-1/2" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CurrentNavigationLinks(): ReactElement {
  return <NavigationLinks pathname={usePathname()} />;
}

export default function NavBar({
  className,
}: {
  className?: string;
}): ReactElement {
  return (
    <nav
      aria-label="Principal"
      className={`hidden lg:block ${className ?? ""}`}
    >
      <Suspense fallback={<NavigationLinks pathname="" />}>
        <CurrentNavigationLinks />
      </Suspense>
    </nav>
  );
}
