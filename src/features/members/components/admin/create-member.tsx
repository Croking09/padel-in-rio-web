"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { PlusIcon } from "lucide-react";
import { PendingButton } from "@/shared/components/pending-button";
import { toast } from "sonner";
import { Field, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { createMember } from "@/app/actions/member-actions";

export default function CreateMember() {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [nickname, setNickname] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const result = await createMember({
        full_name: fullName,
        nickname: nickname || null,
      });

      if (!result.success) {
        toast.error(result.error);

        return;
      }

      toast.success("Socio creado correctamente.");
      setFullName("");
      setNickname("");
      setOpen(false);
    } catch {
      toast.error("No se ha podido crear el socio. Vuelve a intentarlo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isSubmitting) setOpen(nextOpen);
      }}
    >
      <DialogTrigger
        render={
          <Button>
            <PlusIcon aria-hidden="true" data-icon="inline-start" />
            Añadir socio
          </Button>
        }
      ></DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Añadir nuevo socio</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="full_name">
                Nombre completo<span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                id="full_name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="nickname">Apodo</FieldLabel>
              <Input
                id="nickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                disabled={isSubmitting}
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <PendingButton
              type="submit"
              pending={isSubmitting}
              pendingLabel="Creando…"
            >
              <PlusIcon aria-hidden="true" data-icon="inline-start" />
              Crear
            </PendingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
