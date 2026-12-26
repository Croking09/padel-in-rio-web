import MonthSelector from "@/features/league/components/month-selector";
import MatchCard, {
  getAdminMatchResults,
} from "@/features/league/components/partidos/match-card";
import { Separator } from "@/shared/components/ui/separator";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { CalendarX2 } from "lucide-react";
import { EmptyState } from "@/shared/components/empty-state";
import EmptyMonths from "@/features/league/components/empty-months";
import { getActiveMonth } from "@/features/league/service/month-service";
import { getMatchesByMonth } from "@/app/actions/match-actions";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ monthId?: string; seasonId?: string }>;
}) {
  const { months, confirmedMonths, currentMonthId } =
    await getActiveMonth(searchParams);

  const matches = currentMonthId ? await getMatchesByMonth(currentMonthId) : [];
  const adminResults = getAdminMatchResults(
    confirmedMonths.length > 0 ? matches.map((match) => match.id) : [],
  );

  const groupedMatches = Object.groupBy(matches, (match) =>
    String(match.matchday),
  );

  let emptyState = null;
  if (!confirmedMonths.length) {
    emptyState = <EmptyMonths />;
  } else if (matches.length === 0) {
    emptyState = (
      <EmptyState
        icon={CalendarX2}
        title="No se encontraron partidos"
        description="No hay partidos programados para el mes seleccionado."
      />
    );
  }

  return (
    <>
      <div className="page-gutters flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block" />

        <h1 className="type-page-title text-center">Partidos de Liga</h1>

        {months.length > 0 ? (
          <div className="min-w-0 max-w-full justify-self-end">
            <MonthSelector months={months} currentMonthId={currentMonthId} />
          </div>
        ) : (
          <div />
        )}
      </div>

      <div className="page-gutters pb-8">
        {emptyState ?? (
          <div className="space-y-8">
            {Object.entries(groupedMatches)
              .sort(
                ([, dayMatchesA], [, dayMatchesB]) =>
                  dayMatchesA![0]!.matchday - dayMatchesB![0]!.matchday,
              )
              .map(([day, dayMatches]) => {
                const groupedByCategory = Object.groupBy(
                  dayMatches!,
                  (match) => match.category.name,
                );

                return (
                  <div key={day} className="space-y-8">
                    <div className="flex items-center gap-4">
                      <h2 className="type-section-title min-w-max">
                        Jornada {day}
                      </h2>
                      <div className="w-full">
                        <Separator />
                      </div>
                    </div>

                    <div className="competition-grid gap-6">
                      {Object.entries(groupedByCategory)
                        .sort(
                          ([, categoryMatchesA], [, categoryMatchesB]) =>
                            categoryMatchesA![0]!.category.order -
                            categoryMatchesB![0]!.category.order,
                        )
                        .map(([category, categoryMatches]) => (
                          <Card
                            key={category}
                            className="flex flex-col overflow-hidden py-0 gap-0"
                          >
                            <CardHeader className="px-4 py-2 border-b gap-0 [.border-b]:pb-2">
                              <CardTitle className="wrap-anywhere">
                                {category}
                              </CardTitle>
                            </CardHeader>

                            <CardContent className="p-4 space-y-4 last:pb-4">
                              {categoryMatches!.map((match) => (
                                <MatchCard
                                  key={match.id}
                                  match={match}
                                  adminResults={adminResults}
                                />
                              ))}
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </>
  );
}
