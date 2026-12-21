import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  TournamentRow,
  TournamentWithImage,
  CreateTournamentInput,
} from "@/features/tournaments/types/tournament";
import { isPgError } from "@/lib/errors";

export const tournamentService = {
  async getCount(): Promise<number | null> {
    const supabase = createSupabaseAdminClient();
    const { count, error } = await supabase
      .from("tournaments")
      .select("*", { count: "exact", head: true });

    if (error) throw error;

    return count;
  },

  async getAll(): Promise<TournamentWithImage[]> {
    try {
      const supabase = createSupabaseAdminClient();
      const { data, error } = await supabase
        .from("tournaments")
        .select("*")
        .order("start_date", { ascending: false });

      if (error) throw error;

      return data.map((tournament) => ({
        ...tournament,
        imageUrl: tournament.img_path
          ? supabase.storage.from("torneos").getPublicUrl(tournament.img_path)
              .data.publicUrl
          : null,
      }));
    } catch {
      return [];
    }
  },

  async getById(id: number): Promise<TournamentRow | null> {
    try {
      const supabase = createSupabaseAdminClient();
      const { data, error } = await supabase
        .from("tournaments")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      return data;
    } catch {
      return null;
    }
  },

  async create(data: CreateTournamentInput) {
    const {
      name,
      description,
      start_date,
      end_date,
      inscription_end_date,
      categories,
      img_path,
    } = data;

    const rollbackImage = async () => {
      if (img_path) {
        const supabase = await createSupabaseServerClient();
        await supabase.storage.from("torneos").remove([img_path]);
      }
    };

    if (!name || !start_date || !end_date || !inscription_end_date) {
      await rollbackImage();

      return { success: false as const, error: "Faltan campos obligatorios." };
    }

    const start = new Date(start_date);
    const end = new Date(end_date);
    const inscriptionEnd = new Date(inscription_end_date);

    if (inscriptionEnd >= start) {
      await rollbackImage();

      return {
        success: false as const,
        error:
          "El cierre de inscripciones debe ser anterior al inicio del torneo.",
      };
    }

    if (start >= end) {
      await rollbackImage();

      return {
        success: false as const,
        error: "La fecha de inicio debe ser anterior a la fecha de fin.",
      };
    }

    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.from("tournaments").insert({
        name,
        description,
        start_date,
        end_date,
        inscription_end_date,
        img_path,
        categories,
        manually_closed: false,
      });
      if (error) throw error;
    } catch (error) {
      await rollbackImage();
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a crear torneos.",
        };
      }

      return {
        success: false as const,
        error: "Error al crear el torneo. Verifica los datos.",
      };
    }

    return { success: true as const };
  },

  async delete(id: number) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("tournaments")
        .delete()
        .eq("id", id);
      if (error) throw error;
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "42501"
      ) {
        return {
          success: false as const,
          error: "No estás autorizado a eliminar el torneo.",
        };
      }

      return {
        success: false as const,
        error: "Hubo un error al eliminar el torneo.",
      };
    }

    return { success: true as const };
  },
};
