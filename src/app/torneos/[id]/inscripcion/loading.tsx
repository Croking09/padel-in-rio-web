import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Card } from "@/shared/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldDescription,
} from "@/shared/components/ui/field";
import { Separator } from "@/shared/components/ui/separator";

export default function Loading(): ReactElement {
  return (
    <>
      <div className="flex flex-wrap justify-center items-center gap-2 page-gutters py-8">
        <h1 className="text-center type-page-title wrap-anywhere">
          Inscripción para:
        </h1>
        <Skeleton className="h-10 w-full max-w-64" />
      </div>
      <div className="page-gutters flex flex-col items-center gap-4">
        <div className="text-center">
          <p>
            Solo <strong className="underline">una</strong> persona por pareja
            debe inscribirse.
          </p>
          <div className="flex items-center justify-center gap-1 text-sm">
            El plazo termina el <Skeleton className="h-4 w-20" />
          </div>
        </div>
        <div className="mx-auto w-2/3 py-4">
          <Separator />
        </div>
        <div className="@container mx-auto mb-8 w-full max-w-2xl">
          <FieldGroup>
            <Field>
              <span className="text-sm font-medium">Categoría</span>
              <Skeleton className="h-compact pointer-coarse:h-comfortable w-full" />
            </Field>
            <div className="grid w-full grid-cols-1 gap-4 @lg:grid-cols-2">
              {["Jugador 1", "Jugador 2"].map((label) => (
                <Card className="min-w-0 p-4" key={label}>
                  <Field>
                    <span className="text-sm font-medium">{label}</span>
                    <Skeleton className="h-compact pointer-coarse:h-comfortable w-full" />
                  </Field>
                </Card>
              ))}
            </div>
            <Field>
              <span className="text-sm font-medium">Teléfono de Contacto</span>
              <Skeleton className="h-compact pointer-coarse:h-comfortable w-full" />
              <FieldDescription>
                Te contactaremos a este número para confirmar detalles.
              </FieldDescription>
            </Field>
            <Skeleton className="mx-auto h-compact pointer-coarse:h-comfortable w-44 max-w-full" />
          </FieldGroup>
        </div>
      </div>
    </>
  );
}
