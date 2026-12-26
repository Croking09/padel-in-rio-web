import CategoryTableSkeleton from "@/features/league/components/ascensor/category-table-skeleton";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="page-gutters flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block" />

        <div className="flex items-center justify-center gap-1">
          <h1 className="type-page-title">Ascensor</h1>
          <Skeleton className="button-square rounded-full" />
        </div>

        <div className="min-w-0 max-w-full justify-self-end">
          <Skeleton className="h-compact pointer-coarse:h-comfortable w-36" />
        </div>
      </div>

      <div className="page-gutters pb-8">
        <div className="competition-grid gap-6">
          <CategoryTableSkeleton />
          <CategoryTableSkeleton />
          <CategoryTableSkeleton />
          <CategoryTableSkeleton />
          <CategoryTableSkeleton />
        </div>
      </div>
    </>
  );
}
