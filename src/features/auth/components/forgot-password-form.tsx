"use client";

import { Send } from "lucide-react";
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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import Link from "next/link";
import { useState, useEffect, type ReactElement, type FormEvent } from "react";
import { authClientService } from "../service/auth-client-service";
import {
  getAuthErrors,
  expiredRecovery,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";
import {
  readPendingCode,
  savePendingCode,
  clearPendingCode,
  type PendingCode,
} from "../service/pending-code";
import VerificationForm from "./verification-form";

export function ForgotPasswordForm(): ReactElement {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<AuthErrors>({});
  const [isLoading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    function restore(): void {
      if (new URLSearchParams(window.location.search).has("expired")) {
        clearPendingCode("recovery");
        setSent(false);
        setErrors(expiredRecovery);
        window.history.replaceState(
          window.history.state,
          "",
          appRoutes.AUTH_FORGOT_PASSWORD,
        );

        return;
      }

      const pending: PendingCode | null = readPendingCode("recovery");
      setSent(!!pending);
      if (pending) setEmail(pending.email);
    }

    restore();
  }, []);

  async function handleForgotPassword(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (isLoading) return;

    setLoading(true);
    setErrors({});

    try {
      await authClientService.resetPassword(email.trim());
      savePendingCode("recovery", email.trim());
      setSent(true);
    } catch (error) {
      setErrors(getAuthErrors(error));
    } finally {
      setLoading(false);
    }
  }

  if (sent)
    return (
      <Card>
        <CardHeader>
          <CardTitle className="type-section-title">
            Verifica tu correo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <VerificationForm
            purpose="recovery"
            onChangeEmail={() => {
              clearPendingCode("recovery");
              setSent(false);
            }}
          />
        </CardContent>
      </Card>
    );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="type-section-title">
          Cambia tu contraseña
        </CardTitle>
        <CardDescription>
          Introduce tu correo para recibir un código de seis cifras.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleForgotPassword}>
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

            {errors.root && (
              <FieldError className="text-center">{errors.root}</FieldError>
            )}

            <Field>
              <PendingButton
                type="submit"
                pending={isLoading}
                pendingLabel="Enviando…"
              >
                <Send aria-hidden="true" data-icon="inline-start" />
                Enviar código
              </PendingButton>
            </Field>
          </FieldGroup>

          <div className="mt-4 text-center text-sm">
            ¿Ya tienes cuenta?{" "}
            <Link
              href={appRoutes.AUTH_LOGIN}
              className="action-feedback underline underline-offset-4"
            >
              Inicia sesión
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
