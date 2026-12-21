import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/shared/components/ui/table";
import { cn } from "@/lib/utils";

const stats = ["Pts", "Dif", "JG", "PJ"];

export function StandingsTableSkeleton({
  variant,
}: {
  variant: "general" | "category";
}): ReactElement {
  const general = variant === "general";

  return (
    <Table aria-busy="true">
      <TableHeader>
        <TableRow className="*:text-xs *:font-semibold *:uppercase *:text-muted-foreground">
          <TableHead className={cn("text-center", general ? "w-8" : "w-10")}>
            #
          </TableHead>
          <TableHead>Jugador</TableHead>
          {stats.map((stat) => (
            <TableHead
              key={stat}
              className={cn("text-center", general ? "w-20" : "w-14")}
            >
              {stat}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: general ? 16 : 8 }, (_, index) => (
          <TableRow key={index} className="odd:bg-muted/50">
            <TableCell>
              <Skeleton className="mx-auto my-0.5 size-4" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-28 max-w-full" />
            </TableCell>
            {stats.map((stat) => (
              <TableCell key={stat}>
                <Skeleton className="mx-auto h-4 w-5" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
