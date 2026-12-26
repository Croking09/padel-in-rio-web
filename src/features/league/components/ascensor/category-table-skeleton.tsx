import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Card, CardHeader, CardContent } from "@/shared/components/ui/card";
import { StandingsTableSkeleton } from "../standings-table-skeleton";

export default function CategoryTableSkeleton(): ReactElement {
  return (
    <Card className="overflow-hidden py-0 gap-0">
      <CardHeader className="px-4 py-2 gap-0 border-b">
        <Skeleton className="h-6 w-28" />
      </CardHeader>
      <CardContent className="grid flex-auto p-0">
        <StandingsTableSkeleton variant="category" />
      </CardContent>
    </Card>
  );
}
