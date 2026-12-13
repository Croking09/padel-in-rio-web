import type { ReactElement } from "react";

import { CalendarDays } from "lucide-react";
import { EmptyState } from "@/shared/components/empty-state";
import type { SeasonWithMonths } from "@/features/league/types/season";
import SeasonCard from "./season-card";

export default function SeasonList({
  seasons,
}: {
  seasons: SeasonWithMonths[];
}): ReactElement {
  if (seasons.length === 0) {
    return (
      <EmptyState
        icon={CalendarDays}
        title="No hay temporadas"
        description="Crea la primera temporada para comenzar la liga."
      />
    );
  }

  return (
    <div className="mx-auto w-full space-y-8">
      {seasons.map((season) => (
        <SeasonCard key={season.id} season={season} />
      ))}
    </div>
  );
}
