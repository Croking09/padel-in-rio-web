import { appRoutes } from "@/lib/app-routes";
import { Suspense } from "react";
import SectionNav from "@/shared/components/section-nav";
import SeasonSelector from "@/features/league/components/season-selector";
import { getActiveSeason } from "@/lib/liga/resolve-season";

export default async function LigaNav({
  children,
}: {
  children: React.ReactNode;
}) {
  const { seasonId, seasons } = await getActiveSeason({});

  return (
    <>
      <Suspense>
        <SectionNav
          adminLinks={[
            { href: appRoutes.ADMIN_SEASONS, label: "Temporadas" },
            { href: appRoutes.ADMIN_ASSIGNMENTS, label: "Asignación" },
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
          <SeasonSelector seasons={seasons} currentSeasonId={seasonId} />
        </SectionNav>
      </Suspense>
      {children}
    </>
  );
}
