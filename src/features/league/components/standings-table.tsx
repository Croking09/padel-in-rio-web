import type { ReactElement, ReactNode } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

export const standingsStats = ["Pts", "Dif", "JG", "PJ"] as const;

type StandingsTableProps = {
  children: ReactNode;
  loading?: boolean;
};

export function StandingsTable({
  children,
  loading,
}: StandingsTableProps): ReactElement {
  return (
    <div className="@container/standings grid min-w-0">
      <Table
        aria-busy={loading}
        className="h-full [&_th]:px-1 [&_td]:px-1 @sm/standings:[&_th]:px-2 @sm/standings:[&_td]:px-2"
      >
        <TableHeader className="h-10">
          <TableRow className="*:text-xs *:font-semibold *:uppercase *:text-muted-foreground">
            <TableHead className="w-8 text-center @sm/standings:w-10">
              #
            </TableHead>
            <TableHead className="min-w-20">Jugador</TableHead>
            {standingsStats.map((stat) => (
              <TableHead
                key={stat}
                className="w-10 text-center @sm/standings:w-14 @lg/standings:w-20"
              >
                {stat}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>{children}</TableBody>
      </Table>
    </div>
  );
}
