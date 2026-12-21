"use server";

import { refresh } from "next/cache";
import { changeMaintenanceRoute } from "@/features/maintenance/service/maintenance-service";
import type { MaintenanceChange } from "@/features/maintenance/types/route";

export async function updateMaintenance(
  change: MaintenanceChange,
): Promise<string | null> {
  const error = await changeMaintenanceRoute(change);
  if (!error) refresh();

  return error;
}
