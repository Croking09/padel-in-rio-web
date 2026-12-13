import CategoryTableSkeleton from "@/features/league/components/ascensor/category-table-skeleton";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <div className="flex flex-col md:grid md:grid-cols-3 items-center py-8 md:px-8 lg:px-24">
        <div />

        <div className="flex items-center justify-center gap-1 pb-4 md:pb-0">
          <h1 className="text-4xl font-bold">Ascensor</h1>
          <Skeleton className="size-8 rounded-full" />
        </div>

        <div className="justify-self-end">
          <Skeleton className="h-9 w-36" />
        </div>
      </div>

      <div className="px-4 md:px-8 lg:px-24 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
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
