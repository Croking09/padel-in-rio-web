import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import {
  DndProvider,
  MouseTransition,
  TouchTransition,
  Preview,
} from "react-dnd-multi-backend";
import { HTML5Backend } from "react-dnd-html5-backend";
import { TouchBackend } from "react-dnd-touch-backend";
import { Button } from "@/shared/components/ui/button";
import { Switch } from "@/shared/components/ui/switch";
import { Label } from "@/shared/components/ui/label";
import CategoryBox from "./category-box";
import type { PlayerDrag } from "./draggable-players";
import PlayerCombobox from "./player-combobox";
import type { PlayerAssignmentState } from "./use-player-assignment";

const dragOptions = {
  backends: [
    { id: "html5", backend: HTML5Backend, transition: MouseTransition },
    {
      id: "touch",
      backend: TouchBackend,
      options: { delayTouchStart: 180, touchSlop: 8 },
      preview: true,
      transition: TouchTransition,
    },
  ],
};

type AssignmentStepProps = {
  assignment: PlayerAssignmentState;
  onPreview: () => void;
};

export default function AssignmentStep({
  assignment,
  onPreview,
}: AssignmentStepProps): ReactElement {
  const {
    selected,
    setSelected,
    hideFifth,
    toggleFifth,
    available,
    categories,
    groups,
    flexible,
    move,
    noSpace,
    canConfirm,
  } = assignment;

  return (
    <DndProvider options={dragOptions}>
      <section
        aria-label="Asignación de jugadores"
        className="@container/board flex min-w-0 flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-3">
          <PlayerCombobox
            available={available}
            selected={selected}
            onSelect={setSelected}
          />
          <div className="flex flex-wrap items-center gap-4">
            <Label>
              <Switch checked={hideFifth} onCheckedChange={toggleFifth} />
              Fusionar 4ª y 5ª categoría
            </Label>
            <Button disabled={!canConfirm} onClick={onPreview}>
              <ArrowRight aria-hidden="true" data-icon="inline-start" />
              Vista previa
            </Button>
          </div>
        </div>
        {selected.length > 0 && (
          <p role="status" className="text-sm text-muted-foreground">
            {noSpace
              ? "La selección no cabe en ninguna categoría. Selecciona menos jugadores."
              : "Arrastra la selección o pulsa una categoría resaltada."}
          </p>
        )}
        <div className="grid grid-cols-1 items-start gap-4 @min-[43rem]/board:grid-cols-2 @min-[68rem]/board:grid-cols-3">
          {groups.map((group, index) => (
            <CategoryBox
              key={categories[index].id}
              index={index}
              name={categories[index].name}
              assigned={group}
              selected={selected}
              merged={flexible(index)}
              onMove={move}
            />
          ))}
        </div>
      </section>
      <Preview<PlayerDrag>
        generator={({ item, style }) => (
          <div
            style={style}
            className="max-w-[min(22rem,90vw)] wrap-anywhere rounded-lg border bg-secondary px-3 py-2 text-sm text-secondary-foreground"
          >
            {item.label}
          </div>
        )}
      />
    </DndProvider>
  );
}
