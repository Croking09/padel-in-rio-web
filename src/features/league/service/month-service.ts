import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { MonthRow } from "@/features/league/types/month";
import { isPgError } from "@/lib/errors";

export const monthService = {
  async getById(monthId: number): Promise<MonthRow> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("months")
      .select("*")
      .eq("id", monthId)
      .single();

    if (error) throw error;
    return data;
  },

  async getBySeason(seasonId: number): Promise<MonthRow[]> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("months")
      .select("*")
      .eq("season_id", seasonId)
      .order("year")
      .order("month", { ascending: true });

    if (error) throw error;
    return data;
  },

  async getByMonthAndYear(month: number, year: number): Promise<MonthRow> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("months")
      .select("*")
      .eq("month", month)
      .eq("year", year)
      .single();

    if (error) throw error;
    return data;
  },

  async updateUseFithCategory(monthId: number, useFifthCategory: boolean) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from("months")
        .update({ has_fifth_category: useFifthCategory })
        .eq("id", monthId);
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No tienes permiso para actualizar el mes",
        };
      }
      return {
        success: false as const,
        error: "Error al actualizar el mes.",
      };
    }

    return { success: true as const };
  },
};
