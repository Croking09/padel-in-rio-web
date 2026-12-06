import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { monthService } from "@/features/league/service/month-service";
import { memberService } from "@/features/members/service/member-service";
import type { CategoryRow } from "@/features/league/types/category";
import type {
  AssignmentData,
  PlayerAssignmentWithPlayer,
} from "@/features/league/types/player-assignment";
import { isPgError } from "@/lib/errors";

export const playerAssignmentService = {
  async getCategories(): Promise<CategoryRow[]> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("order");

    if (error) throw error;
    return data;
  },

  async getAssignmentsByMonth(
    monthId: number,
  ): Promise<Omit<PlayerAssignmentWithPlayer, "month_id">[]> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("player_category_assignments")
      .select("id, category_id, player:members(id, full_name, nickname)")
      .eq("month_id", monthId);

    if (error) throw error;
    return data;
  },

  async getAssignmentData(monthId: number): Promise<AssignmentData> {
    const [month, categories, players, rawAssignments] = await Promise.all([
      monthService.getById(monthId),
      playerAssignmentService.getCategories(),
      memberService.getAll(true),
      playerAssignmentService.getAssignmentsByMonth(monthId),
    ]);

    const assignments = rawAssignments.map((assignment) => ({
      id: assignment.id,
      category_id: assignment.category_id,
      player_id: assignment.player.id,
      month_id: monthId,
    }));

    return {
      categories,
      players,
      assignments,
      status: month.status,
      useFifthCategory: month.has_fifth_category,
    };
  },

  async saveAssignments(
    monthId: number,
    assignments: { player_id: number; category_id: number }[],
  ) {
    try {
      const supabase = await createSupabaseServerClient();

      const { error } = await supabase.rpc("save_month_assignments", {
        p_month_id: monthId,
        p_assignments: assignments,
      });

      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No tienes permiso para guardar las asignaciones.",
        };
      }
      return {
        success: false as const,
        error: "Error al guardar las asignaciones.",
      };
    }

    return { success: true as const };
  },

  async confirmMonth(monthId: number) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("months")
        .update({ status: "locked" })
        .eq("id", monthId);
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No tienes permiso para actualizar el estado.",
        };
      }
      return {
        success: false as const,
        error: "Error al confirmar el mes.",
      };
    }

    return { success: true as const };
  },
};
