"use client";

import { Award } from "lucide-react";
import { giveMonthlyBonus } from "@/app/actions/classification-actions";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import { PendingButton } from "@/shared/components/pending-button";
import { useState } from "react";
import { CategoryClassification } from "@/features/league/types/classification";
import { toast } from "sonner";

export default function CreateSocioButton({
  classification,
  month_id,
}: {
  classification: CategoryClassification[];
  month_id: number;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleConfirm(): Promise<void> {
    if (pending) return;

    setPending(true);

    try {
      const result = await giveMonthlyBonus(classification, month_id);
      if (!result.success) {
        toast.error(result.error);

        return;
      }

      setOpen(false);
      toast.success("Bonus aplicado correctamente");
    } catch {
      toast.error(
        "No se pudo confirmar la operación. Revisa la clasificación.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next: boolean): void => {
        if (!pending) setOpen(next);
      }}
    >
      <AlertDialogTrigger
        render={
          <Button>
            <Award aria-hidden="true" data-icon="inline-start" />
            Dar bonus
          </Button>
        }
      ></AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Dar el bonus mensual?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta acción concederá el bonus según la clasificación actual. No se
            puede deshacer.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
          <PendingButton
            pending={pending}
            pendingLabel="Aplicando…"
            onClick={handleConfirm}
          >
            <Award aria-hidden="true" data-icon="inline-start" />
            Dar bonus
          </PendingButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
