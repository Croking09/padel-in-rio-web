import { appRoutes } from "@/lib/app-routes";
import Link from "next/link";
import { buttonVariants } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Separator } from "@/shared/components/ui/separator";
import { Match } from "@/features/league/types/match";

export default function MatchCard({
  match,
  hasResults,
  showAdminControls,
}: {
  match: Match;
  hasResults: boolean;
  showAdminControls: boolean;
}) {
  return (
    <Card className="bg-secondary p-4 gap-4">
      <div className="grid grid-cols-2 gap-4">
        {match.players.map((player) => (
          <div key={player.id} className="flex flex-col">
            <span className="font-semibold">
              {player.nickname || player.full_name}
            </span>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex gap-4">
        <Link
          href={appRoutes.leagueMatchResults(match.id)}
          className={buttonVariants({ variant: "default", size: "default" })}
        >
          Ver resultados
        </Link>

        {showAdminControls && (
          <Link
            href={appRoutes.adminLeagueMatchResults(match.id)}
            className={buttonVariants({
              variant: hasResults ? "success" : "muted",
              size: "default",
            })}
          >
            {hasResults ? "Registrado" : "Introducir resultados"}
          </Link>
        )}
      </div>
    </Card>
  );
}
