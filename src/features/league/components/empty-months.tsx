import type { ReactElement } from "react";
import { EmptyState } from "@/shared/components/empty-state";
import { CalendarX } from "lucide-react";

export default function EmptyMonths(): ReactElement {
  return (
    <EmptyState
      icon={CalendarX}
      title="No hay meses para mostrar"
      description="Todavía no se ha confirmado ningún mes de esta temporada."
    />
  );
}
