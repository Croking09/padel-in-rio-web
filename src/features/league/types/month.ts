import type { ActiveSeasonParams, ActiveSeasonResult } from "./season";
import type { Database } from "@/lib/database.types";

export type MonthStatus = Database["public"]["Enums"]["month_status"];

export type MonthRow = Database["public"]["Tables"]["months"]["Row"];

export type MonthInsert = Database["public"]["Tables"]["months"]["Insert"];

export type MonthUpdate = Database["public"]["Tables"]["months"]["Update"];

export type CreateMonthInput = Pick<MonthInsert, "month" | "year">;

export type MonthPreference = "confirmed" | "calendar";

export interface ActiveMonthParams extends ActiveSeasonParams {
  monthId?: string;
}

export interface ResolveActiveMonthResult {
  confirmedMonths: MonthRow[];
  currentMonthId: number | undefined;
}

export interface ActiveMonthResult
  extends ResolveActiveMonthResult,
    ActiveSeasonResult {
  months: MonthRow[];
}
