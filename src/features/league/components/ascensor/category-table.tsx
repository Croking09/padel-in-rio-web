import { EmptyState } from "@/shared/components/empty-state";
import { Users } from "lucide-react";
import { CategoryClassification } from "@/features/league/types/classification";
import { PlayerRow } from "@/features/league/components/ascensor/player-row";
import { StandingsTable } from "@/features/league/components/standings-table";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/shared/components/ui/card";

type Props = {
  data: CategoryClassification;
  isLast: boolean;
};

export function CategoryTable({ data, isLast }: Props) {
  const sorted = [...data.classification].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.diff !== a.diff) return b.diff - a.diff;

    return b.games_for - a.games_for;
  });

  return (
    <Card className="overflow-hidden py-0 gap-0">
      <CardHeader className="px-4 py-2 gap-0 border-b">
        <CardTitle className="font-bold tracking-widest uppercase wrap-anywhere">
          {data.category.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="grid flex-auto p-0">
        {sorted.length === 0 ? (
          <EmptyState
            variant="compact"
            icon={Users}
            title="No hay jugadores en esta categoría."
          />
        ) : (
          <StandingsTable>
            {sorted.map((player, i) => (
              <PlayerRow
                key={player.player_id}
                player={player}
                index={i}
                categoryId={data.category.id}
                zebra={i % 2 === 0}
                isLastCategory={isLast}
              />
            ))}
          </StandingsTable>
        )}
      </CardContent>
    </Card>
  );
}
