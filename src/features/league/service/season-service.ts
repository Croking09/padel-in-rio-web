import "server-only";

import { cookies } from "next/headers";
import { cacheLife, cacheTag } from "next/cache";
import type {
  ActiveSeasonParams,
  ActiveSeasonResult,
  SeasonRow,
} from "../types/season";
import { resolveSeasonId } from "../utils/season";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { CreateSeasonInput } from "@/features/league/types/season";
import { isPgError } from "@/lib/errors";

export const seasonService = {
  async getCount() {
    const supabase = createSupabaseAdminClient();
    const { count, error } = await supabase
      .from("seasons")
      .select("*", { count: "exact", head: true });

    if (error) throw error;

    return count;
  },

  async getAll() {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("seasons")
      .select("*")
      .order("start_date", { ascending: false });

    if (error) throw error;

    return data;
  },

  async getAllWithMonths() {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("seasons")
      .select(
        `
        *,
        months (*)
      `,
      )
      .order("start_date", { ascending: false });

    if (error) throw error;

    return data;
  },

  async create(data: CreateSeasonInput) {
    const { name, months } = data;

    if (!name || name === "") {
      return { success: false as const, error: "Faltan campos obligatorios." };
    }

    if (!months || months.length === 0) {
      return {
        success: false as const,
        error: "Debe haber por lo menos un mes en la temporada.",
      };
    }

    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.rpc("create_season_with_months", {
        p_name: data.name,
        p_start_date: data.start_date ?? null!, // start_date is NULLABLE in DB
        p_months: data.months,
      });
      if (error) throw error;
    } catch (error) {
      if (isPgError(error, "42501")) {
        return {
          success: false as const,
          error: "No estás autorizado a crear temporadas.",
        };
      }

      return {
        success: false as const,
        error: "Error al crear la temporada.",
      };
    }

    return { success: true as const };
  },
};

export async function getCachedAllSeasons(): Promise<SeasonRow[]> {
  "use cache";
  cacheLife("days");
  cacheTag("seasons");

  return seasonService.getAll();
}

export async function getActiveSeason(
  searchParams: Promise<ActiveSeasonParams> | ActiveSeasonParams,
): Promise<ActiveSeasonResult> {
  const [seasons, params, cookieStore] = await Promise.all([
    getCachedAllSeasons(),
    Promise.resolve(searchParams),
    cookies(),
  ]);

  const seasonId: number = resolveSeasonId(
    [params.seasonId, cookieStore.get("seasonId")?.value],
    seasons,
  );

  return { seasonId, seasons };
}
