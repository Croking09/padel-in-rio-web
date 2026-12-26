"use client";

import { useState, useTransition, type ReactElement } from "react";
import { Pencil, Plus, Save, Trash2, Wrench } from "lucide-react";
import { toast } from "sonner";
import { updateMaintenance } from "@/app/actions/maintenance-actions";
import { EmptyState } from "@/shared/components/empty-state";
import { PendingButton } from "@/shared/components/pending-button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/shared/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Switch } from "@/shared/components/ui/switch";
import { Textarea } from "@/shared/components/ui/textarea";
import type { MaintenanceRoute, MaintenanceChange } from "../types/route";

type Editor =
  | { kind: "save"; route?: MaintenanceRoute }
  | { kind: "delete"; route: MaintenanceRoute };

export function MaintenanceSettings({
  routes,
}: {
  routes: MaintenanceRoute[];
}): ReactElement {
  const [editor, setEditor] = useState<Editor | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(change: MaintenanceChange): void {
    if (pending) return;

    startTransition(async () => {
      try {
        const error = await updateMaintenance(change);
        if (error) {
          toast.error(error);

          return;
        }

        setEditor(null);
        toast.success("Configuración de mantenimiento actualizada.");
      } catch {
        toast.error(
          "No se han podido guardar los cambios. Vuelve a intentarlo.",
        );
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="type-card-title flex items-center gap-2">
            <Wrench className="size-5" />
            Mantenimiento
          </CardTitle>
          <Button
            disabled={pending}
            onClick={() => setEditor({ kind: "save" })}
          >
            <Plus aria-hidden="true" data-icon="inline-start" /> Añadir ruta
          </Button>
        </div>
      </CardHeader>
      <CardContent aria-busy={pending}>
        {pending && !editor && <p role="status">Guardando cambios…</p>}
        {routes.length === 0 ? (
          <EmptyState
            variant="compact"
            icon={Wrench}
            title="No hay rutas configuradas"
            description="Añade una ruta para gestionar el acceso a una sección."
          />
        ) : (
          <ul className="@container/routes divide-y">
            {routes.map((route) => (
              <li
                key={route.path}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-3 @sm/routes:grid-cols-[minmax(0,1fr)_auto_auto_auto]"
              >
                <div className="col-span-full min-w-0 @sm/routes:col-span-1">
                  <code className="wrap-anywhere">{route.path}</code>
                  {route.message && (
                    <p className="text-sm wrap-anywhere text-muted-foreground">
                      {route.message}
                    </p>
                  )}
                </div>
                <Switch
                  aria-label={"Mantenimiento de " + route.path}
                  disabled={pending}
                  checked={route.enabled}
                  onCheckedChange={(enabled) =>
                    submit({ kind: "toggle", path: route.path, enabled })
                  }
                />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={"Editar " + route.path}
                  disabled={pending}
                  onClick={() => setEditor({ kind: "save", route })}
                >
                  <Pencil />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  aria-label={"Eliminar " + route.path}
                  disabled={pending}
                  onClick={() => setEditor({ kind: "delete", route })}
                >
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      <AlertDialog
        open={editor?.kind === "delete"}
        onOpenChange={(open) => {
          if (!open && !pending) setEditor(null);
        }}
      >
        {editor?.kind === "delete" && (
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Eliminar ruta?</AlertDialogTitle>
              <AlertDialogDescription className="wrap-anywhere">
                Se eliminará la regla de mantenimiento de {editor.route.path}.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
              <PendingButton
                type="button"
                variant="destructive"
                pending={pending}
                pendingLabel="Eliminando…"
                onClick={() =>
                  submit({ kind: "delete", path: editor.route.path })
                }
              >
                <Trash2 aria-hidden="true" data-icon="inline-start" />
                Eliminar
              </PendingButton>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
      <Dialog
        open={editor?.kind === "save"}
        onOpenChange={(open) => {
          if (!open && !pending) setEditor(null);
        }}
      >
        {editor?.kind === "save" && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editor.route ? "Editar ruta" : "Añadir ruta"}
              </DialogTitle>
              <DialogDescription className="wrap-anywhere">
                Introduce una ruta pública sin parámetros. Si coinciden varias
                rutas activas, se mostrará el mensaje de la más específica.
              </DialogDescription>
            </DialogHeader>
            <form
              className="flex flex-col gap-6"
              onSubmit={(event) => {
                event.preventDefault();

                const form = new FormData(event.currentTarget);
                const path = String(form.get("path")).trim();
                submit({
                  kind: "save",
                  original: editor.route?.path ?? null,
                  route: {
                    path: path.length > 1 ? path.replace(/\/$/, "") : path,
                    message: String(form.get("message")),
                    enabled: form.has("enabled"),
                  },
                });
              }}
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="route-path">Ruta</FieldLabel>
                  <Input
                    id="route-path"
                    disabled={pending}
                    name="path"
                    required
                    maxLength={256}
                    placeholder="/torneos"
                    defaultValue={editor.route?.path}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="route-message">
                    Mensaje (opcional)
                  </FieldLabel>
                  <Textarea
                    name="message"
                    id="route-message"
                    disabled={pending}
                    maxLength={300}
                    placeholder="Déjalo en blanco para usar el mensaje predeterminado."
                    defaultValue={editor.route?.message}
                  />
                </Field>
                <Field orientation="horizontal">
                  <Switch
                    id="route-enabled"
                    disabled={pending}
                    name="enabled"
                    defaultChecked={editor.route?.enabled ?? false}
                  />
                  <FieldLabel htmlFor="route-enabled">Activa</FieldLabel>
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      disabled={pending}
                    />
                  }
                >
                  Cancelar
                </DialogClose>
                <PendingButton
                  type="submit"
                  pending={pending}
                  pendingLabel="Guardando…"
                >
                  <Save aria-hidden="true" data-icon="inline-start" />
                  Guardar
                </PendingButton>
              </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </Card>
  );
}
