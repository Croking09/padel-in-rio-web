"use client";

import { LogIn, Send } from "lucide-react";
import { getRedirectPath } from "@/lib/auth/redirect-path";
import { appRoutes } from "@/lib/app-routes";
import { PendingButton } from "@/shared/components/pending-button";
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
  const [pending, setPending] = useState<"login" | "google" | "resend" | null>(
    null,
  );
  const router = useRouter();

  const redirectTo = getRedirectPath(searchParams.get("redirectTo"));

  const handleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (pending) return;

    setPending("login");
    setErrors({});

    try {
      await authClientService.loginWithEmail(email.trim(), password);
      router.push(redirectTo);
    } catch (error) {
      setErrors(getAuthErrors(error));
    } finally {
      setPending(null);
    }
  };

  const handleGoogleLogin = async (): Promise<void> => {
    if (pending) return;

    setErrors({});
    setPending("google");

    try {
      await authClientService.loginWithGoogle(redirectTo);
    } catch (error) {
      setErrors(getAuthErrors(error));
      setPending(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="type-section-title">Iniciar sesión</CardTitle>
        <CardDescription>
          Introduce tus datos para iniciar sesión
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <PendingButton
              pending={pending === "google"}
              pendingLabel="Redirigiendo…"
              type="button"
              variant="outline"
              className="w-full"
              disabled={!!pending}
              onClick={handleGoogleLogin}
            >
              <Google aria-hidden="true" data-icon="inline-start" />
              Continuar con Google
            </PendingButton>
          </Field>

          <FieldSeparator>O continúa con</FieldSeparator>

          <form onSubmit={handleLogin}>
            <FieldGroup>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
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
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                  <Link
                    href={appRoutes.AUTH_FORGOT_PASSWORD}
                    className="action-feedback text-sm text-muted-foreground underline-offset-4 hover:underline"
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
                <PendingButton
                  pending={pending === "resend"}
                  className="h-auto min-h-compact whitespace-normal pointer-coarse:min-h-comfortable"
                  pendingLabel="Enviando…"
                  type="button"
                  variant="outline"
                  disabled={!!pending}
                  onClick={async (): Promise<void> => {
                    if (pending) return;

                    setPending("resend");

                    try {
                      await authClientService.resendSignup(email.trim());
                      savePendingCode("signup", email.trim());
                      router.push(appRoutes.AUTH_SIGN_UP_SUCCESS);
                    } catch (error) {
                      setErrors(getAuthErrors(error));
                    } finally {
                      setPending(null);
                    }
                  }}
                >
                  <Send aria-hidden="true" data-icon="inline-start" />
                  Reenviar código de confirmación
                </PendingButton>
              )}
              {errors.root && (
                <FieldError className="text-center">{errors.root}</FieldError>
              )}

              <Field>
                <PendingButton
                  type="submit"
                  pending={pending === "login"}
                  pendingLabel="Iniciando sesión…"
                  disabled={!!pending}
                >
                  <LogIn aria-hidden="true" data-icon="inline-start" />
                  Iniciar sesión
                </PendingButton>
                <FieldDescription className="text-center">
                  ¿No tienes cuenta?{" "}
                  <Link
                    href={appRoutes.AUTH_SIGN_UP}
                    className="action-feedback underline underline-offset-4"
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
