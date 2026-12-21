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
    <div className="flex flex-col gap-6 px-4 py-8 md:px-8 lg:px-24">
      <h1 className="text-center text-4xl font-bold">Configuración</h1>
      <Suspense
        fallback={
          <Card aria-busy="true">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="size-5" />
                  Mantenimiento
                </CardTitle>
                <Skeleton className="h-9 w-28" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y">
                {[1, 2].map((row) => (
                  <div key={row} className="flex items-center gap-2 py-3">
                    <Skeleton className="mr-auto h-5 w-1/3" />
                    <Skeleton className="h-5 w-8 rounded-full" />
                    <Skeleton className="size-9" />
                    <Skeleton className="size-9" />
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
