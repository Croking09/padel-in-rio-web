import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/database.types";
import { tournamentService } from "@/features/tournaments/service/tournament-service";
import { isPgError } from "@/lib/errors";
import type {
  TournamentMatchInsert,
  TournamentMatchRow,
  TournamentMatchUpdate,
} from "@/features/tournaments/types/tournament-match";
import { endOfDay, isAfter, isBefore, startOfDay } from "date-fns";

export const tournamentMatchService = {
  async create(input: TournamentMatchInsert) {
    try {
      const tournament = await tournamentService.getById(input.tournament_id);

      if (!tournament) {
        throw new Error();
      }

      const scheduledDate = new Date(input.scheduled_datetime);

      const startDate = startOfDay(new Date(tournament.start_date));
      const endDate = endOfDay(new Date(tournament.end_date));

      if (
        isBefore(scheduledDate, startDate) ||
        isAfter(scheduledDate, endDate)
      ) {
        return {
          success: false as const,
          error: "La fecha y hora debe estar dentro de las fechas del torneo.",
        };
      }

      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("tournament_matches")
        .insert(
          input as Database["public"]["Tables"]["tournament_matches"]["Insert"],
        );
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a crear partidos.",
        };
      }

      return {
        success: false as const,
        error: "Ha ocurrido un error creando el partido.",
      };
    }

    return { success: true as const };
  },

  async getByTournament(tournamentId: number): Promise<TournamentMatchRow[]> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("tournament_matches")
      .select("*")
      .eq("tournament_id", tournamentId)
      .order("scheduled_datetime");

    if (error) throw error;

    return data as TournamentMatchRow[];
  },

  async update(
    matchId: number,
    tournamentId: number,
    input: TournamentMatchUpdate,
  ) {
    try {
      const tournament = await tournamentService.getById(tournamentId);

      if (!tournament) {
        throw new Error();
      }

      if (input.scheduled_datetime) {
        const scheduledDate = new Date(input.scheduled_datetime);

        const startDate = startOfDay(new Date(tournament.start_date));
        const endDate = endOfDay(new Date(tournament.end_date));

        if (
          isBefore(scheduledDate, startDate) ||
          isAfter(scheduledDate, endDate)
        ) {
          return {
            success: false as const,
            error:
              "La fecha y hora debe estar dentro de las fechas del torneo.",
          };
        }
      }

      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("tournament_matches")
        .update(
          input as Database["public"]["Tables"]["tournament_matches"]["Update"],
        )
        .eq("id", matchId);
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a editar partidos.",
        };
      }

      return {
        success: false as const,
        error: "Ha ocurrido un error editando el partido.",
      };
    }

    return { success: true as const };
  },
};
