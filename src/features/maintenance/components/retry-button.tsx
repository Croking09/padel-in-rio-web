"use client";

import type { ReactElement } from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export function RetryButton(): ReactElement {
  return (
    <Button variant="secondary" onClick={() => window.location.reload()}>
      <RotateCw aria-hidden="true" data-icon="inline-start" /> Reintentar
    </Button>
  );
}
