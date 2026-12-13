import { MonthRow } from "@/features/league/types/month";
import {
  getActiveSeason,
  ActiveSeasonParams,
  ActiveSeasonResult,
} from "@/lib/liga/resolve-season";
import { getMonthsBySeason } from "@/app/actions/month-actions";
import { io } from "next/cache";

type MonthPreference = "confirmed" | "calendar";

function getMadridMonthId(months: MonthRow[]): number | undefined {
  if (!months.length) return undefined;
  const now = new Date();
  const calendar = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    month: "numeric",
    year: "numeric",
  }).formatToParts(now);
  const year = Number(calendar.find((part) => part.type === "year")?.value);
  const month = Number(calendar.find((part) => part.type === "month")?.value);

  return months.find((entry) => entry.year === year && entry.month === month)
    ?.id;
}

interface ActiveMonthParams extends ActiveSeasonParams {
  monthId?: string;
}

interface ResolveActiveMonthResult {
  confirmedMonths: MonthRow[];
  currentMonthId: number | undefined;
}

function findRequestedMonthId(
  months: MonthRow[],
  monthId: string | undefined,
): number | undefined {
  return months.find((month) => month.id === Number(monthId))?.id;
}

export function resolveActiveMonth(
  months: MonthRow[],
  params: Pick<ActiveMonthParams, "monthId">,
  preference: MonthPreference = "confirmed",
): ResolveActiveMonthResult {
  const confirmedMonths = months.filter((m) => m.status === "confirmed");

  const currentMonthId =
    findRequestedMonthId(months, params.monthId) ??
    (preference === "calendar"
      ? getMadridMonthId(months)
      : getMadridMonthId(confirmedMonths)) ??
    confirmedMonths.at(-1)?.id ??
    (preference === "calendar" ? months[0]?.id : undefined);

  return { confirmedMonths, currentMonthId };
}

export interface ActiveMonthResult
  extends ResolveActiveMonthResult,
    ActiveSeasonResult {
  months: MonthRow[];
}

export async function getActiveMonth(
  searchParams: Promise<ActiveMonthParams> | ActiveMonthParams,
  preference: MonthPreference = "confirmed",
): Promise<ActiveMonthResult> {
  const [params, { seasonId, seasons }] = await Promise.all([
    searchParams,
    getActiveSeason(searchParams),
  ]);
  const months = await getMonthsBySeason(seasonId);

  const requestedId = findRequestedMonthId(months, params.monthId);
  if (
    requestedId === undefined &&
    months.length > 0 &&
    (preference === "calendar" ||
      months.some((month) => month.status === "confirmed"))
  ) {
    await io();
  }

  const monthResult = resolveActiveMonth(months, params, preference);
  return { ...monthResult, months, seasonId, seasons };
}
