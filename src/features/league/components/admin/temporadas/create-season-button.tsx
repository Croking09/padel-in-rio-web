"use client";

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { createSeason } from "@/app/actions/season-actions";
import { Button } from "@/shared/components/ui/button";
import { PendingButton } from "@/shared/components/pending-button";
import DatePicker from "@/shared/components/ui/date-picker";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

function getNext12Months(startDate?: Date): { month: number; year: number }[] {
  if (!startDate) return [];

  const month = startDate.getMonth() + 1;
  const year = startDate.getFullYear();

  const result = [];

  for (let i = 0; i < 12; i++) {
    const m = ((month - 1 + i) % 12) + 1;
    const y = year + Math.floor((month - 1 + i) / 12);
    result.push({ month: m, year: y });
  }

  return result;
}

export default function CreateSeasonButton() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState<Date>();
  const [selectedMonths, setSelectedMonths] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const availableMonths = useMemo(
    () => getNext12Months(startDate),
    [startDate],
  );

  const monthKey = (m: { month: number; year: number }) =>
    `${m.year}-${m.month}`;

  const toggleMonth = (m: { month: number; year: number }) => {
    setSelectedMonths((prev) => {
      const next = new Set(prev);
      const key = monthKey(m);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      return next;
    });
  };

  const handleClose = () => {
    setOpen(false);
    setName("");
    setStartDate(undefined);
    setSelectedMonths(new Set());
  };

  const handleStartDateChange = (value?: Date) => {
    setStartDate(value);
    setSelectedMonths(new Set());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading || !startDate) return;

    setLoading(true);

    const months = availableMonths.filter((m) =>
      selectedMonths.has(monthKey(m)),
    );

    try {
      const result = await createSeason({
        name,
        start_date: format(startDate, "yyyy-MM-dd"),
        months,
      });

      if (!result.success) {
        toast.error(result.error);

        return;
      }

      toast.success("Temporada creada correctamente");
      handleClose();
    } catch {
      toast.error(
        "No se pudo confirmar la creación. Revisa la lista de temporadas.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next: boolean): void => {
        if (loading) return;
        if (next) setOpen(true);
        else handleClose();
      }}
    >
      <DialogTrigger
        render={
          <Button className="w-fit">
            <Plus aria-hidden="true" data-icon="inline-start" />
            Nueva temporada
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="type-section-title">
            Crear temporada
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          aria-busy={loading}
          className="flex flex-col gap-4"
        >
          <div inert={loading} className="flex flex-col gap-4">
            <div className="flex flex-col">
              <Label className="text-xs">
                Nombre <span className="text-destructive">*</span>
              </Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Temporada 2027"
                required
              />
            </div>

            <DatePicker
              label="Fecha de inicio"
              value={startDate}
              onChange={handleStartDateChange}
              required
            />

            {availableMonths.length > 0 && (
              <div className="@container/months flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <Label>Meses</Label>
                </div>

                <div className="grid grid-cols-1 @min-[22rem]/months:grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-border p-4">
                  {availableMonths.map((m) => {
                    const key = monthKey(m);

                    return (
                      <label
                        key={key}
                        className="flex min-h-compact pointer-coarse:min-h-comfortable items-center gap-2 text-sm cursor-pointer select-none"
                      >
                        <Checkbox
                          checked={selectedMonths.has(key)}
                          onCheckedChange={() => toggleMonth(m)}
                        />
                        <span>
                          {format(new Date(2000, m.month - 1), "LLLL", {
                            locale: es,
                          })}{" "}
                          <span className="text-muted-foreground">
                            {m.year}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          <DialogFooter className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={loading}
              onClick={handleClose}
            >
              Cancelar
            </Button>

            <PendingButton
              type="submit"
              pending={loading}
              pendingLabel="Creando…"
              disabled={!startDate}
            >
              <Plus aria-hidden="true" data-icon="inline-start" />
              Crear temporada
            </PendingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
