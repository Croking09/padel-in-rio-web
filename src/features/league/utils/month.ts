import type {
  MonthRow,
  ActiveMonthParams,
  MonthPreference,
  ResolveActiveMonthResult,
} from "../types/month";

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

export function findRequestedMonthId(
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
