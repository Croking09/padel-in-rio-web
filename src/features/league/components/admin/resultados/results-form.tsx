"use client";

import { appRoutes } from "@/lib/app-routes";
import { useState, useTransition } from "react";
import { redirect, useRouter } from "next/navigation";
import { Input } from "@/shared/components/ui/input";
import { toast } from "sonner";
import { PendingButton } from "@/shared/components/pending-button";
import SetCard from "@/features/league/components/partidos/set-card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { ChevronDown, Save } from "lucide-react";
import { MemberRow, Player } from "@/features/members/types/member";
import { registerMatchResults } from "@/app/actions/match-actions";
import { getMatchSetCombos } from "@/features/league/utils/match";

export default function ResultsForm({
  matchId,
  players,
  members,
}: {
  matchId: number;
  players: Player[];
  members: MemberRow[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [setScores, setSetScores] = useState([
    { pair1: "", pair2: "" },
    { pair1: "", pair2: "" },
    { pair1: "", pair2: "" },
  ]);

  const [playerParticipation, setPlayerParticipation] = useState(
    players.map((player) => ({
      playerId: player.id,
      attends: true,
      substituteId: null as number | null,
    })),
  );

  if (players.length !== 4) {
    redirect(appRoutes.LEAGUE_MATCHES);
  }

  const setPairings = getMatchSetCombos(players);

  function updateSetScore(
    setIndex: number,
    pair: "pair1" | "pair2",
    value: string,
  ) {
    if (value !== "" && !/^\d+$/.test(value)) return;

    const updatedScores = [...setScores];
    updatedScores[setIndex][pair] = value;

    setSetScores(updatedScores);
  }

  function updateParticipation(
    playerIndex: number,
    field: "attends" | "substituteId",
    value: boolean | number | null,
  ) {
    const updatedParticipation = [...playerParticipation];

    if (field === "attends") {
      updatedParticipation[playerIndex].attends = value as boolean;

      if (!value) {
        updatedParticipation[playerIndex].substituteId = null;
      }
    }

    if (field === "substituteId") {
      updatedParticipation[playerIndex].substituteId = value as number;
    }

    setPlayerParticipation(updatedParticipation);
  }

  function handleSubmit(): void {
    if (pending) return;

    if (setScores.some((set) => set.pair1 === "" || set.pair2 === "")) {
      toast.error("No se han introducido todos los resultados");

      return;
    }

    if (
      playerParticipation.some(
        (player) => !player.attends && player.substituteId === null,
      )
    ) {
      toast.error(
        "Debes seleccionar un sustituto para todos los jugadores ausentes",
      );

      return;
    }

    const matchSets = setPairings.map((pairing, setIndex) => ({
      order: setIndex + 1,
      match_id: matchId,
      pair1_player1_id: pairing[0].id,
      pair1_player2_id: pairing[1].id,
      pair2_player1_id: pairing[2].id,
      pair2_player2_id: pairing[3].id,
      pair1_score: Number(setScores[setIndex].pair1),
      pair2_score: Number(setScores[setIndex].pair2),
    }));

    const participationData = playerParticipation.map((player) => ({
      match_id: matchId,
      player_id: player.playerId,
      substitute_id: player.attends ? null : player.substituteId,
    }));

    startTransition(async (): Promise<void> => {
      try {
        const result = await registerMatchResults(
          matchId,
          matchSets,
          participationData,
        );

        if (result.success) {
          toast.success("Resultados registrados correctamente");
          router.push(appRoutes.LEAGUE_MATCHES);

          return;
        }

        toast.error("Ha ocurrido un error al registrar los resultados");
      } catch {
        toast.error(
          "No se pudo confirmar el guardado. Revisa los resultados antes de volver a intentarlo.",
        );
      }
    });
  }

  function isPlayerAbsent(playerId: number) {
    return playerParticipation.some(
      (player) => player.playerId === playerId && !player.attends,
    );
  }

  return (
    <div
      aria-busy={pending}
      className="page-gutters mx-auto @container/results flex flex-col gap-6 pb-8"
    >
      <Card className="mx-auto w-full max-w-5xl overflow-hidden py-0 gap-0">
        <Collapsible>
          <CollapsibleTrigger className="group flex min-h-comfortable w-full items-center justify-between rounded-md px-4 py-2 text-base font-semibold transition-colors duration-fast ease-state active:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
            Participación{" "}
            <ChevronDown className="size-4 text-muted-foreground motion-safe:transition-transform duration-normal ease-state group-data-panel-open:rotate-180" />
          </CollapsibleTrigger>

          <CollapsibleContent>
            <CardContent className="@container/attendance space-y-3 px-4 py-4">
              {players.map((player, playerIndex) => (
                <div
                  key={player.id}
                  className="flex flex-col gap-2 @min-[34rem]/attendance:flex-row @min-[34rem]/attendance:items-center @min-[34rem]/attendance:justify-between"
                >
                  <span className="min-w-0 font-medium wrap-anywhere">
                    {player.nickname || player.full_name}
                  </span>

                  <div className="flex min-w-0 flex-wrap items-center gap-3 @min-[34rem]/attendance:shrink-0">
                    <label className="flex items-center gap-2 text-sm whitespace-nowrap">
                      <Checkbox
                        disabled={pending}
                        aria-label={`Asiste ${player.full_name}`}
                        checked={playerParticipation[playerIndex].attends}
                        onCheckedChange={(checked) =>
                          updateParticipation(
                            playerIndex,
                            "attends",
                            checked === true,
                          )
                        }
                      />
                      Asiste
                    </label>

                    {!playerParticipation[playerIndex].attends && (
                      <Select
                        disabled={pending}
                        value={
                          playerParticipation[
                            playerIndex
                          ].substituteId?.toString() || ""
                        }
                        onValueChange={(value) =>
                          updateParticipation(
                            playerIndex,
                            "substituteId",
                            value === "" ? null : Number(value),
                          )
                        }
                      >
                        <SelectTrigger
                          aria-label={"Sustituto de " + player.full_name}
                          size="sm"
                          className="w-full @min-[34rem]/attendance:w-56"
                        >
                          <SelectValue placeholder="Selecciona un sustituto">
                            {(() => {
                              const sustitutoId =
                                playerParticipation[playerIndex].substituteId;
                              if (!sustitutoId) return undefined;

                              const socioSustituto = members.find(
                                (s) => s.id === sustitutoId,
                              );

                              return socioSustituto
                                ? socioSustituto.nickname ||
                                    socioSustituto.full_name
                                : undefined;
                            })()}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent alignItemWithTrigger={false}>
                          <SelectGroup>
                            {members
                              .filter((p) => p.id !== player.id)
                              .map((p) => (
                                <SelectItem key={p.id} value={p.id.toString()}>
                                  {p.nickname || p.full_name}
                                </SelectItem>
                              ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      <div className="grid grid-cols-1 @min-[56rem]/results:grid-cols-3 gap-4 w-full max-w-5xl mx-auto">
        {setPairings.map((pairing, index) => (
          <SetCard
            key={index}
            title={`Set ${index + 1}`}
            team1={{
              players: [
                {
                  id: pairing[0].id,
                  full_name: pairing[0].full_name,
                  nickname: pairing[0].nickname,
                  isAbsent: isPlayerAbsent(pairing[0].id),
                },
                {
                  id: pairing[1].id,
                  full_name: pairing[1].full_name,
                  nickname: pairing[1].nickname,
                  isAbsent: isPlayerAbsent(pairing[1].id),
                },
              ],
              score: (
                <Input
                  disabled={pending}
                  aria-label={`Set ${index + 1}, juegos de la pareja 1`}
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  className="w-16 shrink-0 text-center tabular-nums"
                  value={setScores[index].pair1}
                  onChange={(e) =>
                    updateSetScore(index, "pair1", e.target.value)
                  }
                />
              ),
            }}
            team2={{
              players: [
                {
                  id: pairing[2].id,
                  full_name: pairing[2].full_name,
                  nickname: pairing[2].nickname,
                  isAbsent: isPlayerAbsent(pairing[2].id),
                },
                {
                  id: pairing[3].id,
                  full_name: pairing[3].full_name,
                  nickname: pairing[3].nickname,
                  isAbsent: isPlayerAbsent(pairing[3].id),
                },
              ],
              score: (
                <Input
                  disabled={pending}
                  aria-label={`Set ${index + 1}, juegos de la pareja 2`}
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  className="w-16 shrink-0 text-center tabular-nums"
                  value={setScores[index].pair2}
                  onChange={(e) =>
                    updateSetScore(index, "pair2", e.target.value)
                  }
                />
              ),
            }}
          />
        ))}
      </div>

      <PendingButton
        pending={pending}
        pendingLabel="Guardando…"
        onClick={handleSubmit}
        className="mx-auto"
      >
        <Save aria-hidden="true" data-icon="inline-start" />
        Guardar resultados
      </PendingButton>
    </div>
  );
}
