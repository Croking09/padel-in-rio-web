import { GripVertical } from "lucide-react";
import type { ReactElement } from "react";
import { useDrag } from "react-dnd";
import { cn } from "@/lib/utils";

export type PlayerDrag = { ids: number[]; label: string; source?: number };

export function DraggablePlayers(item: PlayerDrag): ReactElement {
  const [{ dragging }, drag] = useDrag(
    () => ({
      type: "generator-players",
      item,
      collect: (monitor) => ({ dragging: monitor.isDragging() }),
    }),
    [item],
  );

  return (
    <div
      ref={(node) => {
        drag(node);
      }}
      className={cn(
        "flex min-w-0 flex-1 cursor-grab items-center gap-1 py-2 text-sm select-none rounded-md transition-colors duration-fast ease-state active:cursor-grabbing active:bg-accent",
        dragging && "opacity-50",
      )}
    >
      <GripVertical
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground"
      />
      <span className="min-w-0 wrap-anywhere" title={item.label}>
        {item.label}
      </span>
    </div>
  );
}
