"use client";

import { toggleInscriptions } from "@/app/actions/inscription-actions";
import { Button } from "@/shared/components/ui/button";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/shared/components/ui/tooltip";
import { useState } from "react";
import { Loader2, Lock, LockOpen } from "lucide-react";
import { toast } from "sonner";

interface ToggleInscriptionsButtonProps {
  tournamentId: number;
  isClosed: boolean;
}

export default function ToggleInscriptionsButton({
  tournamentId,
  isClosed,
}: ToggleInscriptionsButtonProps) {
  const [pending, setPending] = useState(false);
  const label: string = isClosed
    ? "Abrir inscripciones"
    : "Cerrar inscripciones";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="secondary"
            size="icon"
            disabled={pending}
            aria-busy={pending}
            aria-label={pending ? "Actualizando inscripciones…" : label}
            onClick={async (): Promise<void> => {
              if (pending) return;

              setPending(true);

              try {
                const result = await toggleInscriptions(
                  tournamentId,
                  !isClosed,
                );

                if (result.error) {
                  toast.error(result.error);
                } else {
                  const text = isClosed ? "abiertas" : "cerradas";
                  toast.success("Inscripciones " + text + " correctamente");
                }
              } catch {
                toast.error("No se han podido actualizar las inscripciones.");
              } finally {
                setPending(false);
              }
            }}
          >
            {pending ? (
              <Loader2 className="motion-safe:animate-spin" />
            ) : isClosed ? (
              <LockOpen className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
          </Button>
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
