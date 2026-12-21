import "server-only";

import { cacheLife, cacheTag, io } from "next/cache";
import type {
  ActiveMonthParams,
  ActiveMonthResult,
  MonthPreference,
  ResolveActiveMonthResult,
} from "../types/month";
import { findRequestedMonthId, resolveActiveMonth } from "../utils/month";
import { getActiveSeason } from "./season-service";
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

export async function getCachedMonthsBySeason(
  seasonId: number,
): Promise<MonthRow[]> {
  "use cache";
  cacheLife("days");
  cacheTag("months");

  return monthService.getBySeason(seasonId);
}

export async function getActiveMonth(
  searchParams: Promise<ActiveMonthParams> | ActiveMonthParams,
  preference: MonthPreference = "confirmed",
): Promise<ActiveMonthResult> {
  const [params, { seasonId, seasons }] = await Promise.all([
    searchParams,
    getActiveSeason(searchParams),
  ]);
  const months: MonthRow[] = await getCachedMonthsBySeason(seasonId);

  const requestedId: number | undefined = findRequestedMonthId(
    months,
    params.monthId,
  );
  if (
    requestedId === undefined &&
    months.length > 0 &&
    (preference === "calendar" ||
      months.some((month) => month.status === "confirmed"))
  ) {
    await io();
  }

  const monthResult: ResolveActiveMonthResult = resolveActiveMonth(
    months,
    params,
    preference,
  );

  return { ...monthResult, months, seasonId, seasons };
}
