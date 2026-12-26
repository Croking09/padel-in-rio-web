"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactElement } from "react";
import NavigationFeedback from "@/shared/components/navigation-feedback";
import { buttonVariants } from "@/shared/components/ui/button";

type SectionLinkItemProps = {
  href: string;
  label: string;
};

export function SectionLinkItem({
  href,
  label,
}: SectionLinkItemProps): ReactElement {
  const pathname: string = usePathname();
  const current: boolean = pathname === href;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={buttonVariants({
        variant: "ghost",
        size: "sm",
        className:
          "navigation-indicator [--indicator-width:calc(100%-1rem)] h-auto min-h-8 px-2 py-1 text-center text-xs whitespace-nowrap text-muted-foreground hover:bg-foreground/5 active:bg-accent focus-visible:ring-inset aria-[current=page]:text-foreground pointer-coarse:min-h-comfortable",
      })}
    >
      {label}
      <NavigationFeedback className="absolute right-0" />
    </Link>
  );
}
