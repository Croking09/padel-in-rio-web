import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { monthService } from "@/features/league/service/month-service";
import { playerAssignmentService } from "@/features/league/service/player-assignment-service";
import { isPgError } from "@/lib/errors";
import { generateCategoryMatches } from "@/lib/liga/match";
import type {
  GeneratedMatch,
  GenerateMatchesPayload,
} from "@/features/league/types/match";
import type { Player } from "@/features/members/types/member";
export const matchGeneratorService = {
  async previewMonth(monthId: number) {
    const [month, categories, assignments] = await Promise.all([
      monthService.getById(monthId),
      playerAssignmentService.getCategories(),
      playerAssignmentService.getAssignmentsByMonth(monthId),
    ]);

    const showFifthCategory = month.has_fifth_category ?? false;

    const filteredCategories = categories.filter(
      (cat) => showFifthCategory || cat.name !== "5ª",
    );

    const playersByCategory = new Map<number, Player[]>();
    for (const assignment of assignments) {
      const list = playersByCategory.get(assignment.category_id) ?? [];
      list.push(assignment.player);
      playersByCategory.set(assignment.category_id, list);
    }

    return filteredCategories.flatMap((category) =>
      generateCategoryMatches(
        category,
        playersByCategory.get(category.id) ?? [],
      ),
    );
  },

  async confirmMonth(
    monthId: number,
    matches: GeneratedMatch[],
  ): Promise<{ success: true } | { success: false; error: string }> {
    if (matches.length === 0) {
      return { success: false, error: "No hay partidos para confirmar." };
    }

    const payload: GenerateMatchesPayload[] = matches.map((m) => ({
      category_id: m.category.id,
      matchday: m.matchday,
      players: m.players.map((p) => p.id),
    }));

    try {
      const supabase = await createSupabaseServerClient();

      const { error } = await supabase.rpc("generate_month_matches", {
        p_month_id: monthId,
        p_matches: payload,
      });

      if (error) throw error;
    } catch (error) {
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
