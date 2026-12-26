import { Suspense } from "react";
import CreateTournamentLink from "@/features/tournaments/components/admin/create-tournament-link";
import TournamentCards from "@/features/tournaments/components/tournament-cards";
import TournamentListSkeleton from "@/features/tournaments/components/tournament-list-skeleton";
import { getTournamentViewer } from "@/features/tournaments/service/tournament-viewer-service";

export default function Page() {
  const viewer = getTournamentViewer();

  return (
    <>
      <div className="flex flex-col md:grid md:grid-cols-[1fr_2fr_1fr] items-center gap-4 pt-8 page-gutters">
        <div className="hidden md:block" />
        <h1 className="type-page-title wrap-anywhere text-center">
          Nuestros torneos
        </h1>
        <Suspense fallback={null}>
          <CreateTournamentLink viewer={viewer} />
        </Suspense>
      </div>

      <Suspense fallback={<TournamentListSkeleton />}>
        <TournamentCards viewer={viewer} />
      </Suspense>
    </>
  );
}
