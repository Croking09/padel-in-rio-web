import { Card } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

export default function MemberTableSkeleton() {
  return (
    <Card aria-busy="true" className="px-4">
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Skeleton className="mr-auto button-height max-w-xs flex-[1_1_12rem]" />
        <Skeleton className="button-height w-32" />
      </div>

      <div className="min-w-0 overflow-hidden rounded-lg border">
        <Table className="min-w-[512px] table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: 184 }}>Nombre completo</TableHead>
              <TableHead style={{ width: 120 }}>Apodo</TableHead>
              <TableHead style={{ width: 88 }}>Estado</TableHead>
              <TableHead style={{ width: 120 }}>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 10 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell>
                  <Skeleton className="h-4 w-40" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-16 rounded-full" />
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Skeleton className="button-square rounded-full" />
                    <Skeleton className="button-square rounded-full" />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1">
        {[1, 2, 3, 4, 5].map((page) => (
          <Skeleton key={page} className="button-square" />
        ))}
      </div>
    </Card>
  );
}
