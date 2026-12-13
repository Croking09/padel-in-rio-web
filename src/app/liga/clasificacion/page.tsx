import { getGeneralClassification } from "@/app/actions/classification-actions";
import GeneralClassificationTable from "@/features/league/components/clasificacion-general/general-table";
import StandingsLegend from "@/features/league/components/standings-legend";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/shared/components/ui/empty";
import { getActiveSeason } from "@/lib/liga/resolve-season";
import { SearchX } from "lucide-react";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ seasonId?: string }>;
}) {
  const { seasonId } = await getActiveSeason(searchParams);
  const data = await getGeneralClassification(seasonId);

  return (
    <>
      <div className="flex flex-col items-center justify-center py-8 px-4 md:px-8 lg:px-24">
        <div className="flex items-center justify-center gap-1">
          <h1 className="text-center text-3xl font-bold sm:text-4xl">
            Clasificación General
          </h1>
          {data.length > 0 && <StandingsLegend />}
        </div>
        <p className="text-muted-foreground">
          <span className="text-destructive">*</span> Solo se muestran jugadores
          que hayan jugado por lo menos un partido.
        </p>
      </div>

      <div className="flex justify-center pb-8 px-4 md:px-8 lg:px-24">
        {!data.length ? (
          <Empty className="bg-card border border-dashed">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchX />
              </EmptyMedia>
              <EmptyTitle>Sin datos</EmptyTitle>
              <EmptyDescription>
                No se encontraron datos para la temporada seleccionada.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <GeneralClassificationTable data={data} />
        )}
      </div>
    </>
  );
}
