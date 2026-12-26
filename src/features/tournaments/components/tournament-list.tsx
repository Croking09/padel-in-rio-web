"use client";

import { EmptyState } from "@/shared/components/empty-state";
import { Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import TournamentItem from "@/features/tournaments/components/tournament-item";
import { PageControls } from "@/shared/components/page-controls";
import type {
  TournamentViewer,
  TournamentWithImage,
} from "@/features/tournaments/types/tournament";

const PAGE_SIZE = 4;

export default function TournamentList({
  tournaments,
  viewer,
}: {
  tournaments: TournamentWithImage[];
  viewer: Promise<TournamentViewer>;
}) {
  const [requestedPage, setPage] = useState(1);

  const totalPages = Math.ceil(tournaments.length / PAGE_SIZE);

  const page = Math.min(requestedPage, Math.max(totalPages, 1));
  const currentTournaments = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;

    return tournaments.slice(start, start + PAGE_SIZE);
  }, [page, tournaments]);

  return (
    <div className="page-gutters flex flex-col gap-6 py-8">
      {tournaments.length === 0 ? (
        <EmptyState icon={Trophy} title="No hay torneos." />
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {currentTournaments.map((tournament) => (
            <TournamentItem
              key={tournament.id}
              tournament={tournament}
              viewer={viewer}
            />
          ))}
        </ul>
      )}
      <PageControls page={page} pageCount={totalPages} onPageChange={setPage} />
    </div>
  );
}
