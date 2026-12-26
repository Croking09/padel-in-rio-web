"use client";

import { useState, type ReactElement } from "react";
import { Eye, RotateCw } from "lucide-react";
import { getMatchResults } from "@/app/actions/match-actions";
import type { SetWithParticipation } from "@/features/league/types/set";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { SetCardSkeleton } from "../set-card-skeleton";
import ResultsView from "./results-view";

type ResultsState =
  | { status: "idle" | "loading" | "error" }
  | { status: "ready"; sets: SetWithParticipation[] };

export default function MatchResultsDialog({
  matchId,
}: {
  matchId: number;
}): ReactElement {
  const [results, setResults] = useState<ResultsState>({ status: "idle" });

  async function loadResults(): Promise<void> {
    if (results.status === "loading") return;

    setResults({ status: "loading" });

    try {
      const sets = await getMatchResults(matchId);
      setResults({ status: "ready", sets });
    } catch {
      setResults({ status: "error" });
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) void loadResults();
      }}
    >
      <DialogTrigger render={<Button />}>
        <Eye aria-hidden="true" data-icon="inline-start" />
        Ver resultados
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)] gap-4 p-4 sm:max-w-[min(60rem,calc(100vw-2rem))] sm:p-6">
        <DialogHeader className="pr-10">
          <DialogTitle>Resultados del partido</DialogTitle>
        </DialogHeader>
        <div
          className="min-w-0 overflow-y-auto overscroll-contain p-1"
          aria-live="polite"
          aria-busy={results.status === "loading"}
        >
          {results.status === "loading" && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4 wrap-anywhere">
              <span className="sr-only">Cargando resultados del partido</span>
              {[1, 2, 3].map((set) => (
                <SetCardSkeleton order={set} key={set} />
              ))}
            </div>
          )}
          {results.status === "error" && (
            <div className="flex flex-col items-center gap-4 py-6">
              <p role="alert">
                No se han podido cargar los resultados del partido.
              </p>
              <Button variant="outline" onClick={loadResults}>
                <RotateCw aria-hidden="true" data-icon="inline-start" />
                Volver a intentar
              </Button>
            </div>
          )}
          {results.status === "ready" && <ResultsView sets={results.sets} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
