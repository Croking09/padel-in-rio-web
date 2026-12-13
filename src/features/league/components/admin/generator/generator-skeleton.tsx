import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function GeneratorSkeleton(): ReactElement {
  return (
    <>
      <Skeleton className="mx-auto h-7 w-full max-w-lg" />
      <Skeleton className="h-16 w-full" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-64" />
        ))}
      </div>
    </>
  );
}
