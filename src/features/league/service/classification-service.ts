import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { CategoryClassification } from "@/features/league/types/classification";
import type { BonusInsert } from "@/features/league/types/bonus";
import { isPgError } from "@/lib/errors";

async function hasBonusGiven(monthId: number): Promise<boolean> {
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("bonuses")
    .select("id")
    .eq("month_id", monthId)
    .limit(1);

  if (error) throw error;

  return data.length > 0;
}

export const classificationService = {
  hasBonusGiven,

  async giveMonthlyBonus(
    classification: CategoryClassification[],
    monthId: number,
  ) {
    let alreadyGiven: boolean;

    try {
      alreadyGiven = await hasBonusGiven(monthId);
    } catch {
      return {
        success: false as const,
        error: "No se pudo comprobar si el bonus ya fue aplicado.",
      };
    }

    if (alreadyGiven) {
      return {
        success: false as const,
        error: "El bonus ya ha sido aplicado para este mes.",
      };
    }

    const bonuses: BonusInsert[] = classification
      .filter((categoryBlock) => categoryBlock.category.order !== 1)
      .flatMap((categoryBlock) =>
        categoryBlock.classification.slice(0, 3).map((player) => ({
          player_id: player.player_id,
          quantity: 2,
          month_id: monthId,
        })),
      );

    if (bonuses.length === 0) {
      return {
        success: false as const,
        error: "No hay jugadores elegibles para el bonus.",
      };
    }

    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.from("bonuses").insert(bonuses);
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a aplicar bonus.",
        };
      }

      return {
        success: false as const,
        error: "Error al aplicar el bonus.",
      };
    }

    return { success: true as const };
  },

  async getAscensor(monthId: number): Promise<CategoryClassification[]> {
    try {
      const supabase = createSupabaseAdminClient();
      const { data, error } = await supabase.rpc("get_ascensor", {
        p_month_id: monthId,
      });

      if (error) throw error;

      const byCategory = new Map<number, CategoryClassification>();

      for (const row of data) {
        let entry = byCategory.get(row.category_id);
        if (!entry) {
          entry = {
            category: {
              id: row.category_id,
              name: row.category_name,
              order: row.category_order,
            },
            classification: [],
          };
          byCategory.set(row.category_id, entry);
        }

        entry.classification.push({
          player_id: row.player_id,
          full_name: row.full_name,
          nickname: row.nickname,
          points: row.points,
          diff: row.diff,
          games_for: row.games_for,
          matches_played: row.matches_played,
        });
      }

      return [...byCategory.values()].sort(
        (a, b) => a.category.order - b.category.order,
      );
    } catch {
      return [];
    }
  },

  async getGeneralClassification(seasonId: number) {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase.rpc("get_general_classification", {
      p_season_id: seasonId,
    });

    if (error) throw error;

    return data;
  },
};
