import { EmptyState } from "@/shared/components/empty-state";
import { CalendarX } from "lucide-react";
import type { ReactElement } from "react";

import {
  Collapsible,
  CollapsibleContent,
} from "@/shared/components/ui/collapsible";
import { Card, CardContent } from "@/shared/components/ui/card";
import MonthPill from "./month-pill";
import type { SeasonWithMonths } from "@/features/league/types/season";
import SeasonCardHeader from "./season-card-header";

export default function SeasonCard({
  season,
}: {
  season: SeasonWithMonths;
}): ReactElement {
  const sortedMonths = [...(season.months ?? [])].sort((a, b) =>
    a.year !== b.year ? a.year - b.year : a.month - b.month,
  );

  return (
    <Card className="overflow-hidden">
      <Collapsible>
        <SeasonCardHeader season={season} />

        <CollapsibleContent className="pt-8">
          <CardContent className="border-t">
            {sortedMonths.length === 0 ? (
              <EmptyState
                variant="compact"
                icon={CalendarX}
                title="Sin meses asignados"
              />
            ) : (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-2 pt-6">
                {sortedMonths.map((month) => (
                  <MonthPill key={month.id} month={month} />
                ))}
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
