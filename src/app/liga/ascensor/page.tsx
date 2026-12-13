import { CategoryTable } from "@/features/league/components/ascensor/category-table";
import MonthSelector from "@/features/league/components/month-selector";
import StandingsLegend from "@/features/league/components/standings-legend";
import MonthlyBonusControls from "@/features/league/components/ascensor/monthly-bonus-controls";
import { getActiveMonth } from "@/lib/liga/resolve-month";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/shared/components/ui/empty";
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

  const hasData = classificationData.some(
    (cat) => cat.classification.length > 0,
  );

  return (
    <>
      <div className="flex flex-col md:grid md:grid-cols-3 items-center py-8 md:px-8 lg:px-24">
        <div />

        <div className="flex items-center justify-center gap-1 pb-4 md:pb-0">
          <h1 className="text-4xl font-bold">Ascensor</h1>
          {confirmedMonths.length > 0 && currentMonthId && hasData && (
            <StandingsLegend />
          )}
        </div>

        {months.length > 0 ? (
          <div className="flex flex-row items-center gap-4 justify-self-end">
            {currentMonthId && (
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

      <div className="px-4 md:px-8 lg:px-24 pb-8">
        {confirmedMonths.length === 0 ? (
          <EmptyMonths />
        ) : !currentMonthId || !hasData ? (
          <Empty className="bg-card border border-dashed">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchX />
              </EmptyMedia>
              <EmptyTitle>Sin datos para este mes</EmptyTitle>
              <EmptyDescription>
                No se encontraron resultados para el mes seleccionado.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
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
