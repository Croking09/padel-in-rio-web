"use client";

import { UserPlus } from "lucide-react";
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
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ReactElement, FormEvent } from "react";
import { Google } from "@/shared/components/icons";
import {
  getAuthErrors,
  validatePasswords,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";
import { authClientService } from "@/features/auth/service/auth-client-service";
import { savePendingCode } from "../service/pending-code";
import { NewPasswordFields } from "./new-password-fields";

export function SignUpForm(): ReactElement {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<AuthErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (isLoading || isGoogleLoading) return;

    const form: FormData = new FormData(e.currentTarget);
    const password: string = String(form.get("password") ?? "");
    const invalid: AuthErrors | null = validatePasswords(
      password,
      String(form.get("repeatPassword") ?? ""),
    );
    if (invalid) {
      setErrors(invalid);

      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      if (await authClientService.signUpWithEmail(email.trim(), password)) {
        router.replace(appRoutes.HOME);

        return;
      }

      savePendingCode("signup", email.trim());
      router.push(appRoutes.AUTH_SIGN_UP_SUCCESS);
    } catch (error) {
      setErrors(getAuthErrors(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async (): Promise<void> => {
    if (isLoading || isGoogleLoading) return;

    setErrors({});
    setIsGoogleLoading(true);

    try {
      await authClientService.loginWithGoogle(appRoutes.HOME);
    } catch (error) {
      setErrors(getAuthErrors(error));
      setIsGoogleLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="type-section-title">Regístrate</CardTitle>
        <CardDescription>Crea una nueva cuenta</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <PendingButton
              pending={isGoogleLoading}
              pendingLabel="Conectando…"
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleSignUp}
              disabled={isLoading}
            >
              <Google aria-hidden="true" data-icon="inline-start" />
              Continuar con Google
            </PendingButton>
          </Field>

          <FieldSeparator>O continúa con email</FieldSeparator>

          <form onSubmit={handleSignUp}>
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
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </Field>

              <NewPasswordFields errors={errors} />
              {errors.root && (
                <FieldError className="text-center">{errors.root}</FieldError>
              )}

              <Field>
                <PendingButton
                  type="submit"
                  pending={isLoading}
                  pendingLabel="Creando cuenta…"
                  disabled={isGoogleLoading}
                >
                  <UserPlus aria-hidden="true" data-icon="inline-start" />
                  Registrarse
                </PendingButton>
                <FieldDescription className="text-center">
                  ¿Ya tienes cuenta?{" "}
                  <Link
                    href={appRoutes.AUTH_LOGIN}
                    className="action-feedback underline underline-offset-4"
                  >
                    Inicia Sesión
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
