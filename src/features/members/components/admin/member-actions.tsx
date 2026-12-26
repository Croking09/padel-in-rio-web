"use client";

import { useState } from "react";
import { Pencil, Save, UserCheck, UserX, type LucideIcon } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { PendingButton } from "@/shared/components/pending-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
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
import { Input } from "@/shared/components/ui/input";
import { MemberRow } from "@/features/members/types/member";
import { editMember, toggleActiveMember } from "@/app/actions/member-actions";
import { toast } from "sonner";
import {
  FieldGroup,
  Field,
  FieldContent,
  FieldLabel,
} from "@/shared/components/ui/field";

export function MemberActions({ member }: { member: MemberRow }) {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState(member.full_name);
  const [nickname, setNickname] = useState(member.nickname ?? "");
  const [isSaving, setIsSaving] = useState(false);

  const [alertOpen, setAlertOpen] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const ToggleIcon: LucideIcon = member.is_active ? UserX : UserCheck;

  function handleOpenChange(nextOpen: boolean): void {
    if (isSaving) return;

    setOpen(nextOpen);
    if (!nextOpen) {
      setFullName(member.full_name);
      setNickname(member.nickname ?? "");
    }
  }

  async function handleSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);

    try {
      const result = await editMember(member.id, {
        full_name: fullName,
        nickname: nickname || null,
      });

      if (!result.success) {
        toast.error(result.error);

        return;
      }

      toast.success("Socio actualizado correctamente.");
      setOpen(false);
    } catch {
      toast.error("No se han podido guardar los cambios. Vuelve a intentarlo.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggle(): Promise<void> {
    if (isToggling) return;

    setIsToggling(true);

    try {
      const result = await toggleActiveMember(member.id, !member.is_active);

      if (!result.success) {
        toast.error(result.error);

        return;
      }

      toast.success(
        `Socio ${member.is_active ? "desactivado" : "activado"} correctamente.`,
      );

      setAlertOpen(false);
    } catch {
      toast.error(
        "No se ha podido cambiar el estado del socio. Vuelve a intentarlo.",
      );
    } finally {
      setIsToggling(false);
    }
  }

  return (
    <div className="flex gap-2">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger
          render={
            <Button
              aria-label={"Editar a " + member.full_name}
              variant="secondary"
              size="icon"
              className="rounded-full"
            >
              <Pencil aria-hidden="true" />
            </Button>
          }
        ></DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar socio</DialogTitle>
            <DialogDescription>
              Modifica el nombre completo o el apodo del socio.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="py-2">
            <FieldGroup className="gap-4">
              <Field>
                <FieldLabel htmlFor="full_name">
                  Nombre completo <span className="text-destructive">*</span>
                </FieldLabel>
                <FieldContent>
                  <Input
                    id="full_name"
                    required
                    value={fullName}
                    disabled={isSaving}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel htmlFor="nickname">Apodo</FieldLabel>
                <FieldContent>
                  <Input
                    id="nickname"
                    value={nickname}
                    disabled={isSaving}
                    onChange={(e) => setNickname(e.target.value)}
                  />
                </FieldContent>
              </Field>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSaving}
                  onClick={() => handleOpenChange(false)}
                >
                  Cancelar
                </Button>

                <PendingButton
                  type="submit"
                  pending={isSaving}
                  pendingLabel="Guardando…"
                >
                  <Save aria-hidden="true" data-icon="inline-start" />
                  Guardar
                </PendingButton>
              </DialogFooter>
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={alertOpen}
        onOpenChange={(nextOpen) => {
          if (!isToggling) setAlertOpen(nextOpen);
        }}
      >
        <AlertDialogTrigger
          render={
            <Button
              aria-label={
                (member.is_active ? "Desactivar a " : "Activar a ") +
                member.full_name
              }
              variant={member.is_active ? "destructive" : "secondary"}
              size="icon"
              className="rounded-full"
            >
              <ToggleIcon aria-hidden="true" />
            </Button>
          }
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {member.is_active ? "¿Desactivar socio?" : "¿Activar socio?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="wrap-anywhere">
              {member.is_active ? (
                <>
                  <span className="underline">{member.full_name}</span> dejará
                  de aparecer como socio activo.
                </>
              ) : (
                <>
                  <span className="underline">{member.full_name}</span> volverá
                  a aparecer como socio activo.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isToggling}>
              Cancelar
            </AlertDialogCancel>
            <PendingButton
              type="button"
              variant={member.is_active ? "destructive" : "default"}
              onClick={handleToggle}
              pending={isToggling}
              pendingLabel={member.is_active ? "Desactivando…" : "Activando…"}
            >
              <ToggleIcon aria-hidden="true" data-icon="inline-start" />
              {member.is_active ? "Desactivar" : "Activar"}
            </PendingButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
