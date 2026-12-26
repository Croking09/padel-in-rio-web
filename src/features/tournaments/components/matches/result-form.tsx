"use client";

import { useState, useTransition } from "react";
import { MinusIcon, Plus, Save } from "lucide-react";
import { toast } from "sonner";

import { updateMatch } from "@/app/actions/tournament-match-actions";

import { PendingButton } from "@/shared/components/pending-button";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";

export default function ResultForm({
  matchId,
  tournamentId,
  pair1,
  pair2,
}: {
  matchId: number;
  tournamentId: number;
  pair1: string[];
  pair2: string[];
}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const [result, setResult] = useState<number[][]>([[0, 0]]);

  const updateScore = (setIndex: number, pairIndex: 0 | 1, value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 2);

    const next = [...result];
    next[setIndex][pairIndex] = digits === "" ? 0 : Number(digits);

    setResult(next);
  };

  const addSet = () => {
    setResult((prev) => [...prev, [0, 0]]);
  };

  const removeSet = (index: number) => {
    setResult((prev) => prev.filter((_, i) => i !== index));
  };

  const handleOpenChange = (next: boolean): void => {
    if (isPending) return;

    setOpen(next);
    if (!next) setResult([[0, 0]]);
  };

  const handleAccept = () => {
    if (isPending) return;

    startTransition(async () => {
      try {
        const response = await updateMatch(matchId, tournamentId, {
          result,
        });

        if (!response.success) {
          toast.error(response.error);

          return;
        }

        toast.success("Resultado guardado con éxito");
        setResult([[0, 0]]);
        setOpen(false);
      } catch {
        toast.error("No se pudo confirmar el guardado. Revisa el partido.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button>
            <Plus aria-hidden="true" data-icon="inline-start" />
            Añadir resultado
          </Button>
        }
      />

      <DialogContent showCloseButton={!isPending} aria-busy={isPending}>
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Resultado del partido
          </DialogTitle>
        </DialogHeader>

        <div className="@container min-w-0 space-y-4">
          <div className="flex items-start justify-center gap-3 text-center wrap-anywhere">
            <span>{pair1.join(" / ")}</span>
            <span className="text-muted-foreground">vs</span>
            <span>{pair2.join(" / ")}</span>
          </div>

          <div className="space-y-2">
            {result.map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-lg border p-3 @xs:grid-cols-[auto_1fr_auto]"
              >
                <span className="text-sm font-medium text-muted-foreground">
                  Set {index + 1}
                </span>

                <div className="col-span-2 row-start-2 mx-auto flex items-center gap-2 @xs:col-span-1 @xs:row-start-auto">
                  <Input
                    disabled={isPending}
                    aria-label={
                      "Set " + (index + 1) + ", puntos de la pareja 1"
                    }
                    type="number"
                    min={0}
                    max={99}
                    placeholder="0"
                    onChange={(e) => updateScore(index, 0, e.target.value)}
                    className="w-16 text-center tabular-nums"
                  />

                  <span className="text-muted-foreground">-</span>

                  <Input
                    disabled={isPending}
                    aria-label={
                      "Set " + (index + 1) + ", puntos de la pareja 2"
                    }
                    type="number"
                    min={0}
                    max={99}
                    placeholder="0"
                    onChange={(e) => updateScore(index, 1, e.target.value)}
                    className="w-16 text-center tabular-nums"
                  />
                </div>

                <div className="flex justify-end">
                  {result.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      aria-label={"Eliminar set " + (index + 1)}
                      onClick={() => removeSet(index)}
                      disabled={isPending}
                    >
                      <MinusIcon />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={addSet}
            disabled={isPending}
          >
            <Plus aria-hidden="true" data-icon="inline-start" />
            Añadir set
          </Button>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="secondary"
            onClick={() => handleOpenChange(false)}
            disabled={isPending}
          >
            Cancelar
          </Button>

          <PendingButton
            type="button"
            onClick={handleAccept}
            pending={isPending}
            pendingLabel="Guardando…"
          >
            <Save aria-hidden="true" data-icon="inline-start" />
            Guardar resultado
          </PendingButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
