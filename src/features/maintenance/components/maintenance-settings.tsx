"use client";

import { useState, useTransition, type ReactElement } from "react";
import { Pencil, Plus, Trash2, Wrench } from "lucide-react";
import { toast } from "sonner";
import { updateMaintenance } from "@/app/actions/maintenance-actions";
import { EmptyState } from "@/shared/components/empty-state";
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

  function submit(change: MaintenanceChange) {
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
          <CardTitle className="flex items-center gap-2">
            <Wrench className="size-5" />
            Mantenimiento
          </CardTitle>
          <Button
            disabled={pending}
            onClick={() => setEditor({ kind: "save" })}
          >
            <Plus /> Añadir ruta
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {routes.length === 0 ? (
          <EmptyState
            variant="compact"
            icon={Wrench}
            title="No hay rutas configuradas"
            description="Añade una ruta para gestionar el acceso a una sección."
          />
        ) : (
          <ul className="divide-y">
            {routes.map((route) => (
              <li key={route.path} className="flex items-center gap-2 py-3">
                <div className="min-w-0 flex-1">
                  <code className="wrap-anywhere">{route.path}</code>
                  {route.message && (
                    <p className="truncate text-sm text-muted-foreground">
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
      <Dialog
        open={editor !== null}
        onOpenChange={(open) => {
          if (!open && !pending) setEditor(null);
        }}
      >
        {editor && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editor.kind === "delete"
                  ? "¿Eliminar ruta?"
                  : editor.route
                    ? "Editar ruta"
                    : "Añadir ruta"}
              </DialogTitle>
              <DialogDescription className="wrap-anywhere">
                {editor.kind === "delete"
                  ? "Se eliminará la regla de mantenimiento de " +
                    editor.route.path +
                    "."
                  : "Introduce una ruta pública sin parámetros. Si coinciden varias rutas activas, se mostrará el mensaje de la más específica."}
              </DialogDescription>
            </DialogHeader>
            <form
              className="flex flex-col gap-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (editor.kind === "delete") {
                  submit({ kind: "delete", path: editor.route.path });

                  return;
                }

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
              {editor.kind === "save" && (
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="route-path">Ruta</FieldLabel>
                    <Input
                      id="route-path"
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
                      maxLength={300}
                      placeholder="Déjalo en blanco para usar el mensaje predeterminado."
                      defaultValue={editor.route?.message}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <Switch
                      id="route-enabled"
                      name="enabled"
                      defaultChecked={editor.route?.enabled ?? false}
                    />
                    <FieldLabel htmlFor="route-enabled">Activa</FieldLabel>
                  </Field>
                </FieldGroup>
              )}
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
                <Button
                  type="submit"
                  disabled={pending}
                  variant={editor.kind === "delete" ? "destructive" : "default"}
                >
                  {editor.kind === "delete" ? "Eliminar" : "Guardar"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </Card>
  );
}
