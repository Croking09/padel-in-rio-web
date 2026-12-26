import { EmptyState } from "@/shared/components/empty-state";
import { SearchX, Users, X } from "lucide-react";
import type { ReactElement } from "react";
import type { Player } from "@/features/members/types/member";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/shared/components/ui/combobox";
import { DraggablePlayers } from "./draggable-players";

type PlayerComboboxProps = {
  available: Player[];
  selected: Player[];
  onSelect: (players: Player[]) => void;
};

export default function PlayerCombobox({
  available,
  selected,
  onSelect,
}: PlayerComboboxProps): ReactElement {
  return (
    <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2 @max-[38rem]/board:w-full">
      <Combobox
        multiple
        items={available}
        value={selected}
        onValueChange={onSelect}
        itemToStringLabel={(player) => player.full_name}
        isItemEqualToValue={(a, b) => a.id === b.id}
      >
        <ComboboxTrigger
          render={<Button variant="secondary" />}
          className="h-auto min-h-compact pointer-coarse:min-h-comfortable w-full max-w-full whitespace-normal py-1 @min-[38rem]/board:w-auto"
          disabled={!available.length}
        >
          <Users aria-hidden="true" data-icon="inline-start" />
          Seleccionar jugadores
          <Badge variant="outline">
            {available.length}
            <span className="sr-only"> disponibles</span>
          </Badge>
        </ComboboxTrigger>
        <ComboboxContent className="min-w-(--anchor-width) sm:w-80">
          <ComboboxInput
            showTrigger={false}
            aria-label="Buscar jugadores"
            placeholder="Buscar por nombre"
          />
          <ComboboxEmpty>
            <EmptyState
              variant="compact"
              icon={SearchX}
              title="No se encontraron jugadores."
            />
          </ComboboxEmpty>
          <ComboboxList className="max-h-[min(19.75rem,calc(var(--available-height)_-_var(--control-comfortable)_-_0.5rem))]">
            {(player: Player) => (
              <ComboboxItem
                key={player.id}
                value={player}
                className="wrap-anywhere"
              >
                {player.full_name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {selected.length > 0 && (
        <div className="flex min-w-0 max-w-full items-center gap-1 rounded-md border border-primary/50 bg-muted px-2">
          <DraggablePlayers
            ids={selected.map((player) => player.id)}
            label={
              selected.length === 1
                ? selected[0].full_name
                : selected.length + " seleccionados"
            }
          />
          <Button
            size="icon"
            variant="ghost"
            aria-label="Limpiar selección"
            onClick={() => onSelect([])}
          >
            <X />
          </Button>
        </div>
      )}
    </div>
  );
}
