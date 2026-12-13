import { Skeleton } from "@/shared/components/ui/skeleton";
import GeneralClassificationTableSkeleton from "@/features/league/components/clasificacion-general/general-table-skeleton";

export default function Loading() {
  return (
    <>
      <div className="flex flex-col items-center justify-center py-8 px-4 md:px-8 lg:px-24">
        <div className="flex items-center justify-center gap-1">
          <h1 className="text-center text-3xl font-bold sm:text-4xl">
            Clasificación General
          </h1>
          <Skeleton className="size-8 shrink-0 rounded-full" />
        </div>
        <p className="text-muted-foreground">
          <span className="text-destructive">*</span> Solo se muestran jugadores
          que hayan jugado por lo menos un partido.
        </p>
      </div>

      <div className="flex justify-center pb-8 px-4 md:px-8 lg:px-24">
        <GeneralClassificationTableSkeleton />
      </div>
    </>
  );
}
