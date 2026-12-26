import { ContentError } from "@/shared/components/content-error";
import { EmptyState } from "@/shared/components/empty-state";
import { ClipboardList } from "lucide-react";
import { Separator } from "@/shared/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { Card } from "@/shared/components/ui/card";
import { getInscriptionsByTournament } from "@/app/actions/inscription-actions";
import { getTournamentById } from "@/app/actions/tournament-actions";
import { format, parseISO } from "date-fns";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournamentId = Number(id);

  const [result, tournament] = await Promise.all([
    getInscriptionsByTournament(tournamentId),
    getTournamentById(tournamentId),
  ]);

  if (!tournament) {
    return (
      <div className="page-gutters py-8">
        <ContentError message="Torneo no encontrado." />
      </div>
    );
  }

  if (!result.success) {
    return (
      <div className="page-gutters py-8">
        <ContentError message="Se ha producido un error obteniendo las inscripciones" />
      </div>
    );
  }

  const inscriptions = result.data;

  return (
    <div className="page-gutters py-8">
      <h1 className="text-center type-page-title wrap-anywhere">
        {tournament.name}
      </h1>

      <div className="mt-4 space-y-4">
        {tournament.description && (
          <p className="mx-auto text-center text-muted-foreground">
            {tournament.description}
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="gap-2 p-4">
            <p className="text-sm font-medium text-muted-foreground">Inicio</p>
            <p className="font-semibold">
              {format(parseISO(tournament.start_date), "dd/MM/yyyy")}
            </p>
          </Card>

          <Card className="gap-2 p-4">
            <p className="text-sm font-medium text-muted-foreground">Fin</p>
            <p className="font-semibold">
              {format(parseISO(tournament.end_date), "dd/MM/yyyy")}
            </p>
          </Card>

          <Card className="gap-2 p-4">
            <p className="text-sm font-medium text-muted-foreground">
              Cierre de inscripciones
            </p>
            <p className="font-semibold">
              {format(parseISO(tournament.inscription_end_date), "dd/MM/yyyy")}
            </p>
          </Card>
        </div>

        {tournament.manually_closed && (
          <p className="text-center font-medium text-destructive pt-4">
            Inscripciones cerradas manualmente
          </p>
        )}
      </div>

      <div className="py-8">
        <Separator />
      </div>

      <section className="space-y-4">
        <h2 className="type-section-title">
          Inscripciones ({inscriptions?.length ?? 0})
        </h2>

        {!inscriptions?.length ? (
          <EmptyState
            icon={ClipboardList}
            title="No hay inscripciones todavía."
          />
        ) : (
          <div className="bg-card overflow-hidden rounded-lg border">
            <Table className="min-w-xl table-fixed">
              <TableHeader>
                <TableRow className="*:font-bold">
                  <TableHead>Jugador 1</TableHead>
                  <TableHead>Jugador 2</TableHead>
                  <TableHead>Teléfono</TableHead>
                  <TableHead>Categoría</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {inscriptions.map((inscription) => (
                  <TableRow key={inscription.id}>
                    <TableCell className="whitespace-normal wrap-anywhere font-medium">
                      {inscription.player1_full_name}
                    </TableCell>

                    <TableCell className="whitespace-normal wrap-anywhere">
                      {inscription.player2_full_name}
                    </TableCell>

                    <TableCell className="whitespace-normal wrap-anywhere">
                      {inscription.phone_number}
                    </TableCell>

                    <TableCell className="whitespace-normal wrap-anywhere">
                      {inscription.category ?? "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </div>
  );
}
