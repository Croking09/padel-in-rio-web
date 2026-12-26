"use client";

import { Check, Send } from "lucide-react";
import { useEffect, useState, type ReactElement, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { appRoutes } from "@/lib/app-routes";
import { verifyRecoveryCode } from "@/app/actions/password-recovery";
import {
  getAuthMessage,
  getAuthErrors,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";
import { authClientService } from "../service/auth-client-service";
import {
  clearPendingCode,
  readPendingCode,
  savePendingCode,
  cooldownSeconds,
  type CodePurpose,
  type PendingCode,
} from "../service/pending-code";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp";
import {
  Field,
  FieldGroup,
  FieldError,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Button } from "@/shared/components/ui/button";
import { PendingButton } from "@/shared/components/pending-button";

const slots = [0, 1, 2, 3, 4, 5];

export default function VerificationForm({
  purpose = "signup",
  onChangeEmail,
}: {
  purpose?: CodePurpose;
  onChangeEmail?: () => void;
}): ReactElement {
  const router = useRouter();
  const [pending, setPending] = useState<PendingCode | null | undefined>();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<"verify" | "resend" | null>(null);
  const [message, setMessage] = useState("");
  const [cooldown, setCooldown] = useState(cooldownSeconds);
  const recovery: boolean = purpose === "recovery";
  useEffect(() => {
    function restore(): void {
      setPending(readPendingCode(purpose));
    }

    restore();
    window.addEventListener("pageshow", restore);

    return () => window.removeEventListener("pageshow", restore);
  }, [purpose]);
  useEffect(() => {
    if (!pending) return;

    const deadline: number = pending.sentAt + cooldownSeconds * 1000;
    const timer: number = window.setInterval(() => {
      const remaining: number = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000),
      );
      setCooldown(remaining);
      if (!remaining) window.clearInterval(timer);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [pending]);

  async function handleVerify(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (busy || !pending || code.length !== slots.length) return;

    setBusy("verify");
    setMessage("");

    try {
      if (recovery) {
        const errors: AuthErrors | null = await verifyRecoveryCode(
          pending.email,
          code,
        );
        if (errors) {
          setCode("");
          setMessage(getAuthMessage(errors));
          setBusy(null);

          return;
        }
      } else await authClientService.verifySignup(pending.email, code);

      clearPendingCode(purpose);
      router.replace(
        recovery ? appRoutes.AUTH_UPDATE_PASSWORD : appRoutes.HOME,
      );
    } catch (error) {
      setCode("");
      setMessage(getAuthMessage(getAuthErrors(error)));
      setBusy(null);
    }
  }

  async function handleResend(): Promise<void> {
    if (!pending || busy || cooldown) return;

    setBusy("resend");
    setMessage("");

    try {
      if (recovery) await authClientService.resetPassword(pending.email);
      else await authClientService.resendSignup(pending.email);

      savePendingCode(purpose, pending.email);
      setPending(readPendingCode(purpose));
      setCooldown(cooldownSeconds);
      setCode("");
    } catch (error) {
      setMessage(getAuthMessage(getAuthErrors(error)));
    } finally {
      setBusy(null);
    }
  }

  if (pending === undefined) return <p role="status">Cargando…</p>;

  const changeEmail: ReactElement = onChangeEmail ? (
    <Button
      variant="link"
      type="button"
      disabled={!!busy}
      onClick={onChangeEmail}
    >
      Cambiar correo
    </Button>
  ) : (
    <Link
      className="action-feedback text-center text-sm underline"
      href={appRoutes.AUTH_SIGN_UP}
      onClick={() => clearPendingCode(purpose)}
    >
      Volver al registro
    </Link>
  );
  if (!pending)
    return (
      <>
        <p>La solicitud ha caducado. Vuelve a introducir tu correo.</p>
        {changeEmail}
      </>
    );

  return (
    <form onSubmit={handleVerify}>
      <FieldGroup>
        <p className="text-sm wrap-anywhere">
          {recovery
            ? "Si existe una cuenta, recibirás un código en "
            : "Hemos enviado un código a "}
          <strong>{pending.email}</strong>.
        </p>
        <Field data-invalid={!!message}>
          <FieldLabel htmlFor="otp">Código de seis cifras</FieldLabel>
          <InputOTP
            id="otp"
            aria-invalid={!!message}
            containerClassName="min-w-0 justify-center"
            autoComplete="one-time-code"
            inputMode="numeric"
            pattern={REGEXP_ONLY_DIGITS}
            value={code}
            onChange={(value: string) => {
              setCode(value);
              setMessage("");
            }}
            maxLength={slots.length}
            disabled={!!busy}
          >
            <InputOTPGroup className="min-w-0">
              {slots.map((index: number) => (
                <InputOTPSlot key={index} index={index} className="min-w-0" />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {message && <FieldError>{message}</FieldError>}
        </Field>
        <PendingButton
          type="submit"
          pending={busy === "verify"}
          pendingLabel="Verificando…"
          disabled={busy === "resend" || code.length !== slots.length}
        >
          <Check aria-hidden="true" data-icon="inline-start" />
          Verificar código
        </PendingButton>
        <PendingButton
          pending={busy === "resend"}
          pendingLabel="Enviando…"
          type="button"
          variant="outline"
          disabled={!!busy || cooldown > 0}
          onClick={handleResend}
        >
          <Send aria-hidden="true" data-icon="inline-start" />
          {cooldown ? "Reenviar en " + cooldown + " s" : "Reenviar código"}
        </PendingButton>
        {changeEmail}
      </FieldGroup>
    </form>
  );
}
