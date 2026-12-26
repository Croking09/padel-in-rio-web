import { appRoutes } from "@/lib/app-routes";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { buttonVariants } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Separator } from "@/shared/components/ui/separator";
import type { Match } from "@/features/league/types/match";
import { Suspense } from "react";
import { authServerService } from "@/features/auth/service/auth-server-service";
import { isAdmin } from "@/lib/auth/permissions";
import { getMatchesWithResults } from "@/app/actions/match-actions";
import MatchResultsDialog from "./resultados/match-results-dialog";

export async function getAdminMatchResults(
  matchIds: number[],
): Promise<Set<number> | null> {
  if (matchIds.length === 0) return null;

  const user = await authServerService.getCurrentUser();
  if (!isAdmin(user)) return null;

  return new Set(await getMatchesWithResults(matchIds));
}

async function AdminMatchLink({
  matchId,
  adminResults,
}: {
  matchId: number;
  adminResults: Promise<Set<number> | null>;
}) {
  const resultIds = await adminResults;
  if (!resultIds) return null;

  const hasResults = resultIds.has(matchId);
  const Icon = hasResults ? Check : Plus;

  return (
    <Link
      href={appRoutes.adminLeagueMatchResults(matchId)}
      className={buttonVariants({
        variant: hasResults ? "success" : "muted",
        size: "default",
      })}
    >
      <Icon aria-hidden="true" data-icon="inline-start" />
      {hasResults ? "Registrado" : "Introducir resultados"}
    </Link>
  );
}

export default function MatchCard({
  match,
  adminResults,
}: {
  match: Match;
  adminResults: Promise<Set<number> | null>;
}) {
  return (
    <Card surface="inset" className="p-4 gap-4">
      <div className="grid grid-cols-2 gap-4">
        {match.players.map((player) => (
          <div key={player.id} className="flex flex-col">
            <span className="font-semibold wrap-anywhere">
              {player.nickname || player.full_name}
            </span>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex flex-wrap gap-4">
        <MatchResultsDialog matchId={match.id} />

        <Suspense fallback={null}>
          <AdminMatchLink matchId={match.id} adminResults={adminResults} />
        </Suspense>
      </div>
    </Card>
  );
}
