import type { ReactElement } from "react";

import { CalendarDays, ChevronDown } from "lucide-react";

import {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/components/ui/card";

import { CollapsibleTrigger } from "@/shared/components/ui/collapsible";

import { Badge } from "@/shared/components/ui/badge";

import { format } from "date-fns";
import type { SeasonWithMonths } from "@/features/league/types/season";

export default function SeasonCardHeader({
  season,
}: {
  season: SeasonWithMonths;
}): ReactElement {
  const statusCounts = {
    draft: 0,
    confirmed: 0,
  };

  season.months?.forEach((month) => {
    statusCounts[month.status]++;
  });

  return (
    <CollapsibleTrigger className="group/season w-full text-left">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex gap-4 min-w-0">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
            <CalendarDays />
          </div>

          <div className="min-w-0 space-y-2">
            <CardTitle>{season.name}</CardTitle>

            <CardDescription>
              Inicio:{" "}
              {season.start_date
                ? format(season.start_date, "dd/MM/yyyy")
                : "Desconocido"}
            </CardDescription>

            <div className="flex flex-wrap gap-2">
              {statusCounts.confirmed > 0 && (
                <Badge variant="success">
                  {statusCounts.confirmed} confirmado
                  {statusCounts.confirmed !== 1 ? "s" : ""}
                </Badge>
              )}

              {statusCounts.draft > 0 && (
                <Badge variant="outline">
                  {statusCounts.draft} borrador
                  {statusCounts.draft !== 1 ? "es" : ""}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <ChevronDown className="group-aria-expanded/season:rotate-180" />
        </div>
      </CardHeader>
    </CollapsibleTrigger>
  );
}
