import GeneratorSkeleton from "@/features/league/components/admin/generator/generator-skeleton";
import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading(): ReactElement {
  return (
    <div className="flex flex-col gap-6 page-gutters py-8">
      <header className="flex flex-col items-center gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <h1 className="text-center type-page-title lg:col-start-2">
          Generador de partidos
        </h1>
        <Skeleton className="h-compact pointer-coarse:h-comfortable w-36 max-w-full justify-self-end" />
      </header>
      <GeneratorSkeleton />
    </div>
  );
}
