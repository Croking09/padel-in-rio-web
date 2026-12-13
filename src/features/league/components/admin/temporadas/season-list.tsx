import type { ReactElement } from "react";

import { CalendarDays } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import type { SeasonWithMonths } from "@/features/league/types/season";
import SeasonCard from "./season-card";

export default function SeasonList({
  seasons,
}: {
  seasons: SeasonWithMonths[];
}): ReactElement {
  if (seasons.length === 0) {
    return (
      <Empty className="bg-card border border-dashed">
        <EmptyHeader>
          <EmptyMedia>
            <CalendarDays />
          </EmptyMedia>

          <EmptyTitle>No hay temporadas</EmptyTitle>

          <EmptyDescription>
            Crea la primera temporada para comenzar la liga.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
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
