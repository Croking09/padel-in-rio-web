import type { ReactElement } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/shared/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldSeparator,
} from "@/shared/components/ui/field";

export function AuthFormSkeleton({
  mode,
}: {
  mode: "login" | "sign-up";
}): ReactElement {
  const login = mode === "login";
  const labels = login
    ? ["Email", "Contraseña"]
    : ["Email", "Contraseña", "Repite la contraseña"];

  return (
    <Card aria-busy="true">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          {login ? "Iniciar Sesión" : "Regístrate"}
        </CardTitle>
        <CardDescription>
          {login
            ? "Introduce tus datos para iniciar sesión"
            : "Crea una nueva cuenta"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Skeleton className="h-9 w-full" />
          <FieldSeparator>
            {login ? "O continúa con" : "O continúa con email"}
          </FieldSeparator>
          <div>
            <FieldGroup>
              {labels.map((label) => (
                <Field key={label}>
                  <span className="text-sm font-medium">{label}</span>
                  <Skeleton className="h-9 w-full" />
                  {!login && label === "Contraseña" && (
                    <span className="text-sm text-muted-foreground">
                      Mínimo 6 caracteres.
                    </span>
                  )}
                </Field>
              ))}
              <Field>
                <Skeleton className="h-9 w-full" />
                <Skeleton className="mx-auto h-5 w-3/4" />
              </Field>
            </FieldGroup>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
