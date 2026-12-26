import { cloneElement } from "react";
import { Card, CardContent } from "@/shared/components/ui/card";
import type { IconCardProps } from "./types";

export default function IconCard({ title, subtitle, icon }: IconCardProps) {
  return (
    <Card
      surface="inset"
      size="sm"
      className="aspect-square w-full max-w-36 min-w-0 justify-center py-3"
    >
      <CardContent className="flex flex-col items-center justify-center gap-3 px-3 wrap-anywhere">
        {cloneElement(icon, {
          className: "w-10 h-10 text-primary",
          strokeWidth: 2,
        })}
        <div className="flex flex-col items-center text-center leading-tight">
          <div className="text-2xl font-bold tabular-nums">{title}</div>
          <span className="text-xs font-medium uppercase tracking-wide">
            {subtitle}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
