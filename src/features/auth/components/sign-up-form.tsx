"use client";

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
        <CardTitle className="text-2xl font-bold">Regístrate</CardTitle>
        <CardDescription>Crea una nueva cuenta</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleSignUp}
              disabled={isGoogleLoading || isLoading}
            >
              <Google />
              {isGoogleLoading ? "Conectando..." : "Continuar con Google"}
            </Button>
          </Field>

          <FieldSeparator>O continúa con email</FieldSeparator>

          <form onSubmit={handleSignUp}>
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
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </Field>

              <NewPasswordFields errors={errors} />
              {errors.root && (
                <FieldError className="text-center">{errors.root}</FieldError>
              )}

              <Field>
                <Button type="submit" disabled={isLoading || isGoogleLoading}>
                  {isLoading ? "Creando una cuenta..." : "Registrarse"}
                </Button>
                <FieldDescription className="text-center">
                  ¿Ya tienes cuenta?{" "}
                  <Link
                    href={appRoutes.AUTH_LOGIN}
                    className="underline underline-offset-4"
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
