import { Skeleton } from "@/shared/components/ui/skeleton";
import GeneralClassificationTableSkeleton from "@/features/league/components/clasificacion-general/general-table-skeleton";

export default function Loading() {
  return (
    <>
      <div className="flex flex-col items-center justify-center py-8 page-gutters">
        <div className="flex items-center justify-center gap-1">
          <h1 className="text-center type-page-title wrap-anywhere">
            Clasificación General
          </h1>
          <Skeleton className="button-square shrink-0 rounded-full" />
        </div>
        <p className="text-center text-muted-foreground">
          <span className="text-destructive">*</span> Solo se muestran jugadores
          que hayan jugado por lo menos un partido.
        </p>
      </div>

      <div className="flex justify-center pb-8 page-gutters">
        <GeneralClassificationTableSkeleton />
      </div>
    </>
  );
}
