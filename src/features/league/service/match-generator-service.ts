import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isPgError } from "@/lib/errors";
import { cacheLife, cacheTag } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { memberService } from "@/features/members/service/member-service";
import type {
  GenerateMatchesPayload,
  GeneratorData,
} from "@/features/league/types/match";

export const matchGeneratorService = {
  async getRoster(): Promise<Pick<GeneratorData, "categories" | "players">> {
    "use cache";
    cacheLife("days");
    cacheTag("members");
    const supabase = createSupabaseAdminClient();
    const [{ data: categories, error }, players] = await Promise.all([
      supabase.from("categories").select("*").order("order"),
      memberService.getAll(),
    ]);
    if (error) throw error;

    return {
      categories,
      players: players.map(({ id, full_name, nickname }) => ({
        id,
        full_name,
        nickname,
      })),
    };
  },

  async confirmMonth(
    monthId: number,
    matches: GenerateMatchesPayload[],
    useFifthCategory: boolean,
  ): Promise<{ success: true } | { success: false; error: string }> {
    if (
      !Number.isSafeInteger(monthId) ||
      typeof useFifthCategory !== "boolean" ||
      !Array.isArray(matches) ||
      !matches.length ||
      matches.some(
        (match) =>
          !Number.isSafeInteger(match?.category_id) ||
          ![1, 2].includes(match.matchday) ||
          !Array.isArray(match.players) ||
          match.players.length !== 4 ||
          !match.players.every(Number.isSafeInteger),
      )
    ) {
      return {
        success: false,
        error: "Revisa los partidos antes de confirmar.",
      };
    }

    try {
      const supabase = await createSupabaseServerClient();

      const { error } = await supabase.rpc("generate_month_matches", {
        p_month_id: monthId,
        p_matches: matches,
        p_use_fifth_category: useFifthCategory,
      });

      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "P0002"))
        return {
          success: false,
          error: "El mes ya no está disponible. Recarga la página.",
        };
      if (isPgError(error, "22023"))
        return {
          success: false,
          error: "Revisa las categorías y los jugadores de ambas jornadas.",
        };
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a registrar partidos.",
        };
      }

      return {
        success: false as const,
        error: "Error al registrar los partidos.",
      };
    }

    return { success: true as const };
  },
};
