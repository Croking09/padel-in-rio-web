import { Suspense } from "react";
import CreateTournamentLink from "@/features/tournaments/components/admin/create-tournament-link";
import TournamentCards from "@/features/tournaments/components/tournament-cards";
import TournamentListSkeleton from "@/features/tournaments/components/tournament-list-skeleton";
import { getTournamentViewer } from "@/features/tournaments/service/tournament-viewer-service";

export default function Page() {
  const viewer = getTournamentViewer();

  return (
    <>
      <div className="flex flex-col md:grid md:grid-cols-3 items-center gap-4 pt-8 px-8">
        <div className="hidden md:block" />
        <h1 className="text-4xl font-bold text-center">Nuestros Torneos</h1>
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
