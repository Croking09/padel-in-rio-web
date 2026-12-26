import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Wrench } from "lucide-react";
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
    <div className="page-gutters flex flex-col gap-6 py-8">
      <h1 className="type-page-title text-center">Configuración</h1>
      <Suspense
        fallback={
          <Card aria-busy="true">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="type-card-title flex items-center gap-2">
                  <Wrench className="size-5" />
                  Mantenimiento
                </CardTitle>
                <Skeleton className="button-height w-28" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="@container/routes divide-y">
                {[1, 2].map((row) => (
                  <div
                    key={row}
                    className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-3 @sm/routes:grid-cols-[minmax(0,1fr)_auto_auto_auto]"
                  >
                    <Skeleton className="col-span-full h-5 w-1/2 @sm/routes:col-span-1" />
                    <Skeleton className="h-5 w-8 rounded-full" />
                    <Skeleton className="button-square" />
                    <Skeleton className="button-square" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        }
      >
        <MaintenanceSection />
      </Suspense>
    </div>
  );
}
