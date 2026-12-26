import { Skeleton } from "@/shared/components/ui/skeleton";
import { Suspense, type ReactElement } from "react";
import { headers } from "next/headers";
import Link from "next/link";
import { House } from "lucide-react";
import { appRoutes } from "@/lib/app-routes";
import { buttonVariants } from "@/shared/components/ui/button";
import { RetryButton } from "@/features/maintenance/components/retry-button";

async function MaintenanceNotice(): Promise<ReactElement> {
  const request = await headers();
  const showHome = request.get("x-maintenance-home") === "yes";
  const message = new URLSearchParams(
    "message=" + (request.get("x-maintenance-message") ?? ""),
  ).get("message");

  return (
    <>
      <p className="text-balance wrap-anywhere whitespace-pre-line text-muted-foreground">
        {message || (
          <>
            Estamos realizando mejoras en {showHome ? "esta sección" : "la web"}
            .
            <br />
            Pronto volveremos a la pista.
          </>
        )}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <RetryButton />
        {showHome && (
          <Link
            href={appRoutes.HOME}
            className={buttonVariants({ variant: "default" })}
          >
            <House aria-hidden="true" data-icon="inline-start" /> Volver al
            inicio
          </Link>
        )}
      </div>
    </>
  );
}

export default function MaintenancePage(): ReactElement {
  return (
    <div className="page-gutters relative flex min-h-[75dvh] flex-col items-center justify-center overflow-hidden py-8 text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[64vw] font-black leading-none text-foreground/4 rotate-90 sm:rotate-0 sm:text-[24vw] tracking-wide"
      >
        503
      </span>
      <div className="relative flex max-w-md flex-col items-center gap-4">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Mantenimiento
        </p>
        <h1 className="type-page-title tracking-tight">Pausa en el partido.</h1>
        <Suspense
          fallback={
            <>
              <div className="flex w-full flex-col items-center gap-2 py-1">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
              <Skeleton className="h-compact pointer-coarse:h-comfortable w-28" />
            </>
          }
        >
          <MaintenanceNotice />
        </Suspense>
      </div>
    </div>
  );
}
