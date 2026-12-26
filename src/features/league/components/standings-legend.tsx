import type { ReactElement } from "react";
import { Info } from "lucide-react";
import { buttonVariants } from "@/shared/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/shared/components/ui/popover";

const columns = [
  { label: "PTS", description: "Puntos" },
  {
    label: "DIF",
    description: "Diferencia de juegos (Ganados − Perdidos)",
  },
  { label: "JG", description: "Juegos Ganados" },
  { label: "PJ", description: "Partidos Jugados" },
];

export default function StandingsLegend(): ReactElement {
  return (
    <Popover>
      <PopoverTrigger
        className={buttonVariants({ variant: "ghost", size: "icon" })}
        aria-label="Leyenda de la clasificación"
      >
        <Info className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="w-max max-w-[calc(100vw-1rem)] px-2 min-[400px]:px-4">
        <PopoverTitle className="sr-only">
          Leyenda de la clasificación
        </PopoverTitle>
        <dl className="grid gap-y-2 text-xs text-muted-foreground min-[400px]:text-sm">
          {columns.map(({ label, description }) => (
            <div key={label} className="grid grid-cols-[2rem_1fr] gap-2">
              <dt className="font-semibold text-foreground">{label}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </PopoverContent>
    </Popover>
  );
}
