"use client";

import { useState } from "react";
import { PendingButton } from "@/shared/components/pending-button";
import { Button } from "@/shared/components/ui/button";
import { Trash2 } from "lucide-react";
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
import { toast } from "sonner";
import { deleteTournament } from "@/app/actions/tournament-actions";

interface DeleteButtonProps {
  tournamentId: number;
}

export default function DeleteTournamentButton({
  tournamentId,
}: DeleteButtonProps) {
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const handleConfirm = async (): Promise<void> => {
    if (loading) return;

    setLoading(true);

    try {
      const result = await deleteTournament(tournamentId);

      if (result.error) {
        toast.error(result.error);
      } else {
        setOpen(false);
        toast.success("Torneo eliminado correctamente");
      }
    } catch {
      toast.error("No se ha podido eliminar el torneo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={(value: boolean): void => {
        if (!loading) setOpen(value);
      }}
    >
      <AlertDialogTrigger
        render={
          <Button variant="destructive">
            <Trash2 aria-hidden="true" data-icon="inline-start" />
            Eliminar torneo
          </Button>
        }
      ></AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta acción eliminará el torneo de manera permanente. No se puede
            deshacer.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancelar</AlertDialogCancel>
          <PendingButton
            pending={loading}
            pendingLabel="Eliminando…"
            onClick={handleConfirm}
            variant="destructive"
          >
            <Trash2 aria-hidden="true" data-icon="inline-start" />
            Eliminar torneo
          </PendingButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
