"use server";

import { MatchParticipantInsert } from "@/features/league/types/match-participant";
import type {
  SetInsert,
  SetWithParticipation,
} from "@/features/league/types/set";
import {
  getCachedMatchesByMonth,
  matchService,
} from "@/features/league/service/match-service";
import type { Match } from "@/features/league/types/match";
import { cacheLife, cacheTag, updateTag } from "next/cache";

export async function getMatchesByMonth(monthId: number): Promise<Match[]> {
  return getCachedMatchesByMonth(monthId);
}

// Returns a list of match_id that have results registered
export async function getMatchesWithResults(matchIds: number[]) {
  "use cache";
  cacheLife("days");
  cacheTag("match-results");

  return matchService.getMatchesWithResults(matchIds);
}

export async function getMatchResults(
  matchId: number,
): Promise<SetWithParticipation[]> {
  "use cache";
  if (!Number.isSafeInteger(matchId) || matchId < 1) {
    throw new Error("Invalid match ID.");
  }

  cacheLife("days");
  cacheTag("match-results", "members");

  return matchService.getMatchResults(matchId);
}

export async function getMatchParticipants(matchId: number) {
  "use cache";
  cacheLife("days");
  cacheTag("match-participants", "members");

  return matchService.getParticipantsByMatch(matchId);
}

export async function registerMatchResults(
  matchId: number,
  sets: SetInsert[],
  participants: MatchParticipantInsert[],
) {
  const result = await matchService.registerResults(
    matchId,
    sets,
    participants,
  );

  if (result.success) {
    updateTag("match-results");
    updateTag("match-participants");
    updateTag("classification");
  }

  return result;
}
