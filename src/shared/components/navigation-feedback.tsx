"use client";

import { useLinkStatus } from "next/link";
import { cn } from "@/lib/utils";

export default function NavigationFeedback({
  className,
}: {
  className?: string;
}) {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-1.5 shrink-0 rounded-full bg-current opacity-0 transition-opacity duration-200 data-pending:opacity-70 data-pending:delay-150 motion-safe:data-pending:animate-pulse motion-safe:data-pending:animate-delay-150 motion-reduce:transition-none",
        className,
      )}
      data-pending={pending ? "" : undefined}
    />
  );
}
