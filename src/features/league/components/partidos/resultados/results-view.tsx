import { ClipboardX } from "lucide-react";
import type { ReactElement } from "react";
import { EmptyState } from "@/shared/components/empty-state";
import SetCard from "@/features/league/components/partidos/set-card";
import type { SetWithParticipation } from "@/features/league/types/set";

export default function ResultsView({
  sets,
}: {
  sets: SetWithParticipation[];
}): ReactElement {
  if (!sets.length) {
    return (
      <EmptyState
        variant="compact"
        icon={ClipboardX}
        title="No hay resultados para este partido"
        description="Cuando se registren los resultados, aparecerán aquí."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 wrap-anywhere md:grid-cols-3">
      {sets.map((set) => (
        <SetCard
          key={set.order}
          title={`Set ${set.order}`}
          team1={{
            players: [set.player1, set.player2],
            score: (
              <span className="min-w-10 text-right text-2xl font-semibold">
                {set.pair1_score}
              </span>
            ),
          }}
          team2={{
            players: [set.player3, set.player4],
            score: (
              <span className="min-w-10 text-right text-2xl font-semibold">
                {set.pair2_score}
              </span>
            ),
          }}
        />
      ))}
    </div>
  );
}
