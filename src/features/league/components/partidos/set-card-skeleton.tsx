import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Separator } from "@/shared/components/ui/separator";

export function SetCardSkeleton({
  order,
  editable = false,
}: {
  order: number;
  editable?: boolean;
}): ReactElement {
  const team = (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="my-0.5 h-4 w-4/5" />
        <Skeleton className="my-0.5 h-4 w-2/3" />
      </div>
      <Skeleton
        className={
          editable ? "h-compact pointer-coarse:h-comfortable w-16" : "h-8 w-10"
        }
      />
    </div>
  );

  return (
    <Card className="py-0 gap-0">
      <CardHeader className="px-4 py-2 border-b gap-0 [.border-b]:pb-2">
        <CardTitle>Set {order}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-4">
        {team}
        <div className="flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-xs font-semibold text-muted-foreground">
            VS
          </span>
          <Separator className="flex-1" />
        </div>
        {team}
      </CardContent>
    </Card>
  );
}
