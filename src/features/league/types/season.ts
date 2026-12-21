import type { Database } from "@/lib/database.types";
import type { CreateMonthInput, MonthRow } from "@/features/league/types/month";

export type SeasonRow = Database["public"]["Tables"]["seasons"]["Row"];

export type SeasonInsert = Database["public"]["Tables"]["seasons"]["Insert"];

export type SeasonWithMonths = SeasonRow & { months: MonthRow[] };

export type CreateSeasonInput = SeasonInsert & { months: CreateMonthInput[] };

export interface ActiveSeasonParams {
  seasonId?: string;
}

export interface ActiveSeasonResult {
  seasonId: number;
  seasons: SeasonRow[];
}
