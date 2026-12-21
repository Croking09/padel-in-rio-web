import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { authServerService } from "@/features/auth/service/auth-server-service";
import { isAdmin } from "@/lib/auth/permissions";
import { isConfigurablePath } from "../routes";
import type { MaintenanceChange, MaintenanceRoute } from "../types/route";

export async function listMaintenanceRoutes(): Promise<
  MaintenanceRoute[] | null
> {
  if (!isAdmin(await authServerService.getCurrentUser())) return null;

  const db = await createSupabaseServerClient();
  const { data } = await db
    .from("maintenance_routes")
    .select("*")
    .order("path");

  return data;
}

export async function changeMaintenanceRoute(
  change: MaintenanceChange,
): Promise<string | null> {
  if (!isAdmin(await authServerService.getCurrentUser()))
    return "Necesitas permisos de administrador.";

  const db = await createSupabaseServerClient();
  const table = db.from("maintenance_routes");
  const invalid =
    "Introduce una ruta pública como / o /torneos. El mensaje no puede superar los 300 caracteres.";
  if (!change || typeof change !== "object") return invalid;

  let query;
  if (change.kind === "save") {
    const { route, original } = change;
    if (
      !route ||
      !isConfigurablePath(route.path) ||
      (original !== null && !isConfigurablePath(original)) ||
      typeof route.enabled !== "boolean" ||
      typeof route.message !== "string" ||
      route.message.length > 300
    )
      return invalid;

    const row = {
      path: route.path,
      message: route.message.trim(),
      enabled: route.enabled,
    };
    query =
      original === null
        ? table.insert(row)
        : table.update(row).eq("path", original);
  } else if (
    change.kind === "toggle" &&
    isConfigurablePath(change.path) &&
    typeof change.enabled === "boolean"
  ) {
    query = table.update({ enabled: change.enabled }).eq("path", change.path);
  } else if (change.kind === "delete" && isConfigurablePath(change.path)) {
    query = table.delete().eq("path", change.path);
  } else return invalid;

  const { error } = await query.select("path").single();
  if (error?.code === "23505") return "Esta ruta ya existe.";

  return error
    ? "No se ha podido actualizar la configuración de mantenimiento. Recarga la página y vuelve a intentarlo."
    : null;
}
