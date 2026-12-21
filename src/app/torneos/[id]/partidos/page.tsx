import { appRoutes } from "@/lib/app-routes";
import { getTournamentById } from "@/app/actions/tournament-actions";
import { getMatchesByTournament } from "@/app/actions/tournament-match-actions";
import CreateMatch from "@/features/tournaments/components/matches/create-match";
import MatchList from "@/features/tournaments/components/matches/match-list";
import { EmptyState } from "@/shared/components/empty-state";
import { isAdmin } from "@/lib/auth/permissions";
import { authServerService } from "@/features/auth/service/auth-server-service";
import { Swords } from "lucide-react";
import { notFound, redirect } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id < 1) notFound();

  const [tournament, matches, user] = await Promise.all([
    getTournamentById(id),
    getMatchesByTournament(id),
    authServerService.getCurrentUser(),
  ]);
  const showAdminControls = isAdmin(user);

  if (!tournament) {
    redirect(appRoutes.TOURNAMENTS);
  }

  return (
    <>
      <div className="flex flex-col md:grid md:grid-cols-3 items-center py-8 px-4 md:px-8 lg:px-24">
        <div />

        <h1 className="text-4xl font-bold text-center pb-4 md:pb-0">
          {tournament.name}
        </h1>

        {showAdminControls ? (
          <div className="justify-self-end">
            <CreateMatch tournament={tournament} />
          </div>
        ) : (
          <div />
        )}
      </div>

      <div className="mx-auto w-full px-4 pb-8 md:px-8 lg:px-24">
        {matches.length === 0 ? (
          <EmptyState
            icon={Swords}
            title="No hay partidos para mostrar"
            description="Cuando se añadan partidos en este torneo podrás verlos aquí."
          />
        ) : (
          <MatchList
            tournament={tournament}
            matches={matches}
            showAdminControls={showAdminControls}
          />
        )}
      </div>
    </>
  );
}
