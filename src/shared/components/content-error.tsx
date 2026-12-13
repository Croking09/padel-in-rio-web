import { CircleAlert } from "lucide-react";
import type { ReactElement } from "react";
import { Card, CardContent } from "@/shared/components/ui/card";

export function ContentError({ message }: { message: string }): ReactElement {
  return (
    <Card role="alert" className="mx-auto max-w-4xl">
      <CardContent className="flex flex-col items-center gap-3 text-center">
        <CircleAlert aria-hidden="true" className="text-destructive" />
        <p>{message}</p>
      </CardContent>
    </Card>
  );
}
