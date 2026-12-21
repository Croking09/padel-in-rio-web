import type { SeasonRow } from "../types/season";

export function resolveSeasonId(
  candidates: (string | undefined)[],
  seasons: SeasonRow[],
): number {
  for (const candidate of candidates) {
    if (!candidate) continue;

    const id = Number(candidate);
    if (!Number.isNaN(id) && seasons.some((s) => s.id === id)) {
      return id;
    }
  }

  return seasons.at(0)?.id ?? 0;
}
