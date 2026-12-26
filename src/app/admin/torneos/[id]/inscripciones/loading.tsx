import { Card } from "@/shared/components/ui/card";
import { Separator } from "@/shared/components/ui/separator";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

export default function Loading() {
  return (
    <div className="page-gutters py-8">
      <Skeleton className="mx-auto h-10 w-full max-w-96" />

      <div className="mt-4 space-y-4">
        <Skeleton className="mx-auto h-5 w-2/3" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {["Inicio", "Fin", "Cierre de inscripciones"].map((label) => (
            <Card key={label} className="gap-2 p-4">
              <p className="text-sm font-medium text-muted-foreground">
                {label}
              </p>
              <Skeleton className="h-5 w-24 max-w-full" />
            </Card>
          ))}
        </div>
      </div>

      <div className="py-8">
        <Separator />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <h2 className="type-section-title">Inscripciones</h2>
          <Skeleton className="h-6 w-10" />
        </div>

        <div className="bg-card overflow-hidden rounded-lg border">
          <Table className="min-w-xl table-fixed">
            <TableHeader>
              <TableRow className="*:font-bold">
                {["Jugador 1", "Jugador 2", "Teléfono", "Categoría"].map(
                  (label) => (
                    <TableHead key={label}>{label}</TableHead>
                  ),
                )}
              </TableRow>
            </TableHeader>

            <TableBody>
              {[...Array(6)].map((_, row) => (
                <TableRow key={row}>
                  <TableCell>
                    <Skeleton className="h-5 w-full max-w-40" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-full max-w-40" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-28" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
