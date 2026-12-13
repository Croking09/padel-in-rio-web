import type { Metadata } from "next";
import GeneratorSkeleton from "@/features/league/components/admin/generator/generator-skeleton";
import type { MonthRow } from "@/features/league/types/month";
import { Suspense, type ReactElement } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { matchGeneratorService } from "@/features/league/service/match-generator-service";
import Generator from "@/features/league/components/admin/generator/generator";
import EmptyMonths from "@/features/league/components/empty-months";
import MonthSelector from "@/features/league/components/month-selector";
import { getActiveMonth } from "@/lib/liga/resolve-month";
import { appRoutes } from "@/lib/app-routes";
import { buttonVariants } from "@/shared/components/ui/button";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";

const title = "Generador de partidos";
export const metadata: Metadata = { title };

async function DraftGenerator({
  month,
  firstMatchday,
}: {
  month: MonthRow;
  firstMatchday: number;
}): Promise<ReactElement> {
  const roster = await matchGeneratorService.getRoster();
  return (
    <Generator
      monthId={month.id}
      firstMatchday={firstMatchday}
      initialData={{ ...roster, useFifthCategory: month.has_fifth_category }}
    />
  );
}

export default async function GeneratorPage({
  searchParams,
}: {
  searchParams: Promise<{ monthId?: string; seasonId?: string }>;
}): Promise<ReactElement> {
  const { months, currentMonthId: selectedId } = await getActiveMonth(
    searchParams,
    "calendar",
  );
  const index = months.findIndex((month) => month.id === selectedId);
  const month = months[index];
  return (
    <div className="flex flex-col gap-6 px-4 py-8 md:px-8 lg:px-24">
      <header className="flex flex-col items-center gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <h1 className="text-center text-4xl font-bold md:col-start-2">
          {title}
        </h1>
        {months.length > 0 && (
          <div className="justify-self-end">
            <MonthSelector months={months} currentMonthId={selectedId} />
          </div>
        )}
      </header>
      {!month ? (
        <EmptyMonths />
      ) : month.status === "confirmed" ? (
        <Empty className="border-success/30 bg-success/10">
          <EmptyHeader>
            <EmptyMedia
              variant="icon"
              className="bg-success text-primary-foreground"
            >
              <Check />
            </EmptyMedia>
            <EmptyTitle>Partidos ya generados</EmptyTitle>
          </EmptyHeader>
          <Link
            className={buttonVariants()}
            href={appRoutes.ADMIN_MATCHES_PDF + "?monthId=" + month.id}
            target="_blank"
          >
            Descargar PDF
          </Link>
        </Empty>
      ) : (
        <Suspense key={month.id} fallback={<GeneratorSkeleton />}>
          <DraftGenerator month={month} firstMatchday={index * 2 + 1} />
        </Suspense>
      )}
    </div>
  );
}
