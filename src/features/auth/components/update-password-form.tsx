"use client";

import { Save } from "lucide-react";
import { useState, type ReactElement, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { appRoutes } from "@/lib/app-routes";
import { updateRecoveredPassword } from "@/app/actions/password-recovery";
import {
  validatePasswords,
  connectionError,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";
import { PendingButton } from "@/shared/components/pending-button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/shared/components/ui/card";
import { FieldGroup, FieldError } from "@/shared/components/ui/field";
import { NewPasswordFields } from "./new-password-fields";

export function UpdatePasswordForm({
  sessionId,
}: {
  sessionId: string;
}): ReactElement {
  const [errors, setErrors] = useState<AuthErrors>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (loading || errors.expired) return;

    const form: FormData = new FormData(event.currentTarget);
    const password: string = String(form.get("password") ?? "");
    const repeat: string = String(form.get("repeatPassword") ?? "");
    const invalid: AuthErrors | null = validatePasswords(password, repeat);
    if (invalid) {
      setErrors(invalid);

      return;
    }

    setLoading(true);

    try {
      const result: AuthErrors | null = await updateRecoveredPassword(
        sessionId,
        password,
        repeat,
      );
      if (result) {
        setErrors(result);
        setLoading(false);

        return;
      }

      toast.success("Contraseña actualizada.");
      router.replace(appRoutes.HOME);
    } catch {
      setErrors(connectionError);
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="type-section-title">
          Cambia tu contraseña
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            {!errors.expired && (
              <NewPasswordFields label="Nueva contraseña" errors={errors} />
            )}
            {errors.root && <FieldError>{errors.root}</FieldError>}
            {errors.expired ? (
              <Link
                className="action-feedback underline"
                href={appRoutes.AUTH_FORGOT_PASSWORD}
              >
                Solicitar otro código
              </Link>
            ) : (
              <PendingButton
                type="submit"
                pending={loading}
                pendingLabel="Guardando…"
              >
                <Save aria-hidden="true" data-icon="inline-start" />
                Guardar contraseña
              </PendingButton>
            )}
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
