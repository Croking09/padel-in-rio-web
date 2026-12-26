import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarDays } from "lucide-react";

import { Badge } from "@/shared/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardFooter,
} from "@/shared/components/ui/card";
import { TournamentMatchRow } from "@/features/tournaments/types/tournament-match";
import { capitalize } from "@/lib/utils";
import EditMatch from "@/features/tournaments/components/matches/edit-match";
import { TournamentRow } from "@/features/tournaments/types/tournament";
import ResultForm from "@/features/tournaments/components/matches/result-form";

export default function MatchCard({
  match,
  tournament,
  showAdminControls,
}: {
  match: TournamentMatchRow;
  tournament: TournamentRow;
  showAdminControls: boolean;
}) {
  const result = match.result ?? [];

  return (
    <Card className="h-full gap-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b">
        <div className="flex items-center gap-2 font-medium text-muted-foreground">
          <CalendarDays className="size-4" />
          <CardDescription>
            {capitalize(
              format(new Date(match.scheduled_datetime), "EEE · HH:mm", {
                locale: es,
              }),
            )}
          </CardDescription>
        </div>

        {match.category && (
          <Badge
            variant="secondary"
            className="h-auto max-w-full whitespace-normal wrap-anywhere"
          >
            {match.category}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="@container min-w-0 pt-4">
        <div className="flex flex-col gap-4">
          {[match.pair1, match.pair2].map((pair, teamIndex) => (
            <div
              key={teamIndex}
              className="flex flex-col gap-2 @xs:flex-row @xs:items-start @xs:justify-between"
            >
              <p className="min-w-0 font-medium wrap-anywhere">
                {pair.join(" / ")}
              </p>
              {result.length > 0 && (
                <div className="flex shrink-0 flex-wrap gap-1 tabular-nums @xs:max-w-1/2">
                  {result.map((set, index) => (
                    <span key={index} className="w-7 text-center font-bold">
                      <span className="sr-only">Set {index + 1}: </span>
                      {set[teamIndex]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>

      {showAdminControls && (
        <CardFooter className="flex-wrap justify-end gap-2 pt-4">
          <EditMatch tournament={tournament} match={match} />
          <ResultForm
            matchId={match.id}
            tournamentId={tournament.id}
            pair1={match.pair1}
            pair2={match.pair2}
          />
        </CardFooter>
      )}
    </Card>
  );
}
