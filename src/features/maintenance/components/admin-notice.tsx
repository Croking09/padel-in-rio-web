"use client";

import { usePathname } from "next/navigation";
import type { ReactElement } from "react";
import { findMaintenanceRoute } from "../routes";
import type { MaintenanceRoute } from "../types/route";

export function AdminNotice({
  routes,
}: {
  routes: MaintenanceRoute[];
}): ReactElement | null {
  const path = usePathname();
  if (path.startsWith("/admin") || !findMaintenanceRoute(routes, path))
    return null;

  return (
    <p
      role="status"
      className="page-gutters bg-primary text-primary-foreground py-2 text-center text-sm"
    >
      Mantenimiento activo. Solo los administradores pueden ver esta página.
    </p>
  );
}
