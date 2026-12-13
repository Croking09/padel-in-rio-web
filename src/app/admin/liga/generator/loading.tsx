import GeneratorSkeleton from "@/features/league/components/admin/generator/generator-skeleton";
import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading(): ReactElement {
  return (
    <div className="flex flex-col gap-6 px-4 py-8 md:px-8 lg:px-24">
      <Skeleton className="mx-auto h-10 w-full max-w-sm" />
      <GeneratorSkeleton />
    </div>
  );
}
