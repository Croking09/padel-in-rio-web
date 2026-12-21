import Link from "next/link";
import { appRoutes } from "@/lib/app-routes";
import type { ReactElement } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";

export default function Page(): ReactElement {
  return (
    <div className="flex min-h-[80dvh] w-full items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                Lo sentimos, algo ha ido mal.
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>El enlace no es válido o ha caducado.</p>
              <Link className="underline" href={appRoutes.AUTH_LOGIN}>
                Volver al inicio de sesión
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
