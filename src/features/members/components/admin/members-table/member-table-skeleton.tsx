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
    <div className="px-4">
      <Card aria-busy="true" className="container mx-auto px-4 my-8">
        <div className="flex flex-wrap items-center justify-end gap-4">
          <Skeleton className="mr-auto h-9 max-w-xs w-full" />
          <Skeleton className="h-9 w-32" />
        </div>

        <div className="overflow-hidden rounded-lg border">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead style={{ width: 250 }}>Nombre completo</TableHead>
                <TableHead style={{ width: 150 }}>Apodo</TableHead>
                <TableHead style={{ width: 100 }}>Estado</TableHead>
                <TableHead style={{ width: 150 }}>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 10 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell style={{ width: 250 }}>
                    <Skeleton className="h-4 w-40" />
                  </TableCell>
                  <TableCell style={{ width: 150 }}>
                    <Skeleton className="h-4 w-24" />
                  </TableCell>
                  <TableCell style={{ width: 100 }}>
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </TableCell>
                  <TableCell style={{ width: 150 }}>
                    <div className="flex gap-2">
                      <Skeleton className="size-9 rounded-full" />
                      <Skeleton className="size-9 rounded-full" />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-center gap-1">
          <Skeleton className="h-9 w-24" />
          <Skeleton className="h-9 w-24" />
        </div>
      </Card>
    </div>
  );
}
