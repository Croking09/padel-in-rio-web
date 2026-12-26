import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import type { GeneratedMatch } from "@/features/league/types/match";

export default function CategoryCard({
  category,
  matches,
}: {
  category: GeneratedMatch["category"];
  matches: Pick<GeneratedMatch, "matchday" | "players">[];
}) {
  return (
    <Card className="min-w-0 py-0 gap-0 wrap-anywhere">
      <CardHeader className="px-4 py-2 border-b gap-0 [.border-b]:pb-2">
        <CardTitle>{category.name}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 p-3">
        {matches.map((match, idx) => (
          <Card surface="inset" key={idx} className="@container/match p-3">
            <div className="grid grid-cols-1 gap-2 @min-[14rem]/match:grid-cols-2">
              {match.players.map((player) => (
                <p key={player.id} className="min-w-0 text-sm font-semibold">
                  {player.nickname || player.full_name}
                </p>
              ))}
            </div>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
