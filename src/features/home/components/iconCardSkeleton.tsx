import { Skeleton } from "@/shared/components/ui/skeleton";
import type { ReactElement } from "react";

import IconCard from "./iconCard";
import type { IconCardProps } from "./types";

export default function IconCardSkeleton(
  props: Omit<IconCardProps, "title">,
): ReactElement {
  return (
    <IconCard
      {...props}
      title={
        <div className="flex h-8 items-center">
          <Skeleton className="h-6 w-12" />
        </div>
      }
    />
  );
}
