import { useState } from "react";
import type { Player } from "@/features/members/types/member";
import { canFit, capacity } from "./roster";
import type { GeneratorData } from "@/features/league/types/match";

export type PlayerAssignmentState = {
  selected: Player[];
  setSelected: (players: Player[]) => void;
  hideFifth: boolean;
  toggleFifth: (hidden: boolean) => void;
  available: Player[];
  categories: GeneratorData["categories"];
  groups: Player[][];
  flexible: (index: number) => boolean;
  move: (ids: number[], target: number | null) => void;
  noSpace: boolean;
  canConfirm: boolean;
};

export function usePlayerAssignment(
  initialData: GeneratorData,
): PlayerAssignmentState {
  const [selection, setSelected] = useState<Player[]>([]);
  const [hideFifth, setHideFifth] = useState(!initialData.useFifthCategory);
  const [assignments, setAssignments] = useState(
    () => new Map<number, number>(),
  );
  const players = initialData.players;
  const categories = initialData.categories.filter(
    (category) => !hideFifth || category.order !== 5,
  );
  const groups = categories.map((category) =>
    players.filter((player) => assignments.get(player.id) === category.id),
  );
  const assigned = new Set(groups.flat().map((player) => player.id));
  const available = players.filter((player) => !assigned.has(player.id));
  const selected = selection.filter((player) =>
    available.some((candidate) => candidate.id === player.id),
  );
  const flexible = (index: number) =>
    hideFifth && categories[index].order === 4;
  const ready =
    groups.length > 0 &&
    groups.every((group, index) =>
      flexible(index)
        ? group.length > 0 && group.length % 4 === 0
        : group.length === capacity,
    );
  const noSpace = !groups.some((group, index) =>
    canFit(group.length, selected.length, flexible(index)),
  );

  function move(ids: number[], target: number | null): void {
    if (
      target !== null &&
      !canFit(groups[target].length, ids.length, flexible(target))
    )
      return;

    setAssignments((current) => {
      const next = new Map(current);

      for (const id of ids) {
        if (target === null) next.delete(id);
        else next.set(id, categories[target].id);
      }

      return next;
    });
    setSelected((current) =>
      current.filter((player) => !ids.includes(player.id)),
    );
  }

  function toggleFifth(hidden: boolean): void {
    setHideFifth(hidden);
    setSelected([]);
  }

  return {
    selected,
    setSelected,
    hideFifth,
    toggleFifth,
    available,
    categories,
    groups,
    flexible,
    move,
    noSpace,
    canConfirm: ready && selected.length === 0,
  };
}
