import { CategoryTable } from "@/features/league/components/ascensor/category-table";
import MonthSelector from "@/features/league/components/month-selector";
import StandingsLegend from "@/features/league/components/standings-legend";
import MonthlyBonusControls from "@/features/league/components/ascensor/monthly-bonus-controls";
import { getActiveMonth } from "@/features/league/service/month-service";
import { EmptyState } from "@/shared/components/empty-state";
import { SearchX } from "lucide-react";
import EmptyMonths from "@/features/league/components/empty-months";
import { getAscensor } from "@/app/actions/classification-actions";
import { Suspense } from "react";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ monthId?: string; seasonId?: string }>;
}) {
  const { months, confirmedMonths, currentMonthId } =
    await getActiveMonth(searchParams);
  const classificationData = currentMonthId
    ? await getAscensor(currentMonthId)
    : [];

  const selectedMonth = months.find((m) => m.id === currentMonthId);
  const showFifthCategory = selectedMonth?.has_fifth_category ?? false;

  const filtered = showFifthCategory
    ? classificationData
    : classificationData.filter((cat) => cat.category.order !== 5);

  const hasData = filtered.some((cat) => cat.classification.length > 0);

  let emptyState = null;
  if (!confirmedMonths.length) {
    emptyState = <EmptyMonths />;
  } else if (!currentMonthId || !hasData) {
    emptyState = (
      <EmptyState
        icon={SearchX}
        title="Sin datos para este mes"
        description="No se encontraron resultados para el mes seleccionado."
      />
    );
  }

  return (
    <>
      <div className="page-gutters flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block" />

        <div className="flex items-center justify-center gap-1">
          <h1 className="type-page-title">Ascensor</h1>
          {!emptyState && <StandingsLegend />}
        </div>

        {months.length > 0 ? (
          <div className="flex min-w-0 max-w-full flex-wrap justify-center items-center gap-2 sm:justify-end justify-self-end">
            {!emptyState && currentMonthId && (
              <Suspense fallback={null}>
                <MonthlyBonusControls
                  classification={filtered}
                  monthId={currentMonthId}
                />
              </Suspense>
            )}
            <MonthSelector months={months} currentMonthId={currentMonthId} />
          </div>
        ) : (
          <div />
        )}
      </div>

      <div className="page-gutters pb-8">
        {emptyState ?? (
          <div className="competition-grid gap-6">
            {filtered.map((cat, idx) => (
              <CategoryTable
                key={cat.category.id}
                data={cat}
                isLast={idx === filtered.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
