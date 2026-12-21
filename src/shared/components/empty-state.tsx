import { SearchX, type LucideIcon } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
} & (
  | { variant?: "default" | "compact"; icon: LucideIcon }
  | { variant: "filtered"; icon?: LucideIcon }
);

export function EmptyState({
  variant = "default",
  icon: Icon = SearchX,
  title,
  description,
  action,
}: EmptyStateProps): ReactElement {
  const compact = variant !== "default";

  return (
    <Empty
      className={cn(
        "whitespace-normal",
        compact ? "gap-3 px-4 py-6" : "border bg-card px-5 py-10 sm:p-12",
      )}
    >
      <EmptyHeader role={variant === "filtered" ? "status" : undefined}>
        <EmptyMedia
          variant="icon"
          className={compact ? "mb-0 size-8" : undefined}
        >
          <Icon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle className={compact ? "text-sm" : undefined}>
          {title}
        </EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  );
}
