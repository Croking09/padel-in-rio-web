import { appRoutes } from "@/lib/app-routes";
import ToggleInscriptionsButton from "./admin/toggle-inscriptions-button";
import DeleteTournamentButton from "./admin/delete-tournament-button";
import Link from "next/link";
import { Eye, UserRoundPen } from "lucide-react";
import { Button, buttonVariants } from "@/shared/components/ui/button";
import TournamentImage from "@/features/tournaments/components/tournament-image";
import { format, parseISO } from "date-fns";
import type {
  TournamentViewer,
  TournamentWithImage,
} from "@/features/tournaments/types/tournament";
import { ButtonGroup } from "@/shared/components/ui/button-group";
import { Swords } from "lucide-react";
import { Suspense, use } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function TournamentItem({
  tournament,
  viewer,
}: {
  tournament: TournamentWithImage;
  viewer: Promise<TournamentViewer>;
}) {
  return (
    <li className="bg-card flex min-w-0 flex-col overflow-hidden rounded-xl border xl:flex-row">
      <div className="relative w-full aspect-[3/4] xl:w-2/5 xl:self-start">
        <TournamentImage
          imageUrl={tournament.imageUrl}
          name={tournament.name}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 wrap-anywhere">
        <h2 className="text-2xl font-semibold">{tournament.name}</h2>

        <p className="text-sm text-muted-foreground">
          {format(parseISO(tournament.start_date), "dd/MM/yyyy")} -{" "}
          {format(parseISO(tournament.end_date), "dd/MM/yyyy")}
        </p>

        <p className="py-2">{tournament.description}</p>

        <div className="flex flex-col gap-2 w-full max-w-50 items-stretch">
          <Suspense fallback={<Skeleton className="h-9 w-full" />}>
            <TournamentActions tournament={tournament} viewer={viewer} />
          </Suspense>
        </div>
      </div>
    </li>
  );
}

function TournamentActions({
  tournament,
  viewer,
}: {
  tournament: TournamentWithImage;
  viewer: Promise<TournamentViewer>;
}) {
  const { now, today, showAdminControls, registeredTournamentIds } =
    use(viewer);
  const tournamentStarted = tournament.start_date <= today;
  const inscriptionsClosed =
    tournament.manually_closed ||
    new Date(tournament.inscription_end_date).getTime() < now;
  const isRegistered = registeredTournamentIds.has(tournament.id);

  return (
    <>
      {tournamentStarted && (
        <Link
          href={appRoutes.tournamentMatches(tournament.id)}
          className={buttonVariants({ variant: "default", size: "default" })}
        >
          <Swords />
          Partidos
        </Link>
      )}

      {!showAdminControls &&
        (isRegistered ? (
          <p className="text-success font-medium">Ya te has inscrito</p>
        ) : tournamentStarted ? null : inscriptionsClosed ? (
          <Button className="w-fit font-bold" disabled>
            Inscripciones cerradas
          </Button>
        ) : (
          <Link
            href={appRoutes.tournamentRegistration(tournament.id)}
            className={buttonVariants({
              variant: "default",
              size: "default",
            })}
          >
            <UserRoundPen />
            Inscribirse
          </Link>
        ))}

      {showAdminControls && (
        <>
          <ButtonGroup className="w-full">
            <Link
              data-slot="button"
              href={appRoutes.adminTournamentRegistrations(tournament.id)}
              className={buttonVariants({
                variant: "secondary",
                size: "default",
              })}
            >
              <Eye />
              Ver inscripciones
            </Link>
            <ToggleInscriptionsButton
              tournamentId={tournament.id}
              isClosed={tournament.manually_closed}
            />
          </ButtonGroup>

          <DeleteTournamentButton tournamentId={tournament.id} />
        </>
      )}
    </>
  );
}
