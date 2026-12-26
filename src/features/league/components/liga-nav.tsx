import { appRoutes } from "@/lib/app-routes";
import { Suspense } from "react";
import SectionNav from "@/shared/components/section-nav";
import SeasonSelector from "@/features/league/components/season-selector";
import { getActiveSeason } from "@/features/league/service/season-service";
import { Skeleton } from "@/shared/components/ui/skeleton";

async function ActiveSeasonSelector() {
  const { seasonId, seasons } = await getActiveSeason({});

  return <SeasonSelector seasons={seasons} currentSeasonId={seasonId} />;
}

export default function LigaNav() {
  return (
    <SectionNav
      adminLinks={[
        { href: appRoutes.ADMIN_SEASONS, label: "Temporadas" },
        { href: appRoutes.ADMIN_MATCH_GENERATOR, label: "Generador" },
      ]}
      publicLinks={[
        {
          href: appRoutes.LEAGUE_STANDINGS,
          label: "Clasificación General",
        },
        { href: appRoutes.LEAGUE_LADDER, label: "Ascensor" },
        { href: appRoutes.LEAGUE_MATCHES, label: "Partidos" },
        { href: appRoutes.LEAGUE_RULES, label: "Reglamento" },
      ]}
    >
      <Suspense
        fallback={
          <Skeleton className="h-compact pointer-coarse:h-comfortable w-full sm:w-40 max-w-full bg-background" />
        }
      >
        <ActiveSeasonSelector />
      </Suspense>
    </SectionNav>
  );
}
