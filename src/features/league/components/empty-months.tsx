import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/shared/components/ui/empty";
import { CalendarX } from "lucide-react";

export default function EmptyMonths() {
  return (
    <Empty className="bg-card border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CalendarX />
        </EmptyMedia>
        <EmptyTitle>No hay meses para mostrar</EmptyTitle>
        <EmptyDescription>
          Todavía no se ha confirmado ningún mes de esta temporada.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
