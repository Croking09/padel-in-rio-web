import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Card } from "@/shared/components/ui/card";
import { SetCardSkeleton } from "@/features/league/components/partidos/set-card-skeleton";

export default function Loading(): ReactElement {
  return (
    <>
      <h1 className="type-page-title text-center py-8 page-gutters">
        Registrar resultados
      </h1>
      <div className="mx-auto @container/results flex flex-col gap-6 pb-8 page-gutters">
        <Card className="mx-auto flex w-full max-w-5xl flex-row items-center justify-between px-4 py-2 text-base font-semibold">
          Participación
          <Skeleton className="size-4" />
        </Card>
        <div className="grid grid-cols-1 @min-[56rem]/results:grid-cols-3 gap-4 w-full max-w-5xl mx-auto">
          {[1, 2, 3].map((set) => (
            <SetCardSkeleton key={set} order={set} editable />
          ))}
        </div>
        <Skeleton className="mx-auto h-compact pointer-coarse:h-comfortable w-40 max-w-full" />
      </div>
    </>
  );
}
