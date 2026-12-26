import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { TableCell, TableRow } from "@/shared/components/ui/table";
import { StandingsTable, standingsStats } from "./standings-table";

export function StandingsTableSkeleton({
  variant,
}: {
  variant: "general" | "category";
}): ReactElement {
  const general = variant === "general";

  return (
    <StandingsTable loading>
      {Array.from({ length: general ? 16 : 8 }, (_, index) => (
        <TableRow key={index} className="odd:bg-muted/50">
          <TableCell>
            <Skeleton className="mx-auto my-0.5 size-4" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-4 w-full max-w-28" />
          </TableCell>
          {standingsStats.map((stat) => (
            <TableCell key={stat}>
              <Skeleton className="mx-auto h-4 w-5" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </StandingsTable>
  );
}
