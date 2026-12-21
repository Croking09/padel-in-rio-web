"use client";

import { getRedirectPath } from "@/lib/auth/redirect-path";
import { appRoutes } from "@/lib/app-routes";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  getAuthErrors,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";
import type { ReactElement, FormEvent } from "react";
import { savePendingCode } from "../service/pending-code";
import { Google } from "@/shared/components/icons";
import { authClientService } from "@/features/auth/service/auth-client-service";
import { PasswordInput } from "./password-input";

export function LoginForm(): ReactElement {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>(
    searchParams.has("error")
      ? {
          root: "No se pudo completar el inicio de sesión. Inténtalo de nuevo.",
        }
      : {},
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();

  const redirectTo = getRedirectPath(searchParams.get("redirectTo"));

  const handleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (isGoogleLoading || isLoading) return;

    setIsLoading(true);
    setErrors({});

    try {
      await authClientService.loginWithEmail(email.trim(), password);
      router.push(redirectTo);
    } catch (error) {
      setErrors(getAuthErrors(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async (): Promise<void> => {
    setErrors({});
    setIsGoogleLoading(true);

    try {
      await authClientService.loginWithGoogle(redirectTo);
    } catch (error) {
      setErrors(getAuthErrors(error));
      setIsGoogleLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Iniciar Sesión</CardTitle>
        <CardDescription>
          Introduce tus datos para iniciar sesión
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={isGoogleLoading || isLoading}
              onClick={handleGoogleLogin}
            >
              {isGoogleLoading ? (
                "Redirigiendo..."
              ) : (
                <>
                  <Google />
                  Continuar con Google
                </>
              )}
            </Button>
          </Field>

          <FieldSeparator>O continúa con</FieldSeparator>

          <form onSubmit={handleLogin}>
            <FieldGroup>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="email@ejemplo.com"
                  required
                  aria-invalid={!!errors.email}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({});
                  }}
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </Field>

              <Field data-invalid={!!errors.password}>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                  <Link
                    href={appRoutes.AUTH_FORGOT_PASSWORD}
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline text-muted-foreground"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>

                <PasswordInput
                  id="password"
                  autoComplete="current-password"
                  required
                  aria-invalid={!!errors.password}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  visible={showPassword}
                  onToggle={() => setShowPassword((v) => !v)}
                />

                {errors.password && <FieldError>{errors.password}</FieldError>}
              </Field>

              {errors.unconfirmed && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={isLoading || isGoogleLoading}
                  onClick={async (): Promise<void> => {
                    setIsLoading(true);

                    try {
                      await authClientService.resendSignup(email.trim());
                      savePendingCode("signup", email.trim());
                      router.push(appRoutes.AUTH_SIGN_UP_SUCCESS);
                    } catch (error) {
                      setErrors(getAuthErrors(error));
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                >
                  Reenviar código de confirmación
                </Button>
              )}
              {errors.root && (
                <FieldError className="text-center">{errors.root}</FieldError>
              )}

              <Field>
                <Button type="submit" disabled={isLoading || isGoogleLoading}>
                  {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
                </Button>
                <FieldDescription className="text-center">
                  ¿No tienes cuenta?{" "}
                  <Link
                    href={appRoutes.AUTH_SIGN_UP}
                    className="underline underline-offset-4"
                  >
                    Regístrate
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
