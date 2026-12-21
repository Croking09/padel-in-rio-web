import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Card } from "@/shared/components/ui/card";
import { SetCardSkeleton } from "@/features/league/components/partidos/set-card-skeleton";

export default function Loading(): ReactElement {
  return (
    <>
      <h1 className="text-4xl font-bold text-center py-8 px-8 lg:px-0">
        Registrar resultados
      </h1>
      <div className="mx-auto flex flex-col gap-8 pb-8 px-4 sm:px-8">
        <Card className="mx-auto flex w-full max-w-5xl flex-row items-center justify-between px-4 py-2 text-base font-semibold">
          Participación
          <Skeleton className="size-4" />
        </Card>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-5xl mx-auto">
          {[1, 2, 3].map((set) => (
            <SetCardSkeleton key={set} order={set} editable />
          ))}
        </div>
        <Skeleton className="mx-auto h-9 w-40 max-w-full" />
      </div>
    </>
  );
}
