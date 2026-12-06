"use client";

import { appRoutes } from "@/lib/app-routes";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { buttonVariants } from "@/shared/components/ui/button";
import { usePathname } from "next/navigation";

export default function AuthLinks({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();

  return (
    <div className="flex gap-2">
      <Link
        href={`${appRoutes.AUTH_LOGIN}?redirectTo=${encodeURIComponent(pathname)}`}
        className={buttonVariants({ variant: "muted", size: "default" })}
      >
        {compact && <LogIn data-icon="inline-start" />}
        Inicia Sesión
      </Link>

      {!compact && (
        <Link
          href={appRoutes.AUTH_SIGN_UP}
          className={buttonVariants({ variant: "default", size: "default" })}
        >
          Regístrate
        </Link>
      )}
    </div>
  );
}
