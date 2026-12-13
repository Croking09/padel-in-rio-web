import GeneratorSkeleton from "@/features/league/components/admin/generator/generator-skeleton";
import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Loading(): ReactElement {
  return (
    <div className="flex flex-col gap-6 px-4 py-8 md:px-8 lg:px-24">
      <header className="flex flex-col items-center gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <h1 className="text-center text-4xl font-bold md:col-start-2">
          Generador de partidos
        </h1>
        <Skeleton className="h-9 w-36 max-w-full justify-self-end" />
      </header>
      <GeneratorSkeleton />
    </div>
  );
}
