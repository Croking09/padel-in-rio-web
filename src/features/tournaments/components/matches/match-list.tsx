"use client";

import { List } from "lucide-react";
import { EmptyState } from "@/shared/components/empty-state";
import { Button } from "@/shared/components/ui/button";
import { useMemo, useRef, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import type { TournamentMatchRow } from "@/features/tournaments/types/tournament-match";
import MatchCard from "@/features/tournaments/components/matches/match-card";
import type { TournamentRow } from "@/features/tournaments/types/tournament";

export default function MatchList({
  tournament,
  matches,
  showAdminControls,
}: {
  tournament: TournamentRow;
  matches: TournamentMatchRow[];
  showAdminControls: boolean;
}) {
  const [requestedCategory, setSelectedCategory] = useState<string | null>(
    null,
  );
  const allMatchesTab = useRef<HTMLButtonElement>(null);
  const selectedCategory =
    requestedCategory && tournament.categories?.includes(requestedCategory)
      ? requestedCategory
      : null;

  const filteredMatches = useMemo(() => {
    if (selectedCategory === null) return matches;

    return matches.filter((match) => match.category === selectedCategory);
  }, [matches, selectedCategory]);

  return (
    <>
      {!!tournament.categories?.length && (
        <Tabs
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          className="pb-4 overflow-x-auto"
        >
          <TabsList variant="line">
            <TabsTrigger ref={allMatchesTab} value={null}>
              Todos
            </TabsTrigger>

            {tournament.categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {filteredMatches.length === 0 ? (
        <EmptyState
          variant="filtered"
          title="No hay partidos en esta categoría."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory(null);
                allMatchesTab.current?.focus();
              }}
            >
              <List aria-hidden="true" data-icon="inline-start" />
              Mostrar todos los partidos
            </Button>
          }
        />
      ) : (
        <div className="competition-grid gap-4">
          {filteredMatches.map((match) => (
            <MatchCard
              key={match.id}
              tournament={tournament}
              match={match}
              showAdminControls={showAdminControls}
            />
          ))}
        </div>
      )}
    </>
  );
}
