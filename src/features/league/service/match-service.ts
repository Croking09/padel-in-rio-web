import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { Match } from "../types/match";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { monthService } from "@/features/league/service/month-service";
import type {
  SetInsert,
  SetWithParticipation,
} from "@/features/league/types/set";
import type { MatchParticipantInsert } from "@/features/league/types/match-participant";
import { isPgError } from "@/lib/errors";

const MATCHDAYS_PER_MONTH = 2;

export async function getCachedMatchesByMonth(
  monthId: number,
): Promise<Match[]> {
  "use cache";
  cacheLife("days");
  cacheTag("matches", "members");

  return matchService.getMatchesByMonth(monthId);
}

export const matchService = {
  async getMatchesByMonth(monthId: number) {
    try {
      const month = await monthService.getById(monthId);
      const monthsRequest = monthService.getBySeason(month.season_id);

      const supabase = createSupabaseAdminClient();
      const daysRequest = supabase
        .from("matchdays")
        .select(
          `
        order,
        matches (
          id,
          category:categories ( id, name, order ),
          match_participants (
            id,
            player:members!player_id ( id, full_name, nickname )
          )
        )
      `,
        )
        .eq("month_id", monthId)
        .order("order");

      const [months, { data: matchdays, error }] = await Promise.all([
        monthsRequest,
        daysRequest,
      ]);
      if (error) throw error;

      const monthIndex = months.findIndex((m) => m.id === monthId);
      const matchdayOffset = Math.max(monthIndex, 0) * MATCHDAYS_PER_MONTH;

      return matchdays.flatMap((matchday) =>
        matchday.matches.map((match) => ({
          id: match.id,
          matchday: matchdayOffset + matchday.order,
          category: match.category,
          players: [...match.match_participants]
            .sort((a, b) => a.id - b.id)
            .map((mp) => mp.player),
        })),
      );
    } catch {
      return [];
    }
  },

  async getMatchesWithResults(matchIds: number[]): Promise<number[]> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("sets")
      .select("match_id")
      .in("match_id", matchIds);

    if (error) throw error;

    return data.map((set) => set.match_id);
  },

  async getMatchResults(matchId: number): Promise<SetWithParticipation[]> {
    const supabase = createSupabaseAdminClient();
    const setsRequest = supabase
      .from("sets")
      .select(
        `
            id,
            order,
            pair1_score,
            pair2_score,
            player1:members!pair1_player1_id(
              id,
              full_name,
              nickname
            ),
            player2:members!pair1_player2_id(
              id,
              full_name,
              nickname
            ),
            player3:members!pair2_player1_id(
              id,
              full_name,
              nickname
            ),
            player4:members!pair2_player2_id(
              id,
              full_name,
              nickname
            )
          `,
      )
      .eq("match_id", matchId)
      .order("order");
    const participantsRequest = supabase
      .from("match_participants")
      .select("player_id, substitute_id")
      .eq("match_id", matchId);
    const [
      { data: sets, error: setsError },
      { data: participation, error: participationError },
    ] = await Promise.all([setsRequest, participantsRequest]);
    if (setsError) throw setsError;
    if (participationError) throw participationError;

    const absentPlayers = new Set(
      participation
        .filter((p) => p.substitute_id !== null)
        .map((p) => p.player_id),
    );

    return sets.map((set) => ({
      ...set,
      player1: {
        ...set.player1,
        isAbsent: absentPlayers.has(set.player1.id),
      },
      player2: {
        ...set.player2,
        isAbsent: absentPlayers.has(set.player2.id),
      },
      player3: {
        ...set.player3,
        isAbsent: absentPlayers.has(set.player3.id),
      },
      player4: {
        ...set.player4,
        isAbsent: absentPlayers.has(set.player4.id),
      },
    }));
  },

  async getParticipantsByMatch(matchId: number) {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("match_participants")
      .select(
        `
        id,
        match_id,
        player:members!player_id(id, full_name, nickname),
        substitute:members!substitute_id(id, full_name, nickname)
        `,
      )
      .eq("match_id", matchId);

    if (error) throw error;

    return data;
  },

  async registerResults(
    matchId: number,
    sets: SetInsert[],
    participants: MatchParticipantInsert[],
  ) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.rpc("register_match_results", {
        p_match_id: matchId,
        p_sets: sets,
        p_participation: participants,
      });

      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a registrar resultados.",
        };
      }

      return {
        success: false as const,
        error: "Error al registrar los resultados.",
      };
    }

    return { success: true as const };
  },
};
