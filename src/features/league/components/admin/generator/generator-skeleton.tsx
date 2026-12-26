import { GeneratorSteps } from "./generator-steps";
import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Card,
  CardHeader,
  CardContent,
  CardAction,
} from "@/shared/components/ui/card";
import { capacity } from "./roster";

export default function GeneratorSkeleton(): ReactElement {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <GeneratorSteps />
      <div className="@container/board flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-3">
          <Skeleton className="h-compact pointer-coarse:h-comfortable w-full @min-[38rem]/board:w-64" />
          <div className="flex flex-wrap items-center gap-4">
            <Skeleton className="h-5 w-52 max-w-full" />
            <Skeleton className="h-compact pointer-coarse:h-comfortable w-28" />
          </div>
        </div>
        <div className="grid grid-cols-1 items-start gap-4 @min-[43rem]/board:grid-cols-2 @min-[68rem]/board:grid-cols-3">
          {[1, 2, 3, 4, 5].map((category) => (
            <Card key={category} className="@container/category gap-0 py-0">
              <CardHeader className="items-center border-b px-4 py-2 [.border-b]:pb-2">
                <Skeleton className="h-6 w-24" />
                <CardAction>
                  <Skeleton className="h-5 w-10" />
                </CardAction>
              </CardHeader>
              <CardContent className="grid grid-cols-1 @min-[21rem]/category:grid-cols-2 gap-2 p-2">
                {Array.from({ length: capacity }, (_, slot) => (
                  <Skeleton
                    key={slot}
                    className="h-10 pointer-coarse:h-12 rounded-lg"
                  />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
