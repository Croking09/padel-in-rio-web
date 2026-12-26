import { X } from "lucide-react";
import type { ReactElement } from "react";
import { useDrop } from "react-dnd";
import type { Player } from "@/features/members/types/member";
import { cn } from "@/lib/utils";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { DraggablePlayers, type PlayerDrag } from "./draggable-players";
import { canFit, capacity } from "./roster";

type CategoryBoxProps = {
  index: number;
  name: string;
  assigned: Player[];
  selected: Player[];
  merged: boolean;
  onMove: (ids: number[], target: number | null) => void;
};

export default function CategoryBox({
  index,
  name,
  assigned,
  selected,
  merged,
  onMove,
}: CategoryBoxProps): ReactElement {
  const count = assigned.length;
  const slots = merged
    ? Math.max(capacity, Math.ceil(count / 4) * 4)
    : capacity;
  const [{ over, canDrop, dragging }, drop] = useDrop<
    PlayerDrag,
    void,
    { over: boolean; canDrop: boolean; dragging: boolean }
  >(
    () => ({
      accept: "generator-players",
      canDrop: (item) =>
        item.source !== index && canFit(count, item.ids.length, merged),
      drop: (item) => onMove(item.ids, index),
      collect: (monitor) => ({
        over: monitor.isOver(),
        canDrop: monitor.canDrop(),
        dragging: monitor.getItem() !== null,
      }),
    }),
    [index, merged, count, onMove],
  );
  const selectable = canFit(count, selected.length, merged);
  const highlight = dragging ? canDrop : selectable;

  return (
    <Card
      ref={(node) => {
        drop(node);
      }}
      className={cn(
        "@container/category relative min-w-0 gap-0 py-0 wrap-anywhere transition-colors duration-fast ease-state",
        highlight && "ring-primary",
        over && canDrop && "bg-accent",
      )}
    >
      <CardHeader className="items-center border-b px-4 py-2 [.border-b]:pb-2">
        <CardTitle>{name}</CardTitle>
        <CardAction>
          <Badge variant="secondary">
            {count}/{merged ? "?" : slots}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="grid grid-cols-1 @min-[21rem]/category:grid-cols-2 gap-2 p-2">
        {assigned.map((player) => (
          <div
            key={player.id}
            className="relative z-1 flex min-h-10 pointer-coarse:min-h-12 min-w-0 items-center rounded-lg border bg-secondary px-1"
          >
            <DraggablePlayers
              source={index}
              ids={[player.id]}
              label={player.full_name}
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label={"Quitar a " + player.full_name + " de " + name}
              onClick={() => onMove([player.id], null)}
            >
              <X />
            </Button>
          </div>
        ))}
        {Array.from({ length: slots - count }, (_, slot) => (
          <div
            key={"slot-" + slot}
            aria-hidden="true"
            className="flex min-h-10 pointer-coarse:min-h-12 items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground"
          >
            Cupo libre
          </div>
        ))}
      </CardContent>
      {selectable && !dragging && (
        <button
          type="button"
          aria-label={"Asignar selección a " + name}
          className="absolute inset-0 rounded-xl transition-colors duration-fast ease-state hover:bg-primary/5 active:bg-primary/15 focus-visible:inset-ring-2 focus-visible:inset-ring-ring focus-visible:outline-none"
          onClick={() =>
            onMove(
              selected.map((player) => player.id),
              index,
            )
          }
        />
      )}
    </Card>
  );
}
