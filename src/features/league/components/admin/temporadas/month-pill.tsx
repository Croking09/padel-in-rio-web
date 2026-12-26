import type { MonthStatus, MonthRow } from "@/features/league/types/month";
import { Badge } from "@/shared/components/ui/badge";
import { capitalize, cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export const STATUS_CONFIG: Record<MonthStatus, { className: string }> = {
  draft: {
    className: "bg-muted text-muted-foreground border-border",
  },
  confirmed: {
    className: "bg-success/15 text-success border-success",
  },
};

export default function MonthPill({ month }: { month: MonthRow }) {
  const cfg = STATUS_CONFIG[month.status];

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border px-4 py-2 text-sm w-full min-w-0 flex-wrap wrap-anywhere",
        cfg.className,
      )}
    >
      <span className="font-medium">
        {capitalize(
          format(new Date(2000, month.month - 1), "LLLL", { locale: es }),
        )}{" "}
        {month.year}
      </span>
      {month.has_fifth_category && <Badge variant="outline">5ª</Badge>}
    </div>
  );
}
