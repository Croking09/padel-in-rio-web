import { Suspense, type ReactElement } from "react";
import { listMaintenanceRoutes } from "@/features/maintenance/service/maintenance-service";
import { MaintenanceSettings } from "@/features/maintenance/components/maintenance-settings";
import { Skeleton } from "@/shared/components/ui/skeleton";

async function MaintenanceSection(): Promise<ReactElement> {
  const routes = await listMaintenanceRoutes();
  return routes ? (
    <MaintenanceSettings routes={routes} />
  ) : (
    <p role="alert">
      No se ha podido cargar la configuración de mantenimiento. Recarga la
      página para volver a intentarlo.
    </p>
  );
}

export default function SettingsPage(): ReactElement {
  return (
    <div className="flex flex-col gap-6 px-4 py-8 md:px-8 lg:px-24">
      <h1 className="text-center text-4xl font-bold">Configuración</h1>
      <Suspense fallback={<Skeleton className="h-52" />}>
        <MaintenanceSection />
      </Suspense>
    </div>
  );
}
