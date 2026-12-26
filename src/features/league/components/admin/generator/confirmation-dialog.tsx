import type { ReactElement } from "react";
import { Check } from "lucide-react";
import { PendingButton } from "@/shared/components/pending-button";
import { Button } from "@/shared/components/ui/button";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/shared/components/ui/alert-dialog";

type ConfirmationDialogProps = {
  pending: boolean;
  onConfirm: () => void;
};

export default function ConfirmationDialog({
  pending,
  onConfirm,
}: ConfirmationDialogProps): ReactElement {
  const label = "Confirmar partidos";

  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button disabled={pending} />}>
        <Check aria-hidden="true" data-icon="inline-start" />
        {label}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Confirmar los partidos?</AlertDialogTitle>
          <AlertDialogDescription>
            Se guardarán los partidos de ambas jornadas. Esta acción es
            permanente.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
          <PendingButton
            pending={pending}
            pendingLabel="Guardando…"
            onClick={onConfirm}
          >
            <Check aria-hidden="true" data-icon="inline-start" />
            {label}
          </PendingButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
