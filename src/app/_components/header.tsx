import { Download } from "lucide-react";
import { appRoutes } from "@/lib/app-routes";
import NavBar from "./navBar";
import InstallTutorialCarousel from "./installTutorialCarousel";
import { buttonVariants } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import Link from "next/link";
import { Logo } from "@/shared/components/icons";
import { Separator } from "@/shared/components/ui/separator";
import { AuthControls } from "@/features/auth/components/auth-controls";
import { Suspense } from "react";
import AuthControlsSkeleton from "@/features/auth/components/auth-controls-skeleton";
import { listMaintenanceRoutes } from "@/features/maintenance/service/maintenance-service";
import { AdminNotice } from "@/features/maintenance/components/admin-notice";
import type { ReactElement } from "react";

async function MaintenanceBanner(): Promise<ReactElement | null> {
  const routes = await listMaintenanceRoutes();

  return routes ? <AdminNotice routes={routes} /> : null;
}

export default function Header() {
  return (
    <>
      <header className="page-gutters flex flex-wrap items-center justify-between gap-2 border-b bg-secondary [--header-padding:--spacing(3)] pt-[calc(var(--header-padding)+env(safe-area-inset-top,0px))] pb-(--header-padding) md:[--header-padding:--spacing(4)] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 short-viewport:[--header-padding:--spacing(2)]">
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href={appRoutes.HOME}
            aria-label="Inicio de Pádel in Río"
            className="press-feedback [--press-scale:var(--press-scale-icon)] rounded-md focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo className="size-13 sm:size-15 short-viewport:size-comfortable hover:text-primary active:text-primary transition-colors duration-normal ease-state" />
          </Link>

          <Dialog>
            <DialogTrigger
              className={buttonVariants({ className: "hide-in-standalone" })}
            >
              <Download aria-hidden="true" data-icon="inline-start" />
              Instálame
            </DialogTrigger>
            <DialogContent className="flex flex-col items-center border-border/50">
              <DialogHeader className="w-full text-center gap-1.5 mb-2">
                <DialogTitle className="text-xl">
                  También somos una App
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed">
                  Accede más rápido a todo lo que te ofrecemos.
                  <span className="block mt-2 text-xs">
                    <span className="text-destructive font-medium">*</span> Los
                    pasos pueden variar según navegador y dispositivo.
                  </span>
                </DialogDescription>
              </DialogHeader>

              <Separator />

              <div className="w-full min-w-0 flex items-center justify-center shrink-0">
                <InstallTutorialCarousel />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <NavBar className="justify-self-center" />

        <div className="justify-self-end">
          <Suspense fallback={<AuthControlsSkeleton compact />}>
            <AuthControls compact />
          </Suspense>
        </div>
      </header>
      <Suspense>
        <MaintenanceBanner />
      </Suspense>
    </>
  );
}
