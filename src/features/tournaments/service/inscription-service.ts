import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { TELEGRAM_ADMINS, sendMessage } from "@/lib/telegram/utils";
import { newInscriptionMessage } from "@/lib/telegram/commands/inscriptions";
import { isPgError } from "@/lib/errors";
import type { CreateInscriptionInput } from "@/features/tournaments/types/inscription";
import { authServerService } from "@/features/auth/service/auth-server-service";

export const inscriptionService = {
  async create(data: CreateInscriptionInput, categoriesNeeded: boolean) {
    const user = await authServerService.getCurrentUser();
    if (!user) {
      return { error: "Debes iniciar sesión para inscribirte." };
    }

    const {
      tournament_id,
      phone_number,
      category,
      player1_full_name,
      player2_full_name,
    } = data;

    if (
      !tournament_id ||
      !phone_number ||
      !player1_full_name ||
      !player2_full_name ||
      (categoriesNeeded && !category)
    ) {
      return { success: false as const, error: "Faltan datos requeridos." };
    }

    let tournament;

    try {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase
        .from("tournaments")
        .select("name, inscription_end_date, manually_closed")
        .eq("id", tournament_id)
        .single();

      if (error) throw error;

      tournament = data;
    } catch {
      return {
        success: false as const,
        error: "El torneo no existe o ha sido eliminado.",
      };
    }

    if (
      new Date() > new Date(tournament.inscription_end_date) ||
      tournament.manually_closed
    ) {
      return {
        success: false as const,
        error: "El plazo de inscripción se ha cerrado",
      };
    }

    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.from("inscriptions").insert({
        tournament_id,
        user_id: user.id,
        phone_number,
        category,
        player1_full_name,
        player2_full_name,
      });
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "23505")) {
        return {
          success: false as const,
          error: "Ya estás inscrito en este torneo.",
        };
      }
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a inscribirte.",
        };
      }

      return {
        success: false as const,
        error: "Hubo un error al procesar tu inscripción.",
      };
    }

    const adminMessage = newInscriptionMessage(
      tournament.name,
      player1_full_name,
      player2_full_name,
      phone_number,
      category,
    );

    for (const admin of TELEGRAM_ADMINS) {
      await sendMessage(admin, adminMessage, { parse_mode: "Markdown" });
    }

    return { success: true as const };
  },

  async getAllForOpenTournaments() {
    try {
      const supabase = createSupabaseAdminClient();
      const today = new Date().toISOString();

      const { data, error } = await supabase
        .from("inscriptions")
        .select(
          `
          *,
          tournament:tournament_id (
            name,
            inscription_end_date,
            manually_closed
          )
        `,
        )
        .eq("tournament.manually_closed", false)
        .gte("tournament.inscription_end_date", today);

      if (error) throw error;

      return { data, success: true as const };
    } catch {
      return {
        success: false as const,
        error: "Hubo un error al obtener las inscripciones.",
      };
    }
  },

  async getByTournament(tournamentId: number) {
    try {
      const supabase = createSupabaseAdminClient();
      const { data, error } = await supabase
        .from("inscriptions")
        .select("*")
        .eq("tournament_id", tournamentId);

      if (error) throw error;

      return { data, success: true as const };
    } catch {
      return {
        success: false as const,
        error: "Hubo un error al obtener las inscripciones.",
      };
    }
  },

  async toggle(tournamentId: number, shouldClose: boolean) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("tournaments")
        .update({ manually_closed: shouldClose })
        .eq("id", tournamentId);

      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a modificar las inscripciones.",
        };
      }

      return {
        success: false as const,
        error: "Hubo un error al modificar las inscripciones.",
      };
    }

    return { success: true as const };
  },

  async getMyOpenTournamentsInscriptions(userId: string) {
    try {
      const supabase = createSupabaseAdminClient();
      const today = new Date().toISOString();

      const { data, error } = await supabase
        .from("inscriptions")
        .select(
          `
          tournament_id,
          tournament:tournament_id (
            id,
            inscription_end_date,
            manually_closed
          )
        `,
        )
        .eq("user_id", userId)
        .eq("tournament.manually_closed", false)
        .gte("tournament.inscription_end_date", today);

      if (error) throw error;

      return data;
    } catch {
      return [];
    }
  },
};
