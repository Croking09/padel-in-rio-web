import "server-only";

import { authServerService } from "@/features/auth/service/auth-server-service";
import { inscriptionService } from "@/features/tournaments/service/inscription-service";
import type { TournamentViewer } from "@/features/tournaments/types/tournament";
import { isAdmin } from "@/lib/auth/permissions";

const tournamentDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Madrid",
});

export async function getTournamentViewer(): Promise<TournamentViewer> {
  const user = await authServerService.getCurrentUser();
  const showAdminControls = isAdmin(user);
  const inscriptions =
    user && !showAdminControls
      ? await inscriptionService.getMyOpenTournamentsInscriptions(user.id)
      : [];

  const now = Date.now();

  return {
    now,
    today: tournamentDate.format(now),
    showAdminControls,
    registeredTournamentIds: new Set(inscriptions.map((i) => i.tournament_id)),
  };
}
