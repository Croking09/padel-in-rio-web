import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { MonthRow } from "@/features/league/types/month";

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
};
