import type { Metadata } from "next";
import GeneratorSkeleton from "@/features/league/components/admin/generator/generator-skeleton";
import type { MonthRow } from "@/features/league/types/month";
import { Suspense, type ReactElement } from "react";
import Link from "next/link";
import { CalendarX, Check, Download, Users, Layers } from "lucide-react";
import { matchGeneratorService } from "@/features/league/service/match-generator-service";
import Generator from "@/features/league/components/admin/generator/generator";
import MonthSelector from "@/features/league/components/month-selector";
import { getActiveMonth } from "@/features/league/service/month-service";
import { appRoutes } from "@/lib/app-routes";
import { buttonVariants } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/empty-state";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/shared/components/ui/card";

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
  if (!roster.categories.length) {
    return <EmptyState icon={Layers} title="No hay categorías disponibles." />;
  }

  if (!roster.players.length) {
    return (
      <EmptyState
        icon={Users}
        title="No hay jugadores disponibles."
        action={
          <Link className={buttonVariants()} href={appRoutes.ADMIN_MEMBERS}>
            <Users aria-hidden="true" data-icon="inline-start" />
            Gestionar socios
          </Link>
        }
      />
    );
  }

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
    <div className="flex flex-col gap-6 page-gutters py-8">
      <header className="flex flex-col items-center gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <h1 className="text-center type-page-title lg:col-start-2">{title}</h1>
        {months.length > 0 && (
          <div className="justify-self-end">
            <MonthSelector months={months} currentMonthId={selectedId} />
          </div>
        )}
      </header>
      <GeneratorContent month={month} firstMatchday={index * 2 + 1} />
    </div>
  );
}

function GeneratorContent({
  month,
  firstMatchday,
}: {
  month: MonthRow | undefined;
  firstMatchday: number;
}): ReactElement {
  if (!month) {
    return (
      <EmptyState
        icon={CalendarX}
        title="No hay meses programados para esta temporada."
      />
    );
  }

  if (month.status === "confirmed") {
    return (
      <Card className="border border-success/30 bg-success/10 text-center">
        <CardHeader className="justify-items-center">
          <Check className="text-success" aria-hidden="true" />
          <CardTitle>Partidos ya generados</CardTitle>
        </CardHeader>
        <CardContent>
          <Link
            className={buttonVariants()}
            href={appRoutes.ADMIN_MATCHES_PDF + "?monthId=" + month.id}
            target="_blank"
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            Descargar PDF
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Suspense key={month.id} fallback={<GeneratorSkeleton />}>
      <DraftGenerator month={month} firstMatchday={firstMatchday} />
    </Suspense>
  );
}
