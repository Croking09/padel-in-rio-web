import type { ReactElement } from "react";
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
  AlertDialogAction,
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
      <AlertDialogTrigger
        render={<Button disabled={pending}>{label}</Button>}
      />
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
          <AlertDialogAction disabled={pending} onClick={onConfirm}>
            {pending ? "Guardando…" : label}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
